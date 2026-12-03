$ErrorActionPreference = 'Stop'
$utf8 = New-Object Text.UTF8Encoding($false)
$includes = Join-Path $PSScriptRoot 'includes'
$pages = Get-Content -Raw -Encoding UTF8 (Join-Path $includes 'pages.json') | ConvertFrom-Json
$templates = [ordered]@{}
foreach ($name in @('header.html', 'footer.html')) {
    $templates[$name] = [IO.File]::ReadAllText((Join-Path $includes $name), $utf8)
}
$cache = [ordered]@{ templates = $templates; pages = @($pages) }
$json = ConvertTo-Json -Depth 10 $cache
$source = "// Generated from includes/*.html and pages.json. Do not edit by hand.`nwindow.siteIncludeCache = " + $json + ";`n"
[IO.File]::WriteAllText((Join-Path $includes 'fragments-cache.js'), $source, $utf8)
Write-Output 'Updated shared include cache for file:// preview. Page HTML files were not changed.'

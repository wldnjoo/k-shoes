(function () {
  "use strict";

  const script = document.currentScript;
  const siteRoot = new URL("../", script.src);
  const includesRoot = new URL("includes/", siteRoot);
  const cache = window.siteIncludeCache || { templates: {}, pages: [] };
  const jquery = window.jQuery;
  const domReady =
    document.readyState === "loading"
      ? new Promise(function (resolve) {
          document.addEventListener("DOMContentLoaded", resolve, { once: true });
        })
      : Promise.resolve();

  // Existing menu/tab handlers must wait for the included DOM as well as DOM ready.
  if (jquery) jquery.holdReady(true);

  function cachedResource(name) {
    return name === "pages.json" ? cache.pages : cache.templates[name];
  }

  async function loadResource(name) {
    if (window.location.protocol === "file:") {
      const value = cachedResource(name);
      if (value === undefined) throw new Error("Missing include cache: " + name);
      return value;
    }

    try {
      const response = await fetch(new URL(name, includesRoot), { cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status + ": " + name);
      return name === "pages.json" ? await response.json() : await response.text();
    } catch (error) {
      const value = cachedResource(name);
      if (value === undefined) throw error;
      console.warn("Using local include cache for " + name, error);
      return value;
    }
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function render(slot, html, page) {
    const fragment = document.createElement("template");
    fragment.innerHTML = html.replaceAll("@@TITLE@@", escapeHtml(page.title));

    if (page.file === "index.html") {
      const skipLink = fragment.content.querySelector("#skip_to_container a");
      if (skipLink) skipLink.setAttribute("href", "#main_visual");
    }

    // Resolve relative links against the common fragment, not the current subpage.
    fragment.content.querySelectorAll("[href], [src], [poster]").forEach(function (element) {
      ["href", "src", "poster"].forEach(function (attribute) {
        const value = element.getAttribute(attribute);
        if (value && !value.startsWith("#")) {
          element.setAttribute(attribute, new URL(value, includesRoot).href);
        }
      });
    });

    slot.replaceWith(fragment.content);
  }

  window.siteIncludesReady = Promise.all([
    domReady,
    loadResource("pages.json"),
    loadResource("header.html"),
    loadResource("footer.html"),
  ])
    .then(function (results) {
      const currentPath = window.location.pathname.replace(/\/$/, "/index.html");
      const page = results[1].find(function (entry) {
        return new URL(entry.file, siteRoot).pathname === currentPath;
      });
      if (!page) throw new Error("Missing include page configuration: " + currentPath);

      window.$navi = page.navi || "0_0";
      const headerSlot = document.querySelector('[data-include="header"]');
      const footerSlot = document.querySelector('[data-include="footer"]');
      if (headerSlot) render(headerSlot, results[2], page);
      if (footerSlot) render(footerSlot, results[3], page);
      return true;
    })
    .catch(function (error) {
      console.error("Could not load shared header/footer.", error);
      document.querySelectorAll("[data-include]").forEach(function (slot) {
        slot.textContent = "공통 영역을 불러오지 못했습니다.";
      });
      return false;
    })
    .finally(function () {
      if (jquery) jquery.holdReady(false);
    });
})();

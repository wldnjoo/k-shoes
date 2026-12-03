document.addEventListener("DOMContentLoaded", function () {
  const all = document.getElementById("chk_all");
  if (!all) return;
  const agreements = Array.from(document.querySelectorAll('#fregister input[name^="agree"]'));
  all.addEventListener("change", function () {
    agreements.forEach(function (checkbox) {
      checkbox.checked = all.checked;
    });
    all.indeterminate = false;
  });
  agreements.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
      const count = agreements.filter(function (input) {
        return input.checked;
      }).length;
      all.checked = count === agreements.length;
      all.indeterminate = count > 0 && count < agreements.length;
    });
  });
});

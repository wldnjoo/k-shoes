(function () {
  const tabs = Array.from(document.querySelectorAll('.multi_tabs [role="tab"]'));
  const panels = Array.from(document.querySelectorAll(".multi_panel"));

  function openTab(tab, focus) {
    tabs.forEach(function (item) {
      const active = item === tab;
      item.classList.toggle("is_active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
      item.tabIndex = active ? 0 : -1;
    });

    panels.forEach(function (panel) {
      const active = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is_active", active);
      panel.hidden = !active;
    });

    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      openTab(tab, false);
    });
    tab.addEventListener("keydown", function (event) {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      openTab(tabs[next], true);
    });
  });
})();

(function () {
  "use strict";
  function stop(event) {
    if (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    alert("기능을 제공하지 않습니다.");
  }
  document.addEventListener("submit", stop, true);
  HTMLFormElement.prototype.submit = function () {
    stop();
  };
  HTMLFormElement.prototype.requestSubmit = function () {
    stop();
  };
  document.addEventListener(
    "click",
    function (event) {
      const action = event.target.closest('a, button, input[type="button"]');
      if (!action) return;
      if (action.getAttribute("aria-disabled") === "true") {
        event.preventDefault();
        return;
      }
      const serverAction =
        /\/(?:write|delete|update|login_check|register_form|password_lost|download|logout|popup)\.php(?:[?#]|$)/;
      if (
        action.matches("[data-static-action], .social_link, .js-register-btn") ||
        serverAction.test(action.getAttribute("href") || "")
      )
        stop(event);
    },
    true,
  );
})();

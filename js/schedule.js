(function () {
  var box = document.getElementById("today_schedule");
  var data = document.getElementById("day_schedule_data");
  if (!box || !data) return;

  var title = box.querySelector("h3");
  var list = box.querySelector("div");
  var month = parseInt(box.getAttribute("data-month"), 10);
  var today = parseInt(box.getAttribute("data-today"), 10);
  var cells = document.querySelectorAll(".calendar td[data-day]");

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function selectDay(day, scroll) {
    var src = data.querySelector('div[data-day="' + day + '"]');
    list.innerHTML = src ? src.innerHTML : "<p>등록된 일정이 없습니다.</p>";

    var isToday = day === today;
    title.textContent = isToday ? "오늘 일정" : month + "월 " + day + "일 일정";
    title.setAttribute("data-date", pad(month) + "." + pad(day));
    box.classList.toggle("is_other_day", !isToday);

    for (var i = 0; i < cells.length; i++) {
      cells[i].classList.toggle(
        "is_selected",
        parseInt(cells[i].getAttribute("data-day"), 10) === day,
      );
    }

    if (scroll && window.innerWidth <= 790) {
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  var firstDay = data.querySelector("div[data-day]");
  selectDay(firstDay ? parseInt(firstDay.getAttribute("data-day"), 10) : today, false);

  for (var i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", function (e) {
      var link = e.target.closest("a");

      if (link && link.getAttribute("href") !== "#") return;
      if (link) e.preventDefault();
      selectDay(parseInt(this.getAttribute("data-day"), 10), true);
    });
  }
})();

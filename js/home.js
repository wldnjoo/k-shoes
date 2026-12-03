function initMainSwiper() {
  const mainSwiper = new Swiper("#main_visual .main-swiper", {
    loop: true,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
  });
}

window.siteIncludesReady.then(initMainSwiper);

function initScheduleDays() {
  const box = document.querySelector("#main_con03 .schedule_box");
  if (!box) return;

  const days = box.querySelectorAll(".calendar_days span[data-day]");
  const list = box.querySelector(".schedule_list");
  const groups = list.querySelectorAll(".schedule_group[data-day]");
  const empty = list.querySelector(".schedule_empty");
  const month = list.dataset.month;
  const scheduledDays = new Set(
    Array.from(groups, function (group) {
      return group.dataset.day;
    }),
  );

  function selectDay(day) {
    days.forEach(function (el) {
      const active = el.dataset.day === day;
      el.classList.toggle("is_active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });

    let found = false;
    groups.forEach(function (group) {
      const match = group.dataset.day === day;
      group.hidden = !match;
      if (match) found = true;
    });

    empty.hidden = found;
    if (!found) {
      empty.querySelector(".schedule_time").textContent =
        month + " / " + String(day).padStart(2, "0");
    }
  }

  days.forEach(function (el) {
    el.classList.toggle("selected", scheduledDays.has(el.dataset.day));
    el.addEventListener("click", function () {
      selectDay(el.dataset.day);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectDay(el.dataset.day);
      }
    });
  });

  const initialDay =
    Array.from(days).find(function (el) {
      return el.classList.contains("is_active") && scheduledDays.has(el.dataset.day);
    }) ||
    Array.from(days).find(function (el) {
      return scheduledDays.has(el.dataset.day);
    }) ||
    days[0];

  if (initialDay) selectDay(initialDay.dataset.day);
}

window.siteIncludesReady.then(initScheduleDays);

function initExperienceSwiper() {
  const swiperElement = document.querySelector(".experience_swiper");

  if (!swiperElement) {
    return;
  }

  const wrapper = swiperElement.querySelector(".swiper-wrapper");

  if (!swiperElement.dataset.loopReady) {
    const originalSlides = Array.from(wrapper.children);

    originalSlides.forEach(function (slide) {
      wrapper.appendChild(slide.cloneNode(true));
    });

    swiperElement.dataset.loopReady = "true";
  }

  function setExperienceSize() {
    const width = swiperElement.clientWidth;

    let visible = 4;
    let ratio = 1.28;
    let gap = 24;

    if (width <= 767) {
      visible = 2;
      ratio = 1.1;
      gap = 14;
    } else if (width <= 1024) {
      visible = 3;
      ratio = 1.2;
      gap = 18;
    }

    const small = (width - gap * (visible - 1)) / (ratio + visible - 1);

    const large = small * ratio;
    const grow = large - small;

    swiperElement.style.setProperty("--experience-small", small + "px");

    swiperElement.style.setProperty("--experience-large", large + "px");

    swiperElement.style.setProperty("--experience-grow", grow + "px");

    swiperElement.style.setProperty("--experience-height", large + "px");

    return gap;
  }

  const initialGap = setExperienceSize();

  if (swiperElement.swiper) {
    swiperElement.swiper.destroy(true, true);
  }

  new Swiper(swiperElement, {
    slidesPerView: "auto",
    slidesPerGroup: 1,
    spaceBetween: initialGap,
    speed: 700,
    loop: true,
    centeredSlides: false,
    grabCursor: true,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    on: {
      resize: function (swiper) {
        swiper.params.spaceBetween = setExperienceSize();
        swiper.update();
      },
    },
  });
}

window.siteIncludesReady.then(initExperienceSwiper);

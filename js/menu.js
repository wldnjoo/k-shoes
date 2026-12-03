jQuery(function ($) {
  let hideMenu = false;
  let mouseMoved = false;
  let oldX = 0;
  let oldY = 0;

  function hideSubmenu() {
    $(".gnb_1dli").removeClass("gnb_1dli_over gnb_1dli_over2 gnb_1dli_on");
  }

  function openSubmenu(link) {
    hideSubmenu();
    $(link).parent().addClass("gnb_1dli_over gnb_1dli_on");
    hideMenu = false;
  }

  $(document).on("mousemove.siteMenu", function (event) {
    if (oldX !== event.pageX || oldY !== event.pageY) mouseMoved = true;
    oldX = event.pageX;
    oldY = event.pageY;
  });
  $(".gnb_1dli > a")
    .on("mouseover.siteMenu", function () {
      if (mouseMoved) openSubmenu(this);
    })
    .on("focusin.siteMenu", function () {
      openSubmenu(this);
    })
    .on("mouseout.siteMenu focusout.siteMenu", function () {
      hideMenu = true;
    });
  $(".gnb_2dli")
    .on("mouseover.siteMenu", function () {
      hideMenu = false;
    })
    .on("mouseout.siteMenu", function () {
      hideMenu = true;
    });
  $(".gnb_2da")
    .on("focusin.siteMenu", function () {
      openSubmenu($(this).closest(".gnb_1dli").children("a")[0]);
    })
    .on("focusout.siteMenu", function () {
      hideMenu = true;
    });
  $("#gnb_1dul > li").on("mouseleave.siteMenu", hideSubmenu);
  $(document).on("click.siteMenu focusin.siteMenu", function () {
    if (hideMenu) hideSubmenu();
  });

  const page = (window.$navi || "0_0").split("_").map(Number);
  if (page[0] > 0) {
    const section = $(".total_m > ul > li").eq(page[0] - 1);
    if (page[1] > 0) {
      section.addClass("open").children("ul").show();
      section
        .find("> ul > li")
        .eq(page[1] - 1)
        .children("a")
        .attr("aria-current", "page");
      section.children("button").attr("aria-expanded", "true");
    } else {
      section.children("a").attr("aria-current", "page");
    }
  }

  $(".total_m li.has-sub > button").on("click.siteMenu", function () {
    const item = $(this).parent();
    const opening = !item.hasClass("open");
    item.siblings().removeClass("open").children("ul").stop(true, true).slideUp("fast");
    item.siblings().children("button").attr("aria-expanded", "false");
    item
      .toggleClass("open", opening)
      .children("ul")
      .stop(true, true)
      [opening ? "slideDown" : "slideUp"]("fast");
    $(this).attr("aria-expanded", String(opening));
  });

  const panel = $("#total_m_lay");
  const openButton = $(".btnMenu");
  panel.prop("inert", true).attr("aria-hidden", "true");

  function closeMenu() {
    $(".btnMenuClose").remove();
    panel.stop(true, true).animate({ right: "-250px" }, 100, "easeOutExpo");
    panel.prop("inert", true).attr("aria-hidden", "true");
    $(".fix_bg").hide();
    openButton.attr("aria-expanded", "false");
  }

  openButton
    .attr({ "aria-expanded": "false", "aria-controls": "total_m_lay" })
    .on("click.siteMenu", function () {
      $(".btnMenuClose").remove();
      $(".fix_bg").show();
      panel
        .prop("inert", false)
        .attr("aria-hidden", "false")
        .show()
        .stop(true, true)
        .animate({ right: "0" }, 200, "easeOutExpo");
      panel.after(
        '<button type="button" class="btnMenuClose" aria-label="전체 메뉴 닫기">닫기</button>',
      );
      openButton.attr("aria-expanded", "true");
    });
  $(document)
    .on("click.siteMenu", ".fix_bg, .btnMenuClose", function () {
      closeMenu();
      openButton.trigger("focus");
    })
    .on("keydown.siteMenu", function (event) {
      if (event.key === "Escape" && openButton.attr("aria-expanded") === "true") {
        closeMenu();
        openButton.trigger("focus");
      }
    });

  $(".cm-top-menu .m_snb .over")
    .attr({ role: "button", "aria-expanded": "false" })
    .on("click.siteMenu", function (event) {
      event.preventDefault();
      const open = !$(this).hasClass("open");
      $(this)
        .toggleClass("open", open)
        .attr("aria-expanded", String(open))
        .siblings(".snb_con")
        .toggle(open);
    });
  $(".m_snb").on("mouseleave.siteMenu", function () {
    $(this).find(".over").removeClass("open").attr("aria-expanded", "false");
    $(this).find(".snb_con").hide();
  });
});

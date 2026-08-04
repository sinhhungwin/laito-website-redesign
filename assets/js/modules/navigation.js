(function ($) {
  window.LaitoNavigation = function () {
    const $body = $("body");
    const $drawer = $("#mobileDrawer");
    const $backdrop = $("#drawerBackdrop");
    const $toggle = $("#menuToggle");
    const $close = $("#menuClose");
    function openMenu() { $drawer.addClass("open").attr("aria-hidden", "false"); $backdrop.addClass("open"); $toggle.attr("aria-expanded", "true"); $body.addClass("menu-open"); $close.trigger("focus"); }
    function closeMenu() { $drawer.removeClass("open").attr("aria-hidden", "true"); $backdrop.removeClass("open"); $toggle.attr("aria-expanded", "false"); $body.removeClass("menu-open"); }
    $toggle.on("click", openMenu);
    $close.add($backdrop).on("click", closeMenu);
    $drawer.on("click", "a", closeMenu);
    $(document).on("keydown", function (event) { if (event.key === "Escape" && $drawer.hasClass("open")) { closeMenu(); $toggle.trigger("focus"); } });
    $(window).on("scroll", function () { $(".site-header").toggleClass("is-scrolled", window.scrollY > 12); });
  };
})(jQuery);

(function ($) {
  window.LaitoQuickChat = function () {
    const $toggle = $("#quickChatToggle"); const $panel = $("#quickChatPanel");
    $toggle.on("click", function () { const open = $toggle.attr("aria-expanded") === "true"; $toggle.attr("aria-expanded", String(!open)); $panel.prop("hidden", open); if (!open) $panel.find("a").first().trigger("focus"); });
    $(document).on("keydown", function (event) { if (event.key === "Escape" && !$panel.prop("hidden")) { $panel.prop("hidden", true); $toggle.attr("aria-expanded", "false").trigger("focus"); } });
  };
})(jQuery);

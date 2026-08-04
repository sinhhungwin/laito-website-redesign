(function ($) {
  window.LaitoFrames = function () {
    const $gallery = $("[data-frames-gallery]");
    if (!$gallery.length) return;

    const $items = $gallery.find("[data-frame-image]");
    const $thumbs = $("[data-frame-thumb]");
    const $lightbox = $("#framesLightbox");
    const $lightboxImage = $lightbox.find("img");

    $thumbs.on("click", function () {
      const index = Number($(this).data("frame-thumb"));
      $items.removeClass("active").eq(index).addClass("active");
      $thumbs.removeClass("active").attr("aria-pressed", "false");
      $(this).addClass("active").attr("aria-pressed", "true");
    });

    $items.on("click", function () {
      const $image = $(this).find("img");
      $lightboxImage.attr({ src: $image.attr("src"), alt: $image.attr("alt") });
      $lightbox.addClass("open").attr("aria-hidden", "false");
      $("body").css("overflow", "hidden");
      $lightbox.find("button").trigger("focus");
    });

    function closeLightbox() {
      $lightbox.removeClass("open").attr("aria-hidden", "true");
      $("body").css("overflow", "");
    }

    $lightbox.on("click", function (event) {
      if (event.target === this || $(event.target).closest("button").length) closeLightbox();
    });
    $(document).on("keydown", function (event) {
      if (event.key === "Escape" && $lightbox.hasClass("open")) closeLightbox();
    });
  };
})(jQuery);

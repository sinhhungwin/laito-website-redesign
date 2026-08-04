(function ($) {
  window.LaitoReviews = function () {
    const $stage = $("#reviewStage");
    if (!$stage.length) return;
    const reviews = window.LAITO_DATA.reviews;
    let index = 0;
    function render() {
      const review = reviews[index];
      $stage.html('<article class="review-card"><div class="text-warning mb-3" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“' + review.quote + '”</blockquote><strong>' + review.name + '</strong></article>');
      $(".review-dot").removeClass("active").eq(index).addClass("active");
      $stage.attr("aria-label", "Review " + (index + 1) + " of " + reviews.length);
    }
    $("#reviewDots").html(reviews.map(function (_, i) { return '<button class="review-dot' + (i === 0 ? " active" : "") + '" data-index="' + i + '" aria-label="Show review ' + (i + 1) + '"></button>'; }).join(""));
    $("#reviewPrev").on("click", function () { index = (index - 1 + reviews.length) % reviews.length; render(); });
    $("#reviewNext").on("click", function () { index = (index + 1) % reviews.length; render(); });
    $("#reviewDots").on("click", ".review-dot", function () { index = Number($(this).data("index")); render(); });
    render();
  };
})(jQuery);

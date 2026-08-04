(function ($) {
  window.LaitoReviews = function () {
    const $stage = $("#reviewStage");
    if (!$stage.length) return;
    const reviews = window.LAITO_DATA.reviews;
    let index = 0;
    function render() {
      const review = reviews[index];
      const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
      $stage.html('<article class="review-card"><p class="eyebrow mb-2">' + review.strength + '</p><div class="text-warning mb-3" aria-label="' + review.rating + ' out of 5 stars">' + stars + '</div><blockquote>“' + review.quote + '”</blockquote><strong>' + review.author + '</strong><br><span class="small muted">' + review.date + '</span><br><a class="card-link small" href="' + review.sourceUrl + '" target="_blank" rel="noopener">View on Google Maps <i class="bi bi-box-arrow-up-right"></i></a></article>');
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

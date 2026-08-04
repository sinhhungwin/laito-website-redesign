(function ($) {
  window.LaitoFaq = function () {
    const $list = $("#faqContent");
    if (!$list.length || !window.LAITO_DATA.faqs) return;
    const preview = $list.data("preview") === true || $list.attr("data-preview") === "true";
    const items = preview ? window.LAITO_DATA.faqs.slice(0, 8) : window.LAITO_DATA.faqs;
    let lastGroup = "";
    let html = "";
    items.forEach(function (faq, index) {
      if (!preview && faq[0] !== lastGroup) { if (lastGroup) html += "</div></section>"; html += '<section class="faq-group" data-group="' + faq[0] + '"><h2 class="h3 mb-3">' + faq[0] + '</h2><div class="accordion">'; lastGroup = faq[0]; }
      const id = "faq-" + index;
      html += '<div class="accordion-item faq-item" data-search="' + (faq[1] + " " + faq[2]).toLowerCase() + '"><h3 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#' + id + '" aria-expanded="false" aria-controls="' + id + '">' + faq[1] + '</button></h3><div id="' + id + '" class="accordion-collapse collapse"><div class="accordion-body">' + faq[2] + '</div></div></div>';
    });
    if (!preview && lastGroup) html += "</div></section>";
    $list.html(html);
    $("#faqSearch").on("input", function () {
      const query = $(this).val().toLowerCase().trim();
      $(".faq-item").each(function () { $(this).toggle($(this).data("search").indexOf(query) !== -1); });
      $(".faq-group").each(function () { $(this).toggle($(this).find(".faq-item:visible").length > 0); });
      $("#noFaqResults").toggle($(".faq-item:visible").length === 0);
    });
  };
})(jQuery);

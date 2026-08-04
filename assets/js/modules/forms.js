(function ($) {
  window.LaitoForms = function () {
    const $form = $("#contactForm"); if (!$form.length) return;
    $form.on("submit", function (event) {
      event.preventDefault(); event.stopPropagation();
      if (!this.checkValidity()) { $form.addClass("was-validated"); return; }
      // Demo only: no customer data is transmitted.
      $form.hide(); $("#formSuccess").prop("hidden", false).trigger("focus");
    });
  };
})(jQuery);

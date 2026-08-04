$(document).ready(function () {
  window.LaitoShell();
  const data = window.LAITO_DATA.site;
  $("[data-site-phone-label]").text(data.phoneLabel);
  $("[data-site-phone]").attr("href", data.phoneUrl);
  $("[data-site-email]").attr("href", "mailto:" + data.email).text(data.email);
  $("[data-site-whatsapp]").attr("href", data.whatsappUrl);
  $("[data-site-messenger]").attr("href", data.messengerUrl);
  $("[data-site-maps]").attr("href", data.mapsUrl);
  $("[data-language-vi]").on("click", function () { alert("Bản tiếng Việt đang được chuẩn bị. / Vietnamese version is coming soon."); });
  window.LaitoNavigation(); window.LaitoFaq(); window.LaitoReviews(); window.LaitoQuickChat(); window.LaitoForms();
});

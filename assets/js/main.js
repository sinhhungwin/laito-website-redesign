$(document).ready(function () {
  window.LaitoShell();
  const data = window.LAITO_DATA.site;
  $("[data-site-phone-label]").text(data.phoneLabel);
  $("[data-site-phone]").attr("href", data.phoneUrl);
  $("[data-site-email]").attr("href", "mailto:" + data.email).text(data.email);
  $("[data-site-whatsapp]").attr("href", data.whatsappUrl);
  $("[data-site-messenger]").attr("href", data.messengerUrl);
  $("[data-site-maps]").attr("href", data.mapsUrl);
  $("[aria-label='Placeholder for LAITO storefront photograph']").replaceWith('<img class="storefront-photo mt-4" src="assets/photos/laito-store-front.png" alt="The illuminated entrance of LAITO Optical at 23C Hàng Hành in Hanoi">');
  $("[aria-label='Placeholder for a candid team photograph inside LAITO']").replaceWith('<img class="about-team-photo" src="assets/photos/laito-team.jpg" alt="The LAITO team with a customer inside the Hanoi store">');
  const teamPhotos = {
    Hung: { src: "assets/photos/laito-team-hung.jpg", alt: "Hung welcoming a customer inside LAITO Optical" },
    Tu: { src: "assets/photos/laito-team-tu.png", alt: "Tu helping a customer with a pair of sunglasses at LAITO Optical" },
    Nam: { src: "assets/photos/laito-team-nam.png", alt: "Nam wearing round glasses inside LAITO Optical" }
  };
  Object.keys(teamPhotos).forEach(function (name) {
    const photo = teamPhotos[name];
    $("[aria-label='Portrait placeholder for " + name + "']").replaceWith('<img class="team-photo team-photo-' + name.toLowerCase() + '" src="' + photo.src + '" alt="' + photo.alt + '" loading="lazy">');
  });
  $("[data-language-vi]").on("click", function () { alert("Bản tiếng Việt đang được chuẩn bị. / Vietnamese version is coming soon."); });
  window.LaitoNavigation(); window.LaitoFaq(); window.LaitoReviews(); window.LaitoQuickChat(); window.LaitoForms();
  if (window.LaitoFrames) window.LaitoFrames();
});

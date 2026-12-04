/* Bistrobee — Offres du moment
   Pour ajouter une offre : copiez un bloc { ... }, changez le texte et les dates.
   Elle s'affiche toute seule entre "debut" et "fin" (format AAAA-MM-JJ),
   et apparaît en « Bientôt » 45 jours avant son début. Une fois la date de fin passée, elle disparaît.
   Mettre afficher: false pour cacher une offre sans la supprimer. */
window.BB_OFFRES = [
  {
    id: "fondue",
    titre: "Fondue suisse à partager",
    quand: "Tout l'hiver, le soir",
    prix: "28 € par personne",
    texte: "Le grand classique de l'hiver, à partager entre collègues, en famille ou entre amis, au restaurant Bistrobee à Dardilly.",
    infos: "Le soir, du lundi au vendredi, sur réservation.",
    debut: "2026-11-26",
    fin: "2027-02-28",
    image: "assets/offre-fondue.jpg",
    legende: "Visuel d'illustration"
  },
  {
    id: "afterwork",
    afficher: false,
    titre: "After work du jeudi",
    quand: "Chaque jeudi, 18h-21h",
    prix: "",
    texte: "Au bar de Bistrobee, pour finir la journée entre collègues, à 5 minutes de Techlid. Cocktail du jour et boissons sans alcool.",
    infos: "L'abus d'alcool est dangereux pour la santé, à consommer avec modération.",
    debut: "2026-11-27",
    fin: "2027-12-31",
    image: "assets/offre-afterwork.jpg",
    legende: ""
  },
  {
    id: "galette",
    afficher: false,
    titre: "Galette des rois",
    quand: "En janvier",
    prix: "",
    texte: "Pour l'Épiphanie, la galette des rois s'invite chez Bistrobee. Tarifs et détails très bientôt.",
    infos: "Renseignements au 04 72 17 29 04.",
    debut: "2027-01-04",
    fin: "2027-01-31",
    image: "",
    legende: ""
  }
];

(function () {
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var day = function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var esc = function (s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var list = (window.BB_OFFRES || []).map(function (o) {
    var d = day(o.debut), f = day(o.fin);
    var state = today < d ? ((d - today) / 864e5 <= 45 ? "soon" : "hidden") : (today > f ? "hidden" : "now");
    return Object.assign({ state: state, d: d }, o);
  }).filter(function (o) { return o.state !== "hidden" && o.afficher !== false; })
    .sort(function (a, b) { return (a.state === b.state ? a.d - b.d : (a.state === "now" ? -1 : 1)); });

  var card = function (o) {
    var img = o.image
      ? '<figure class="of-img"><img src="' + esc(o.image) + '" alt="' + esc(o.titre) + ' chez Bistrobee" width="1000" height="1000" loading="lazy">' + (o.legende ? '<figcaption>' + esc(o.legende) + '</figcaption>' : '') + '</figure>'
      : '<figure class="of-img of-noimg" aria-hidden="true"><img src="assets/logo-bistrobee.png" alt="" width="160" height="160" loading="lazy"></figure>';
    return '<article class="of-card" id="offre-' + esc(o.id) + '">' + img +
      '<div class="of-body"><p class="of-tag ' + (o.state === "soon" ? "of-soon" : "") + '">' + (o.state === "soon" ? "Bientôt" : "En ce moment") + ' · ' + esc(o.quand) + '</p>' +
      '<h3>' + esc(o.titre) + '</h3>' + (o.prix ? '<p class="of-price">' + esc(o.prix) + '</p>' : '') +
      '<p>' + esc(o.texte) + '</p>' + (o.infos ? '<p class="of-infos">' + esc(o.infos) + '</p>' : '') + '</div></article>';
  };

  document.querySelectorAll("[data-offres]").forEach(function (el) {
    var max = parseInt(el.getAttribute("data-offres"), 10) || 99;
    var items = list.slice(0, max);
    if (!items.length) { var sec = el.closest("[data-offres-section]"); if (sec) sec.hidden = true; return; }
    el.innerHTML = items.map(card).join("");
  });
})();

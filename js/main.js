/* 20m² Coiffure — rendu des données, lightbox, apparitions au scroll. Aucun script tiers. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var el = function (tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  };

  /* Menu burger (mobile) */
  var hd = document.querySelector("header.top"), bt = hd && hd.querySelector(".burger");
  if (bt) {
    var toggle = function (open) { hd.classList.toggle("open", open); bt.setAttribute("aria-expanded", open); };
    bt.addEventListener("click", function () { toggle(!hd.classList.contains("open")); });
    hd.querySelectorAll("nav a").forEach(function (a) { a.addEventListener("click", function () { toggle(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
  }

  /* Prestations */
  var P = window.PRESTATIONS, root = document.getElementById("prestations-liste");
  if (P && root) {
    document.getElementById("note-fictif").hidden = !P.fictif;
    [["note-prix", P.intro], ["paiement-prix", P.paiement]].forEach(function (x) {
      var n = document.getElementById(x[0]); n.textContent = x[1] || ""; n.hidden = !x[1];
    });
    P.categories.forEach(function (cat) {
      var col = el("div", "reveal");
      col.appendChild(el("h3", "", cat.titre));
      if (cat.note) col.appendChild(el("p", "note-cat", cat.note));
      var ul = el("ul");
      (cat.items || []).forEach(function (it) {
        var li = el("li"), left = el("span", "", it.nom);
        if (it.detail) left.appendChild(el("small", "", it.detail));
        var prix = String(it.prix);
        if (/^(dès\s*)?[\dX]+([.,]\d+)?$/i.test(prix)) prix += " CHF";
        li.appendChild(left);
        li.appendChild(el("span", "", prix));
        ul.appendChild(li);
      });
      col.appendChild(ul);
      root.appendChild(col);
    });
  }

  /* Galerie + lightbox */
  var G = window.GALERIE || [], grid = document.getElementById("galerie-grille"),
      dlg = document.getElementById("lightbox"), idx = 0;
  function pic(base, size, alt, lazy) {
    var p = document.createElement("picture"), s = document.createElement("source"), i = new Image();
    s.type = "image/webp"; s.srcset = "assets/galerie/" + base + "-" + size + ".webp";
    i.src = "assets/galerie/" + base + "-" + size + ".jpg"; i.alt = alt;
    if (lazy) i.loading = "lazy";
    p.appendChild(s); p.appendChild(i);
    return p;
  }
  if (grid) {
    G.forEach(function (g, n) {
      var b = el("button", "vignette reveal");
      b.type = "button";
      b.setAttribute("aria-label", "Agrandir la photo " + (n + 1) + " sur " + G.length);
      var p = pic(g.base, "400", g.alt, true);
      p.querySelector("img").width = 400; p.querySelector("img").height = 500;
      b.appendChild(p);
      b.addEventListener("click", function () { show(n); dlg.showModal(); });
      grid.appendChild(b);
    });
  }
  function show(n) {
    idx = (n + G.length) % G.length;
    var box = dlg.querySelector(".lb-img");
    box.replaceChildren(pic(G[idx].base, "800", G[idx].alt, false));
    dlg.querySelector(".lb-count").textContent = (idx + 1) + " / " + G.length;
  }
  if (dlg) {
    dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    dlg.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); }); /* clic sur le fond */
  }

  /* Apparition douce au scroll (désactivée si prefers-reduced-motion) */
  var items = document.querySelectorAll(".reveal");
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || !("IntersectionObserver" in window)) {
    items.forEach(function (n) { n.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (n) { io.observe(n); });
  }
})();

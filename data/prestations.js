/* PRESTATIONS ET PRIX — seul fichier à modifier pour changer la carte.
   - fictif: true  → affiche le bandeau « exemples fictifs ». false = vrais prix.
   - prix: texte libre. « CHF » est ajouté automatiquement si c'est un nombre seul ou « dès N » ;
     sinon le texte est affiché tel quel ("+10 CHF", "sur devis").
   - detail: optionnel (petite ligne sous le nom).
   - intro / paiement: lignes affichées au-dessus / en dessous de la liste des prix.
   - note: optionnel (texte sous le titre de la catégorie, utile pour une catégorie sans prix). */
window.PRESTATIONS = {
  fictif: false,
  intro: "Shampoing inclus dans toutes les coupes.",   // petite ligne au-dessus des prix (vide = masquée)
  paiement: "Paiement : espèces ou Twint",             // ligne sous les prix (vide = masquée)
  categories: [
    { titre: "Coupes", items: [
      { nom: "Cheveux courts", prix: "53" },
      { nom: "Cheveux mi-longs", prix: "58" },
      { nom: "Cheveux longs", prix: "63" }
    ]},
    { titre: "Couleur", items: [
      { nom: "Cheveux courts", detail: "couleur, coupe et brushing", prix: "99" },
      { nom: "Cheveux courts", detail: "couleur et brushing", prix: "74" },
      { nom: "Cheveux mi-longs", detail: "couleur, coupe et brushing", prix: "109" },
      { nom: "Cheveux mi-longs", detail: "couleur et brushing", prix: "84" },
      { nom: "Cheveux longs", detail: "couleur, coupe et brushing", prix: "123" },
      { nom: "Cheveux longs", detail: "couleur et brushing", prix: "98" }
    ]},
    { titre: "Suppléments couleur", items: [
      { nom: "Patine", prix: "+10 CHF" },
      { nom: "Soin réparateur après mèches", detail: "aide à renforcer et reconstruire les ponts disulfures du cheveu", prix: "+10 CHF" }
    ]},
    { titre: "Balayages & mèches", note: "Proposés sur devis personnalisé.", items: [] },
    { titre: "Brushing & soins", items: [
      { nom: "Brushing cheveux courts", prix: "29" },
      { nom: "Brushing cheveux mi-longs", prix: "34" },
      { nom: "Brushing cheveux longs", prix: "39" },
      { nom: "Soin normal", prix: "29" },
      { nom: "Soin Cellophane", prix: "41" }
    ]},
    { titre: "Homme & enfant", items: [
      { nom: "Coupe homme", prix: "28" },
      { nom: "Coupe enfant jusqu'à 12 ans", prix: "25" },
      { nom: "Coupe fille entre 12 et 14 ans", prix: "43" },
      { nom: "Coupe garçon entre 12 et 16 ans", prix: "25" }
    ]}
  ]
};

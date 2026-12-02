/* PRESTATIONS ET PRIX — seul fichier à modifier pour changer la carte.
   - fictif: true  → affiche le bandeau « exemples fictifs ». Mettre false quand les vrais prix sont saisis.
   - prix: texte libre ("45", "dès 60", "sur devis") ; « CHF » est ajouté automatiquement
     si le prix est un nombre ou commence par « dès ».
   - detail: optionnel (petite ligne sous le nom). */
window.PRESTATIONS = {
  fictif: true,
  categories: [
    { titre: "Femme", items: [
      { nom: "Coupe", detail: "shampoing et coiffage inclus", prix: "XX" },
      { nom: "Brushing", prix: "XX" },
      { nom: "Chignon, coiffure de fête", prix: "dès XX" }
    ]},
    { titre: "Homme", items: [
      { nom: "Coupe", detail: "shampoing inclus", prix: "XX" },
      { nom: "Coupe et barbe", detail: "shampoing inclus", prix: "XX" }
    ]},
    { titre: "Enfant", items: [
      { nom: "Coupe", detail: "jusqu'à 12 ans", prix: "XX" }
    ]},
    { titre: "Coloration", items: [
      { nom: "Racines", prix: "dès XX" },
      { nom: "Couleur complète", prix: "dès XX" },
      { nom: "Balayage", prix: "dès XX" }
    ]},
    { titre: "Soins", items: [
      { nom: "Soin profond", prix: "XX" },
      { nom: "Soin du cuir chevelu", prix: "XX" }
    ]}
  ]
};

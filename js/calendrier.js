// =========================================
// Calendrier du mois en cours, avec aujourd'hui en rose
// On peut cliquer sur un jour pour le choisir
// =========================================

const nomsMois = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

// La date d'aujourd'hui
const aujourdhui = new Date();
const annee = aujourdhui.getFullYear();
const mois = aujourdhui.getMonth(); // de 0 (janvier) à 11 (décembre)

// Le titre : "2 Décembre 2026"
document.querySelector("#mois").textContent =
  aujourdhui.getDate() + " " + nomsMois[mois] + " " + annee;

// Combien de jours dans ce mois ? (le jour 0 du mois suivant = le dernier jour de ce mois)
const nbJours = new Date(annee, mois + 1, 0).getDate();

// Quel jour de la semaine tombe le 1er ? getDay() donne 0 pour dimanche :
// je décale pour que la semaine commence le lundi (lundi = 0, dimanche = 6)
const decalage = (new Date(annee, mois, 1).getDay() + 6) % 7;

// Je fabrique les cases : d'abord des cases vides, puis les jours
// Chaque jour est un bouton : on peut cliquer dessus (souris, doigt ou clavier)
let cases = "";
for (let i = 0; i < decalage; i++) {
  cases += "<td></td>";
}
for (let jour = 1; jour <= nbJours; jour++) {
  if (jour === aujourdhui.getDate()) {
    cases += '<td class="aujourdhui"><button type="button">' + jour + "</button></td>";
  } else {
    cases += '<td><button type="button">' + jour + "</button></td>";
  }
  // Après le dimanche, je passe à la ligne suivante (sauf après le dernier jour)
  if ((decalage + jour) % 7 === 0 && jour < nbJours) {
    cases += "</tr><tr>";
  }
}

document.querySelector("#jours").innerHTML = "<tr>" + cases + "</tr>";

// ---------- Cliquer sur un jour ----------
const choix = document.querySelector("#choix");
const boutonsJours = document.querySelectorAll("#jours button");

boutonsJours.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    // J'éteins l'ancien jour choisi, j'allume celui-ci
    boutonsJours.forEach((b) => b.classList.remove("choisi"));
    bouton.classList.add("choisi");
    // Le message (en mots, pas seulement en couleur)
    choix.textContent = "♡ Tu as choisi le " + bouton.textContent + " " + nomsMois[mois].toLowerCase();
  });
});

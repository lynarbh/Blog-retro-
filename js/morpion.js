// =========================================
// Le morpion (croix et ronds), comme la grille du site lydels
// Le visiteur joue les ♡, l'ordinateur joue les ✿
// =========================================

const casesMorpion = document.querySelectorAll(".case");
const messageMorpion = document.querySelector("#message-morpion");

// Les 8 façons de gagner : 3 lignes, 3 colonnes, 2 diagonales
// (les cases sont numérotées de 0 à 8)
const alignements = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// Vrai quand la partie est finie, ou pendant que l'ordi réfléchit
let morpionBloque = false;

// Cherche un alignement complet pour ce symbole (sinon : undefined)
function chercherGagnant(symbole) {
  return alignements.find((ligne) => {
    return ligne.every((numero) => casesMorpion[numero].textContent === symbole);
  });
}

// Les cases encore vides
function casesVides() {
  return Array.from(casesMorpion).filter((laCase) => laCase.textContent === "");
}

// Regarde si la partie est finie après un coup
function partieFinie(symbole, texteVictoire) {
  const ligne = chercherGagnant(symbole);
  if (ligne !== undefined) {
    // Les 3 cases gagnantes deviennent roses et sautent
    ligne.forEach((numero) => casesMorpion[numero].classList.add("gagnante"));
    messageMorpion.textContent = texteVictoire;
    morpionBloque = true;
    return true;
  }
  if (casesVides().length === 0) {
    messageMorpion.textContent = "Match nul ! On rejoue ? ✿";
    morpionBloque = true;
    return true;
  }
  return false;
}

// Le tour de l'ordinateur : il choisit une case vide au hasard
function tourOrdi() {
  const vides = casesVides();
  const choixOrdi = vides[Math.floor(Math.random() * vides.length)];
  choixOrdi.textContent = "✿";
  choixOrdi.setAttribute("aria-label", "Case de l'ordi");
  jouer("pop");
  if (partieFinie("✿", "L'ordi a gagné… revanche ? ✿") === false) {
    messageMorpion.textContent = "À toi de jouer ♡";
    morpionBloque = false;
  }
}

// Le visiteur clique sur une case
casesMorpion.forEach((laCase) => {
  laCase.addEventListener("click", () => {
    if (morpionBloque || laCase.textContent !== "") {
      return;
    }
    laCase.textContent = "♡";
    laCase.setAttribute("aria-label", "Ta case");
    jouer("clic");
    if (partieFinie("♡", "Bravo, tu as gagné ! ♡")) {
      jouer("magie");
      return;
    }
    // L'ordi "réfléchit" un peu avant de jouer
    morpionBloque = true;
    messageMorpion.textContent = "L'ordi réfléchit…";
    setTimeout(tourOrdi, 600);
  });
});

// Rejouer : on vide toutes les cases
document.querySelector("#recommencer-morpion").addEventListener("click", () => {
  casesMorpion.forEach((laCase, i) => {
    laCase.textContent = "";
    laCase.classList.remove("gagnante");
    laCase.setAttribute("aria-label", "Case " + (i + 1));
  });
  morpionBloque = false;
  messageMorpion.textContent = "À toi de jouer ♡";
});

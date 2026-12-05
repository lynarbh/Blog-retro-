// =========================================
// Les effets de la souris (comme sur les blogs neocities d'exemple)
// 1. Une traînée de paillettes suit la souris
// 2. Des confettis éclatent à chaque clic
// =========================================

// Pas d'effet pour ceux qui ont désactivé les animations
const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Les paillettes et les confettis possibles
const paillettes = ["✦", "✧", "⋆", "♡", "✿"];
const couleurs = ["#ff8fc7", "#e0459b", "#a9dcf7", "#ffe066", "#c9b6f2", "#a8e6cf"];

// Un élément au hasard dans un tableau
function auHasard(tableau) {
  return tableau[Math.floor(Math.random() * tableau.length)];
}

// Crée un petit symbole à la position (x, y) de la fenêtre
function creerPetit(classe, x, y) {
  const petit = document.createElement("span");
  petit.className = classe;
  petit.textContent = auHasard(paillettes);
  petit.style.left = x + "px";
  petit.style.top = y + "px";
  petit.style.color = auHasard(couleurs);
  petit.setAttribute("aria-hidden", "true");
  document.body.appendChild(petit);

  // Quand son animation est finie, il disparaît de la page
  petit.addEventListener("animationend", () => {
    petit.remove();
  });
  return petit;
}

// ---------- 1. LA TRAÎNÉE DE PAILLETTES ----------
// Une paillette tous les 2 mouvements (sinon il y en a beaucoup trop)
let compteur = 0;

document.addEventListener("pointermove", (e) => {
  if (sansAnimation) {
    return;
  }
  compteur = compteur + 1;
  if (compteur % 2 === 0) {
    // e.clientX / e.clientY = la position de la souris dans la fenêtre
    creerPetit("paillette-souris", e.clientX, e.clientY);
  }
});

// ---------- 2. LES CONFETTIS AU CLIC ----------
document.addEventListener("pointerdown", (e) => {
  if (sansAnimation) {
    return;
  }
  // 12 confettis qui partent dans toutes les directions
  for (let i = 0; i < 12; i++) {
    const confetti = creerPetit("confetti", e.clientX, e.clientY);
    // La direction : un angle au hasard et une distance au hasard
    const angle = Math.random() * 2 * Math.PI;
    const distance = 40 + Math.random() * 60;
    // Le CSS lit ces deux variables pour savoir où envoyer le confetti
    confetti.style.setProperty("--x", Math.cos(angle) * distance + "px");
    confetti.style.setProperty("--y", Math.sin(angle) * distance + "px");
  }
});

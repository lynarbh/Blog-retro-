// =========================================
// Mini-jeu : Que dessiner ?
// Un thème au hasard, puis on dessine sur la feuille.
// =========================================

// ---------- Les thèmes à tirer au sort ----------
const themes = [
  "Un Tamagotchi",
  "Ton téléphone à clapet",
  "Une Barbie",
  "Un lecteur CD",
  "Hello Kitty",
  "Un cupcake",
  "Une paire de rollers",
  "Un chat kawaii",
  "Une fraise",
  "Ta tenue préférée",
  "Une étoile qui brille",
  "Une bouteille de ramune",
];

// ---------- Le tirage ----------
// Je trouve le bouton et le message
const tirage = document.querySelector("#tirage");
const theme = document.querySelector("#theme");

// L'index du dernier thème tiré (-1 = aucun pour l'instant)
let dernier = -1;

tirage.addEventListener("click", () => {
  // Un index au hasard
  let i = Math.floor(Math.random() * themes.length);
  // Tant que c'est le même que la dernière fois, je retire
  while (i === dernier) {
    i = Math.floor(Math.random() * themes.length);
  }
  dernier = i;

  // J'affiche le thème (l'animation CSS se rejoue grâce à la classe)
  theme.textContent = "✎ Dessine : " + themes[i] + " !";
  theme.classList.remove("nouveau");
  void theme.offsetWidth; // petite astuce pour relancer l'animation
  theme.classList.add("nouveau");
});

// ---------- La feuille de dessin ----------
const feuille = document.querySelector("#feuille");
const crayon = feuille.getContext("2d");

// Le crayon : couleur, épaisseur, bouts arrondis
crayon.strokeStyle = "#5a2a4a";
crayon.lineWidth = 4;
crayon.lineCap = "round";

// Est-ce que le visiteur est en train d'appuyer ?
let dessine = false;

// La position de la souris (ou du doigt) dans la feuille
function position(e) {
  // La feuille peut être affichée plus grande ou plus petite que 300 x 200 :
  // je remets la position à la bonne échelle
  const x = e.offsetX * feuille.width / feuille.clientWidth;
  const y = e.offsetY * feuille.height / feuille.clientHeight;
  return { x: x, y: y };
}

// J'appuie : je pose le crayon
feuille.addEventListener("pointerdown", (e) => {
  dessine = true;
  const p = position(e);
  crayon.beginPath();
  crayon.moveTo(p.x, p.y);
});

// Je bouge : si j'appuie, je trace un trait
feuille.addEventListener("pointermove", (e) => {
  if (dessine) {
    const p = position(e);
    crayon.lineTo(p.x, p.y);
    crayon.stroke();
  }
});

// Je lâche (ou je sors de la feuille) : je lève le crayon
feuille.addEventListener("pointerup", () => {
  dessine = false;
});
feuille.addEventListener("pointerleave", () => {
  dessine = false;
});

// ---------- Les couleurs ----------
document.querySelectorAll(".palette button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    // Je change la couleur du crayon
    crayon.strokeStyle = bouton.dataset.couleur;
    // J'allume la couleur choisie (et j'éteins les autres)
    document.querySelectorAll(".palette button").forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
  });
});

// ---------- Tout effacer ----------
document.querySelector("#effacer").addEventListener("click", () => {
  crayon.clearRect(0, 0, feuille.width, feuille.height);
});

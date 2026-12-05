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

// La feuille s'agrandit en CSS pour remplir la case.
// Quand toute la page est chargée (images comprises), je donne à son dessin
// la même taille que ce qu'on voit à l'écran
window.addEventListener("load", () => {
  feuille.width = feuille.clientWidth;
  feuille.height = feuille.clientHeight;

  // Changer la taille remet le crayon à zéro : je le règle après
  // Le crayon : couleur, épaisseur, bouts arrondis
  crayon.strokeStyle = "#5a2a4a";
  crayon.lineWidth = 3;
  crayon.lineCap = "round";
});

// Est-ce que le visiteur est en train d'appuyer ?
let dessine = false;

// La position de la souris (ou du doigt) dans la feuille
function position(e) {
  // Si la fenêtre a changé de taille depuis le chargement,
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
// Je retiens la dernière couleur choisie (pour la retrouver après la gomme)
let couleurChoisie = "#5a2a4a";

document.querySelectorAll(".palette button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    // Je change la couleur du crayon
    couleurChoisie = bouton.dataset.couleur;
    crayon.strokeStyle = couleurChoisie;
    // J'allume la couleur choisie (et j'éteins les autres)
    document.querySelectorAll(".palette button").forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
  });
});

// ---------- Les outils : crayon, pinceau, gomme ----------
// data-taille = l'épaisseur du trait ; la gomme a en plus data-couleur (blanc)
document.querySelectorAll(".outils button[data-taille]").forEach((outil) => {
  outil.addEventListener("click", () => {
    crayon.lineWidth = outil.dataset.taille;
    if (outil.dataset.couleur) {
      // la gomme : on dessine en blanc
      crayon.strokeStyle = outil.dataset.couleur;
    } else {
      // crayon ou pinceau : on reprend la couleur choisie
      crayon.strokeStyle = couleurChoisie;
    }
    // J'allume l'outil choisi (et j'éteins les autres)
    document.querySelectorAll(".outils button").forEach((b) => b.classList.remove("actif"));
    outil.classList.add("actif");
  });
});

// ---------- Tout effacer ----------
document.querySelector("#effacer").addEventListener("click", () => {
  crayon.clearRect(0, 0, feuille.width, feuille.height);
});

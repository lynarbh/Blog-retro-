// Les textes animés, lettre par lettre (comme sur les blogs neocities)
// - .vague       : chaque lettre saute à son tour
// - .arc-en-ciel : chaque lettre change de couleur
// - .grelotte    : les lettres tremblent comme si elles avaient froid
// - .retourne    : les lettres se retournent comme des cartes
// + le carrousel d'icônes, l'écran d'entrée et la flèche retour

// ---------- LE CARROUSEL ----------
// Je recopie chaque carte à la suite : quand la 1re série est passée,
// la copie prend sa place et le défilement recommence sans à-coup.
const piste = document.querySelector("#piste-carrousel");
piste.querySelectorAll(".carte-carrousel").forEach((carte) => {
  const copie = carte.cloneNode(true);
  copie.setAttribute("aria-hidden", "true"); // le lecteur d'écran ne lit pas les copies
  copie.setAttribute("tabindex", "-1");      // et la touche Tab les saute
  piste.appendChild(copie);
});

// ---------- LES LETTRES ANIMÉES ----------
document.querySelectorAll(".vague, .arc-en-ciel, .grelotte, .retourne").forEach((texte) => {
  const phrase = texte.textContent;

  const lettres = phrase.split("");
  texte.textContent = "";

  lettres.forEach((lettre, i) => {
    const span = document.createElement("span");
    span.textContent = lettre;
    span.setAttribute("aria-hidden", "true"); // le lecteur d'écran lit la phrase entière
    // Un petit décalage : la lettre bouge un peu après la précédente
    span.style.animationDelay = i * 0.1 + "s";
    texte.appendChild(span);
  });

  // Si le texte n'a pas d'aria-label, j'ajoute la phrase cachée pour le lecteur d'écran
  if (texte.hasAttribute("aria-label") === false) {
    const pourLecteur = document.createElement("span");
    pourLecteur.className = "pour-lecteur";
    pourLecteur.textContent = phrase;
    texte.appendChild(pourLecteur);
  }
});

// ---------- LES TEXTES CACHÉS DERRIÈRE UN BOUTON ----------
// Le bouton dit quel texte il montre avec aria-controls (l'id du texte)
document.querySelectorAll(".montrer").forEach((bouton) => {
  const texte = document.querySelector("#" + bouton.getAttribute("aria-controls"));

  bouton.addEventListener("click", () => {
    if (texte.hidden) {
      // le texte apparaît (le CSS le fait venir en fondu)
      texte.hidden = false;
      bouton.setAttribute("aria-expanded", "true");
      jouer("clic");
    } else {
      // un 2e clic le cache de nouveau
      texte.hidden = true;
      bouton.setAttribute("aria-expanded", "false");
    }
  });
});

// ---------- L'ÉCRAN D'ENTRÉE (comme sur le site 14-4ml) ----------
const entree = document.querySelector("#entree");
const machine = document.querySelector("#texte-machine");
const texteMachine = machine.textContent;
machine.textContent = "";

// La machine à écrire : une lettre toutes les 0,1 seconde
let lettreTapee = 0;
const ecriture = setInterval(() => {
  machine.textContent = texteMachine.slice(0, lettreTapee + 1);
  lettreTapee = lettreTapee + 1;
  if (lettreTapee === texteMachine.length) {
    clearInterval(ecriture);
  }
}, 100);

const boutonEntrer = document.querySelector("#bouton-entrer");
boutonEntrer.focus();
boutonEntrer.addEventListener("click", () => {
  entree.classList.add("partie");
  jouer("magie");
  // La musique se lance (les navigateurs refusent le son avant un clic,
  // alors on profite du clic sur "entrer")
  if (lecteur !== null && typeof lecteur.playVideo === "function") {
    lecteur.playVideo();
  }
});

// Quand l'écran a fini de disparaître, je le cache (sans l'enlever, pour pouvoir y revenir)
entree.addEventListener("transitionend", () => {
  if (entree.classList.contains("partie")) {
    entree.hidden = true;
  }
});

// ---------- LA FLÈCHE RETOUR ----------
// Elle fait revenir l'écran d'entrée et met la musique en pause
document.querySelector("#bouton-retour").addEventListener("click", () => {
  entree.hidden = false;
  entree.offsetWidth; // oblige le navigateur à afficher l'écran avant de lancer l'animation
  entree.classList.remove("partie");
  jouer("clic");
  if (lecteur !== null && typeof lecteur.pauseVideo === "function") {
    lecteur.pauseVideo();
  }
  boutonEntrer.focus();
});

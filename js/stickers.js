// =========================================
// Les stickers du site : on peut les déplacer à la souris,
// et ils sautent quand on clique dessus
// =========================================

// Tous les stickers : autour de la page, dans la bannière, dans la bande et les gifs
const stickers = document.querySelectorAll(".sticker-saut, .deco-banniere, .bande-stickers img, .gif");

// Le sticker qu'on tient (null = aucun)
let stickerTenu = null;
// La dernière position de la souris
let sourisX = 0;
let sourisY = 0;
// Vrai si le sticker a bougé (alors ce n'est pas un simple clic)
let aBouge = false;

stickers.forEach((sticker) => {
  // Au départ, chaque sticker est décalé de 0 px
  sticker.dataset.x = 0;
  sticker.dataset.y = 0;

  // J'appuie : j'attrape le sticker
  sticker.addEventListener("pointerdown", (e) => {
    e.preventDefault(); // empêche le navigateur de "copier" l'image
    stickerTenu = sticker;
    sourisX = e.clientX;
    sourisY = e.clientY;
    aBouge = false;
    sticker.classList.add("tenu");
  });

  // Un clic sans bouger : le sticker saute
  sticker.addEventListener("click", () => {
    if (aBouge === false) {
      sticker.classList.add("saute");
      if (sticker.id === "sticker-ramune") {
        // la bouteille s'ouvre : pschitt + des bulles (comme sur le site uyumuyu)
        ouvrirBouteille(sticker);
      } else {
        // un petit "boing" (son libre de droits, Freesound CC0)
        const boing = new Audio("assets/sons/boing.mp3");
        boing.volume = 0.4;
        boing.play();
      }
    }
  });

  // Quand le saut est fini, j'enlève la classe pour pouvoir sauter encore
  sticker.addEventListener("animationend", () => {
    sticker.classList.remove("saute");
  });
});

// Je bouge : le sticker se décale d'autant que la souris
document.addEventListener("pointermove", (e) => {
  if (stickerTenu !== null) {
    const x = Number(stickerTenu.dataset.x) + e.clientX - sourisX;
    const y = Number(stickerTenu.dataset.y) + e.clientY - sourisY;
    stickerTenu.dataset.x = x;
    stickerTenu.dataset.y = y;
    // "translate" décale le sticker sans casser ses animations
    stickerTenu.style.translate = x + "px " + y + "px";
    sourisX = e.clientX;
    sourisY = e.clientY;
    aBouge = true;
  }
});

// Je lâche : je pose le sticker là où il est
document.addEventListener("pointerup", () => {
  if (stickerTenu !== null) {
    stickerTenu.classList.remove("tenu");
    stickerTenu = null;
  }
});

// ---------- LA BOUTEILLE DE RAMUNE : pschitt + des bulles ----------
function ouvrirBouteille(bouteille) {
  // le bruit de la bouteille qu'on ouvre (son libre de droits, Freesound CC0)
  const pschitt = new Audio("assets/sons/bouteille.mp3");
  pschitt.volume = 0.5;
  pschitt.play();

  // le goulot de la bouteille, là d'où sortent les bulles
  const cadre = bouteille.getBoundingClientRect();
  const x = cadre.left + cadre.width / 2;
  const y = cadre.top + cadre.height * 0.1;

  // 20 bulles de tailles différentes, qui montent en s'éparpillant
  for (let i = 0; i < 20; i++) {
    const bulle = document.createElement("span");
    bulle.className = "bulle";
    const taille = 8 + Math.random() * 18;
    bulle.style.width = taille + "px";
    bulle.style.height = taille + "px";
    bulle.style.left = x + "px";
    bulle.style.top = y + "px";
    // la direction : un peu à gauche ou à droite, et vers le haut
    bulle.style.setProperty("--x", (Math.random() - 0.5) * 200 + "px");
    bulle.style.setProperty("--y", -(80 + Math.random() * 200) + "px");
    // elles ne partent pas toutes en même temps
    bulle.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.appendChild(bulle);

    // la bulle a fini de monter : elle disparaît
    bulle.addEventListener("animationend", () => {
      bulle.remove();
    });
  }
}

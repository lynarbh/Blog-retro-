// =========================================
// Les stickers autour de la page sautent quand on clique dessus
// =========================================

document.querySelectorAll(".sticker-saut").forEach((sticker) => {
  sticker.addEventListener("click", () => {
    // J'ajoute la classe : l'animation "saute" du CSS se lance
    sticker.classList.add("saute");
  });

  // Quand le saut est fini, j'enlève la classe pour pouvoir sauter encore
  sticker.addEventListener("animationend", () => {
    sticker.classList.remove("saute");
  });
});

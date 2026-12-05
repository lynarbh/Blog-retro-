// =========================================
// Les mini-jeux (inspirés des fichiers Animate du cours)
// 1. La pâtisserie : attraper et poser des bonbons sur le gâteau
// 2. La boîte à bijoux : taper le bon code
// =========================================


// ---------- UN PETIT "BIP" (comme createjs.Sound dans le cours) ----------
// Le navigateur fabrique le son lui-même : pas besoin de fichier mp3
let audio = null;

function bip(frequence) {
  // Le son ne peut démarrer qu'après un clic : je le crée au premier bip
  if (audio === null) {
    audio = new AudioContext();
  }
  const son = audio.createOscillator();   // une note
  const volume = audio.createGain();      // son volume
  son.frequency.value = frequence;        // aigu ou grave
  volume.gain.value = 0.1;                // pas trop fort
  son.connect(volume);
  volume.connect(audio.destination);
  son.start();
  son.stop(audio.currentTime + 0.12);     // un bip très court
}


// ---------- JEU 1 : LA PÂTISSERIE ----------
const zoneGateau = document.querySelector(".zone-gateau");
const gateau = document.querySelector("#gateau");
const zonePose = document.querySelector(".zone-pose");
const messageGateau = document.querySelector("#message-gateau");
const etoiles = document.querySelector("#etoiles");

// 1. Le glaçage : chaque bouton change la couleur du gâteau
document.querySelectorAll(".glacage").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    // La variable CSS --glacage colore les deux étages
    gateau.style.setProperty("--glacage", bouton.dataset.couleur);
    document.querySelectorAll(".glacage").forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    bip(660);
  });
});

// 2. Les bonbons : l'objet qu'on tient dans la main (null = rien)
let objetAttrape = null;

document.querySelectorAll(".garniture").forEach((modele) => {
  // J'appuie sur un bonbon du plateau : j'en attrape une copie
  modele.addEventListener("pointerdown", (e) => {
    e.preventDefault(); // empêche le navigateur de "copier" l'image
    const copie = modele.cloneNode();
    copie.classList.remove("modele");
    copie.removeAttribute("id");
    // Je retiens si c'est la fraise (pour la fin du jeu)
    if (modele.id === "fraise") {
      copie.classList.add("fraise");
    }
    zoneGateau.appendChild(copie);
    attraper(copie, e);
  });
});

// Attraper un bonbon déjà posé (on peut le redéplacer)
zoneGateau.addEventListener("pointerdown", (e) => {
  if (e.target.classList.contains("garniture") && !e.target.classList.contains("modele")) {
    e.preventDefault();
    attraper(e.target, e);
  }
});

function attraper(objet, e) {
  objetAttrape = objet;
  objet.style.cursor = "grabbing"; // la main fermée
  deplacer(e);
}

// L'objet attrapé suit la souris (ou le doigt)
function deplacer(e) {
  const cadre = zoneGateau.getBoundingClientRect();
  const x = e.clientX - cadre.left - objetAttrape.offsetWidth / 2;
  const y = e.clientY - cadre.top - objetAttrape.offsetHeight / 2;
  objetAttrape.style.left = x + "px";
  objetAttrape.style.top = y + "px";
}

document.addEventListener("pointermove", (e) => {
  if (objetAttrape !== null) {
    deplacer(e);
  }
});

// Je lâche : je pose l'objet
document.addEventListener("pointerup", () => {
  if (objetAttrape !== null) {
    objetAttrape.style.cursor = ""; // la main ouverte revient
    bip(880);
    // 3. C'est la fraise, posée tout en haut ? Le gâteau est fini !
    if (objetAttrape.classList.contains("fraise") && estDansLaZone(objetAttrape)) {
      gagner();
    }
    objetAttrape = null;
  }
});

// Vrai si le milieu de l'objet est dans la zone de pose
function estDansLaZone(objet) {
  const o = objet.getBoundingClientRect();
  const z = zonePose.getBoundingClientRect();
  const milieuX = o.left + o.width / 2;
  const milieuY = o.top + o.height / 2;
  return milieuX > z.left && milieuX < z.right && milieuY > z.top && milieuY < z.bottom;
}

// La fin du jeu : des étoiles selon le nombre de bonbons posés
function gagner() {
  // Les bonbons posés = les garnitures qui ne sont pas sur le plateau
  const nbBonbons = zoneGateau.querySelectorAll(".garniture:not(.modele)").length;
  let note = "★☆☆";
  if (nbBonbons >= 8) {
    note = "★★★";
  } else if (nbBonbons >= 4) {
    note = "★★☆";
  }
  etoiles.textContent = note;
  zoneGateau.classList.add("gagne");
  zonePose.classList.add("reussi");
  messageGateau.textContent = "♡ Ton gâteau est prêt ! " + nbBonbons + " décorations, note : " + note;
  bip(1046);
}

// Recommencer : j'enlève tous les bonbons posés
document.querySelector("#recommencer-gateau").addEventListener("click", () => {
  zoneGateau.querySelectorAll(".garniture:not(.modele)").forEach((objet) => objet.remove());
  zoneGateau.classList.remove("gagne");
  zonePose.classList.remove("reussi");
  messageGateau.textContent = "Le gâteau attend sa fraise…";
});


// ---------- JEU 2 : LA BOÎTE À BIJOUX ----------
const code = "2000";      // le bon code
let codeTape = "";        // ce que le visiteur a tapé
let essais = 0;           // le nombre d'essais

const ecran = document.querySelector("#ecran");
const porte = document.querySelector("#porte");
const coffre = document.querySelector(".coffre");
const messageCoffre = document.querySelector("#message-coffre");

// Les textes de l'écran
const texteDepart = "Saisir code";
const texteOuvert = "Ouverture ♡";
const texteErreur = "Code erroné";

// Chaque touche ajoute son chiffre
document.querySelectorAll(".touche").forEach((touche) => {
  touche.addEventListener("click", () => {
    // 4 chiffres maximum
    if (codeTape.length < 4) {
      codeTape = codeTape + touche.dataset.chiffre;
      bip(500 + touche.dataset.chiffre * 50); // chaque touche a sa note
      // Au premier chiffre, j'efface "Saisir code" (ou "Code erroné")
      if (ecran.textContent === texteDepart || ecran.textContent === texteErreur) {
        ecran.textContent = "";
      }
      // Un cœur par chiffre : on ne montre pas le code
      ecran.textContent = ecran.textContent + "♥";
    }
  });
});

// Le bouton ✓ vérifie le code
document.querySelector("#valider").addEventListener("click", () => {
  essais = essais + 1;
  if (codeTape === code) {
    ecran.textContent = texteOuvert;
    porte.classList.add("ouverte");
    coffre.classList.add("ouvert"); // les paillettes brillent
    messageCoffre.textContent = "♡ Bravo ! Tu as trouvé le Tamagotchi en " + essais + " essai(s) !";
    bip(1046);
  } else {
    codeTape = "";
    ecran.textContent = texteErreur;
    porte.classList.add("tremble");
    bip(200); // un son grave = erreur
    // Après 1,5 seconde, l'écran revient au départ (si on n'a pas déjà retapé)
    setTimeout(() => {
      if (codeTape === "") {
        ecran.textContent = texteDepart;
      }
    }, 1500);
  }
});

// Quand la porte a fini de trembler, j'enlève la classe (pour pouvoir rejouer)
porte.addEventListener("animationend", () => {
  porte.classList.remove("tremble");
});

// Cliquer sur la porte ouverte la referme (pour rejouer)
porte.addEventListener("click", () => {
  if (porte.classList.contains("ouverte")) {
    porte.classList.remove("ouverte");
    coffre.classList.remove("ouvert");
    codeTape = "";
    essais = 0;
    ecran.textContent = texteDepart;
    messageCoffre.textContent = "La boîte est fermée à clé…";
  }
});

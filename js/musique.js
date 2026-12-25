// La playlist du lecteur CD
// Des chansons du site uyumuyu + NewJeans et CORTIS, avec les clips officiels YouTube.
// Quand une vidéo joue, le CD sort du boîtier et des notes s'envolent.

// Live Server ouvre le site sur 127.0.0.1, mais YouTube y bloque beaucoup de clips.
// Sur localhost (la même chose, écrite autrement), ils marchent tous.
if (location.hostname === "127.0.0.1") {
  location.hostname = "localhost";
}

// Les morceaux : un titre et le code de la vidéo YouTube (chaînes officielles)
const morceaux = [
  { titre: "Love Love Love - Epik High", video: "qdr0fZbuffY" },
  { titre: "Ditto - NewJeans", video: "pSUydWEqKwE" },
  { titre: "TNT - CORTIS (GREENGREEN)", video: "kRpaqR5sbf0" },
  { titre: "Shampoo - After School", video: "IiLz7c8B6dU" },
  { titre: "Super Shy - NewJeans", video: "ArmDp-zijuc" },
  { titre: "ACAI - CORTIS (GREENGREEN)", video: "nCElUD0jvgo" },
  { titre: "GO! - CORTIS", video: "WXS-o57VJ5w" },
  { titre: "What You Want - CORTIS", video: "e2OpbOv_JiQ" },
  { titre: "Kissing You - Girls' Generation", video: "r3yxxe66LXs" },
];

const titreChanson = document.querySelector("#titre-chanson");
const numero = document.querySelector("#numero");
const boitier = document.querySelector("#boitier-cd");

// Le numéro du morceau en cours (0 = le premier)
let enCours = 0;
// Le lecteur YouTube (null tant qu'il n'est pas prêt)
let lecteur = null;

// Quand l'API de YouTube est chargée, elle appelle cette fonction
window.onYouTubeIframeAPIReady = () => {
  lecteur = new YT.Player("lecteur", {
    videoId: morceaux[0].video,
    events: {
      // Le lecteur est prêt : si on est déjà entré sur le blog, la musique démarre
      onReady: () => {
        if (document.querySelector("#entree").classList.contains("partie")) {
          lecteur.playVideo();
        }
      },
      // À chaque changement (lecture, pause, fin…), YouTube nous prévient
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING) {
          boitier.classList.add("joue");      // ça joue : le CD sort, les notes s'envolent
        } else {
          boitier.classList.remove("joue");   // pause ou fin : le CD rentre
        }
        // La chanson est finie : on passe à la suivante (la musique ne s'arrête jamais)
        if (e.data === YT.PlayerState.ENDED) {
          morceauSuivant();
        }
      },
      // La vidéo n'est pas disponible ? On passe à la suivante
      onError: () => {
        morceauSuivant();
      },
    },
  });
};

// Charger un morceau dans le lecteur, et le lancer
function changerMorceau() {
  const morceau = morceaux[enCours];
  titreChanson.textContent = "♫ " + morceau.titre;
  numero.textContent = (enCours + 1) + " / " + morceaux.length;
  if (lecteur !== null) {
    lecteur.loadVideoById(morceau.video);
  }
}

// Le morceau suivant (après le dernier, on revient au premier)
function morceauSuivant() {
  enCours = enCours + 1;
  if (enCours === morceaux.length) {
    enCours = 0;
  }
  changerMorceau();
}

// ▶▶ : le morceau suivant
document.querySelector("#suivant").addEventListener("click", morceauSuivant);

// ◀◀ : le morceau précédent (avant le premier, on va au dernier)
document.querySelector("#precedent").addEventListener("click", () => {
  enCours = enCours - 1;
  if (enCours < 0) {
    enCours = morceaux.length - 1;
  }
  changerMorceau();
});

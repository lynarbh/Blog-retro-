// ---------- Afficher une liste de films dans la page ----------
function afficher(liste) {
  const zone = document.querySelector("#programme");
  zone.innerHTML = liste.map((ev) => ev.carte()).join("");

  // Le compteur : un message si la liste est vide, sinon le nombre
  const compteur = document.querySelector("#compteur");
  if (liste.length === 0) {
    compteur.textContent = "Aucun film ou série ne correspond";
  } else {
    compteur.textContent = liste.length + " films et séries";
  }
}

// ---------- Allumer un bouton et éteindre les autres du même groupe ----------
// (sert aussi dans dessin.js et jeux.js)
function allumer(bouton, groupe) {
  document.querySelectorAll(groupe).forEach((b) => b.classList.remove("actif"));
  bouton.classList.add("actif");
}

// ---------- Tout combiner : les deux choix du visiteur, retenus en mémoire ----------
let filtreChoisi = "tout"; // "tout", "comedie", "romance", "animation", "film" ou "serie"
let motCherche = "";

function mettreAJour() {
  let liste = programme;
  // Filtre 1 : le bouton, si un bouton est choisi (genre ou type)
  if (filtreChoisi !== "tout") {
    liste = liste.filter((ev) => ev.genre === filtreChoisi || ev.type === filtreChoisi);
  }
  // Filtre 2 : le mot cherché
  liste = liste.filter((ev) => ev.titre.toLowerCase().includes(motCherche));
  afficher(liste);
}

// ---------- Les boutons : data-filtre dit quoi garder ----------
const boutonsFiltres = document.querySelectorAll(".filtres button");

boutonsFiltres.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtreChoisi = bouton.dataset.filtre;
    mettreAJour();
    allumer(bouton, ".filtres button");
    boutonsFiltres.forEach((b) => b.setAttribute("aria-pressed", b === bouton));
  });
});

// ---------- Chercher : écouter chaque lettre ----------
const recherche = document.querySelector("#recherche");

recherche.addEventListener("input", () => {
  motCherche = recherche.value.toLowerCase();
  mettreAJour();
});

// ---------- Trier : ranger les cartes dans un ordre ----------
const tri = document.querySelector("#tri");

tri.addEventListener("change", () => {
  if (tri.value === "nom") {
    // …par nom : ordre alphabétique des titres
    programme.sort((a, b) => a.titre.localeCompare(b.titre));
  } else if (tri.value === "duree") {
    // …par durée : du plus court au plus long
    programme.sort((a, b) => a.duree - b.duree);
  }
  mettreAJour();
});

// ---------- Au chargement : on montre tous les films ----------
afficher(programme);

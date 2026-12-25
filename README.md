# Festi'JS — Blog rétro

## Le binôme

| Prénom NOM | Identifiant Git | Groupe |
|------------|-----------------|--------|
|Lyna REBAHI | lynarbh         | Créa2  |
|Sophia AYAD | ayadsoso13      | Créa2  |

### Répartition du travail

_Qui tient quels fichiers ? À revoir toutes les 3-4 séances, en échangeant les rôles._

- **[Lyna] →**
- **[Sophia] →**

## Le festival

- **Thème : Blog rétro/mode/jeux video**
- **En une phrase : On va vous faire plonger dans les années 2000 à travers notre blog où vous aurez l'opportunité de faire pleins d'activités et le tout proposé en une page ! La particularité de notre site c'est qu'on verra tout d'un coup, le but c'est d'avoir une surcharge visuelle intentionnée (on fera un bon en arrière sur la question de l'ergonomie jajajaja). La découpe du grid sera essentielle puisqu'elle délimitera chaque activité**
- **1. écouter de la musique : on imagine un lecteur rétro en 3D (bien sur on ne le fera pas nous même, on le prendra d'un site où on téléchargera un mp4) qui fera tourner une playlist en continu et qui sera actionné dès l'ouverture du site**
- **2. habiller un avatar : sera l'activité qui prendra le plus de place dans le grid, on va préparer plusieurs accessoires de modes qu'on appliquera à un avatar (qu'on dessinera surement ou alors photoshop)**
- **3. dessiner sur une case : on imagine une case blanche avec des outils sur le coté pour dessiner (l'interface aura un peu un style similaire à la DS), on peut réinitialiser à n'importe qu'elle moment le dessin et recommencer.**
- **4. accéder à des jeux : on proposera un carrousel avec une sélection de jeux, la plupart seront des liens externes vers d'autres jeux mais on réfléchis à en faire un qui soit simple.**
- **5. recommandation de films : on fera également une sélection mais cette fois de films à regarder, sans carrousel. On voudrait les placer en latéral du blog**

## Lancer le projet

Ouvrir `index.html` avec un serveur local (extension Live Server de VS Code)

## Arborescence

```
index.html               toute la page (écran d'entrée + blog)
css/style.css            styles (mobile first), avec un sommaire en haut
data/evenements.js       la liste des films et séries

js/main.js               affiche les films, filtres, recherche et tri
js/Evenement.js          modèle d'un film ou d'une série
js/textes.js             textes animés, carrousel, écran d'entrée, flèche retour
js/musique.js            lecteur de musique
js/dessin.js             zone de dessin
js/jeux.js               pâtisserie et coffre
js/morpion.js            morpion
js/calendrier.js         calendrier
js/stickers.js           stickers à déplacer, bouteille à bulles
js/chat.js               petit chat qui suit la souris
js/souris.js             effets de la souris

assets/logo.png          le logo
assets/carrousel/        icônes du carrousel en haut
assets/fonds/            images de fond
assets/deco/             stickers et petites images
assets/gifs/             gifs animés
assets/films/            affiches des films et séries
assets/jeux/             images des jeux en ligne
assets/boutons/          boutons des sites aimés
assets/curseurs/         curseur de la souris
assets/chat/             le petit chat
assets/sons/             bruitages
assets/non-utilises/     anciennes images, plus utilisées sur le site
```

## Journal de bord

Une ligne par séance. L'historique Git dit *qui* a fait *quoi* ; le journal dit *pourquoi*, et où vous en êtes.

| Séance | Ce qu'on a fait                                                       | Ce qui bloque |
|--------|-----------------------------------------------------------------------|---------------|
| 1      | thème, activités (on réfléhit on encore à d'autres), moodboard.       | on cherche le nom du blog
                        

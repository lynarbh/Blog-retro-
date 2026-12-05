// =========================================
// Le petit chat qui suit la souris (comme "oneko" dans Vencord / Discord)
// Image du chat : oneko.gif (projet oneko.js d'adryd, licence MIT)
// L'image contient toutes les poses du chat, chacune fait 32 x 32 px :
// on montre la bonne pose en décalant le fond (background-position).
// =========================================

// Pas de chat pour ceux qui ont désactivé les animations
const pasDeChat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Les poses du chat : [colonne, ligne] dans l'image (en négatif, comme oneko.js)
// Pour courir, il y a 2 images par direction : on alterne entre les deux
const poses = {
  assis: [[-3, -3]],
  dort: [[-2, 0], [-2, -1]],
  N: [[-1, -2], [-1, -3]],
  NE: [[0, -2], [0, -3]],
  E: [[-3, 0], [-3, -1]],
  SE: [[-5, -1], [-5, -2]],
  S: [[-6, -3], [-7, -2]],
  SO: [[-5, -3], [-6, -1]],
  O: [[-4, -2], [-4, -3]],
  NO: [[-1, 0], [-1, -1]]
};

// La position du chat et celle de la souris
let chatX = 32;
let chatY = 32;
let cibleX = 0;
let cibleY = 0;
let image = 0;       // compte les images (pour alterner les 2 poses)
let repos = 0;       // depuis combien de temps le chat ne bouge plus

if (pasDeChat === false) {
  const chat = document.createElement("div");
  chat.className = "chat-souris";
  chat.setAttribute("aria-hidden", "true");
  document.body.appendChild(chat);

  // Je retiens où est la souris
  document.addEventListener("pointermove", (e) => {
    cibleX = e.clientX;
    cibleY = e.clientY;
  });

  // Montre une pose du chat (n = numéro de l'image)
  function montrer(nom, n) {
    const liste = poses[nom];
    const pose = liste[n % liste.length];
    chat.style.backgroundPosition = pose[0] * 32 + "px " + pose[1] * 32 + "px";
  }

  // Toutes les 100 millisecondes, le chat avance un peu
  setInterval(() => {
    image = image + 1;
    const dx = cibleX - chatX;
    const dy = cibleY - chatY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Assez près de la souris : il s'assoit, puis il s'endort
    if (distance < 48) {
      repos = repos + 1;
      if (repos > 40) {
        // une image toutes les 0,8 seconde : il respire doucement
        montrer("dort", Math.floor(image / 8));
      } else {
        montrer("assis", 0);
      }
      return;
    }
    repos = 0;

    // La direction : N (haut), S (bas), E (droite), O (gauche)
    let direction = "";
    if (dy / distance > 0.5) {
      direction = "S";
    } else if (dy / distance < -0.5) {
      direction = "N";
    }
    if (dx / distance > 0.5) {
      direction = direction + "E";
    } else if (dx / distance < -0.5) {
      direction = direction + "O";
    }
    montrer(direction, image);

    // Il avance de 10 px vers la souris
    chatX = chatX + (dx / distance) * 10;
    chatY = chatY + (dy / distance) * 10;
    chat.style.left = chatX - 16 + "px";
    chat.style.top = chatY - 16 + "px";
  }, 100);
}

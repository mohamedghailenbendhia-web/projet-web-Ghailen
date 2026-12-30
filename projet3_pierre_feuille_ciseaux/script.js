const choixPossibles = ["pierre", "feuille", "ciseaux"];
const SCORE_MAX = 5;
const mains = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌"
};

let scoreJoueur = 0;
let scoreOrdi = 0;
let egalites = 0;

const boutons = document.querySelectorAll(".choix button");
const spanJoueur = document.querySelector("#scoreJoueur");
const spanOrdi = document.querySelector("#scoreOrdi");
const mainJoueur = document.querySelector("#mainJoueur");
const mainOrdi = document.querySelector("#mainOrdi");
const details = document.querySelector("#details");
const resultat = document.querySelector("#resultat");
const historique = document.querySelector("#historique");
const vide = document.querySelector("#vide");
const nbManches = document.querySelector("#nbManches");
const nbGagnees = document.querySelector("#nbGagnees");
const nbPerdues = document.querySelector("#nbPerdues");
const nbEgalites = document.querySelector("#nbEgalites");
const rejouer = document.querySelector("#rejouer");

function choixOrdinateur() {
  const i = Math.floor(Math.random() * 3);
  return choixPossibles[i];
}

function trouverGagnant(joueur, ordi) {
  if (joueur === ordi) {
    return "egalite";
  }
  if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    return "gagne";
  }
  return "perdu";
}

function afficherResultat(texte, classe) {
  resultat.textContent = texte;
  resultat.className = classe;
  // relancer l'animation
  resultat.offsetWidth;
  resultat.classList.add("animation");
}

function afficherScores() {
  spanJoueur.textContent = scoreJoueur;
  spanOrdi.textContent = scoreOrdi;

  nbManches.textContent = scoreJoueur + scoreOrdi + egalites;
  nbGagnees.textContent = scoreJoueur;
  nbPerdues.textContent = scoreOrdi;
  nbEgalites.textContent = egalites;
}

function afficherMains(joueur, ordi) {
  mainJoueur.textContent = mains[joueur];
  mainOrdi.textContent = mains[ordi];
}

function activerBoutons(actif) {
  boutons.forEach(function (bouton) {
    bouton.disabled = !actif;
  });
}

function jouer(joueur) {
  const ordi = choixOrdinateur();
  const res = trouverGagnant(joueur, ordi);
  let texte = "Égalité";

  if (res === "gagne") {
    scoreJoueur++;
    texte = "Gagné !";
  } else if (res === "perdu") {
    scoreOrdi++;
    texte = "Perdu !";
  } else {
    egalites++;
  }

  afficherScores();
  afficherMains(joueur, ordi);
  details.textContent = `Vous : ${joueur} / Ordinateur : ${ordi}`;
  afficherResultat(texte, res);

  const li = document.createElement("li");
  li.textContent = `${joueur} contre ${ordi} : ${texte}`;
  historique.appendChild(li);
  vide.style.display = "none";

  // fin de la partie
  if (scoreJoueur === SCORE_MAX) {
    afficherResultat("Vous avez gagné la partie !", "gagne");
    activerBoutons(false);
  } else if (scoreOrdi === SCORE_MAX) {
    afficherResultat("L'ordinateur a gagné la partie !", "perdu");
    activerBoutons(false);
  }
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouer(bouton.dataset.choix);
  });
});

rejouer.addEventListener("click", function () {
  scoreJoueur = 0;
  scoreOrdi = 0;
  egalites = 0;
  afficherScores();
  afficherMains("pierre", "pierre");
  details.textContent = "Choisissez pierre, feuille ou ciseaux";
  resultat.textContent = "À vous de jouer";
  resultat.className = "";
  historique.innerHTML = "";
  vide.style.display = "block";
  activerBoutons(true);
});

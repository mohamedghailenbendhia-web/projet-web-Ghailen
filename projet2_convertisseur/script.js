// longueur : valeur de chaque unité en mètres
// masse : valeur de chaque unité en grammes
const unites = {
  longueur: {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    pouce: 0.0254,
    pied: 0.3048
  },
  masse: {
    mg: 0.001,
    g: 1,
    kg: 1000,
    tonne: 1000000,
    livre: 453.592
  },
  temperature: {
    "°C": null,
    "°F": null,
    K: null
  }
};

// textes affichés selon la catégorie
const infos = {
  longueur: {
    reperes: [
      "Une carte bancaire mesure environ 8,5 cm de large",
      "Une porte mesure environ 2 m de haut",
      "Un marathon fait 42,195 km",
      "Un écran de 15 pouces a une diagonale de 38,1 cm"
    ],
    methode: "On passe d'abord en mètres, puis dans l'unité d'arrivée. Exemple : 5 km = 5 × 1000 = 5000 m, puis 5000 / 0,01 = 500 000 cm."
  },
  masse: {
    reperes: [
      "Un oeuf pèse environ 60 g",
      "Une baguette pèse environ 250 g",
      "Un litre d'eau pèse environ 1 kg",
      "Une petite voiture pèse environ 1 tonne"
    ],
    methode: "On passe d'abord en grammes, puis dans l'unité d'arrivée. Exemple : 2 kg = 2 × 1000 = 2000 g, puis 2000 / 453,592 = 4,409 livres."
  },
  temperature: {
    reperes: [
      "L'eau gèle à 0 °C (32 °F)",
      "Le corps humain est à environ 37 °C (98,6 °F)",
      "L'eau bout à 100 °C (212 °F)",
      "Le zéro absolu est à -273,15 °C (0 K)"
    ],
    methode: "On passe d'abord en degrés Celsius. Ensuite °F = °C × 9 / 5 + 32 et K = °C + 273,15."
  }
};

const categorie = document.querySelector("#categorie");
const valeur = document.querySelector("#valeur");
const depart = document.querySelector("#depart");
const arrivee = document.querySelector("#arrivee");
const inverser = document.querySelector("#inverser");
const resultat = document.querySelector("#resultat");
const image = document.querySelector("#image");
const tableau = document.querySelector("#tableau");
const reperes = document.querySelector("#reperes");
const methode = document.querySelector("#methode");
const lienFormules = document.querySelector("#lienFormules");

function remplirListes() {
  const noms = Object.keys(unites[categorie.value]);
  depart.innerHTML = "";
  arrivee.innerHTML = "";

  for (const nom of noms) {
    depart.innerHTML += `<option value="${nom}">${nom}</option>`;
    arrivee.innerHTML += `<option value="${nom}">${nom}</option>`;
  }
  arrivee.value = noms[1];
}

function afficherInfos() {
  const info = infos[categorie.value];
  image.src = `images/${categorie.value}.svg`;
  methode.textContent = info.methode;
  lienFormules.setAttribute("href", `formules.html#${categorie.value}`);
  reperes.innerHTML = "";

  for (const texte of info.reperes) {
    const li = document.createElement("li");
    li.textContent = texte;
    reperes.appendChild(li);
  }
}

function convertirTemperature(x, de, vers) {
  // on passe d'abord en Celsius
  let c = x;
  if (de === "°F") {
    c = (x - 32) * 5 / 9;
  } else if (de === "K") {
    c = x - 273.15;
  }

  if (vers === "°F") {
    return c * 9 / 5 + 32;
  } else if (vers === "K") {
    return c + 273.15;
  }
  return c;
}

function calculer(x, de, vers) {
  if (categorie.value === "temperature") {
    return convertirTemperature(x, de, vers);
  }
  const liste = unites[categorie.value];
  return x * liste[de] / liste[vers];
}

function arrondir(x) {
  // pour les petits nombres on garde plus de chiffres
  if (Math.abs(x) < 1) {
    return Number(x.toPrecision(4));
  }
  return Number(x.toFixed(3));
}

function afficher(nombre) {
  return nombre.toLocaleString("fr-FR", { maximumFractionDigits: 12 });
}

// affiche la valeur dans toutes les unités de la catégorie
function remplirTableau(x) {
  tableau.innerHTML = "";

  for (const nom of Object.keys(unites[categorie.value])) {
    const ligne = document.createElement("tr");
    const res = afficher(arrondir(calculer(x, depart.value, nom)));
    ligne.innerHTML = `<td>${nom}</td><td>${res}</td>`;
    if (nom === arrivee.value) {
      ligne.classList.add("actif");
    }
    tableau.appendChild(ligne);
  }
}

function afficherErreur(texte) {
  tableau.innerHTML = `<tr><td colspan="2">Saisissez une valeur correcte</td></tr>`;
  resultat.textContent = texte;
  resultat.classList.add("erreur");
}

function convertir() {
  const texte = valeur.value.trim().replace(",", ".");
  const x = Number(texte);

  if (texte === "") {
    afficherErreur("Veuillez saisir une valeur.");
    return;
  }
  if (!Number.isFinite(x)) {
    afficherErreur("La valeur doit être un nombre.");
    return;
  }
  if (x < 0 && categorie.value !== "temperature") {
    afficherErreur("La valeur doit être positive.");
    return;
  }

  const res = calculer(x, depart.value, arrivee.value);

  resultat.classList.remove("erreur");
  resultat.textContent = `${afficher(x)} ${depart.value} = ${afficher(arrondir(res))} ${arrivee.value}`;
  remplirTableau(x);
}

categorie.addEventListener("change", function () {
  remplirListes();
  afficherInfos();
  convertir();
});

valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);

inverser.addEventListener("click", function () {
  const temp = depart.value;
  depart.value = arrivee.value;
  arrivee.value = temp;
  convertir();
});

remplirListes();
afficherInfos();
convertir();

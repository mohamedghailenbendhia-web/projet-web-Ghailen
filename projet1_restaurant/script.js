// formulaire de réservation
const formulaire = document.querySelector("#formulaire");
const nom = document.querySelector("#nom");
const date = document.querySelector("#date");
const personnes = document.querySelector("#personnes");
const erreurNom = document.querySelector("#erreurNom");
const erreurDate = document.querySelector("#erreurDate");
const erreurPersonnes = document.querySelector("#erreurPersonnes");
const message = document.querySelector("#message");

// date du jour au format aaaa-mm-jj
function dateAujourdhui() {
  const d = new Date();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mois}-${jour}`;
}

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  let valide = true;
  erreurNom.textContent = "";
  erreurDate.textContent = "";
  erreurPersonnes.textContent = "";
  message.textContent = "";

  if (nom.value.trim().length < 3) {
    erreurNom.textContent = "Le nom doit contenir au moins 3 caractères.";
    valide = false;
  }

  if (date.value === "") {
    erreurDate.textContent = "Veuillez choisir une date.";
    valide = false;
  } else if (date.value < dateAujourdhui()) {
    erreurDate.textContent = "La date est déjà passée.";
    valide = false;
  } else if (new Date(date.value).getDay() === 1) {
    erreurDate.textContent = "Le restaurant est fermé le lundi.";
    valide = false;
  }

  const nb = Number(personnes.value);
  if (!Number.isInteger(nb) || nb < 1 || nb > 10) {
    erreurPersonnes.textContent = "Entrez un nombre entre 1 et 10.";
    valide = false;
  }

  if (valide) {
    const dateTexte = new Date(date.value).toLocaleDateString("fr-FR");
    message.textContent = `Merci ${nom.value.trim()}, votre table pour ${nb} personne(s) est réservée le ${dateTexte}.`;
    formulaire.reset();
  }
});

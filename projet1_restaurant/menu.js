// menu hamburger
const btnMenu = document.querySelector("#btnMenu");
const menu = document.querySelector("#menu");
const liens = document.querySelectorAll("#menu a");

btnMenu.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

// fermer le menu quand on clique sur un lien
liens.forEach(function (lien) {
  lien.addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
});

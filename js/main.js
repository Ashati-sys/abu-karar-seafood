// =========================================================
// main.js - used on every page
// 1) Opens and closes the menu on small screens
// 2) Writes the current year in the footer
// =========================================================

// Get the menu button and the navigation from the page (DOM)
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// When the button is clicked, add or remove the "open" class
menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open"); // true if the menu is now open

  // Tell screen readers if the menu is open or closed
  menuToggle.setAttribute("aria-expanded", isOpen);
  // t() comes from i18n.js and gives the text in the chosen language
  menuToggle.setAttribute("aria-label", isOpen ? t("closeMenu") : t("openMenu"));
});

// When the language changes, update the menu button label too
function updateMenuLabel() {
  const isOpen = mainNav.classList.contains("open");
  menuToggle.setAttribute("aria-label", isOpen ? t("closeMenu") : t("openMenu"));
}
document.addEventListener("site:langchange", updateMenuLabel);
updateMenuLabel();

// Put the current year in the footer, e.g. 2026
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

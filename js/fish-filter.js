// =========================================================
// fish-filter.js - used on fish.html only
// Shows only the fish cards of the category the user chooses
// =========================================================

const filterButtons = document.querySelectorAll(".filter-btn");
const fishCards = document.querySelectorAll(".fish-card");
const resultCount = document.getElementById("resultCount");

// Add a click event to every filter button
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // The category of the clicked button: "all", "sea", "river" or "shellfish"
    const category = button.dataset.filter;

    // 1) Remove the active style from all buttons, then add it to the clicked one
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // 2) Show or hide each card
    fishCards.forEach(function (card) {
      if (category === "all" || card.dataset.category === category) {
        card.hidden = false; // show the card
      } else {
        card.hidden = true;  // hide the card
      }
    });

    // 3) Update the text that shows how many fish are visible
    updateResultCount();
  });
});

// Writes "Showing X types of fish" in the chosen language
// t() comes from i18n.js
function updateResultCount() {
  let shownCards = 0;
  fishCards.forEach(function (card) {
    if (!card.hidden) shownCards++;
  });
  resultCount.textContent = t("showingFish", { n: shownCards });
}

// Update the text when the page loads and when the language changes
document.addEventListener("site:langchange", updateResultCount);
updateResultCount();

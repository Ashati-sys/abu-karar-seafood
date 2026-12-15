// =========================================================
// contact-form.js - used on contact.html only
// Checks the form fields before the message is sent
// =========================================================

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("formSuccess");

// Shows an error under a field and gives the field a red border
// messageKey is the name of the message in i18n.js, e.g. "errorName"
function showError(fieldId, messageKey) {
  const errorText = document.getElementById(fieldId + "Error");
  document.getElementById(fieldId).classList.add("invalid");
  errorText.dataset.messageKey = messageKey; // remembered for a language change
  errorText.textContent = t(messageKey);     // t() comes from i18n.js
}

// Removes the error from a field
function clearError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
  const errorText = document.getElementById(fieldId + "Error");
  delete errorText.dataset.messageKey;
  errorText.textContent = "";
}

// Runs when the user clicks "Send Message"
contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Read the values and remove extra spaces at the start and end
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // A simple pattern for an email: text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;
  successMessage.textContent = "";
  delete successMessage.dataset.name;

  // Check the name
  if (name.length < 3) {
    showError("name", "errorName");
    isValid = false;
  } else {
    clearError("name");
  }

  // Check the email
  if (!emailPattern.test(email)) {
    showError("email", "errorEmail");
    isValid = false;
  } else {
    clearError("email");
  }

  // Check the subject
  if (subject.length < 3) {
    showError("subject", "errorSubject");
    isValid = false;
  } else {
    clearError("subject");
  }

  // Check the message
  if (message.length < 10) {
    showError("message", "errorMessage");
    isValid = false;
  } else {
    clearError("message");
  }

  // If everything is correct, show a thank-you message and empty the form
  if (isValid) {
    successMessage.dataset.name = name;
    successMessage.textContent = t("thanks", { name: name });
    contactForm.reset();
  }
});

// When the language changes, show the visible messages in the new language
document.addEventListener("site:langchange", function () {
  document.querySelectorAll(".error-message").forEach(function (errorText) {
    if (errorText.dataset.messageKey) {
      errorText.textContent = t(errorText.dataset.messageKey);
    }
  });
  if (successMessage.dataset.name) {
    successMessage.textContent = t("thanks", { name: successMessage.dataset.name });
  }
});

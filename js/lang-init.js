// =========================================================
// lang-init.js - loaded in the <head> of every page
// Sets the page language and direction (RTL/LTR) before the
// page is drawn, so the layout does not jump when it loads.
// The texts themselves are translated later by i18n.js.
// =========================================================

(function () {
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("siteLang") === "ar" ? "ar" : "en";
  } catch (error) {
    // localStorage can be blocked (e.g. private mode): keep English
  }
  document.documentElement.lang = savedLang;
  document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
})();

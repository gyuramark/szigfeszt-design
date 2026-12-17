/* Legal pages: language blocks + light chrome helpers */
(function () {
  "use strict";

  var LANGS = ["hu", "sk", "en"];

  function currentLang() {
    try {
      var stored = localStorage.getItem("szig-lang");
      if (stored && LANGS.indexOf(stored) !== -1) return stored;
    } catch (e) { /* private */ }
    var html = (document.documentElement.lang || "hu").slice(0, 2);
    return LANGS.indexOf(html) !== -1 ? html : "hu";
  }

  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "hu";
    document.documentElement.lang = lang;
    try { localStorage.setItem("szig-lang", lang); } catch (e) { /* private */ }

    document.querySelectorAll("[data-legal-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-legal-lang") !== lang;
    });

    document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    var titles = {
      hu: document.querySelector('[data-legal-lang="hu"] [data-legal-title]'),
      sk: document.querySelector('[data-legal-lang="sk"] [data-legal-title]'),
      en: document.querySelector('[data-legal-lang="en"] [data-legal-title]')
    };
    var t = titles[lang];
    if (t && t.textContent) document.title = t.textContent.trim() + " · SZIG Feszt";
  }

  document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(currentLang());
})();

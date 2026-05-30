(function () {
  "use strict";

  // ── Theme ──────────────────────────────────────────────────
  var THEME_KEY = "unilab_theme_v1";

  function getPreferredTheme() {
    var stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
  }

  // Apply theme immediately (called from inline script in <head> too)
  applyTheme(getPreferredTheme());

  // ── Language ───────────────────────────────────────────────
  var LANG_KEY = "unilab_lang_v1";

  function getLang() {
    // Hash takes priority
    var hash = location.hash;
    if (hash.indexOf("#zh") === 0) return "zh";
    if (hash.indexOf("#en") === 0) return "en";
    // Then localStorage
    var stored = localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "zh") return stored;
    // Then browser language
    var nav = navigator.language || "";
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function applyLang(lang) {
    var en = document.getElementById("article-en");
    var zh = document.getElementById("article-zh");
    var btnEn = document.getElementById("lang-en");
    var btnZh = document.getElementById("lang-zh");
    if (!en || !zh) return;

    if (lang === "zh") {
      en.hidden = true;
      zh.hidden = false;
      document.documentElement.lang = "zh-CN";
      document.title = "UniLab: 面向机器人强化学习的异构训练架构";
      if (btnEn) btnEn.classList.remove("active");
      if (btnZh) btnZh.classList.add("active");
    } else {
      en.hidden = false;
      zh.hidden = true;
      document.documentElement.lang = "en";
      document.title =
        "UniLab: A Heterogeneous Architecture for Robot RL Beyond GPU-Dominant Paradigms";
      if (btnEn) btnEn.classList.add("active");
      if (btnZh) btnZh.classList.remove("active");
    }
    localStorage.setItem(LANG_KEY, lang);
  }

  // ── Init on DOM ready ──────────────────────────────────────
  document.addEventListener("DOMContentLoaded", function () {
    // Theme toggle
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next =
          document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    // Respond to system theme changes
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", function (e) {
        if (!localStorage.getItem(THEME_KEY)) {
          applyTheme(e.matches ? "dark" : "light");
        }
      });

    // Language buttons
    var btnEn = document.getElementById("lang-en");
    var btnZh = document.getElementById("lang-zh");
    if (btnEn) {
      btnEn.addEventListener("click", function () {
        applyLang("en");
        // Update hash to maintain context
        var hash = location.hash;
        if (hash.indexOf("#zh-") === 0) {
          location.hash = hash.replace("#zh-", "#en-");
        } else {
          location.hash = "#en";
        }
      });
    }
    if (btnZh) {
      btnZh.addEventListener("click", function () {
        applyLang("zh");
        var hash = location.hash;
        if (hash.indexOf("#en-") === 0) {
          location.hash = hash.replace("#en-", "#zh-");
        } else {
          location.hash = "#zh";
        }
      });
    }

    // Apply initial language
    applyLang(getLang());

    // Hash change listener
    window.addEventListener("hashchange", function () {
      var lang = getLang();
      applyLang(lang);
    });
  });
})();

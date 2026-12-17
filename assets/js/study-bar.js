/* ==========================================================================
   Prototype Study Switcher (Zero-dependency review helper)
   Lets Craig compare Sorts Mill Goudy vs. iA Writer Quattro, paragraph indentation,
   and occasional handwritten marginalia across all three publications.
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var pub = root.getAttribute("data-pub") || "overview";
  var page = root.getAttribute("data-page") || "home";

  var STORAGE_TYPE = "cw_study_type_" + pub;
  var STORAGE_PARA = "cw_study_para_" + pub;
  var STORAGE_MARG = "cw_study_marginalia";
  var STORAGE_THEME = "cw_study_theme_" + pub;
  var STORAGE_HIDE = "cw_study_hidden";

  function getSaved(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setSaved(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  var currentType = getSaved(STORAGE_TYPE, "default");
  if (currentType === "plex-goudy") currentType = "sans-goudy";
  if (currentType === "plex-quattro") currentType = "sans-quattro";
  if (pub === "almanack" && currentType === "sans-goudy") currentType = "default";
  if (pub === "craigwalker-org" && currentType === "sans-quattro") currentType = "default";
  var currentPara = getSaved(STORAGE_PARA, "default");
  var currentMarg = getSaved(STORAGE_MARG, "on");
  var currentTheme = getSaved(STORAGE_THEME, "light");
  var savedHide = getSaved(STORAGE_HIDE, "");
  var isHidden = savedHide ? savedHide === "true" : window.innerWidth <= 720;

  function applyState() {
    root.setAttribute("data-type-mode", currentType);
    root.setAttribute("data-para-mode", currentPara);
    root.setAttribute("data-marginalia", currentMarg);
    if (pub === "craig-walker" || pub === "chicago-journal" || pub === "craigwalker-org") {
      root.setAttribute("data-theme", currentTheme);
    }
    if (isHidden) {
      root.setAttribute("data-study-hidden", "true");
    } else {
      root.removeAttribute("data-study-hidden");
    }
  }

  applyState();

  document.addEventListener("DOMContentLoaded", function () {
    if (pub === "overview") return;

    var pageMap = {
      home: "index.html",
      archive: "archive.html",
      article: "article.html"
    };
    var targetFile = pageMap[page] || "index.html";

    var bar = document.createElement("aside");
    bar.className = "study-bar";
    bar.setAttribute("aria-label", "Design Study Controls");
    if (isHidden) bar.hidden = true;

    bar.innerHTML =
      '<div class="study-bar__group">' +
        '<span class="study-bar__label">Study:</span>' +
        '<a class="study-bar__link" href="../index.html">Folio</a>' +
        '<a class="study-bar__link" href="../craigwalker-org/' + targetFile + '"' + (pub === "craigwalker-org" ? ' aria-current="true"' : "") + '>craigwalker.org</a>' +
        '<a class="study-bar__link" href="../craig-walker/' + targetFile + '"' + (pub === "craig-walker" ? ' aria-current="true"' : "") + '>Craig Walker</a>' +
        '<a class="study-bar__link" href="../chicago-journal/' + targetFile + '"' + (pub === "chicago-journal" ? ' aria-current="true"' : "") + '>Chicago Journal</a>' +
        '<a class="study-bar__link" href="../almanack/' + targetFile + '"' + (pub === "almanack" ? ' aria-current="true"' : "") + '>Almanack</a>' +
      '</div>' +
      '<div class="study-bar__group" role="group" aria-label="Typography comparison">' +
        '<span class="study-bar__label">Type:</span>' +
        '<button type="button" class="study-bar__btn" data-set-type="default">Study Default</button>' +
        '<button type="button" class="study-bar__btn" data-set-type="goudy">All Sorts Mill Goudy</button>' +
        '<button type="button" class="study-bar__btn" data-set-type="quattro">All iA Writer Quattro</button>' +
        '<button type="button" class="study-bar__btn" data-set-type="' + (pub === "almanack" ? "sans-quattro" : "sans-goudy") + '">' +
          (pub === "almanack" ? "Source Sans + Quattro" : "Source Sans + Goudy") +
        '</button>' +
      '</div>' +
      '<div class="study-bar__group" role="group" aria-label="Paragraph and margin options">' +
        '<span class="study-bar__label">Paragraphs:</span>' +
        '<button type="button" class="study-bar__btn" data-set-para="default">Default</button>' +
        '<button type="button" class="study-bar__btn" data-set-para="indent">Book Indent</button>' +
        '<button type="button" class="study-bar__btn" data-set-para="spaced">Spaced</button>' +
        (pub === "craig-walker" || pub === "chicago-journal" || pub === "craigwalker-org"
          ? '<button type="button" class="study-bar__btn" data-toggle-theme="1">Dark Mode</button>'
          : '') +
        (document.querySelector(".marginalia-note")
          ? '<button type="button" class="study-bar__btn" data-toggle-marg="1">Marginalia</button>'
          : '') +
        '<button type="button" class="study-bar__btn study-bar__close" data-hide-bar="1" title="Hide study bar (press T to reopen)">Hide ×</button>' +
      '</div>';

    var pill = document.createElement("button");
    pill.type = "button";
    pill.className = "study-pill";
    pill.textContent = "Aa · Study Controls";
    pill.hidden = !isHidden;

    document.body.appendChild(bar);
    document.body.appendChild(pill);

    function syncButtons() {
      var typeBtns = bar.querySelectorAll("[data-set-type]");
      for (var i = 0; i < typeBtns.length; i++) {
        var val = typeBtns[i].getAttribute("data-set-type");
        typeBtns[i].setAttribute("aria-pressed", val === currentType ? "true" : "false");
      }
      var paraBtns = bar.querySelectorAll("[data-set-para]");
      for (var j = 0; j < paraBtns.length; j++) {
        var pval = paraBtns[j].getAttribute("data-set-para");
        paraBtns[j].setAttribute("aria-pressed", pval === currentPara ? "true" : "false");
      }
      var themeBtn = bar.querySelector("[data-toggle-theme]");
      if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", currentTheme === "dark" ? "true" : "false");
      }
      var margBtn = bar.querySelector("[data-toggle-marg]");
      if (margBtn) {
        margBtn.setAttribute("aria-pressed", currentMarg === "on" ? "true" : "false");
      }
      bar.hidden = isHidden;
      pill.hidden = !isHidden;
    }

    syncButtons();

    bar.addEventListener("click", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.hasAttribute("data-set-type")) {
        currentType = t.getAttribute("data-set-type");
        setSaved(STORAGE_TYPE, currentType);
        applyState();
        syncButtons();
      } else if (t.hasAttribute("data-set-para")) {
        currentPara = t.getAttribute("data-set-para");
        setSaved(STORAGE_PARA, currentPara);
        applyState();
        syncButtons();
      } else if (t.hasAttribute("data-toggle-theme")) {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        setSaved(STORAGE_THEME, currentTheme);
        applyState();
        syncButtons();
      } else if (t.hasAttribute("data-toggle-marg")) {
        currentMarg = currentMarg === "on" ? "off" : "on";
        setSaved(STORAGE_MARG, currentMarg);
        applyState();
        syncButtons();
      } else if (t.hasAttribute("data-hide-bar")) {
        isHidden = true;
        setSaved(STORAGE_HIDE, "true");
        applyState();
        syncButtons();
      }
    });

    pill.addEventListener("click", function () {
      isHidden = false;
      setSaved(STORAGE_HIDE, "false");
      applyState();
      syncButtons();
    });

    document.addEventListener("keydown", function (e) {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "Escape" && !isHidden) {
        isHidden = true;
        setSaved(STORAGE_HIDE, "true");
        applyState();
        syncButtons();
      } else if ((e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey && !e.altKey) {
        isHidden = !isHidden;
        setSaved(STORAGE_HIDE, isHidden ? "true" : "false");
        applyState();
        syncButtons();
      }
    });
  });

  /* Minimal client-side archive filter & gentle demo confirmation on subscribe forms */
  document.addEventListener("DOMContentLoaded", function () {
    var searchInput = document.querySelector("[data-archive-search]");
    var filterBtns = document.querySelectorAll("[data-archive-filter]");
    var activeCat = "all";

    function filterArchive() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var rows = document.querySelectorAll("[data-archive-item]");
      var groups = document.querySelectorAll("[data-archive-group]");

      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var cat = (row.getAttribute("data-cat") || "").toLowerCase();
        var txt = row.textContent.toLowerCase();
        var matchCat = activeCat === "all" || cat.indexOf(activeCat) !== -1;
        var matchQ = !q || txt.indexOf(q) !== -1;
        row.hidden = !(matchCat && matchQ);
      }

      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        var visibleInGroup = grp.querySelectorAll("[data-archive-item]:not([hidden])").length;
        grp.hidden = visibleInGroup === 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", filterArchive);
    }

    for (var b = 0; b < filterBtns.length; b++) {
      filterBtns[b].addEventListener("click", function () {
        activeCat = this.getAttribute("data-archive-filter") || "all";
        for (var k = 0; k < filterBtns.length; k++) {
          filterBtns[k].setAttribute("aria-pressed", filterBtns[k] === this ? "true" : "false");
        }
        filterArchive();
      });
    }

    var forms = document.querySelectorAll("form[data-correspondence-form]");
    for (var f = 0; f < forms.length; f++) {
      forms[f].addEventListener("submit", function (e) {
        e.preventDefault();
        var emailEl = this.querySelector('input[type="email"]');
        var checked = this.querySelectorAll('input[type="checkbox"]:checked');
        var hasCheckboxes = this.querySelectorAll('input[type="checkbox"]').length > 0;
        var pubs = [];
        for (var c = 0; c < checked.length; c++) {
          pubs.push(checked[c].value);
        }
        var note = this.querySelector("[data-form-feedback]");
        if (note) {
          if (hasCheckboxes && !pubs.length) {
            note.textContent = "Please select at least one publication to receive.";
          } else if (!hasCheckboxes) {
            note.textContent =
              "Prototype preview: " +
              (emailEl && emailEl.value ? emailEl.value : "reader") +
              " recorded for craigwalker.org correspondence.";
          } else {
            note.textContent =
              "Prototype preview: " +
              (emailEl && emailEl.value ? emailEl.value : "reader") +
              " recorded in unified subscriber ledger for " +
              pubs.join(", ") +
              ".";
          }
          note.hidden = false;
        }
      });
    }
  });
})();

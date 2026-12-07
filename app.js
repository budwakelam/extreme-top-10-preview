// Extreme Top 10 — search + global compare (vanilla JS, no dependencies).
// Compare: up to 3 models total, across any categories. Search: model names
// across all categories, from window.EXTREME_DATA (data.js).
(function () {
  "use strict";

  var DATA = window.EXTREME_DATA || { categories: [] };
  var MAX_COMPARE = 3;
  var selected = []; // keys "slug:rank"

  var tray = document.getElementById("compare-tray");
  var trayText = document.getElementById("tray-text");
  var trayView = document.getElementById("tray-view");
  var trayClear = document.getElementById("tray-clear");
  var compareSection = document.getElementById("compare-view");
  var compareWrap = document.getElementById("compare-table-wrap");
  var searchToggle = document.getElementById("search-toggle");
  var searchPanel = document.getElementById("search-panel");
  var searchInput = document.getElementById("global-search");
  var searchResults = document.getElementById("search-results");

  function key(cat, rank) { return cat + ":" + rank; }

  function findEntry(k) {
    var parts = k.split(":");
    for (var i = 0; i < DATA.categories.length; i++) {
      var c = DATA.categories[i];
      if (c.slug !== parts[0]) continue;
      for (var j = 0; j < c.entries.length; j++) {
        if (String(c.entries[j].rank) === parts[1]) return { cat: c, entry: c.entries[j] };
      }
    }
    return null;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  // Research text carries **bold** markers; render them, nothing else.
  function fmt(s) {
    return escapeHtml(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function plain(s) { return String(s).replace(/\*\*/g, ""); }

  function sourceLine(cat) {
    if (cat.editorial) return "Editorial picks — " + plain(cat.intro || "");
    return plain(cat.primary || "") + (cat.cross ? " Cross-check: " + plain(cat.cross) : "");
  }

  /* ---------- compare ---------- */
  function boxFor(k) {
    var parts = k.split(":");
    return document.querySelector('input[type="checkbox"][data-cat="' + parts[0] + '"][data-rank="' + parts[1] + '"]');
  }

  function renderCompare() {
    if (selected.length === 0) {
      compareSection.hidden = true;
      compareWrap.innerHTML = "";
      return;
    }
    var items = selected.map(findEntry).filter(Boolean);
    var head = items.map(function (it) {
      return '<th><a href="' + escapeHtml(it.entry.url) + '" target="_blank" rel="noopener">' +
        escapeHtml(it.entry.model) + '</a></th>';
    }).join("");
    function row(label, cells) {
      return "<tr><th scope=\"row\">" + label + "</th>" + cells.join("") + "</tr>";
    }
    compareWrap.innerHTML =
      '<div class="compare-table-wrap"><table class="compare-table"><thead><tr><th></th>' + head + '</tr></thead><tbody>' +
      row("Category", items.map(function (it) { return "<td>" + escapeHtml(it.cat.name) + " · #" + it.entry.rank + "</td>"; })) +
      row("Maker", items.map(function (it) { return "<td>" + escapeHtml(it.entry.maker) + "</td>"; })) +
      row("Headline score", items.map(function (it) { return '<td><span class="score">' + escapeHtml(it.entry.score) + "</span></td>"; })) +
      row("Why it ranks here", items.map(function (it) { return "<td>" + fmt(it.entry.why) + "</td>"; })) +
      row("Source", items.map(function (it) { return "<td>" + escapeHtml(sourceLine(it.cat)) + "</td>"; })) +
      row("Link", items.map(function (it) { return '<td><a href="' + escapeHtml(it.entry.url) + '" target="_blank" rel="noopener">Official page ↗</a></td>'; })) +
      "</tbody></table></div>" +
      (items.length === 1 ? '<p class="compare-hint">Add up to 2 more models for a side-by-side view.</p>' : "");
    compareSection.hidden = false;
  }

  function updateTray(message) {
    if (message) {
      trayText.textContent = message;
      tray.hidden = false;
      return;
    }
    if (selected.length === 0) { tray.hidden = true; return; }
    var names = selected.map(function (k) { var f = findEntry(k); return f ? f.entry.model : k; }).join(", ");
    trayText.textContent = selected.length + " selected: " + names +
      (selected.length < 2 ? " — pick one more to compare" : " — ready to compare");
    tray.hidden = false;
  }

  document.addEventListener("change", function (e) {
    var box = e.target.closest ? e.target.closest('input[type="checkbox"][data-cat]') : null;
    if (!box) return;
    var k = key(box.getAttribute("data-cat"), box.getAttribute("data-rank"));
    if (box.checked) {
      if (selected.length >= MAX_COMPARE) {
        box.checked = false;
        updateTray("Compare is limited to 3 models — remove one before adding another.");
        return;
      }
      if (selected.indexOf(k) === -1) selected.push(k);
    } else {
      selected = selected.filter(function (x) { return x !== k; });
    }
    renderCompare();
    updateTray();
  });

  trayView.addEventListener("click", function () {
    if (selected.length === 0) return;
    renderCompare();
    compareSection.scrollIntoView({ behavior: "smooth" });
  });
  trayClear.addEventListener("click", function () {
    selected.slice().forEach(function (k) { var b = boxFor(k); if (b) b.checked = false; });
    selected = [];
    renderCompare();
    updateTray();
  });

  /* ---------- search ---------- */
  function setSearch(open) {
    searchPanel.hidden = !open;
    searchToggle.setAttribute("aria-expanded", String(open));
    if (open) searchInput.focus();
  }
  searchToggle.addEventListener("click", function () { setSearch(searchPanel.hidden); });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setSearch(false); searchToggle.focus(); }
  });
  searchInput.addEventListener("input", function () {
    var q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) { searchResults.hidden = true; searchResults.innerHTML = ""; return; }
    var hits = [];
    DATA.categories.forEach(function (c) {
      c.entries.forEach(function (en) {
        if ((en.model + " " + en.maker).toLowerCase().indexOf(q) !== -1) {
          hits.push({ cat: c, entry: en });
        }
      });
    });
    if (hits.length === 0) {
      searchResults.innerHTML = '<p class="empty-state">No models match “' + escapeHtml(searchInput.value.trim()) + '”.</p>';
    } else {
      searchResults.innerHTML = '<ul class="result-list">' + hits.map(function (h) {
        return '<li><a href="#' + h.cat.slug + '" data-jump="' + h.cat.slug + ":" + h.entry.rank + '">' +
          escapeHtml(h.entry.model) + '</a><span class="result-meta"> #' + h.entry.rank + " in " +
          escapeHtml(h.cat.name) + " · " + escapeHtml(h.entry.maker) + " · " + escapeHtml(h.entry.score) + "</span></li>";
      }).join("") + "</ul>";
    }
    searchResults.hidden = false;
  });
  searchResults.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-jump]") : null;
    if (!a) return;
    setSearch(false);
    var parts = a.getAttribute("data-jump").split(":");
    setTimeout(function () {
      var box = document.querySelector('input[type="checkbox"][data-cat="' + parts[0] + '"][data-rank="' + parts[1] + '"]');
      var tr = box && box.closest("tr");
      if (tr) { tr.classList.remove("flash"); void tr.offsetWidth; tr.classList.add("flash"); }
    }, 450);
  });
})();

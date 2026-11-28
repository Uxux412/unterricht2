// Sozialversicherungs-Quest – Hilfen für zweijährige Ausbildungsberufe (übernommen aus brdquest-2j/texte.js):
// ein Satz pro Zeile in den Infokarten und Vorlese-Knöpfe 🔊.
window.TEXTE = function (C) {
  Object.keys(C).forEach(function (k) {
    C[k].infoCards.forEach(function (card) {
      // Ein Satz pro Zeile (nicht im Wortspeicher)
      if (card.heading.indexOf("Wichtige Wörter") < 0) {
        card.text = card.text.replace(/([.?!]) (?=(<strong>)?[A-ZÄÖÜ])/g, "$1<br>");
      }
    });
  });
};

// ================= 🔊 Vorlesen (Sprachausgabe des Browsers, Deutsch) =================
(function () {
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return;
  var css = document.createElement("style");
  css.textContent = ".vl{float:right;margin:0 0 4px 8px;min-width:44px;min-height:40px;font-size:20px;background:#dec99a;border:2px solid #8a6236;border-radius:8px;cursor:pointer;line-height:1}" +
    ".vl.alle{float:none;display:block;width:100%;margin:6px 0 0;font-size:15px;font-weight:bold;font-family:Georgia,serif}";
  document.head.appendChild(css);
  function sprich(text) {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/[←-⯿️]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]/g, " ").replace(/🔊/g, ""));
    u.lang = "de-DE"; u.rate = 0.85;
    var v = window.speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); })[0];
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  }
  function knopf(text, cls) {
    var b = document.createElement("button"); b.type = "button"; b.className = "vl" + (cls ? " " + cls : "");
    b.textContent = text; b.setAttribute("aria-label", "Vorlesen"); return b;
  }
  function ausstatten(board) {
    board.querySelectorAll(".infoCard:not([data-vl])").forEach(function (el) {
      el.setAttribute("data-vl", "1");
      var b = knopf("🔊");
      b.addEventListener("click", function (e) { e.stopPropagation(); sprich(el.innerText); });
      el.insertBefore(b, el.firstChild);
    });
    board.querySelectorAll(".row:not([data-vl])").forEach(function (row) {
      row.setAttribute("data-vl", "1");
      var lab = row.querySelector("label"); if (!lab) return;
      var b = knopf("🔊");
      b.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); sprich(lab.innerText); });
      row.insertBefore(b, lab);
    });
    var note = board.querySelector(".sheetNote:not([data-vl])");
    var sel = board.querySelector("select");
    if (note && sel) {
      note.setAttribute("data-vl", "1");
      var b = knopf("🔊 Alle Antworten vorlesen", "alle");
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var opts = [].slice.call(sel.options).filter(function (o) { return o.value; }).map(function (o, i) { return "Antwort " + (i + 1) + ": " + o.textContent + "."; });
        sprich(opts.join(" "));
      });
      note.appendChild(b);
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    var board = document.getElementById("board"); if (!board) return;
    new MutationObserver(function () { ausstatten(board); }).observe(board, { childList: true, subtree: true });
  });
})();

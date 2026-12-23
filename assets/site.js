/* Baut alle Übersichtsseiten aus data/inhalte.js: Startseite (vier Türen), Fachseiten
   (nach Themen), Sammelseiten, Suche und QR-Fenster.
   Wird auch von https://uxux412.github.io/spiele/ geladen: Seite.spiele('/unterricht2/'). */
(function () {
  const D = window.INHALTE;

  // Weg von der geöffneten Seite zum Hauptordner: '' (Startseite), '../' (Fachseite)
  let wurzel = '';

  // Was auf der Sammelseite „Alle Spiele“ steht: Feld „art“ -> Zwischenüberschrift
  const SPIELARTEN = { 'Lernspiel': 'Lernspiele', 'Escape Room': 'Escape Rooms', 'Quiz': 'Quizze' };

  const ICONS = {
    buch: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7"/>',
    saeule: '<path d="M3 21h18"/><path d="M4 7h16"/><path d="M12 3 4 7"/><path d="m12 3 8 4"/><path d="M6 7v11"/><path d="M10 7v11"/><path d="M14 7v11"/><path d="M18 7v11"/><path d="M4 18h16"/>',
    kerze: '<path d="M9 10h6v11H9z"/><path d="M12 7c-1.5-1.5-1-3 0-4 1 1 1.5 2.5 0 4z"/><path d="M12 7v3"/>',
    waage: '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0z"/><path d="m19 7-3 6a3 3 0 0 0 6 0z"/>',
    ordner: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    lupe: '<circle cx="11" cy="11" r="7"/><path d="m16.2 16.2 4.8 4.8"/>'
  };

  function icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.ordner}</svg>`;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const el = id => document.getElementById(id);


  /* ---------- Inhalte nachschlagen ---------- */

  const themaVon = m => D.bereiche.find(b => b.id === m.bereich) || {};
  const fachVon = m => D.faecher.find(f => f.id === themaVon(m).fach) || {};
  const istGeplant = m => m.status === 'geplant';
  const istFremd = m => /^https?:/.test(m.pfad);   // liegt in einem anderen Repo
  const materialienZu = thema => D.materialien.filter(m => m.bereich === thema.id);

  // Nur Themen, in denen schon etwas liegt
  const themenZu = fach => D.bereiche.filter(b => b.fach === fach.id && materialienZu(b).length);

  // Ein Tippfehler bei „bereich“ fiele sonst nicht auf: Das Material würde einfach fehlen.
  D.materialien.filter(m => !fachVon(m).id).forEach(m =>
    console.error(`data/inhalte.js: „${m.id}“ hat kein gültiges Thema (bereich: ${m.bereich}) und fehlt deshalb auf den Fachseiten.`));


  /* ---------- Bausteine ---------- */

  // offen: id des geöffneten Fachs. Auf der Startseite gibt es keine Navigation, dort sind es die Türen.
  function kopf(offen, istStart) {
    const punkt = (pfad, name, hier) =>
      `<li><a href="${wurzel}${pfad}"${hier ? ' aria-current="page"' : ''}>${esc(name)}</a></li>`;
    return `<header class="kopf${istStart ? ' start' : ''}"><div class="wrap">
      <a class="marke" href="${wurzel}index.html">${icon('buch')}<span>${esc(D.titel)}</span></a>
      ${istStart ? '' : `<nav aria-label="Fächer"><ul class="nav">
        ${punkt('index.html', 'Startseite', false)}
        ${D.faecher.map(f => punkt(f.ordner + '/index.html', f.name, f.id === offen)).join('')}
      </ul></nav>`}
    </div></header>`;
  }

  function fuss(istStart) {
    return `<footer class="fuss"><div class="wrap">
      ${istStart ? '' : `<a href="${wurzel}index.html">Startseite</a>`}
      <a href="${wurzel}impressum/index.html">Impressum &amp; Datenschutz</a>
    </div></footer>`;
  }

  function qrFenster() {
    return `<dialog class="qr-fenster" id="qrFenster" aria-labelledby="qrTitel">
      <div class="qr-box">
        <button class="zu" type="button" data-qr-zu aria-label="Schließen">×</button>
        <h2 id="qrTitel"></h2>
        <img id="qrBild" alt="QR-Code">
        <a class="url" id="qrUrl"></a>
      </div>
    </dialog>`;
  }

  function tuer(fach) {
    const seite = `${wurzel}${fach.ordner}/index.html`;
    const themen = themenZu(fach);
    return `<section class="tuer">
      <h2><a href="${seite}">${icon(fach.icon)}<span>${esc(fach.name)}</span></a></h2>
      ${themen.length
        ? `<ul>${themen.map(t => `<li><a href="${seite}#${t.id}">${esc(t.name)}</a></li>`).join('')}</ul>`
        : '<p class="leer">Hier gibt es noch kein Material.</p>'}
    </section>`;
  }

  // Ein Material als Zeile. links = Text in der ersten Spalte, ort = Fach und Thema zusätzlich nennen
  function zeile(m, links, ort) {
    return `<li class="zeile${istGeplant(m) ? ' geplant' : ''}" data-id="${esc(m.id)}">
      <div class="art-klasse">
        <span class="art">${esc(links || '')}</span>
        ${m.klasse ? `<span class="klasse">${esc(m.klasse)}</span>` : ''}
      </div>
      <div class="was">
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.kurz || '')}</p>
        ${ort ? `<p class="ort">${esc(fachVon(m).name)}: ${esc(themaVon(m).name)}</p>` : ''}
      </div>
      <div class="aktionen">${istGeplant(m) ? '<span>in Vorbereitung</span>' : `
        <a class="oeffnen" href="${esc(istFremd(m) ? m.pfad : wurzel + m.pfad)}" aria-label="Öffnen: ${esc(m.name)}">Öffnen</a>
        <button class="qr" type="button" data-qr="${esc(m.id)}" aria-label="QR-Code: ${esc(m.name)}">QR-Code</button>`}
      </div>
    </li>`;
  }

  function abschnitt(titel, zeilen, id) {
    return `<section class="thema"${id ? ` id="${id}"` : ''}>
      <h2>${esc(titel)}</h2>
      <ul class="liste">${zeilen.join('')}</ul>
    </section>`;
  }

  // Setzt die ganze Seite zusammen: Kopfzeile, Überschrift mit Suche, Inhalt, Fußzeile, QR-Fenster
  function baue(titel, inhalt, offen, istStart) {
    if (!istStart) document.title = `${titel} · ${D.titel}`;
    document.body.insertAdjacentHTML('afterbegin', kopf(offen, istStart));
    el('inhalt').innerHTML = `<div class="wrap">
      <div class="titelzeile">
        <h1>${esc(titel)}</h1>
        <label class="suche">${icon('lupe')}<span class="nur-vorlesen">Material suchen</span>
          <input type="search" id="suche" placeholder="Suchen, z. B. Quiz oder 1848" autocomplete="off"></label>
      </div>
      <p class="trefferzahl" id="trefferzahl" role="status"></p>
      <ul class="liste" id="treffer" hidden></ul>
      <div id="uebersicht">${inhalt}</div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', fuss(istStart) + qrFenster());
    el('suche').addEventListener('input', suchen);
    // Enter schließt auf dem Handy die Tastatur, sonst verdeckt sie die Treffer
    el('suche').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
  }


  /* ---------- Suche ---------- */

  // Alle Wörter müssen vorkommen. Kurze Eingaben wie „EU“ oder „J2“ zählen nur am Wortanfang,
  // sonst fände „EU“ auch „Deutschland“.
  function passtZu(m, woerter) {
    const text = [m.name, m.art, m.klasse, m.kurz, m.suche, themaVon(m).name, fachVon(m).name].join(' ').toLowerCase();
    return woerter.every(w => w.length > 2 ? text.includes(w)
      : text.split(/[^a-zäöüß0-9]+/).some(x => x.startsWith(w)));
  }

  function suchen() {
    const woerter = el('suche').value.toLowerCase().split(/\s+/).filter(Boolean);
    const imTitel = m => woerter.every(w => m.name.toLowerCase().includes(w));
    const treffer = woerter.length ? D.materialien.filter(m => passtZu(m, woerter)) : [];
    treffer.sort((a, b) => imTitel(b) - imTitel(a));   // Treffer im Titel zuerst
    el('uebersicht').hidden = woerter.length > 0;
    el('treffer').hidden = !treffer.length;
    el('treffer').innerHTML = treffer.map(m => zeile(m, m.art, true)).join('');
    el('trefferzahl').textContent = !woerter.length ? ''
      : !treffer.length ? 'Nichts gefunden. Probier ein anderes Wort.'
      : `${treffer.length} Treffer in allen Fächern`;
  }


  /* ---------- QR-Code ---------- */

  // QR-Code als Bild (SVG), erzeugt direkt im Browser mit assets/qrcode.js.
  // Es geht keine Anfrage an einen fremden Dienst.
  function qrBildAdresse(text) {
    const code = qrcode(0, 'M');   // 0 = Größe passend zur Textlänge, 'M' = mittlere Fehlerkorrektur
    code.addData(text);
    code.make();
    const svg = code.createSvgTag({ cellSize: 10, margin: 20 });   // 10 px je Kästchen, 2 Kästchen weißer Rand
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  // Vollständige Adresse eines Materials. Per Doppelklick geöffnet (file://) gilt die öffentliche Adresse,
  // denn mit einem Pfad auf dem eigenen Rechner kann kein Handy etwas anfangen.
  function vollAdresse(m) {
    if (istFremd(m)) return m.pfad;
    return location.protocol === 'file:' ? D.adresse + m.pfad : new URL(wurzel + m.pfad, location.href).href;
  }

  document.addEventListener('click', e => {
    const knopf = e.target.closest('[data-qr]');
    if (knopf) Seite.qr(knopf.dataset.qr);
    // Schließen: Knopf „×“ oder Klick neben das Fenster
    if (e.target.closest('[data-qr-zu]') || e.target.id === 'qrFenster') Seite.qrZu();
  });


  /* ---------- Seiten ---------- */

  const Seite = {
    start() {
      wurzel = '';
      baue('Wähle ein Fach', `
        <div class="tueren">${D.faecher.map(tuer).join('')}</div>
        <p class="sammel"><a href="klassenarbeiten/index.html">Alle Klassenarbeitsübungen auf einer Seite</a></p>`,
        '', true);
    },

    fach(id) {
      wurzel = '../';
      const fach = D.faecher.find(f => f.id === id);
      const themen = themenZu(fach);
      baue(fach.name, `
        ${themen.length > 2 ? `<nav class="sprung" aria-label="Themen"><ul>${themen.map(t =>
          `<li><a href="#${t.id}">${esc(t.name)}</a></li>`).join('')}</ul></nav>` : ''}
        ${themen.map(t => abschnitt(t.name, materialienZu(t).map(m => zeile(m, m.art)), t.id)).join('')
          || '<p class="leer">Hier gibt es noch kein Material.</p>'}
        ${id === 'sonstiges' ? '<p class="sammel"><a href="../spiele/index.html">Alle Spiele aus allen Fächern auf einer Seite</a></p>' : ''}`,
        id);
    },

    // Sammelseite „Alle Spiele“. pfad = Weg zum Hauptordner, von https://uxux412.github.io/spiele/ aus '/unterricht2/'
    spiele(pfad) {
      wurzel = pfad || '';
      baue('Alle Spiele', `<div class="nach-fach">${Object.keys(SPIELARTEN).map(art => {
        const spiele = D.materialien.filter(m => m.art === art && !istGeplant(m));
        return spiele.length ? abschnitt(SPIELARTEN[art], spiele.map(m => zeile(m, fachVon(m).name))) : '';
      }).join('')}</div>`);
    },

    // Sammelseite „Klassenarbeitsübungen“: alle Themen mit klassenarbeit: true, nach Fach
    klassenarbeiten(pfad) {
      wurzel = pfad || '';
      baue('Klassenarbeitsübungen', D.faecher.map(fach => {
        const uebungen = themenZu(fach).filter(t => t.klassenarbeit).map(materialienZu);
        return uebungen.length ? abschnitt(fach.name, [].concat(...uebungen).map(m => zeile(m, m.art))) : '';
      }).join(''));
    },

    qr(id) {
      const m = D.materialien.find(x => x.id === id);
      const adresse = vollAdresse(m);
      el('qrTitel').textContent = m.name;
      el('qrBild').src = qrBildAdresse(adresse);
      el('qrUrl').href = adresse;
      el('qrUrl').textContent = adresse.replace(/^https?:\/\//, '').replace(/index\.html$/, '');
      const fenster = el('qrFenster');
      if (fenster.showModal) fenster.showModal(); else fenster.setAttribute('open', '');
    },

    qrZu() {
      const fenster = el('qrFenster');
      if (fenster.close) fenster.close(); else fenster.removeAttribute('open');
    }
  };

  window.Seite = Seite;
})();

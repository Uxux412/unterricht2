// Lobby-Quest – Lerninhalte (eigene Darstellung in einfacher Sprache)
// Grundgesetz-Zitat: amtliches Werk, gemeinfrei (§ 5 UrhG)

const TAFEL_ART9 = {
  title: "📜 Die Tafel: Grundgesetz, Artikel 9",
  zitat: [
    "„(1) Alle Deutschen haben das Recht, Vereine und Gesellschaften zu bilden.“",
    "„(3) Das Recht, zur Wahrung und Förderung der Arbeits- und Wirtschaftsbedingungen Vereinigungen zu bilden, ist für jedermann und für alle Berufe gewährleistet.“"
  ],
  karten: [
    { heading: "🤝 Was heißt das?", text: "Du darfst mit anderen einen <strong>Verein</strong> oder <strong>Verband</strong> gründen. Du darfst auch in einen Verband <strong>eintreten</strong>. Der Staat darf das nicht verbieten. Das heißt <strong>Vereinigungsfreiheit</strong>." },
    { heading: "👷 Absatz 3: Gewerkschaften", text: "Jeder darf sich für <strong>bessere Arbeit und Löhne</strong> zusammenschließen. Darum gibt es <strong>Gewerkschaften</strong> und <strong>Arbeitgeberverbände</strong>. Das heißt <strong>Koalitionsfreiheit</strong>." },
    { heading: "⛔ Die Grenze", text: "Verboten sind Vereine, die gegen die <strong>Strafgesetze</strong> oder gegen das <strong>Grundgesetz</strong> arbeiten." },
    { heading: "➜ Deine Mission", text: "Geh in <strong>Haus 1</strong>: Was sind Verbände? Dann in <strong>Haus 2</strong>: Was ist Lobbyismus? Beide Häuser sind <strong>Escape-Rooms</strong>: Finde 5 Hinweise und knacke das Schloss!" }
  ]
};

// Jedes Haus: 5 Hinweise (je 1 Buchstabe) + Tür-Schloss mit Lösungswort
const ESCAPE = {
  verbaende: {
    title: "Haus 1: Die Verbände",
    frage: "Was sind Verbände? (Interessenvertretung)",
    code: "STARK",
    codeTipp: "Tipp: Gemeinsam sind wir …",
    merksatz: "Verbände sind Zusammenschlüsse von Menschen oder Firmen mit gleichen Interessen. Sie vertreten diese Interessen gemeinsam gegenüber der Politik. Gemeinsam sind sie STARK.",
    objects: [
      {
        id: "pinnwand", icon: "📋", name: "Die Pinnwand", nr: 1,
        heading: "Was ist ein Verband?",
        text: "Ein <strong>Verband</strong> ist ein <strong>Zusammenschluss</strong> von vielen Menschen oder Firmen. Sie haben <strong>gleiche Interessen</strong>. Interesse heißt: Das ist mir wichtig. Der Verband vertritt diese Interessen <strong>gemeinsam</strong>, vor allem gegenüber der <strong>Politik</strong>. Das nennt man <strong>Interessenvertretung</strong>. Ein Verband ist <strong>keine Partei</strong>: Er tritt nicht bei Wahlen an.",
        task: { type: "mc", q: "Was ist ein Verband?", a: "Ein Zusammenschluss von Menschen oder Firmen mit gleichen Interessen",
          options: ["Ein Zusammenschluss von Menschen oder Firmen mit gleichen Interessen", "Eine Partei, die bei der Bundestagswahl antritt", "Ein Amt der Bundesregierung"] }
      },
      {
        id: "regal", icon: "🗂️", name: "Das Regal der Verbände", nr: 2,
        heading: "Welche Verbände gibt es?",
        text: "<strong>Arbeit:</strong> Gewerkschaften für die Arbeitnehmer, z. B. <strong>IG Metall</strong> oder <strong>ver.di</strong>. Arbeitgeberverbände für die Firmen, z. B. <strong>Gesamtmetall</strong>.<br><strong>Soziales:</strong> z. B. der <strong>Sozialverband VdK</strong>.<br><strong>Umwelt:</strong> z. B. <strong>NABU</strong> oder <strong>BUND</strong>.<br><strong>Freizeit und Verkehr:</strong> z. B. der <strong>ADAC</strong> oder der <strong>Deutsche Fußball-Bund</strong>.",
        task: { type: "sort", q: "Ordne jeden Verband dem richtigen Bereich zu.", cats: ["Arbeit", "Soziales", "Umwelt", "Freizeit und Verkehr"],
          items: [["IG Metall", "Arbeit"], ["NABU", "Umwelt"], ["Sozialverband VdK", "Soziales"], ["ADAC", "Freizeit und Verkehr"]] }
      },
      {
        id: "banner", icon: "📣", name: "Banner und Megafon", nr: 3,
        heading: "Was machen Verbände?",
        text: "Verbände <strong>informieren und beraten</strong> ihre Mitglieder. Sie <strong>sprechen mit Politikern</strong>. Sie machen <strong>Öffentlichkeitsarbeit</strong>: Plakate, Interviews, Demos. Gewerkschaften und Arbeitgeberverbände verhandeln über <strong>Löhne</strong> (Tarifverhandlung). <strong>Aber:</strong> Gesetze beschließen dürfen Verbände <strong>nicht</strong>. Das macht der <strong>Bundestag</strong>.",
        task: { type: "mc", q: "Was darf ein Verband NICHT?", a: "Gesetze beschließen",
          options: ["Mit Politikern sprechen", "Gesetze beschließen", "Eine Demo organisieren"] }
      },
      {
        id: "buch", icon: "📖", name: "Das Mitgliederbuch", nr: 4,
        heading: "Warum werden Menschen Mitglied?",
        text: "<strong>Einer allein</strong> wird von der Politik oft nicht gehört. <strong>Viele zusammen</strong> haben mehr Gewicht. Beispiel: Eine Azubi allein bekommt nicht mehr Lohn. Eine Gewerkschaft mit vielen Mitgliedern kann mehr erreichen. Die Mitglieder zahlen dafür einen <strong>Beitrag</strong>. Die Mitgliedschaft ist <strong>freiwillig</strong>.",
        task: { type: "mc", q: "Warum treten Menschen in einen Verband ein?", a: "Zusammen erreichen sie mehr als allein.",
          options: ["Es ist Pflicht für alle.", "Zusammen erreichen sie mehr als allein.", "Nur Mitglieder dürfen wählen."] }
      },
      {
        id: "uhr", icon: "⏰", name: "Die Uhr", nr: 5,
        heading: "Zwischen den Wahlen",
        text: "Die Bundestagswahl ist nur <strong>alle 4 Jahre</strong>. Über Verbände können Bürger sich <strong>auch zwischen den Wahlen</strong> einbringen. Die Politik erfährt so, was verschiedene Gruppen brauchen. Darum sind Verbände wichtig für die <strong>Demokratie</strong>. Das <strong>Grundgesetz</strong> schützt sie in <strong>Artikel 9</strong>.",
        task: { type: "mc", q: "Warum sind Verbände wichtig für die Demokratie?", a: "Bürger können sich auch zwischen den Wahlen einbringen.",
          options: ["Sie ersetzen die Wahlen.", "Sie wählen den Bundeskanzler.", "Bürger können sich auch zwischen den Wahlen einbringen."] }
      }
    ]
  },
  lobby: {
    title: "Haus 2: Die Lobby",
    frage: "Was ist Lobbyismus?",
    code: "LOBBY",
    codeTipp: "Tipp: So heißt die Vorhalle vor dem Parlament.",
    merksatz: "Lobbyismus heißt: Verbände, Firmen und Agenturen versuchen gezielt und direkt, Politiker und Gesetze zu beeinflussen. Seit 2022 müssen sich Lobbyisten im Lobbyregister des Bundestags eintragen.",
    objects: [
      {
        id: "tafel", icon: "🔤", name: "Die Wandtafel", nr: 1,
        heading: "Woher kommt das Wort „Lobby“?",
        text: "<strong>Lobby</strong> ist Englisch und heißt <strong>Vorhalle</strong>. Früher warteten Interessenvertreter in der <strong>Vorhalle des Parlaments</strong>. Dort sprachen sie die <strong>Abgeordneten</strong> an. Daher kommt das Wort <strong>Lobbyismus</strong>. Wer das als Beruf macht, heißt <strong>Lobbyist</strong> oder Lobbyistin.",
        task: { type: "mc", q: "Was heißt das Wort „Lobby“?", a: "Vorhalle",
          options: ["Gesetz", "Vorhalle", "Geld"] }
      },
      {
        id: "koffer", icon: "💼", name: "Der Aktenkoffer", nr: 2,
        heading: "Was ist Lobbyismus?",
        text: "<strong>Lobbyismus</strong> heißt: Eine Gruppe versucht <strong>gezielt</strong> und <strong>direkt</strong>, Politiker zu beeinflussen. Sie will, dass ein <strong>Gesetz</strong> in ihrem Sinn gemacht wird. Lobbyismus machen <strong>Verbände</strong>, aber auch einzelne <strong>große Firmen</strong> und <strong>Agenturen</strong>. Oft sind es <strong>bezahlte Profis</strong>. Lobbyismus ist also eine Form der Interessenvertretung.",
        task: { type: "mc", q: "Was ist Lobbyismus?", a: "Gezielter Einfluss auf Politiker, damit Gesetze passen",
          options: ["Wählen gehen am Wahltag", "Gezielter Einfluss auf Politiker, damit Gesetze passen", "Ein Gesetz im Bundestag beschließen"] }
      },
      {
        id: "kalender", icon: "📅", name: "Der Terminkalender", nr: 3,
        heading: "Wie arbeiten Lobbyisten?",
        text: "Ein Blick in den Kalender eines Lobbyisten:<br>• <strong>Gespräch</strong> mit einer Abgeordneten<br>• Termin im <strong>Ministerium</strong><br>• <strong>Stellungnahme</strong> zu einem neuen Gesetz schreiben<br>• <strong>Studie mit Zahlen</strong> an Politiker schicken<br>• Einladung zum <strong>Abendessen</strong> mit Politikern<br>Abstimmen im Bundestag dürfen nur die <strong>Abgeordneten</strong>.",
        task: { type: "sort", q: "Ist das eine Lobby-Methode?", cats: ["Lobby-Methode", "Keine Lobby-Methode"],
          items: [["Gespräch mit einer Abgeordneten", "Lobby-Methode"], ["Im Bundestag abstimmen", "Keine Lobby-Methode"], ["Stellungnahme zu einem Gesetz schreiben", "Lobby-Methode"], ["Studie mit Zahlen an Politiker schicken", "Lobby-Methode"]] }
      },
      {
        id: "waage", icon: "⚖️", name: "Die Waage", nr: 4,
        heading: "Gut oder schlecht?",
        text: "<strong>👍 Vorteile:</strong> Politiker bekommen <strong>Fachwissen</strong>. <strong>Viele Gruppen</strong> können ihre Meinung sagen.<br><strong>👎 Nachteile:</strong> Wer <strong>viel Geld</strong> hat, kann mehr Lobbyisten bezahlen. Kleine Gruppen haben dann <strong>weniger Einfluss</strong>. Vieles passiert <strong>im Geheimen</strong>.<br>Achtung: Politikern Geld für ihre Stimme geben ist <strong>Bestechung</strong>. Das ist <strong>verboten</strong>.",
        task: { type: "sort", q: "Vorteil oder Nachteil?", cats: ["👍 Vorteil", "👎 Nachteil"],
          items: [["Politiker bekommen Fachwissen.", "👍 Vorteil"], ["Reiche Firmen haben mehr Einfluss.", "👎 Nachteil"], ["Viele Gruppen kommen zu Wort.", "👍 Vorteil"], ["Treffen finden im Geheimen statt.", "👎 Nachteil"]] }
      },
      {
        id: "register", icon: "🖥️", name: "Das Lobbyregister", nr: 5,
        heading: "Das Lobbyregister",
        text: "Seit <strong>2022</strong> gibt es das <strong>Lobbyregister</strong> beim Bundestag. Lobbyisten müssen sich dort <strong>eintragen</strong>. Sie müssen sagen: <strong>Wer</strong> sind wir? <strong>Für wen</strong> arbeiten wir? <strong>Wie viel Geld</strong> geben wir aus? Jeder kann das im Internet lesen. 2026 stehen dort fast <strong>7.000 Einträge</strong>. Das Ziel heißt <strong>Transparenz</strong>: Alles soll sichtbar sein.",
        task: { type: "mc", q: "Wozu gibt es das Lobbyregister?", a: "Jeder soll sehen können, wer Lobbyismus macht.",
          options: ["Jeder soll sehen können, wer Lobbyismus macht.", "Damit Lobbyismus verboten wird.", "Damit Lobbyisten wählen dürfen."] }
      }
    ]
  }
};

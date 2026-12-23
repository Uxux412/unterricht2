/* =====================================================================
   Inhaltsverzeichnis von „Mein Unterricht“
   ---------------------------------------------------------------------
   Nur hier werden Fächer, Themen und Materialien eingetragen.
   Startseite, Fachseiten, Suche und Sammelseiten entstehen daraus.

   Ordnung:  Fach (Tür auf der Startseite)  >  Thema  >  Material
   Jedes Material steht genau einmal: bei seinem Fach und Thema, egal ob
   Spiel, Quiz, Karte oder Übung. Was zu keinem Fach gehört, kommt unter
   „sonstiges“. Reihenfolge hier = Reihenfolge auf der Seite.

   NEUES MATERIAL
   1. Ordner mit index.html anlegen.
   2. Unten bei "materialien" einen Eintrag ergänzen:
      id       eindeutiger Kurzname
      name     Titel ohne Klasse (dafür gibt es ein eigenes Feld)
      bereich  id des Themas aus der Liste "bereiche"
      art      was es ist, wird angezeigt: 'Lernspiel', 'Escape Room', 'Quiz',
               'Karte', 'Übung', 'Lösung', 'Werkzeug' ... (freier Text)
      klasse   für wen, wird angezeigt: 'WGE', 'J1', 'J2', 'zweijährig' ...
               (weglassen, wenn nicht festgelegt)
      pfad     Weg vom Hauptordner, immer mit Dateiname am Ende (…/index.html)
               oder ganze Adresse mit https://, wenn es in einem anderen Repo liegt
      status   'aktiv' = verlinkt, 'geplant' = grau und ohne Link
      datum    veröffentlicht am, JJJJ-MM-TT (wird nicht angezeigt)
      kurz     ein bis zwei kurze Sätze, zusammen höchstens etwa 80 Zeichen
               (dann bleibt es auf dem Laptop eine Zeile)
      suche    weitere Wörter, unter denen die Suche es findet
               (wird nicht angezeigt)

   NEUES THEMA
   Eine Zeile bei "bereiche" ergänzen. Es erscheint, sobald ein Material
   darin liegt. Die id ist auch der Sprunglink auf der Fachseite
   (geschichte/index.html#kalter-krieg), deshalb später nicht mehr ändern.

   SAMMELSEITEN (entstehen von selbst)
   spiele/index.html           alles mit art 'Lernspiel', 'Escape Room' oder
                               'Quiz' (genau so geschrieben). Diese Liste nutzt
                               auch https://uxux412.github.io/spiele/
   klassenarbeiten/index.html  alle Themen mit klassenarbeit: true
   ===================================================================== */

window.INHALTE = {

  titel: 'Mein Unterricht',

  // Öffentliche Adresse. Nur für QR-Codes, wenn die Seite per Doppelklick vom Rechner geöffnet ist.
  adresse: 'https://uxux412.github.io/unterricht2/',

  faecher: [
    { id: 'geschichte', name: 'Geschichte', ordner: 'geschichte', icon: 'saeule' },
    { id: 'religion', name: 'Religion', ordner: 'religion', icon: 'kerze' },
    { id: 'gemeinschaftskunde', name: 'Gemeinschaftskunde', ordner: 'gemeinschaftskunde', icon: 'waage' },
    { id: 'sonstiges', name: 'Sonstiges', ordner: 'sonstiges', icon: 'ordner' }
  ],

  // Themen
  bereiche: [
    { id: 'franzoesische-revolution', fach: 'geschichte', name: 'Französische Revolution und Napoleon' },
    { id: 'deutscher-bund', fach: 'geschichte', name: 'Deutscher Bund und Revolution 1848/49' },
    { id: 'deutschland-1945', fach: 'geschichte', name: 'Deutschland 1945–1949' },
    { id: 'kalter-krieg', fach: 'geschichte', name: 'Kalter Krieg' },
    { id: 'karten', fach: 'geschichte', name: 'Karten' },

    { id: 'weihnachten', fach: 'religion', name: 'Weihnachten' },
    { id: 'kriminalitaet-strafe', fach: 'religion', name: 'Kriminalität und Strafe' },
    { id: 'ka-religion', fach: 'religion', name: 'Klassenarbeitsübungen', klassenarbeit: true },

    { id: 'politisches-system', fach: 'gemeinschaftskunde', name: 'Politisches System' },
    { id: 'europaeische-union', fach: 'gemeinschaftskunde', name: 'Europäische Union' },
    { id: 'verbaende-lobbyismus', fach: 'gemeinschaftskunde', name: 'Verbände und Lobbyismus' },
    { id: 'sozialstaat', fach: 'gemeinschaftskunde', name: 'Sozialstaat' },
    { id: 'eroertern-diskutieren', fach: 'gemeinschaftskunde', name: 'Erörtern und diskutieren' },
    { id: 'ka-gemeinschaftskunde', fach: 'gemeinschaftskunde', name: 'Klassenarbeitsübungen', klassenarbeit: true },

    { id: 'spiele-ohne-fach', fach: 'sonstiges', name: 'Spiele und Quizze ohne Fach' }
  ],

  materialien: [

    // ---------- Geschichte: Französische Revolution und Napoleon ----------
    { id: 'learning-snack', name: 'Vom Absolutismus zur Revolution',
      bereich: 'franzoesische-revolution', art: 'Learning Snack', klasse: 'WGE',
      pfad: 'https://uxux412.github.io/index.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Sechs Begriffe im Chat, von der Ständegesellschaft bis zur Gewaltenteilung.',
      suche: 'Sechs Begriffe für die Fallakte, Privilegien, Gottesgnadentum, Aufklärung, Bastille, Quiz, Eingangsklasse, BPE 1.1' },
    { id: 'revolution-quiz', name: '1, 2, 3 oder 4: Französische Revolution',
      bereich: 'franzoesische-revolution', art: 'Quiz',
      pfad: 'geschichte/revolution-quiz.html', status: 'aktiv', datum: '2026-10-25',
      kurz: 'Zehn Fragen vom Sturm auf die Bastille bis zu den Protesten 2026.',
      suche: '1789, Ludwig XVI., Generalstände, Beschwerdehefte' },
    { id: 'revolutionquest', name: 'Revolution Quest',
      bereich: 'franzoesische-revolution', art: 'Lernspiel', klasse: 'WGE',
      pfad: 'revolutionquest/index.html', status: 'aktiv', datum: '2026-11-27',
      kurz: 'Wie kam Napoleon an die Macht? Sammle in vier Häusern vier Beweise.',
      suche: 'Französische Revolution, Generalstände, Ballhausschwur, Radikalisierung, Terror, Robespierre, Staatsstreich, Code civil, Escape Room, Pixel-Spiel, Eingangsklasse' },

    // ---------- Geschichte: Deutscher Bund und Revolution 1848/49 ----------
    { id: 'napoleon-bund-quiz', name: '1, 2 oder 3: Napoleon und der Deutsche Bund',
      bereich: 'deutscher-bund', art: 'Quiz', klasse: 'WGE',
      pfad: 'geschichte/napoleon-bund-quiz.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Zehn Fragen von Napoleons Kaiserkrönung bis zum Hambacher Fest.',
      suche: 'Villingen, Heiliges Römisches Reich, Code civil, Arndt, Eingangsklasse' },
    { id: 'vaterland-escape', name: 'Was ist des Deutschen Vaterland?',
      bereich: 'deutscher-bund', art: 'Escape Room', klasse: 'WGE',
      pfad: 'vaterland-escape/index.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Arndts Lied von 1813 trifft die Karte von 1815. Knack den Code am Tresor.',
      suche: 'Wiener Kongress, Restauration, interaktive Karte, Ernst Moritz Arndt, Eingangsklasse' },
    { id: 'rundgemaelde', name: 'Rundgemälde von Europa im August 1849',
      bereich: 'deutscher-bund', art: 'Bildanalyse',
      pfad: 'rundgemaelde/index.html', status: 'aktiv', datum: '2026-10-26',
      kurz: 'Karikatur mit sieben Stationen zum Anklicken, dazu Tabelle und Historikerurteil.',
      suche: 'Ferdinand Schröder, interaktives Bild, Arbeitsblatt, Paulskirche, Reaktion' },

    // ---------- Geschichte: Deutschland 1945–1949 ----------
    { id: 'besatzung', name: 'Deutschland unter den Alliierten',
      bereich: 'deutschland-1945', art: 'Strukturlegen', klasse: 'J2',
      pfad: 'besatzung.html', status: 'aktiv', datum: '2026-10-16',
      kurz: 'Ordne die Karten zur Besatzungspolitik und zeige, wie alles zusammenhängt.',
      suche: 'Nachkriegszeit, Potsdamer Konferenz, Besatzungszonen, Karten legen, Notfall-Kartensatz' },
    { id: 'quiz-nachkriegszeit', name: '1, 2, 3 oder 4: Deutschland nach 1945',
      bereich: 'deutschland-1945', art: 'Quiz',
      pfad: 'geschichte/quiz-nachkriegszeit/index.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Zehn Fragen von der Kapitulation bis zur doppelten Staatsgründung.',
      suche: 'Nachkriegszeit, Potsdamer Konferenz, Bizone, Berlin-Blockade, Villingen' },
    { id: 'geschichtswaechter', name: 'Geschichtswächter: Die Quellen-Chronik',
      bereich: 'deutschland-1945', art: 'Lernspiel', klasse: 'Kursstufe',
      pfad: 'https://uxux412.github.io/geschichtswaechter/index.html', status: 'aktiv', datum: '2026-11-15',
      kurz: 'Lauf in die Spur der richtigen Antwort. Mit Quellen und Urteilsfragen.',
      suche: 'Nachkriegszeit, Potsdamer Konferenz, doppelte Staatsgründung, Tafelbild, Pixel-Spiel, Runner, J1, J2, Oberstufe' },
    { id: 'loesungen-arbeitsauftrag', name: 'Lösungen Arbeitsauftrag: Wiederholung Teilung',
      bereich: 'deutschland-1945', art: 'Lösung', klasse: 'J2',
      pfad: 'geschichte/loesungen-arbeitsauftrag/index.html', status: 'aktiv', datum: '2026-11-13',
      kurz: 'Tafelbild „Der Weg zur Teilung“ und Erwartungshorizont zur Karikatur.',
      suche: 'Nachkriegszeit, Die deutschen siamesischen Zwillinge, Klassenarbeit' },

    // ---------- Geschichte: Kalter Krieg ----------
    { id: 'coldwarquest', name: 'Cold War Quest',
      bereich: 'kalter-krieg', art: 'Lernspiel', klasse: 'J2',
      pfad: 'coldwarquest/index.html', status: 'aktiv', datum: '2026-11-25',
      kurz: 'Warum wurde der Kalte Krieg nie heiß? Sammle in vier Häusern vier Beweise.',
      suche: 'Truman-Doktrin, Zwei-Lager-Theorie, Stellvertreterkriege, Kubakrise, Escape Room, Pixel-Spiel, Oberstufe' },

    // ---------- Geschichte: Karten ----------
    { id: 'geschichtskarten', name: 'Geschichtskarten',
      bereich: 'karten', art: 'Karte',
      pfad: 'https://uxux412.github.io/Geschichtskarten/index.html', status: 'aktiv', datum: '2026-10-03',
      kurz: 'Von Ludwig XIV. über Napoleon und den Zweiten Weltkrieg bis zum Mauerbau.',
      suche: 'interaktive Karten, Frankreich, Revolution, Europa nach 1945, Teilung, Berlin' },

    // ---------- Religion: Weihnachten ----------
    { id: 'botticelli-escape', name: 'Das Rätsel der Mystischen Geburt',
      bereich: 'weihnachten', art: 'Escape Room', klasse: 'alle Klassen',
      pfad: 'botticelli-escape/index.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Lies zwei Weihnachtsgeschichten und löse sechs Rätsel in Botticellis Bild.',
      suche: 'Botticelli, Lukas, Matthäus, Bibel, Krippe, interaktives Bild' },

    // ---------- Religion: Kriminalität und Strafe ----------
    { id: 'hausderstrafe', name: 'Haus der Strafe',
      bereich: 'kriminalitaet-strafe', art: 'Lernspiel', klasse: 'Berufsschule',
      pfad: 'https://uxux412.github.io/hausderstrafe/index.html', status: 'aktiv', datum: '2026-11-30',
      kurz: 'Warum gibt es Strafe? Sammle in sechs Häusern die Buchstaben für das Tor.',
      suche: 'Gefängnis, JVA, Schuld, Vergeltung, Abschreckung, Resozialisierung, Rechtsfrieden, Pixel-Spiel' },

    // ---------- Religion: Klassenarbeitsübungen ----------
    { id: 'kernaussagen-identitaet', name: 'Kernaussagen zusammenfassen: Wer entscheidet, wer ich bin?',
      bereich: 'ka-religion', art: 'Übung', klasse: 'WGE',
      pfad: 'religion/kernaussagen-identitaet/index.html', status: 'aktiv', datum: '2026-12-14',
      kurz: 'Vom Einleitungssatz über sieben Kernaussagen bis zur Musterlösung.',
      suche: 'Klassenarbeit, Identität, Mensch, Zusammenfassung, Textlandkarte, Eingangsklasse' },

    // ---------- Gemeinschaftskunde: Politisches System ----------
    { id: 'brdquest', name: 'BRD Quest',
      bereich: 'politisches-system', art: 'Lernspiel',
      pfad: 'brdquest/index.html', status: 'aktiv', datum: '2026-11-20',
      kurz: 'Fünf Häuser: Bundestag, Bundesrat, Gewaltenteilung, Gesetzgebung, Wahlrecht.',
      suche: 'Gewaltenverschränkung, Demokratie, Pixel-Spiel' },
    { id: 'brdquest-2j', name: 'BRD Quest 2J',
      bereich: 'politisches-system', art: 'Lernspiel', klasse: 'zweijährig',
      pfad: 'brdquest-2j/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'Wie BRD Quest, aber mit kurzen Texten und einem Wortspeicher in jedem Haus.',
      suche: 'zweijährige Ausbildung, einfache Sprache, Bundestag, Bundesrat, Gewaltenteilung, Gesetzgebung, Wahlrecht, Pixel-Spiel' },
    { id: 'brdquest-j2', name: 'BRD Quest J2',
      bereich: 'politisches-system', art: 'Lernspiel', klasse: 'J2',
      pfad: 'brdquest-j2/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'Rollenspiel Opposition, Abstimmung im Bundesrat, Gesetzesweg, Wahlrechts-Fälle.',
      suche: 'Oberstufe, Bundestag, Gewaltenteilung, Gewaltenverschränkung, Gesetzgebung, Pixel-Spiel' },
    { id: 'foederalismus-karte', name: 'Föderalismus: Bundesländer und Hauptstädte',
      bereich: 'politisches-system', art: 'Karte',
      pfad: 'gemeinschaftskunde/foederalismus-karte/index.html', status: 'aktiv', datum: '2026-12-08',
      kurz: 'Ein Klick zeigt den Namen, ein zweiter blendet ihn wieder aus.',
      suche: 'Landeshauptstädte, interaktiv, 16 Länder' },

    // ---------- Gemeinschaftskunde: Europäische Union ----------
    { id: 'euroquest', name: 'Euro Quest',
      bereich: 'europaeische-union', art: 'Lernspiel',
      pfad: 'euroquest/index.html', status: 'aktiv', datum: '2026-11-20',
      kurz: 'Vier Hütten: Montanunion, EU-Organe, Gesetzgebung und Binnenmarkt.',
      suche: 'Europa, Kommission, Parlament, Pixel-Spiel' },
    { id: 'euroquest-j2', name: 'Euro Quest J2',
      bereich: 'europaeische-union', art: 'Lernspiel', klasse: 'J2',
      pfad: 'euroquest-j2/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'Wer-bin-ich-Rätsel zu den EU-Organen, Zollschalter auf Zeit, Flipper-Vorhersage.',
      suche: 'Oberstufe, Europa, Kommission, Parlament, Gesetzgebung, Binnenmarkt, Montanunion, Pixel-Spiel' },

    // ---------- Gemeinschaftskunde: Verbände und Lobbyismus ----------
    { id: 'lobbyquest', name: 'Lobby-Quest',
      bereich: 'verbaende-lobbyismus', art: 'Lernspiel', klasse: 'Grundstufe',
      pfad: 'lobbyquest/index.html', status: 'aktiv', datum: '2026-12-20',
      kurz: 'Was sind Verbände, was ist Lobbyismus? Finde Hinweise und knacke zwei Schlösser.',
      suche: 'Artikel 9 Grundgesetz, Gewerkschaften, Arbeitgeberverbände, Escape Room, Pixel-Spiel' },

    // ---------- Gemeinschaftskunde: Sozialstaat ----------
    { id: 'sozialquest', name: 'Sozialversicherungs-Quest',
      bereich: 'sozialstaat', art: 'Lernspiel', klasse: 'zweijährig',
      pfad: 'sozialquest/index.html', status: 'aktiv', datum: '2026-11-28',
      kurz: 'Zwei Häuser: die soziale Frage und der Zeitstrahl der Sozialversicherung.',
      suche: 'Bismarck, 1883, 1889, 1927, 1995, zweijährige Ausbildung, einfache Sprache, Pixel-Spiel' },

    // ---------- Gemeinschaftskunde: Erörtern und diskutieren ----------
    { id: 'fuenfsatz', name: 'Fünfsatz-Trainer',
      bereich: 'eroertern-diskutieren', art: 'Werkzeug',
      pfad: 'fuenfsatz/index.html', status: 'aktiv', datum: '2026-12-23',
      kurz: 'These eingeben, dann in fünf Schritten argumentieren. Für Beamer und Tablet.',
      suche: 'Erörterung, These, Argument, Fakten, Beispiel, Fazit, Einleitung, Satzanfänge, Debatte, Diskussion' },

    // ---------- Gemeinschaftskunde: Klassenarbeitsübungen ----------
    { id: 'argumente-mehrheitswahlrecht', name: 'Argumente herausarbeiten: Absolute Mehrheit? Ja bitte!',
      bereich: 'ka-gemeinschaftskunde', art: 'Übung', klasse: 'J1',
      pfad: 'gemeinschaftskunde/argumente-mehrheitswahlrecht/index.html', status: 'aktiv', datum: '2026-12-17',
      kurz: 'Vom Einleitungssatz über die Argumentlandkarte bis zur Musterlösung.',
      suche: 'Klassenarbeit, Mehrheitswahlrecht, Wahlen, Paul Nolte' },

    // ---------- Sonstiges: Spiele und Quizze ohne Fach ----------
    { id: 'phishing-escape', name: 'Phishing erkennen („Nachtschicht“)',
      bereich: 'spiele-ohne-fach', art: 'Escape Room', klasse: 'ab Klasse 8',
      pfad: 'phishing-escape/index.html', status: 'aktiv', datum: '2026-11-25',
      kurz: 'Ein Hacker hat das Büro verriegelt. Entlarve seine Fallen in zehn Minuten.',
      suche: 'Medienbildung, Internet, Betrug, Bank, SMS, Mail, Fortbildung' },
    { id: 'bach-quiz', name: '1, 2, 3 oder 4: Johann Sebastian Bach',
      bereich: 'spiele-ohne-fach', art: 'Quiz',
      pfad: 'spiele/bach-quiz.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Zehn Fragen zu seinem Leben und seiner Musik.',
      suche: 'Komponist, Weihnachtsoratorium' }
  ]
};

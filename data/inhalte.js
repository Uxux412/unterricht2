/* =====================================================================
   Inhaltsverzeichnis von „Mein Unterricht“
   ---------------------------------------------------------------------
   Nur hier werden Fächer, Themenbereiche und Materialien eingetragen.
   Startseite, Fachseiten, Navigation und Brotkrumen entstehen daraus.

   Neues Material:
   1. Ordner anlegen, z. B. geschichte/... oder direkt im Hauptordner
   2. Eintrag unten bei "materialien" ergänzen
      (pfad relativ zum Hauptordner, datum im Format JJJJ-MM-TT)

   status: "aktiv"   -> Kachel ist verlinkt
           "geplant" -> Kachel erscheint grau, ohne Link
   ===================================================================== */

window.INHALTE = {

  titel: 'Mein Unterricht',
  untertitel: 'Geschichte · Religion · Gemeinschaftskunde · Klassenarbeitsübungen · Spiele',

  faecher: [
    { id: 'geschichte', name: 'Geschichte', ordner: 'geschichte', icon: 'saeule',
      kurz: 'Quellen, Karikaturen und Strukturlegen von der Frühen Neuzeit bis zur Gegenwart.' },
    { id: 'religion', name: 'Religion', ordner: 'religion', icon: 'kerze',
      kurz: 'Bibel, Ethik, Weltreligionen und Fragen nach Sinn und Verantwortung.' },
    { id: 'gemeinschaftskunde', name: 'Gemeinschaftskunde', ordner: 'gemeinschaftskunde', icon: 'waage',
      kurz: 'Politisches System, Gesellschaft, Recht und internationale Politik.' },
    { id: 'klassenarbeiten', name: 'Klassenarbeitsübungen', ordner: 'klassenarbeiten', icon: 'stift',
      kurz: 'Nach der Klassenarbeit: So löst man die Aufgaben gut – mit Übungen und Musterlösungen.' },
    { id: 'spiele', name: 'Spiele', ordner: 'spiele', icon: 'wuerfel',
      kurz: 'Lernspiele, Escape Rooms und Quizze.' }
  ],

  bereiche: [
    { id: 'revolution-1848', fach: 'geschichte', name: 'Revolution 1848/49',
      kurz: 'Vormärz, Paulskirche und die europäische Dimension der Revolution.' },
    { id: 'nachkriegszeit', fach: 'geschichte', name: 'Deutschland 1945–1949',
      kurz: 'Besatzungszeit, Potsdamer Konferenz und doppelte Staatsgründung.' },
    { id: 'revolution-1789', fach: 'geschichte', name: 'Französische Revolution',
      kurz: 'Ancien Régime, Sturm auf die Bastille und die Proteste von heute.' },
    { id: 'bundesstaat', fach: 'gemeinschaftskunde', name: 'Föderalismus',
      kurz: 'Bund, Länder und Hauptstädte: Karten zum Anklicken und Einordnen.' },
    { id: 'quizze', fach: 'spiele', name: 'Quizze „1, 2, 3 oder 4“',
      kurz: 'Fragen für die Ecken rot, grün, blau – auflösen per Knopfdruck.' },
    { id: 'lernspiele', fach: 'spiele', name: 'Lernspiele',
      kurz: 'Pixel-Abenteuer: durchs Dorf laufen und in den Hütten Aufgaben lösen.' },
    { id: 'ka-religion', fach: 'klassenarbeiten', name: 'Religion',
      kurz: 'Übungen zu Aufgaben aus den Religion-Klassenarbeiten.' },
    { id: 'escape-rooms', fach: 'spiele', name: 'Escape Rooms',
      kurz: 'Gegen die Uhr: Gegenstände untersuchen, Fallen entlarven, den Türcode knacken.' }
  ],

  materialien: [
    { id: 'kernaussagen-identitaet', name: 'Kernaussagen zusammenfassen: Wer entscheidet, wer ich bin?',
      bereich: 'ka-religion', pfad: 'religion/kernaussagen-identitaet/index.html', status: 'aktiv', datum: '2026-12-14',
      kurz: 'Übung zur Klassenarbeit: Einleitungssatz bauen, Textlandkarte mit 7 Kernaussagen, „Steht das im Text?“, gute Formulierungen und Musterlösung.',
      merkmale: ['Übung', 'Interaktiv', 'Musterlösung', 'Zusammenfassen'] },
    { id: 'foederalismus-karte', name: 'Föderalismus: Bundesländer und Hauptstädte (Karte)',
      bereich: 'bundesstaat', pfad: 'gemeinschaftskunde/foederalismus-karte/index.html', status: 'aktiv', datum: '2026-12-08',
      kurz: 'Zwei Karten: 16 Bundesländer und Hauptstädte zum Anklicken. Ein Klick zeigt den Namen, ein zweiter Klick blendet ihn wieder aus.',
      merkmale: ['Karte', 'Interaktiv', 'Bundesländer', 'Hauptstädte'] },
    { id: 'rundgemaelde', name: 'Rundgemälde von Europa im August 1849',
      bereich: 'revolution-1848', pfad: 'rundgemaelde/index.html', status: 'aktiv', datum: '2026-10-26',
      kurz: 'Interaktive Bildanalyse der Karikatur von Ferdinand Schröder mit Stationen D1–D7, Arbeitsblatt M1 und Historikerurteil D8.',
      merkmale: ['Interaktives Bild', 'Arbeitsblatt', 'Historikerurteil'] },
    { id: 'besatzung', name: 'Strukturlegen: Deutschland 1945–1949',
      bereich: 'nachkriegszeit', pfad: 'besatzung.html', status: 'aktiv', datum: '2026-10-16',
      kurz: 'Karten zur Besatzungspolitik ordnen und Zusammenhänge legen, mit Tipps, Notizkarten und Notfall-Kartensatz.',
      merkmale: ['Strukturlegen', 'Karten', 'Tipps'] },
    { id: 'loesungen-arbeitsauftrag', name: 'Lösungen Arbeitsauftrag: Wiederholung Teilung',
      bereich: 'nachkriegszeit', pfad: 'geschichte/loesungen-arbeitsauftrag/index.html', status: 'aktiv', datum: '2026-11-13',
      kurz: 'Lösung zum Tafelbild „Der Weg zur Teilung“ und Erwartungshorizont zur Karikatur „Die deutschen siamesischen Zwillinge“.',
      merkmale: ['Lösung', 'Tafelbild', 'Karikatur'] },
    { id: 'quiz-nachkriegszeit', name: '1, 2, 3 oder 4: Deutschland nach 1945',
      bereich: 'nachkriegszeit', pfad: 'geschichte/quiz-nachkriegszeit/index.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Zehn Quizfragen von der Kapitulation über Potsdam bis zur doppelten Staatsgründung – Ecken rot, grün, blau.',
      merkmale: ['Quiz', '1, 2, 3 oder 4', 'Auflösung'] },
    { id: 'revolution-quiz', name: '1, 2, 3 oder 4: Französische Revolution',
      bereich: 'revolution-1789', pfad: 'geschichte/revolution-quiz.html', status: 'aktiv', datum: '2026-10-25',
      kurz: 'Zehn Quizfragen von der Bastille bis zu den Protesten 2026.',
      merkmale: ['Quiz', '1, 2, 3 oder 4', 'Auflösung'] },
    { id: 'learning-snack', name: 'Learning Snack: Vom Absolutismus zur Revolution',
      bereich: 'revolution-1789', pfad: 'https://uxux412.github.io/index.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Lernhäppchen im Chat-Stil für die Eingangsklasse, BPE 1.1.',
      merkmale: ['Chat', 'Selbstlernen', 'QR-Code'] },
    { id: 'bach-quiz', name: '1, 2, 3 oder 4: Johann Sebastian Bach',
      bereich: 'quizze', pfad: 'spiele/bach-quiz.html', status: 'aktiv', datum: '2026-10-31',
      kurz: 'Zehn Quizfragen zu Johann Sebastian Bach.',
      merkmale: ['Quiz', '1, 2, 3 oder 4', 'Auflösung'] },
    { id: 'euroquest', name: 'Euro Quest',
      bereich: 'lernspiele', pfad: 'euroquest/index.html', status: 'aktiv', datum: '2026-11-20',
      kurz: 'Vier Hütten, zwölf Sterne: Montanunion, EU-Organe, Gesetzgebung und Binnenmarkt.',
      merkmale: ['Pixel-Spiel', 'Handy', 'EU'] },
    { id: 'brdquest', name: 'BRD Quest',
      bereich: 'lernspiele', pfad: 'brdquest/index.html', status: 'aktiv', datum: '2026-11-20',
      kurz: 'Fünf Häuser, zwölf Sterne: Bundestag, Bundesrat, Gewaltenteilung und -verschränkung, Gesetzgebung, Wahlrecht.',
      merkmale: ['Pixel-Spiel', 'Handy', 'Politisches System'] },
    { id: 'sozialquest', name: 'Sozialversicherungs-Quest (zweijährige Ausbildung)',
      bereich: 'lernspiele', pfad: 'sozialquest/index.html', status: 'aktiv', datum: '2026-11-28',
      kurz: 'Zwei Häuser, sechs Sterne: die soziale Frage und Bismarck, dann der Zeitstrahl der Sozialversicherung (1883, 1889, 1927, 1995).',
      merkmale: ['Pixel-Spiel', 'Handy', 'Zweijährig', 'Sozialstaat'] },
    { id: 'geschichtswaechter', name: 'Geschichtswächter: Die Quellen-Chronik',
      bereich: 'lernspiele', pfad: 'https://uxux412.github.io/geschichtswaechter/index.html', status: 'aktiv', datum: '2026-11-15',
      kurz: '8-Bit-Runner zur deutschen Geschichte 1945–1949: Spur = Antwort, dazu Quellen- und Urteilsfragen und Tafelbild-Schlösser.',
      merkmale: ['Pixel-Spiel', 'Handy', '1945–1949'] },
    { id: 'brdquest-2j', name: 'BRD Quest 2J (zweijährige Ausbildung)',
      bereich: 'lernspiele', pfad: 'brdquest-2j/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'BRD Quest für zweijährige Ausbildungsberufe: kurze Texte und ein Wortspeicher in jedem Haus.',
      merkmale: ['Pixel-Spiel', 'Handy', 'Zweijährig'] },
    { id: 'euroquest-j2', name: 'Euro Quest J2 (Oberstufe)',
      bereich: 'lernspiele', pfad: 'euroquest-j2/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'Oberstufen-Fassung: Wer-bin-ich-Rätsel der EU-Organe, Zollschalter auf Zeit, Flipper-Vorhersage, am Ende weht die Europafahne.',
      merkmale: ['Pixel-Spiel', 'Handy', 'EU', 'J2'] },
    { id: 'brdquest-j2', name: 'BRD Quest J2 (Oberstufe)',
      bereich: 'lernspiele', pfad: 'brdquest-j2/index.html', status: 'aktiv', datum: '2026-11-24',
      kurz: 'Oberstufen-Fassung: Rollenspiel Opposition, Bundesrats-Abstimmung, Gesetzesweg, Wahlrechts-Fälle, 16 Länderwappen sammeln.',
      merkmale: ['Pixel-Spiel', 'Handy', 'Politisches System', 'J2'] },
    { id: 'coldwarquest', name: 'Cold War Quest (J2)',
      bereich: 'lernspiele', pfad: 'coldwarquest/index.html', status: 'aktiv', datum: '2026-11-25',
      kurz: 'Agent KS001 klärt die Leitfrage „Warum wurde der Kalte Krieg nie heiß?“: Truman-Doktrin und Zwei-Lager-Theorie, Stellvertreterkriege, Kubakrise aus Sicht von Washington und Moskau. Mit UV-Lampe, Tresoren und Aktenkoffer.',
      merkmale: ['Pixel-Spiel', 'Escape Room', 'Handy', 'Kalter Krieg', 'J2'] },
    { id: 'revolutionquest', name: 'Revolution Quest (WGE)',
      bereich: 'lernspiele', pfad: 'revolutionquest/index.html', status: 'aktiv', datum: '2026-11-27',
      kurz: 'Lehrling KS001 der Druckerei Roux klärt die Leitfrage „Wie kam Napoleon an die Macht?“: Generalstände und Ballhausschwur, Radikalisierung 1789–1794, Terror, Staatsstreich und Code civil. Mit Kerze, Tresoren und Tasche.',
      merkmale: ['Pixel-Spiel', 'Escape Room', 'Handy', 'Französische Revolution', 'WGE'] },
    { id: 'botticelli-escape', name: 'Escape Room: Das Rätsel der Mystischen Geburt (Weihnachten)',
      bereich: 'escape-rooms', pfad: 'botticelli-escape/index.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Botticelli führt durch seine Werkstatt: zwei Weihnachtsgeschichten lesen, Zahlen und Farben entschlüsseln, dann sechs Rätsel in der „Mystischen Geburt“ (1500) lösen.',
      merkmale: ['Escape Room', 'Interaktives Bild', 'Weihnachten', 'Religion'] },
    { id: 'napoleon-bund-quiz', name: '1, 2 oder 3: Napoleon und der Deutsche Bund (WGE)',
      bereich: 'revolution-1848', pfad: 'geschichte/napoleon-bund-quiz.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Zehn Fragen von Napoleons Kaiserkrönung über Villingen und das Ende des Reiches bis zum Deutschen Bund und dem Hambacher Fest.',
      merkmale: ['Quiz', '1, 2 oder 3', 'Auflösung', 'WGE'] },
    { id: 'vaterland-escape', name: 'Escape Room: Was ist des Deutschen Vaterland? (WGE)',
      bereich: 'revolution-1848', pfad: 'vaterland-escape/index.html', status: 'aktiv', datum: '2026-12-13',
      kurz: 'Arndts Lied von 1813 trifft die Karte von 1815: Wiener Kongress, Deutscher Bund und sechs Strophen-Stationen auf einer interaktiven Karte. Code knacken, Tresor öffnen.',
      merkmale: ['Escape Room', 'Interaktive Karte', 'Wiener Kongress', 'WGE'] },
    { id: 'phishing-escape', name: 'Escape Room: Phishing erkennen („Nachtschicht“)',
      bereich: 'escape-rooms', pfad: 'phishing-escape/index.html', status: 'aktiv', datum: '2026-11-25',
      kurz: 'Ein Hacker hat das Büro verriegelt: Phishing-Mails entlarven, Warnzeichen in der SMS finden, den echten Bank-Link wählen – 10 Minuten bis zur Tür. Ab Klasse 8 und für Fortbildungen.',
      merkmale: ['Escape Room', 'Handy', 'Medienbildung'] }
  ]
};

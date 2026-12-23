/* =====================================================================
   Fünfsatz-Trainer: Schritte, Satzanfänge und Checkliste
   ---------------------------------------------------------------------
   Nur hier werden Texte geändert. Die Technik steht in index.html.

   Jeder Schritt hat:
     id            kurzer Name ohne Umlaute, bitte nicht mehr ändern
                   (daran hängen die gespeicherten Texte der Schüler)
     name          Überschrift
     auftrag       ein kurzer Satz, steht auch am Beamer
     hilfe         eine Zeile Hilfe für die Schüler
     schleife      true = kommt bei „Weiteres Argument“ noch einmal
     satzanfaenge  Gruppen mit oder ohne titel; das „…“ am Ende
                   fällt beim Einfügen ins Schreibfeld weg
     weitere       andere Satzanfänge ab dem zweiten Argument
                   (darf fehlen, dann gelten die normalen)

   Ein Schritt kommt dazu oder fällt weg: einfach einen Block { … }
   ergänzen oder löschen, die Nummern passen sich an.
   ===================================================================== */

window.FUENFSATZ = {

  schritte: [
    {
      id: 'einleitung',
      name: 'Einleitung',
      auftrag: 'Geh auf die These oder deinen Vorredner ein.',
      hilfe: 'Worum geht es? Was wird behauptet?',
      satzanfaenge: [
        { titel: 'Zur These', saetze: [
          'In der These geht es um …',
          'Die These behauptet, dass …',
          'Umstritten ist, ob …'
        ] },
        { titel: 'Zum Vorredner', saetze: [
          'Du hast gesagt, dass …',
          'Ich stimme dir zu, denn …',
          'Das sehe ich anders, denn …'
        ] }
      ]
    },
    {
      id: 'argument',
      name: 'Argument',
      schleife: true,
      auftrag: 'Nenne ein Argument und begründe es.',
      hilfe: 'Was spricht für die These, was dagegen? Warum ist das so?',
      satzanfaenge: [
        { saetze: [
          'Für die These spricht, dass …',
          'Gegen die These spricht, dass …',
          'Ein wichtiger Grund ist, dass …'
        ] }
      ],
      weitere: [
        { saetze: [
          'Außerdem spricht dafür, dass …',
          'Dagegen spricht jedoch, dass …',
          'Andere sehen das kritisch, weil …'
        ] }
      ]
    },
    {
      id: 'fakten',
      name: 'Fakten',
      schleife: true,
      auftrag: 'Belege dein Argument mit Fakten.',
      hilfe: 'Nimm Zahlen, Gesetze oder Angaben aus dem Material und nenne die Quelle.',
      satzanfaenge: [
        { saetze: [
          'Im Material steht, dass …',
          'Die Zahlen zeigen, dass …',
          'Laut Grundgesetz …',
          'Laut …'
        ] }
      ]
    },
    {
      id: 'beispiel',
      name: 'Beispiel',
      schleife: true,
      auftrag: 'Zeig an einem Beispiel, was du meinst.',
      hilfe: 'Nimm einen konkreten Fall aus Betrieb, Schule, Alltag oder Nachrichten.',
      satzanfaenge: [
        { saetze: [
          'Das sieht man zum Beispiel an …',
          'Ein Beispiel dafür ist …',
          'In meinem Betrieb …'
        ] }
      ]
    },
    {
      id: 'fazit',
      name: 'Fazit',
      auftrag: 'Zieh ein Fazit: Stimmst du der These zu?',
      hilfe: 'Wäge ab, was für dich am schwersten wiegt. Bring kein neues Argument mehr.',
      satzanfaenge: [
        { saetze: [
          'Insgesamt überwiegt für mich, dass …',
          'Deshalb stimme ich der These zu.',
          'Deshalb lehne ich die These ab.',
          'Ich stimme der These nur teilweise zu, weil …'
        ] }
      ]
    }
  ],

  /* Steht nach dem Beispiel, bevor es weitergeht. */
  weichenfrage: 'Kontrovers heißt: alle Blickwinkel einbeziehen. Gibt es noch einen anderen?',

  /* Zum Abhaken unter dem fertigen Text. */
  checkliste: [
    'Am Anfang gehe ich auf die These oder den Vorredner ein.',
    'Jedes Argument ist begründet.',
    'Zu jedem Argument gibt es Fakten mit Quelle.',
    'Zu jedem Argument gibt es ein Beispiel.',
    'Ich habe verschiedene Blickwinkel einbezogen.',
    'Mein Fazit passt zu meinen Argumenten.'
  ]
};

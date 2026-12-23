# Mein Unterricht

**Startseite:** https://uxux412.github.io/unterricht2/

Statische Seite über GitHub Pages (Branch `main`), ohne Build-Schritt.

## Ordnung

Fach (Tür auf der Startseite), darin Themen, darin das Material. Jedes Material steht genau einmal: bei seinem Fach und Thema, egal ob Spiel, Quiz, Karte oder Übung. Was zu keinem Fach gehört, liegt unter „Sonstiges“.

## Aufbau

```
index.html              Startseite: vier Türen mit ihren Themen, Suche
geschichte/ religion/ gemeinschaftskunde/ sonstiges/
                        Fachseiten, nach Themen gegliedert
klassenarbeiten/        Sammelseite: alle Klassenarbeitsübungen (Textlink auf der Startseite)
spiele/                 Sammelseite: alle Lernspiele, Escape Rooms und Quizze (Textlink unter „Sonstiges“)
impressum/              Impressum & Datenschutz
data/inhalte.js         ⚑ zentrale Liste: Fächer, Themen, Materialien
assets/site.css         gemeinsames Aussehen
assets/site.js          baut Kopfzeile, Türen, Themen, Sammelseiten, Suche und QR-Fenster
assets/qrcode.js        erzeugt die QR-Codes im Browser (qrcode-generator von Kazuhiko Arase, MIT-Lizenz)
fuenfsatz/schritte.js   Schritte, Satzanfänge und Checkliste des Fünfsatz-Trainers (hier Texte ändern)
alles andere            die Materialien selbst, z. B. rundgemaelde/ oder besatzung.html
```

`https://uxux412.github.io/spiele/` (anderes Repo) lädt `data/inhalte.js` und die drei Dateien aus `assets/` von hier und ruft `Seite.spiele('/unterricht2/')` auf. Nach Änderungen daran diese Seite mitprüfen.

## Neues Material

1. Datei oder Ordner mit `index.html` anlegen.
2. In `data/inhalte.js` unter `materialien` eintragen (bei Bedarf vorher ein Thema unter `bereiche`). Die Felder sind dort oben erklärt.

Danach erscheint es automatisch auf der Fachseite und in der Suche, ein neues Thema auch in der Tür auf der Startseite.

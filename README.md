# Gruppenkasse

Kleines Werkzeug für gemeinsame Ausgaben: Reise, WG, Feier. Eintragen, wer was bezahlt hat, und sehen, wer wem wie viel schuldet, mit möglichst wenigen Überweisungen.

## Funktionen

- Mehrere Kassen mit beliebigen Personen
- Ausgaben in Euro oder schwedischen Kronen, den Kurs gibt man selbst ein
- Aufteilen gleichmäßig, nach Anteilen oder nach festen Beträgen
- Flussbild der offenen Beträge
- Rückzahlungen eintragen, Abrechnung als Text kopieren
- Einträge ändern, löschen und durchsuchen

## Starten

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt. Die Schriften kommen von Google Fonts, ohne Internet greift eine Systemschrift.

## Speicherung

- **Als Datei oder auf eigenem Webspace:** Die Kassen liegen nur im `localStorage` des jeweiligen Browsers und werden nicht zwischen Geräten geteilt.
- **Als Claude-Artefakt:** Die Kassen liegen in der gemeinsamen Datenbank des Artefakts.

## Berechnung

Alle Beträge werden in ganzen Cent gerechnet. Kronen werden beim Speichern mit dem eingegebenen Kurs in Euro umgerechnet, der Kurs bleibt am Eintrag stehen. Bis 15 Personen mit offenem Saldo ist die Zahl der Überweisungen die kleinstmögliche, darüber wird sie angenähert.

Die Rechnung prüft `node test.mjs`.

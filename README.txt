MYHOME PWA – INSTALLATION

Inhalt:
- index.html: App-Oberfläche und Funktionen
- manifest.webmanifest: PWA-Installationsdaten
- sw.js: Offline-Caching
- icon.svg: App-Symbol

WICHTIG:
Eine PWA muss über HTTPS (oder localhost) bereitgestellt werden, damit Installation
und Offline-Funktion auf Smartphones funktionieren. Die ZIP-Datei allein ist noch
keine installierte App und wird nicht automatisch im App Store veröffentlicht.

SO INSTALLIERST DU MYHOME:
1. Lade den gesamten Ordner auf einen HTTPS-Webhost hoch (z. B. GitHub Pages,
   Netlify oder einen eigenen Webserver). Die Dateien müssen zusammenbleiben.
2. Öffne die HTTPS-Adresse auf deinem Smartphone.
3. iPhone: In Safari auf Teilen tippen und "Zum Home-Bildschirm" wählen.
4. Android: In Chrome Menü öffnen und "App installieren" wählen.

BEDIENUNG:
- Produkt hinzufügen: "Hinzufügen", Name, Kategorie und Emoji eingeben.
- Ein Produkt aus der Produktablage mit dem Finger greifen und auf ein Regal ziehen.
- Ein Produkt im Schrank antippen, um es auszuwählen.
- Langes Drücken / Rechtsklick auf ein Produkt öffnet Bearbeiten.
- Fehlende Produkte sind ausgegraut und mit FEHLT markiert.
- Räume oben auswählen; über das Zahnrad kannst du einen Raum hinzufügen.
- Suche und Kategorienfilter helfen beim Finden.

DATENSCHUTZ:
Produkte, Fotos und Positionen werden in localStorage auf diesem Gerät gespeichert.
Es gibt keine Cloud-Synchronisierung und keinen Benutzer-Account. Beim Löschen der
Browserdaten können die gespeicherten Daten verloren gehen. Fotos werden verkleinert,
bevor sie lokal gespeichert werden.

HINWEIS ZUM DESIGN:
Der Schrank ist eine stilisierte 2.5D-Ansicht mit Regalen, Perspektivflächen und
Produkt-Emojis bzw. optionalen Produktfotos. Für echte frei drehbare 3D-Modelle
wäre eine zusätzliche 3D-Engine und passende Modelle nötig.

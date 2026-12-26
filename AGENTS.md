# AGENTS.md – Ilarias Zuhause

Haushalts-PWA (iOS Safari), deutsche UI, **kein Build-Schritt, keine Abhängigkeiten**. Einfach `index.html` öffnen (oder per `python3 -m http.server`).

Lies zuerst `docs/ARCHITECTURE.md` (Dateikarte, Zustand, Konventionen).

## Wichtigste Regeln
- `index.html` ist nur das Markup-Gerüst. Styles liegen in `css/`, Code in `js/`.
- Alle `js/*.js` teilen sich **einen globalen Scope** (klassische Scripts, kein ES-Module-System). Ladereihenfolge = Reihenfolge der `<script>`-Tags in `index.html`. Neue Datei ⇒ dort **und** in `sw.js` (`ASSETS`) eintragen.
- CSS-Reihenfolge zählt (Kaskade): `css/01…14` werden in dieser Reihenfolge geladen; spätere überschreiben frühere.
- Bei jeder Änderung an einer App-Datei in `sw.js` den `CACHE`-Namen hochzählen (`ilarias-zuhause-vNN`), sonst sehen iPhones die alte Version.
- Zustand `S` liegt in `localStorage['myhome.v1']`; bei Schema-Änderung `S.v` erhöhen und in `js/20-state.js` migrieren.
- Funktions-/Variablennamen sind global: keine Namen wählen, die schon existieren (z. B. nicht `sw`, `drag`, `lp`, `ld`) und keine `window`-Eigenschaften (`name`, `status`, `open`, `close`, `stop`, `top`, `event` …).
- Texte, Kommentare und Commit-Nachrichten auf Deutsch.

## Prüfen
`for f in js/*.js; do node --check $f; done`, dann Playwright/Chromium (Viewport 390×780) durchklicken: Tabs Übersicht, Einkauf, Wochenplan, Aufgaben; „+“-Knopf (Scannen/Sprechen); Produkt antippen; Wischen links/rechts.

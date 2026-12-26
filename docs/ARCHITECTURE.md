# Architektur – Ilarias Zuhause

Statische PWA ohne Build. Vanilla JS (ES5-Stil, `var`/`function`), HTML-Strings als Templates, ein globaler Klick-Handler.

```
index.html          Markup-Gerüst (Header, Raum-Leiste, Views, Tab-Leiste, FAB, Sheet-Container) + <link>/<script>-Tags
css/                14 Dateien, geladen in Nummernreihenfolge (Kaskade!)
js/                 22 Dateien, geladen in der Reihenfolge der <script>-Tags (ein globaler Scope)
sw.js               Service Worker (Offline-Cache, Liste ASSETS + CACHE-Name hochzählen)
manifest.webmanifest, icon*.svg/png
```

## Laufzeit-Modell
- **Zustand** `S` (localStorage `myhome.v1`, Schema-Version `S.v`): `S.rooms[]` = `{id,n,k,p:[],lb:[],c}`; Produkt = `{id,n,k,s,pos,px,ww,f,a,b,q,u,m,e,t,xl,bc}` (`s=null` ⇒ Lager, `e` Mengenschritt, `xl` sortierte ISO-Ablaufdaten, `bc` Strichcode); außerdem `S.list` (Einkauf), `S.recipes`, `S.plan`, `S.opt`, `S.todos`, `S.bc` (gemerkte Codes). Speichern mit `save()`.
- **UI-Zustand** `ui` (flüchtig): aktiver Tab `ui.tab` ∈ `over|list|rec|todo`, `ui.panel`, `ui.menu`, `ui.oopen` (offenes Produkt-Menü) …
- **Rendern**: `renderAll()` (`70-actions.js`) ruft die View-Renderer; jede View baut HTML-Strings und setzt `innerHTML` ihres Containers (`#v-over`, `#v-list`, `#v-rec`, `#v-todo`, `#tabs`, `#rStrip`).
- **Events**: ein `document`-Klick-Listener in `B0-events.js` verteilt per `closest('[data-…]')` (z. B. `data-open`, `data-qd`, `data-fa`, `data-tdone`). Gesten (Wischen, Ziehen, FAB) nutzen eigene `pointerdown/move/up`-Listener in den jeweiligen Dateien. Nach Wischen unterdrückt ein Capture-Klick-Listener den Folge-Klick.
- **Icons**: handgebaute Vektor-Bibliothek `window.VXL` (`vector-library.js`), `getIcon(kind)` in `10-icons.js` (`'v:id'`-Arten + Emoji + ältere SVGs).
- **Katalog**: `CATRAW` (Rohtext) → `CAT`/`CATBY` (`A1-catalog.js`).

## Dateikarte `js/` (Ladereihenfolge)
| Datei | Inhalt |
|---|---|
| `vector-library.js` | Eigener IIFE, setzt `window.VXL` (Vektor-Icons) |
| `00-config-themes.js` | `KEY`, `CAP`, Fach-Themes, Schrank-Vorschau (Altbestand) |
| `10-icons.js` | `ICONS`, `getIcon`, `svg()`-Helfer, Raum-Icons, `PRESET` |
| `20-state.js` | `S` laden/migrieren, `save`, `room`, `prod`, `esc`, `$`, `fixUnits` |
| `30-ui-state.js` | `ui`, Mengen/Einheiten (`qtyText`, `updQ`), Schrank-Rendering (Altbestand, nicht erreichbar) |
| `40-view-overview.js` | Tab **Übersicht**: `renderOver`, Produkt-Menü `opnHtml`, Haltbarkeit `x*`, `renderTabs` |
| `41-view-room-nav.js` | Listen-Drag `lp*`, Favoriten, Raum-Leiste `renderStrip`, Raum-Menü `renderMenu` |
| `42-view-list.js` | Tab **Einkauf**: Zutaten-Map, Vorschläge `sug*`, `renderList`, Wischen `ls*` |
| `50-view-recipes.js` | Tab **Wochenplan**: Rezepte `RCAT`, `renderRecipes`, Mahlzeiten-Drag, Sheets |
| `60-view-todos.js` | Tab **Aufgaben**: `td*`, Satz-Parser `tdParseQ`, Karten, Wischen `ts*`, `tdForm`, `renderTodos` |
| `70-actions.js` | `renderAll`, `toast`, `place`, `listAdd`, Einheiten, `delProd`, `openPanel/closePanel` |
| `80-dragdrop.js` | Produkte ziehen, Effekte (`burst`, `zoneFx`, `dropFx`) |
| `81-labels-deko.js` | Etiketten/Dekor-Sheets (Altbestand) |
| `82-swipe-overview.js` | Wischen in Übersicht-Zeilen (links löschen, rechts +Schritt) |
| `90-fab.js` | Runder „+“-Knopf: antippen oder halten+wischen (Scannen / Sprechen) |
| `91-voice.js` | Spracheingabe + deutscher Parser (`vParse`, `vDates`) |
| `92-scanner.js` | Strichcode: `BarcodeDetector`/ZXing (lazy, CDN) + Open Food/Beauty/Products Facts |
| `A0-sheet.js` | `sheet()`, `closeSheet()`, Wisch-zum-Schließen |
| `A1-catalog.js` | `CATRAW`, `CAT`, Icon-Zuordnung |
| `A2-sheets.js` | Dialoge: Katalog, Produkt, Einstellungen |
| `B0-events.js` | Globaler Klick-Handler |
| `B1-boot.js` | `renderAll()` beim Start, Resize/Load, Service-Worker-Registrierung |

## Dateikarte `css/`
`01` Grundlayout/Variablen · `02` Header · `03` Scanner/FAB · `04` Aufgaben v1 · `05` Wischen Liste · `06` Raumwahl · `07` Bühne/Schrank (Altbestand) · `08` Produktleiste, Platzieren, Formulare, Übersicht, Wochenplan · `09` Listen · `10` Tab-Leiste · `11` Sheets · `12` Scrollbars/Komponenten/`.pmx` · `13` Kompakt-Anpassungen · `14` Aufgaben-Stil (überschreibt 04).

## Stolpersteine
- Globaler Scope: `window`-Namen nicht überschreiben; Ladereihenfolge beachten – Code, der **beim Laden** läuft (z. B. Migrationen in `20-state.js`), darf nur Funktionen/Variablen aus **früheren** Dateien nutzen (Funktionsdeklarationen werden nicht über Dateigrenzen hochgezogen).
- `.lsug span{flex:1}` greift in Vorschlagszeilen; eigene Spans dort `.osp` nennen.
- Vermeide CSS-Klassen `.rc .dh .dm .dp .dl .zh .zm .za` (bereits belegt).
- In Chromium existiert `window.SpeechRecognition`; Mocks müssen beide Namen setzen.
- Schrank/Lager-Ansicht ist noch im Code, aber nicht erreichbar.

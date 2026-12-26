/* Start
   renderAll(), Resize/Load-Listener, Service-Worker-Registrierung.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
renderAll();
window.addEventListener('resize',projectRacks);window.addEventListener('orientationchange',projectRacks);window.addEventListener('load',projectRacks);
try{if(window.ResizeObserver)new ResizeObserver(projectRacks).observe($('cab'))}catch(e){}

/* ---------- Offline-Funktion (Service Worker) ---------- */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
 window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
}

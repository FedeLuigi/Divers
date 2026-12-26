/* Allround-Knopf (+)
   Rundes + unten rechts: antippen oder halten und wischen zu Scannen / Sprechen (FAB, fab*).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Allround-Knopf: antippen oder halten und wischen ---------- */
var FAB={open:false,down:false,t:0,sx:0,sy:0,drag:false,sel:null,was:false};
function fabSet(o){FAB.open=o;var w=$('scanFab');if(w)w.classList.toggle('open',o);var b=$('fabBtn');if(b)b.setAttribute('aria-expanded',o?'true':'false');if(!o)fabHi(null)}
function fabHi(a){FAB.sel=a;Array.prototype.forEach.call(document.querySelectorAll('.fb'),function(b){b.classList.toggle('hi',b.dataset.fa===a)})}
function fabAt(x,y){var r=null;Array.prototype.forEach.call(document.querySelectorAll('.fb'),function(b){var q=b.getBoundingClientRect();if(x>=q.left-20&&x<=q.right+20&&y>=q.top-6&&y<=q.bottom+6)r=b.dataset.fa});return r}
function fabRun(a){fabSet(false);if(a==='scan')scanSheet();else if(a==='voice')voiceSheet()}
document.addEventListener('pointerdown',function(e){var t=e.target;if(t.closest&&t.closest('#fabBtn')){FAB.down=true;FAB.t=Date.now();FAB.sx=e.clientX;FAB.sy=e.clientY;FAB.drag=false;FAB.was=FAB.open;try{t.closest('#fabBtn').setPointerCapture(e.pointerId)}catch(x){}if(!FAB.open)fabSet(true);return}
 if(FAB.open&&!(t.closest&&t.closest('#scanFab')))fabSet(false)});
document.addEventListener('pointermove',function(e){if(!FAB.down)return;if(Math.abs(e.clientX-FAB.sx)+Math.abs(e.clientY-FAB.sy)>10)FAB.drag=true;var a=fabAt(e.clientX,e.clientY);if(a!==FAB.sel)fabHi(a)});
function fabUp(e){if(!FAB.down)return;FAB.down=false;var held=FAB.drag||Date.now()-FAB.t>=300,a=e&&e.type==='pointerup'?fabAt(e.clientX,e.clientY):null;
 if(held){if(a)fabRun(a);else fabSet(false)}else if(FAB.was)fabSet(false)}
document.addEventListener('pointerup',fabUp);document.addEventListener('pointercancel',function(){FAB.down=false;fabSet(false)});
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('#scanFab'))e.preventDefault()});

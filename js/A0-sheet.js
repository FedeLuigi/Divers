/* Sheet-Infrastruktur
   sheet(), closeSheet(), Wisch-zum-Schliessen.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
function sheet(html){
 var s=$('sheet'),old=s.querySelector('.sbody'),top=old?old.scrollTop:0;
 s.innerHTML='<div class="grab"></div><div class="gz"></div><div class="sbody">'+html+'</div>';
 var ok=s.querySelector('.sbody > .ok');
 if(ok){var f=document.createElement('div');f.className='sfoot';f.appendChild(ok);s.appendChild(f)}
 s.classList.toggle('nofoot',!ok);
 $('scrim').classList.add('on');
 var nb=s.querySelector('.sbody');if(nb&&top)nb.scrollTop=top;
}
function closeSheet(){scanStop();voiceStop();var s=$('sheet');s.classList.remove('cat');$('scrim').classList.remove('on');s.innerHTML='';s.onclick=null;s.style.transform='';s.style.transition='';$('scrim').style.background=''}
/* Sheet nach unten wischen (oben am Rand anfassen) schliesst ihn */
(function(){var sh=$('sheet'),sc=$('scrim'),d=null;
 sh.addEventListener('pointerdown',function(e){if(!e.target.classList||!e.target.classList.contains('gz'))return;d={id:e.pointerId,y:e.clientY,t:Date.now(),dy:0};sh.style.transition='none';sh.style.animation='none';try{e.target.setPointerCapture(e.pointerId)}catch(x){}});
 sh.addEventListener('pointermove',function(e){if(!d||e.pointerId!==d.id)return;d.dy=Math.max(0,e.clientY-d.y);sh.style.transform='translateY('+d.dy+'px)';sc.style.background='rgba(40,30,15,'+(.42*Math.max(.2,1-d.dy/Math.max(sh.offsetHeight,1)))+')'});
 function end(e){if(!d||e.pointerId!==d.id)return;var dy=d.dy,v=dy/Math.max(Date.now()-d.t,1);d=null;sh.style.animation='';
  if(dy>90||(dy>30&&v>.5)){sh.style.transition='transform .2s ease-in';sh.style.transform='translateY(100%)';setTimeout(closeSheet,190)}
  else{sh.style.transition='transform .2s ease-out';sh.style.transform='';sc.style.background='';setTimeout(function(){sh.style.transition=''},220)}}
 sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end)})();

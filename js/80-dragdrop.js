/* Drag and Drop und Ablege-Animationen
   Ziehen von Produkten (startDrag, endDrag), Effekte (burst, zoneFx, dropFx).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Drag and Drop ---------- */
var press=null,drag=null;
function shelfAt(x,y){var els=document.elementsFromPoint(x,y);for(var i=0;i<els.length;i++){var s=els[i].closest&&els[i].closest('[data-shelf]');if(s)return +s.dataset.shelf}return null}
function overTray(x,y){var b=$('tray').getBoundingClientRect();return x>b.left&&x<b.right&&y>b.top-8&&y<b.bottom}
function startDrag(){
 if(!press||drag||(ui.tdel&&press.fromTray))return;
 var p=prod(press.id);if(!p)return;
 var g=document.createElement('div');g.className='ghost';g.innerHTML=psvg(p);document.body.appendChild(g);
 drag={id:press.id,g:g,fromShelf:p.s!=null&&!press.fromTray?p.s:null,hot:null,tray:false};
 press.el.classList.add('src');
 if(p.s!=null&&!press.fromTray){var am=useAmt(p),ut=UNITS.filter(function(x){return x[0]===(p.u||'pk')})[0]||UNITS[0];$('uzOneT').textContent='−'+String(am).replace('.',',')+' '+ut[2];$('uzAllT').textContent=cfgOf(roomOf(p.id)||room()).e?'kommt auf die Liste':'alles weg';$('usedZ').classList.add('on')}
 if(ui.panel){ui.panel=null;$('panel').classList.remove('on');document.querySelectorAll('[data-shelf].target').forEach(function(s){s.classList.remove('target')})}
 try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}
 moveGhost(press.lx,press.ly);
}
function moveGhost(x,y){
 if(!drag)return;
 drag.g.style.transform='translate('+(x-36)+'px,'+(y-36)+'px) scale(1.12) rotate(-4deg)';
 var pd=prod(drag.id),ou=null;
 if(pd&&pd.s!=null&&$('usedZ').classList.contains('on'))['Home','One','All'].forEach(function(k){var r=$('uz'+k).getBoundingClientRect();if(x>r.left&&x<r.right&&((y>r.top-14&&y<r.bottom+14)||(y-34>r.top&&y-34<r.bottom)))ou=k});
 if(ou!==drag.used){['Home','One','All'].forEach(function(k){$('uz'+k).classList.toggle('hot',ou===k)});drag.used=ou}
 var s=ou?null:shelfAt(x,y),t=!ou&&s==null&&overTray(x,y);
 if(s!==drag.hot){document.querySelectorAll('[data-shelf].hot').forEach(function(e){e.classList.remove('hot')});
  if(s!=null){var el=document.querySelector('[data-shelf="'+s+'"]');if(el)el.classList.add('hot')}drag.hot=s}
 var showTray=t&&!!pd&&pd.s!=null&&!$('usedZ').classList.contains('on');
 if(showTray!==drag.tray){$('tray').classList.toggle('hot',showTray);drag.tray=showTray}
}

/* ---------- Animationen beim Ablegen ---------- */
function burst(cx,cy,color,n,dx,dy,size,dur,grav){
 for(var i=0;i<n;i++){var d=document.createElement('i'),a=(Math.PI*2*i/n)+Math.random()*.6,r=dx*(.5+Math.random()*.7);
  var ex=Math.cos(a)*r,ey=Math.sin(a)*r*(dy/dx)+(grav||0);
  d.style.cssText='position:fixed;left:'+cx+'px;top:'+cy+'px;width:'+size+'px;height:'+size+'px;border-radius:'+(Math.random()<.5?'50%':'30%')+';background:'+color+';z-index:201;pointer-events:none;transform:translate(-50%,-50%)';
  document.body.appendChild(d);
  (function(d,ex,ey){var an=d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+ex+'px),calc(-50% + '+ey+'px)) scale(.2)',opacity:0}],{duration:dur+Math.random()*160,easing:'cubic-bezier(.2,.7,.3,1)'});an.onfinish=function(){d.remove()}})(d,ex,ey)}}
function floatText(cx,cy,txt,color){
 var d=document.createElement('b');d.textContent=txt;d.style.cssText='position:fixed;left:'+cx+'px;top:'+cy+'px;z-index:202;pointer-events:none;font:800 18px/1 inherit;font-family:inherit;color:'+color+';text-shadow:0 1px 0 #fff,0 0 6px #fff;transform:translate(-50%,-50%)';
 document.body.appendChild(d);var an=d.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-90%) scale(1.1)',opacity:1,offset:.25},{transform:'translate(-50%,-190%) scale(1)',opacity:0}],{duration:900,easing:'ease-out'});an.onfinish=function(){d.remove()}}
function zoneFx(k,id,x,y,g){
 var p=prod(id),k0=k;if(k==='One'&&p&&p.s==null)k='All';
 var col=(p&&p.a)||'#e6b865',z=$('uz'+k0),zr=z.getBoundingClientRect(),ic=z.querySelector('.dzi'),ir=ic.getBoundingClientRect();
 var cx=ir.left+ir.width/2,cy=ir.top+ir.height/2,from='translate('+(x-36)+'px,'+(y-36)+'px) scale(1.12) rotate(-4deg)';
 function at(sc,rot,dy){return 'translate('+(cx-36)+'px,'+(cy-36+(dy||0))+'px) scale('+sc+') rotate('+rot+'deg)'}
 function done(t,fn){setTimeout(fn,t)}
 function bump(){ic.animate([{transform:'scale(1)'},{transform:'scale(1.3)'},{transform:'scale(1)'}],{duration:320,easing:'cubic-bezier(.3,1.6,.5,1)'})}
 function fin(){g.remove();if(!drag){$('usedZ').classList.remove('on');['Home','One','All'].forEach(function(q){$('uz'+q).classList.remove('hot')})}}
 g.style.transition='none';
 var fly=g.animate([{transform:from},{transform:at(1,0)}],{duration:230,easing:'cubic-bezier(.3,.9,.4,1)',fill:'forwards'});
 if(k==='One'){
  fly.onfinish=function(){
   /* drei Bissen: das Produkt wird jedes Mal etwas kleiner, Krümel fliegen */
   var steps=[[.9,-6,.82],[.84,5,.74],[.78,-4,.66]],i=0;
   (function bite(){
    if(i>=steps.length){g.animate([{transform:at(.66,0),opacity:1},{transform:at(.5,0,-6),opacity:0}],{duration:240,fill:'forwards'}).onfinish=fin;return}
    var st=steps[i++];
    g.animate([{transform:at(1,0)},{transform:at(st[0]*1.12,st[1],0)},{transform:at(st[2],0)}],{duration:240,easing:'ease-out',fill:'forwards'});
    burst(cx+(i%2?10:-10),cy+4,col,6,26,40,6,520,36);bump();
    setTimeout(bite,250)})();
   floatText(cx,zr.top+8,$('uzOneT').textContent,'#a06a00')}}
 else if(k==='All'){
  fly.onfinish=function(){
   bump();burst(cx,cy,'#fff',10,42,42,9,560,6);burst(cx,cy,col,8,36,36,6,520,20);
   g.animate([{transform:at(1,0),opacity:1},{transform:at(1.2,-10),opacity:1,offset:.3},{transform:at(0,220),opacity:0}],{duration:520,easing:'ease-in',fill:'forwards'}).onfinish=fin;
   floatText(cx,zr.top+8,'✓','#c9573f')}}
 else{
  fly.onfinish=function(){
   var tr=$('tray').getBoundingClientRect(),tx=tr.left+58,ty=tr.top+tr.height/2-8;
   bump();
   var a=g.animate([{transform:at(1,0),opacity:1},{transform:at(1.05,0,-14),opacity:1,offset:.25},{transform:'translate('+(tx-36)+'px,'+(ty-36)+'px) scale(.7) rotate(0deg)',opacity:.9}],{duration:520,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'});
   a.onfinish=function(){fin();$('tray').animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:300,easing:'ease-out'});burst(tx,ty,'#d9ceb9',6,24,16,6,380,0)}}}
 /* Zone sichtbar halten, bis die Animation durch ist */
 return true}
function dropFx(id){
 var el=document.querySelector('.it[data-pid="'+id+'"]');if(!el||!el.animate)return;
 var r=el.getBoundingClientRect(),p=prod(id),col=(p&&p.a)||'#e6b865';
 el.animate([{transform:'translateY(-34px) scale(1.18)',opacity:.7},{transform:'translateY(2px) scale(.94,1.06)',opacity:1,offset:.55},{transform:'translateY(0) scale(1.06,.92)',offset:.75},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,.8,.4,1)'});
 setTimeout(function(){burst(r.left+r.width/2,r.bottom-2,'rgba(255,255,255,.85)',6,r.width*.6,8,6,420,0)},230)}
function endDrag(drop,x,y){
 if(!drag)return;
 var id=drag.id,ok=false,changed=false;
 if(drop){
  var s=drag.used?null:shelfAt(x,y);
  if(drag.used==='All'){usedUp(id);changed=true}
  else if(drag.used==='One'){useOne(id);changed=true}
  else if(drag.used==='Home'){unplace(id);changed=true}
  else if(s!=null){var pp=prod(id);if(pp&&pp.s!=null&&drag.fromShelf==null){addMore(pp);changed=true}else{ok=place(id,s,x,y);changed=ok}}
  else if(overTray(x,y)){var p=prod(id);if(p&&p.s!=null){unplace(id);changed=true}}
 }
 var keep=false,placedId=(drop&&!drag.used&&changed&&s!=null)?id:null;
 if(drop&&drag.used&&changed&&drag.g.animate){keep=zoneFx(drag.used,id,x,y,drag.g)}
 if(!keep){$('usedZ').classList.remove('on');['Home','One','All'].forEach(function(k){$('uz'+k).classList.remove('hot')});drag.g.remove()}
 document.querySelectorAll('[data-shelf].hot').forEach(function(e){e.classList.remove('hot')});$('tray').classList.remove('hot');
 drag=null;
 renderHome();renderCats();renderOver();renderFavs();
 if(placedId)dropFx(placedId);
}
document.addEventListener('pointerdown',function(e){
 if(drag||(e.pointerType==='mouse'&&e.button!==0))return;
 var el=e.target.closest&&e.target.closest('[data-pid]');
 if(!el||!(el.classList.contains('it')||el.classList.contains('pc')))return;
 press={el:el,id:el.dataset.pid,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:Date.now(),fromTray:el.classList.contains('pc'),touch:e.pointerType!=='mouse',timer:null};
 if(press.touch&&press.fromTray){press.timer=setTimeout(function(){if(press&&!drag)startDrag()},260)}
});
document.addEventListener('pointermove',function(e){
 if(!press)return;
 press.lx=e.clientX;press.ly=e.clientY;
 if(!drag){
  var dx=e.clientX-press.x,dy=e.clientY-press.y,ax=Math.abs(dx),ay=Math.abs(dy);
  if(press.fromTray&&press.touch){
   if(ay>8&&dy<0&&ay>ax*.7){clearTimeout(press.timer);startDrag()}
   else if(ax>10){clearTimeout(press.timer);press=null;return}
  }else if(ax+ay>6){startDrag()}
 }
 if(drag){e.preventDefault();moveGhost(e.clientX,e.clientY)}
},{passive:false});
function release(e,cancel){
 if(!press)return;clearTimeout(press.timer);
 var pr=press;press=null;
 if(drag){endDrag(!cancel,e.clientX,e.clientY);return}
 pr.el.classList.remove('src');
 if(!cancel&&Math.abs(e.clientX-pr.x)<10&&Math.abs(e.clientY-pr.y)<10&&Date.now()-pr.t<600){if(ui.tdel&&pr.fromTray)delProd(pr.id);else openPanel(pr.id,pr.el.classList.contains('it'))}
}
document.addEventListener('pointerup',function(e){release(e,false)});
document.addEventListener('pointercancel',function(e){release(e,true)});
document.addEventListener('touchmove',function(e){if((drag||ld)&&e.cancelable)e.preventDefault()},{passive:false});
/* Räume durch Wischen wechseln */
(function(){var cw=document.querySelector('.cabwrap'),sw=null;if(!cw)return;
 function ix(){var r=room();return S.rooms.indexOf(r)}
 function reset(){var c=$('cab');c.style.transition='transform .3s cubic-bezier(.2,.9,.3,1.15),opacity .25s';c.style.transform='';c.style.opacity='';setTimeout(function(){c.style.transition=''},320)}
 cw.addEventListener('pointerdown',function(e){
  if(drag||press||lp||ld||S.rooms.length<2||(e.pointerType==='mouse'&&e.button!==0))return;
  if(e.target.closest&&e.target.closest('.it,.lb,.lamp,button,.panel'))return;
  sw={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),dx:0,on:false}});
 cw.addEventListener('pointermove',function(e){
  if(!sw||e.pointerId!==sw.id)return;var dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(!sw.on){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.4){sw.on=true;try{cw.setPointerCapture(e.pointerId)}catch(x){}}else{if(Math.abs(dy)>12)sw=null;return}}
  var i=ix(),edge=(dx>0&&i===0)||(dx<0&&i===S.rooms.length-1),d=edge?dx*.22:dx;sw.dx=dx;sw.edge=edge;
  var c=$('cab');c.style.transition='none';c.style.transform='translateX('+d+'px) perspective(900px) rotateY('+(-d/16)+'deg) scale('+(1-Math.min(Math.abs(d),300)/2400)+')';c.style.opacity=String(1-Math.min(Math.abs(d),300)/700)});
 function end(e){if(!sw||e.pointerId!==sw.id)return;var w=sw;sw=null;if(!w.on)return;
  var v=Math.abs(w.dx)/Math.max(Date.now()-w.t,1);
  if(!w.edge&&(Math.abs(w.dx)>70||(Math.abs(w.dx)>30&&v>.45))){
   var dir=w.dx<0?1:-1,c=$('cab');c.style.transition='transform .17s ease-in,opacity .17s';c.style.transform='translateX('+(-dir*130)+'px) perspective(900px) rotateY('+(dir*14)+'deg) scale(.92)';c.style.opacity='0';
   setTimeout(function(){var n=S.rooms[ix()+dir];if(!n){reset();return}S.room=n.id;ui.panel=null;ui.menu=false;save();renderAll();
    var c2=$('cab'),t2=$('tray');[c2,t2].forEach(function(el){el.style.setProperty('--sx',(dir*90)+'px');el.style.setProperty('--ry',(-dir*12)+'deg');el.classList.remove('swin');void el.offsetWidth;el.classList.add('swin');el.addEventListener('animationend',function f(){el.classList.remove('swin');el.removeEventListener('animationend',f)})});
    var pl=$('roomBtn');pl.style.setProperty('--rx',(dir*14)+'px');pl.classList.remove('bump');void pl.offsetWidth;pl.classList.add('bump');setTimeout(function(){pl.classList.remove('bump')},500)},170)}
  else reset()}
 cw.addEventListener('pointerup',end);cw.addEventListener('pointercancel',end)})();
/* Beschriftungen anlegen, ziehen und bearbeiten */

/* Wischen in der Uebersicht und Klick-Unterdrueckung
   Zeilen nach links (loeschen) / rechts (mehr) wischen (sw*), Klick-Unterdrueckung nach Wisch.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var swp=null,swT=0,SWD=100,SWA=96;
function swBand(d,T){var a=Math.abs(d);return a<=T?a:T+(a-T)*.3}
function swSet(w,dx){var T=w.dir>0?SWA:SWD,a=swBand(dx,T);w.r.style.setProperty('--sx',(w.dir>0?a:-a)+'px');w.lb.style.width=a+'px';var rdy=Math.abs(dx)>=T;if(rdy!==w.rdy){w.rdy=rdy;w.lb.classList.toggle('rdy',rdy);try{if(rdy&&navigator.vibrate)navigator.vibrate(8)}catch(x){}}}
document.addEventListener('pointerdown',function(e){var r=e.target.closest&&e.target.closest('.orow');if(!r||ui.tab!=='over'||ui.oe||e.target.closest('[data-ocart]'))return;swp={r:r,x:e.clientX,y:e.clientY,dx:0,on:false}});
document.addEventListener('pointermove',function(e){if(!swp)return;var dx=e.clientX-swp.x,dy=e.clientY-swp.y;
 if(!swp.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){swp=null;return}
  if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.4){var bt=swp.r.querySelector('[data-open]'),pp=bt&&prod(bt.dataset.open);if(!pp){swp=null;return}
   swp.dir=dx<0?-1:1;swp.p=pp;swp.id=pp.id;swp.on=true;swp.rdy=false;swp.r.classList.add('swing');
   var lb=document.createElement('span');lb.className='swa '+(swp.dir>0?'add':'del');
   if(swp.dir>0){swp.st=swStep(pp);lb.innerHTML=I.plus+qtyText({q:swp.st,u:pp.u||'pk'})}else lb.innerHTML=I.trash+'Löschen';
   swp.r.appendChild(lb);swp.lb=lb}
  else return}
 swp.dx=swp.dir>0?Math.max(0,dx):Math.min(0,dx);swSet(swp,swp.dx)});
function swStep(p){var k=p.n.toLowerCase(),s=null;CAT.forEach(function(g){g[1].forEach(function(x){if(s==null&&x[0].toLowerCase()===k&&+x[7]>0)s=+x[7]})});if(!s){var u=p.u||'pk';s=(u==='g'||u==='ml')?100:1}return s}
function swClean(r,lb){r.classList.remove('swing','swgo','swback','swcol');r.style.removeProperty('--sx');r.style.height='';if(lb&&lb.parentNode)lb.remove()}
function swAdd(s0){var r=s0.r,p=s0.p,ok=Math.abs(s0.dx)>=SWA;
 r.classList.add('swback');r.style.setProperty('--sx','0px');s0.lb.style.transition='width .3s ease';s0.lb.style.width='0px';
 if(ok&&p){var oq=p.q,ou=p.u;if(!p.u)p.u='pk';p.q=Math.round(((p.q==null||isNaN(p.q)?0:p.q)+s0.st)*100)/100;touch(p);save();setTimeout(function(){swClean(r,s0.lb);renderOver();renderHome();toast(p.n+': +'+qtyText({q:s0.st,u:p.u})+', jetzt '+qtyText(p)+'.','Rückgängig',function(){p.q=oq;p.u=ou;save();renderAll()})},300)}
 else setTimeout(function(){swClean(r,s0.lb)},420)}
function swEnd(){if(!swp)return;var s0=swp;swp=null;if(!s0.on)return;swT=Date.now();var r=s0.r;if(s0.dir>0){swAdd(s0);return}
 if(Math.abs(s0.dx)>=SWD){var id=s0.id,w=r.offsetWidth;r.classList.add('swgo');s0.lb.style.transition='width .2s ease-in';s0.lb.style.width=w+'px';r.style.setProperty('--sx',(-w)+'px');
  setTimeout(function(){r.style.height=r.offsetHeight+'px';void r.offsetHeight;r.classList.add('swcol');r.style.height='0px';setTimeout(function(){delProd(id)},200)},190)}
 else{r.classList.add('swback');r.style.setProperty('--sx','0px');s0.lb.style.transition='width .3s ease';s0.lb.style.width='0px';setTimeout(function(){swClean(r,s0.lb)},420)}}
document.addEventListener('pointerup',swEnd);document.addEventListener('pointercancel',swEnd);
document.addEventListener('click',function(e){if(Date.now()-swT<350){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='listIn'){e.preventDefault();var b=document.querySelector('[data-lact="add"]');if(b)b.click()}});
document.addEventListener('focusout',function(e){var t=e.target;if(t.id!=='expIn'||!t.value)return;var pe=ui.panel&&prod(ui.panel.pid);if(!pe)return;if(String(t.value).replace(/\D/g,'').length>=4)xCommit(pe,t.value)});
/* Menge im Produktfenster speichern */
document.addEventListener('input',function(e){
 var t=e.target;if(t.id==='ovIn'){ui.oq=t.value;renderOver();return}
 if(t.id==='hq'){hsFind(t.value);return}
 if(t.id==='listIn'){sugUpdate(t.value);return}
 if(t.id==='expIn'){var pe=ui.panel&&prod(ui.panel.pid);if(!pe)return;var del=/^delete/.test(e.inputType||'');t.value=xMask(t.value);if(!del&&t.value.length===5){t.value=t.value+'.'+new Date().getFullYear();try{t.setSelectionRange(6,10)}catch(x){}return}if(t.value.length===10&&!(t.selectionStart===6&&t.selectionEnd===10))xCommit(pe,t.value);return}
 if(t.id!=='qtyIn'&&t.id!=='qtyU')return;
 var p=ui.panel&&prod(ui.panel.pid);if(!p)return;touch(p);
 if(t.id==='qtyIn'){var v=parseFloat(String(t.value).replace(',','.'));p.q=isNaN(v)||v<0?null:v;if(p.q!=null&&!p.u)p.u='pk'}
 else p.u=t.value;
 save();updQ(p);if(ui.oopen){var sm=document.querySelector('.orow.open small');if(sm)sm.textContent=qtyText(p)||'–'}else{renderOver();renderFavs()}
});

/* ---------- Klicks ---------- */

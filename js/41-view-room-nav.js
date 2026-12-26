/* Listen-Platzierung, Raum-Leiste, Raum-Menue
   Drag in Listen (lp*), Favoriten, Raum-Leiste (renderStrip) und Raum-Menue (renderMenu).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var LP={t:null,iv:null,d:false,el:null,x:0,y:0,cy:0,off:0,until:0,sc:null};
function lpScroller(el){var n=el.parentNode;while(n&&n!==document.body){if(n.scrollHeight>n.clientHeight+2){var o=getComputedStyle(n).overflowY;if(o==='auto'||o==='scroll')return n}n=n.parentNode}return null}
function lpClean(){if(LP.g){LP.g.remove();LP.g=null}[].forEach.call(document.querySelectorAll('.dtg'),function(n){n.classList.remove('dtg')});if(ui.menu){ui.menu=false;renderMenu()}}
function lpTgt(){var els=document.elementsFromPoint(LP.cx,LP.cy),t=null,more=false;for(var i=0;i<els.length;i++){var n=els[i];if(!n.closest)continue;var b=n.closest('#rStrip [data-room],#roomMenu [data-room]');if(b){t=b;break}if(n.closest('#roomBtn,#rmore')){more=true;break}}
 if(more&&!ui.menu){ui.menu=true;renderMenu()}return t}
function lpMove(pid,tid){var rm=room(),p=rm.p.filter(function(x){return String(x.id)===String(pid)})[0],t=S.rooms.filter(function(r){return String(r.id)===String(tid)})[0];if(!p||!t||t===rm)return false;
 rm.p.splice(rm.p.indexOf(p),1);p.s=null;delete p.pos;delete p.o;t.p.push(p);touch(p);ui.oopen=null;save();renderAll();
 try{var b=document.querySelector('#rStrip [data-room="'+t.id+'"]');if(b&&b.animate)b.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:360,easing:'ease-out'})}catch(e){}return true}
function lpPlace(){var el=LP.el;if(!el||!LP.d)return;var par=el.parentNode,y=LP.cy,sc=LP.sc;
 if(!LP.g){var gp=prod(el.dataset.pid);if(gp){var g=document.createElement('div');g.className='flyic dg';g.style.width=g.style.height='52px';g.innerHTML=psvg(gp);document.body.appendChild(g);LP.g=g}}
 if(LP.g){LP.g.style.left=(LP.cx-26)+'px';LP.g.style.top=(LP.cy-70)+'px'}
 var tt=lpTgt();[].forEach.call(document.querySelectorAll('.dtg'),function(n){n.classList.remove('dtg')});LP.tg=null;
 if(tt&&String(tt.dataset.room)!==String(S.room)){tt.classList.add('dtg');LP.tg=tt.dataset.room;return}
 if(sc){var sr=sc.getBoundingClientRect();if(y<sr.top+70)sc.scrollTop-=12;else if(y>sr.bottom-70)sc.scrollTop+=12}
 el.style.transform='none';
 for(var g=0;g<3;g++){var pv=el.previousElementSibling,nx=el.nextElementSibling;
  if(pv&&pv.classList.contains('orow')){var pr=pv.getBoundingClientRect();if(y<pr.top+pr.height/2){par.insertBefore(el,pv);continue}}
  if(nx&&nx.classList.contains('orow')){var nr=nx.getBoundingClientRect();if(y>nr.top+nr.height/2){par.insertBefore(nx,el);continue}}
  break}
 var r=el.getBoundingClientRect();el.style.transform='translateY('+(y-LP.off-r.top)+'px) scale(1.02)'}
function lpEnd(save_){clearTimeout(LP.t);clearInterval(LP.iv);var el=LP.el,was=LP.d;LP.d=false;LP.el=null;var tg=LP.tg;LP.tg=null;if(was){lpClean();if(save_&&tg&&el&&lpMove(el.dataset.pid,tg)){LP.until=Date.now()+450;return}}
 if(!was)return;LP.until=Date.now()+450;if(el){el.style.transform='';el.classList.remove('lpd')}
 if(save_){var rm=room(),i=0;[].forEach.call(document.querySelectorAll('#overBody .orow[data-pid]'),function(n){var p=rm.p.filter(function(x){return x.id===n.dataset.pid||String(x.id)===n.dataset.pid})[0];if(p)p.o=i++});save()}
 renderOver()}
document.addEventListener('pointerdown',function(e){if(e.button>0||!e.isTrusted)return;var b=e.target.closest&&e.target.closest('#overBody .orow > .row[data-open]');if(!b||ui.oopen)return;
 clearTimeout(LP.t);LP.x=e.clientX;LP.y=e.clientY;LP.cx=e.clientX;LP.cy=e.clientY;LP.pid=e.pointerId;LP.el=b.parentNode;
 LP.t=setTimeout(function(){var el=LP.el;if(!el||!el.isConnected)return;LP.d=true;LP.sc=lpScroller(el);var r=el.getBoundingClientRect();LP.off=LP.y-r.top;el.classList.add('lpd');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}
  try{b.dispatchEvent(new PointerEvent('pointercancel',{pointerId:LP.pid,bubbles:true}))}catch(x){}
  lpPlace();clearInterval(LP.iv);LP.iv=setInterval(lpPlace,30)},420)},true);
document.addEventListener('pointermove',function(e){if(!e.isTrusted)return;
 if(LP.d){e.stopPropagation();e.preventDefault();LP.cx=e.clientX;LP.cy=e.clientY;lpPlace();return}
 if(LP.t&&LP.el&&(Math.abs(e.clientX-LP.x)>8||Math.abs(e.clientY-LP.y)>8)){clearTimeout(LP.t);LP.el=null}},true);
document.addEventListener('pointerup',function(e){if(!e.isTrusted)return;if(LP.d){e.stopPropagation();lpEnd(true)}else{clearTimeout(LP.t);LP.el=null}},true);
document.addEventListener('pointercancel',function(e){if(!e.isTrusted)return;if(LP.d)lpEnd(true);else{clearTimeout(LP.t);LP.el=null}},true);
document.addEventListener('touchmove',function(e){if(LP.d&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
document.addEventListener('contextmenu',function(e){if(LP.d||LP.t&&LP.el)e.preventDefault()});
document.addEventListener('click',function(e){if(Date.now()<LP.until){e.stopPropagation();e.preventDefault()}},true);
function renderFavs(){
 var h='<h2>Favoriten</h2>',any=false;
 S.rooms.forEach(function(r){var l=r.p.filter(function(p){return p.f});if(!l.length)return;any=true;
  h+='<div class="group"><h3><span>'+esc(r.n)+'</span></h3>'+l.map(function(p){return '<button class="row" data-open="'+p.id+'">'+psvgC(p)+esc(p.n)+'<small>'+(p.s!=null?where(p.s):'im Lager')+'</small></button>'}).join('')+'</div>'});
 if(!any)h+='<p class="note">Noch keine Favoriten. Öffne ein Produkt per Tipp und tippe auf das Herz.</p>';
 $('favsBody').innerHTML=h;
}
function renderStrip(){var st=$('rStrip'),rb=$('roomBtn');if(!st||!rb)return;var hide=ui.tab==='list'||ui.tab==='rec'||ui.tab==='todo',rs=S.rooms,hd=document.querySelector('header'),br=hd&&hd.querySelector('.brand b'),tw=0;if(br){var rg=document.createRange();rg.selectNodeContents(br);tw=rg.getBoundingClientRect().width}var avail=hd?hd.clientWidth-36-tw-14:0,use=!hide&&rs.length>1&&rs.length*38+8+36<=avail;
 st.classList.toggle('on',use);rb.style.display=(hide||use)?'none':'';if(!use)return;
 var key=rs.map(function(r){return r.id+r.k}).join('|'),fresh=st.dataset.key!==key;
 if(fresh){st.dataset.key=key;st.innerHTML='<i class="rhl"></i>'+rs.map(function(r){return '<button data-room="'+r.id+'" aria-label="'+esc(r.n)+'" title="'+esc(r.n)+'">'+svg(r.k)+'</button>'}).join('')+'<button class="rmore" id="rmore" aria-label="Alle Räume und verwalten"><svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><circle cx="3" cy="7" r="1.6"/><circle cx="7" cy="7" r="1.6"/><circle cx="11" cy="7" r="1.6"/></svg></button>'}
 var hl=st.querySelector('.rhl'),idx=0;rs.forEach(function(r,i){if(r.id===S.room)idx=i});
 if(fresh){hl.style.transition='none'}
 Array.prototype.forEach.call(st.querySelectorAll('[data-room]'),function(b,i){b.classList.toggle('on',i===idx)});
 hl.style.transform='translateX('+(idx*38)+'px)';if(fresh){void hl.offsetWidth;hl.style.transition=''}}
window.addEventListener('resize',function(){renderStrip()});
function renderMenu(){
 $('roomMenu').innerHTML=S.rooms.map(function(r){return '<button role="menuitem" class="'+(r.id===S.room?'cur':'')+'" data-room="'+r.id+'">'+svg(r.k)+esc(r.n)+'<small>'+(r.all?S.rooms.reduce(function(a,x){return a+x.p.length},0):r.p.length)+'</small></button>'}).join('')+'<button role="menuitem" class="mgr" data-mgr="1">'+I.grid+'Räume verwalten</button>';
 $('roomMenu').classList.toggle('on',ui.menu);
 $('roomBtn').setAttribute('aria-expanded',ui.menu);renderStrip();
}
/* Symbol zum eingetippten Namen: erst eigene Produkte, dann Katalog, dann Teiltreffer */

/* Aktionen und Render-Zentrale
   renderAll, toast, place, Einkaufsliste (listAdd), Einheiten (convU), Produkt loeschen, openPanel/closePanel.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Aktionen ---------- */
var tT;
/* Meldungen sind abgeschaltet */
function toast(){}
function place(id,shelf,x,y){
 var r=roomOf(id),p=prod(id,r);if(!p)return false;var wasL=p.s==null;
 var list=onShelf(r,shelf).filter(function(q){return q.id!==id});
 if(list.length>=CAP){toast('Dieses Fach ist voll (max. '+CAP+' Artikel).');return false}
 if(shelf>=DL){var sl=doorSlots(r,shelf,id),t=-1,bk=-1;
  if(typeof x==='number'&&typeof y==='number'){var rks=[].slice.call(document.querySelectorAll('[data-shelf="'+shelf+'"] .rack')),bd=1e9;
   rks.forEach(function(e,i){var b=e.getBoundingClientRect(),dy=y<b.top?b.top-y:y>b.bottom?y-b.bottom:0,d=dy*1000+Math.abs(y-(b.top+b.bottom)/2);if(d<bd){bd=d;bk=i}});
   if(bk>=0){var b2=rks[bk].getBoundingClientRect(),j=x>(b2.left+b2.right)/2?1:0;t=bk*2+j;if(sl[t])t=bk*2+(1-j);if(sl[t])t=-1}}
  if(t<0){var bb=-1,bs=1e9;for(var i=0;i<8;i++)if(!sl[i]){var dd=Math.abs(Math.floor(i/2)-Math.max(bk,0))*2+i%2;if(dd<bs){bs=dd;bb=i}}t=bb}
  if(t<0){toast('Diese Tür ist voll (max. '+CAP+' Artikel).');return false}
  p.s=shelf;p.pos=t;sl.forEach(function(q,i){if(q)q.pos=i});touch(p);if(wasL)applyMin(p);save();ui.pop=id;return true}
 var o=shelfLay(r,shelf).filter(function(q){return q.id!==id}),n1=o.length+1,w=sw(n1),px=1,it=document.querySelector('[data-shelf="'+shelf+'"] .items');
 if(typeof x==='number'&&it){var b=it.getBoundingClientRect();if(b.width>0)px=(x-b.left)/b.width}
 px=Math.max(w/2,Math.min(1-w/2,px));
 p.s=shelf;p.px=px;
 var all=o.concat([p]).sort(function(a,b){return a.px-b.px}),pi=all.indexOf(p),m;
 for(m=pi-1;m>=0;m--)all[m].px=Math.min(all[m].px,all[m+1].px-w);
 for(m=pi+1;m<all.length;m++)all[m].px=Math.max(all[m].px,all[m-1].px-0+w);
 for(m=0;m<all.length;m++)all[m].px=Math.max(all[m].px,m?all[m-1].px+w:w/2);
 for(m=all.length-1;m>=0;m--)all[m].px=Math.min(all[m].px,m<all.length-1?all[m+1].px-w:1-w/2);
 var fin=o.concat([p]).sort(function(a,b){return a.px-b.px});fin.forEach(function(q,i){q.pos=i});
 touch(p);if(wasL)applyMin(p);
 save();ui.pop=id;return true;
}
/* Genommene Produkte kommen automatisch auf die Einkaufsliste (abschaltbar in den Einstellungen) */
function buyAmt(p){return {q:packAmt(p),u:p.u||'pk'}}
function setBuy(e,p){var b=buyAmt(p);e.q=b.q;e.u=b.u}
function listAdd(p,r){
 if(!r||!cfgOf(r).e)return null;
 var L=LST(),nm=p.n.toLowerCase(),ex=null;
 L.forEach(function(x){if(x.n.toLowerCase()===nm)ex=x});
 if(ex){if(!ex.done)return null;ex.done=false;if(ex.q==null)setBuy(ex,p);return {e:ex,fresh:false}}
 var e={id:nid(),n:p.n,k:p.k,a:p.a,b:p.b,done:false};setBuy(e,p);L.push(e);return {e:e,fresh:true}
}
/* Mindestmenge: kommt ein Produkt aus dem Lager in den Schrank, wird sie als Menge eingesetzt (wenn weniger da ist) */
function uSel(id,val){val=val||'pk';var cur=UNITS.filter(function(u){return u[0]===val})[0]||UNITS[0];
 return '<div class="usel" id="'+id+'" data-val="'+cur[0]+'" data-old="'+cur[0]+'"><button type="button" class="ubtn" data-usel="1" aria-label="Einheit wählen"><span>'+cur[1]+'</span><svg viewBox="0 0 28 28" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11l7 7 7-7"/></svg></button><div class="ulist">'+UNITS.map(function(u){return '<button type="button" data-uopt="'+u[0]+'" class="'+(u[0]===cur[0]?'on':'')+'">'+u[1]+'</button>'}).join('')+'</div></div>'}
var STD={pk:1,st:1,kg:1,l:1,g:500,ml:500};
function convU(v,f,t){if(v==null||isNaN(v))return v;if(f===t)return v;var r;
 if(f==='g'&&t==='kg'||f==='ml'&&t==='l')r=v/1000;else if(f==='kg'&&t==='g'||f==='l'&&t==='ml')r=v*1000;
 else if(f==='kg'&&t==='l'||f==='l'&&t==='kg'||f==='g'&&t==='ml'||f==='ml'&&t==='g')r=v;
 else r=DEFQ[t]||1;
 return Math.round(r*1000)/1000}
function stdAmt(p){return STD[p.u||'pk']||1}
function applyMin(p){if(!p.u)p.u='pk';if(p.q==null||isNaN(p.q)||p.q<=0)p.q=(p.m!=null&&!isNaN(p.m)&&p.m>0)?p.m:stdAmt(p);else if(p.m!=null&&!isNaN(p.m)&&p.q<p.m)p.q=p.m}
function addMore(p){if(p.q==null||isNaN(p.q)||p.q<=0)applyMin(p);else p.q=Math.round((p.q+packAmt(p))*100)/100;touch(p);save();ui.pop=p.id}
function readMin(p){var i=$('minIn'),u=$('minU');if(!i)return;var v=parseFloat(String(i.value).replace(',','.'));p.m=isNaN(v)||v<0?null:v;if(u)p.u=u.dataset.val}
function touch(p){if(p)p.t=Date.now()}
function listUndo(res){if(!res)return;if(res.fresh)S.list=LST().filter(function(x){return x!==res.e});else res.e.done=true}
function unplace(id){var p=prod(id);if(!p)return;var os=p.s,op=p.pos,r=roomOf(id);p.s=null;touch(p);listAdd(p,r);save()}
function delProd(id){var rm=roomOf(id),p=prod(id);if(!rm||!p)return;var idx=rm.p.indexOf(p);rm.p.splice(idx,1);ui.panel=null;ui.oopen=null;save();renderAll();toast(p.n+' gelöscht.','Rückgängig',function(){rm.p.splice(Math.min(idx,rm.p.length),0,p);save();renderAll()})}
function delLabel(l){var rr=roomOf2(l),idx=rr.lb.indexOf(l);if(idx<0)return;rr.lb.splice(idx,1);save();renderAll();toast('Beschriftung gelöscht.','Rückgängig',function(){rr.lb.splice(Math.min(idx,rr.lb.length),0,l);save();renderAll()})}
function hsFind(v){var el=$('hsug');if(!el)return;var q=String(v||'').trim().toLowerCase();if(!q){el.hidden=true;el.innerHTML='';return}var l=room().p.filter(function(p){return p.n.toLowerCase().indexOf(q)>=0}).sort(function(a,b){return (a.n.toLowerCase().indexOf(q)===0?0:1)-(b.n.toLowerCase().indexOf(q)===0?0:1)||a.n.localeCompare(b.n,'de')}).slice(0,8);el.hidden=false;el.innerHTML=l.length?l.map(function(p){return '<button data-open="'+p.id+'">'+psvgC(p)+'<span class="hn"><span>'+esc(p.n)+'</span><small>'+(p.s!=null?where(p.s):'im Lager')+'</small></span><b>'+(qtyText(p)||'–')+'</b></button>'}).join(''):'<div class="hno">Nichts gefunden</div>'}
function openPanel(id,view){var p=prod(id);if(!p)return;ui.panelAt=Date.now();ui.panel={pid:id,sel:p.s!=null?p.s:0,view:true,tray:!view};renderHome()}
function closePanel(){ui.panel=null;if(ui.from){ui.tab=ui.from;ui.from=null;renderAll();return}renderHome()}


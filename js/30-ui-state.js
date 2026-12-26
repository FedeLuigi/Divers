/* UI-Zustand und Schrank-Darstellung
   Objekt ui (aktiver Tab, Panel, Menue), Mengen/Einheiten-Helfer (qtyText, updQ), Schrank-Rendering (shelf*, door*, projectRacks).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- UI-Zustand ---------- */
var ui={tab:'over',panel:null,menu:false,pop:null,undo:null};

var UNITS=[['pk','Packung','Pkg.'],['kg','kg','kg'],['g','g','g'],['l','Liter','l'],['ml','ml','ml'],['st','Stück','Stk.']];
function qtyText(p){if(p.q==null||isNaN(p.q))return '';var u=UNITS.filter(function(x){return x[0]===(p.u||'pk')})[0]||UNITS[0];return String(Math.round(p.q*100)/100).replace('.',',')+' '+u[2]}
function updQ(p){[].forEach.call(document.querySelectorAll('.it[data-pid="'+p.id+'"] .tag'),function(t){t.textContent=qtyText(p)||'–'});var el=document.querySelector('.pc[data-pid="'+p.id+'"]');if(!el)return;var q=el.querySelector('.q'),t=qtyText(p);if(!t){if(q)q.remove();return}if(!q){q=document.createElement('em');q.className='q';el.appendChild(q)}q.textContent=t}
/* Mehrere Stück sehen mehr aus: ab 3 zwei Symbole hintereinander, ab 5 drei */
function copies(p){var q=p.q,u=p.u||'pk';if(q==null||isNaN(q)||(u!=='pk'&&u!=='st'))return 1;q=Math.floor(q);return q>=5?3:q>=3?2:1}
function stackSvg(p){var n=copies(p),sv=psvg(p);if(n<2)return sv;var s=1/(1+.1*(n-1)),h='';
 for(var j=n-1;j>=1;j--)h+='<span class="bk" style="transform:translate('+(j*10)+'%,'+(-j*2)+'%);filter:brightness('+(1-.07*j)+')">'+sv+'</span>';
 return '<span class="stk" style="transform:translateX('+(-(n-1)*5*s)+'%) scale('+s+')">'+h+'<span class="fr">'+sv+'</span></span>'}
function itB(p,s){return '<button class="it'+(ui.pop===p.id?' pop':'')+'" data-pid="'+p.id+'" aria-label="'+esc(p.n)+', '+where(s)+'">'+stackSvg(p)+(xState(p)?'<i class="xb '+xState(p)+'">!</i>':'')+(cfgOf(room()).k?'<i class="tag">'+(qtyText(p)||'–')+'</i>':'')+'</button>'}
/* Fächer: Produkte stehen frei, p.px ist die Mitte (0 bis 1) entlang des Bretts */
function sw(n){return n<=3?.33:Math.min(.25,1/n)}
function shelfDivs(r,s){return LB(r).filter(function(l){return l.d&&l.s===s&&lbOk(r,l)}).map(function(l){return l.px}).sort(function(a,b){return a-b})}
function shelfLay(r,s){var l=onShelf(r,s).sort(function(a,b){var x=typeof a.px==='number'?a.px:a.pos/100,y=typeof b.px==='number'?b.px:b.pos/100;return x-y});
 if(l.some(function(p){return typeof p.px!=='number'}))l.forEach(function(p,i){p.px=(i+.5)/l.length});
 var w=sw(l.length),dv=shelfDivs(r,s),T=.014,g=[],i,k;for(i=0;i<=dv.length;i++)g.push([]);
 l.forEach(function(p){var c=0;while(c<dv.length&&p.px>=dv[c])c++;g[c].push(p)});
 g.forEach(function(a,c){if(!a.length)return;var lo=c?dv[c-1]+T:0,hi=c<dv.length?dv[c]-T:1,ww=Math.min(w,(hi-lo)/a.length);
  for(k=0;k<a.length;k++){a[k].ww=ww;a[k].px=Math.max(a[k].px,k?a[k-1].px+ww:lo+ww/2)}
  for(k=a.length-1;k>=0;k--)a[k].px=Math.min(a[k].px,k<a.length-1?a[k+1].px-ww:hi-ww/2)});
 return l}
function shelfHtml(r,s){var l=shelfLay(r,s),w0=sw(l.length);return l.map(function(p){var w=p.ww||w0;return itB(p,s).replace('<button class="it','<button style="left:'+((p.px-w/2)*100).toFixed(2)+'%;width:'+(w*100).toFixed(2)+'%" class="it')}).join('')}
/* Beschriftungen: freie Schilder im Fach, r.lb = [{id,t,c,s,px}] */
function LB(r){r=r||room();return r.lb||(r.lb=[])}
function lbFind(id){for(var i=0;i<S.rooms.length;i++){var l=(S.rooms[i].lb||[]).filter(function(x){return x.id===id})[0];if(l)return l}return null}
function lbOk(r,l){var c=cfgOf(r);return l.s!=null&&(l.s<c.n||(c.y==='k'&&l.s>=10&&l.s<10+c.f))}
function lbHtml(r,s){return LB(r).filter(function(l){return l.s===s&&lbOk(r,l)}).map(function(l){if(l.d)return '<div class="dv" data-lid="'+l.id+'" style="left:'+(l.px*100).toFixed(1)+'%;'+dvVars(l)+'"></div>';return '<div class="lb k'+(l.c||0)+'" data-lid="'+l.id+'" style="left:'+(l.px*100).toFixed(1)+'%">'+esc(l.t)+'</div>'}).join('')}
function shelfBox(r,s){var lh=lbHtml(r,s),hl=LB(r).some(function(l){return !l.d&&l.s===s&&lbOk(r,l)});return '<div class="items">'+shelfHtml(r,s)+lh+'</div>'}
/* Türen: 4 Halterungen mit je 2 Plätzen = 8 Plätze. p.pos ist der Platz (0 bis 7), Produkte können an beliebiger Stelle stehen. */
function doorSlots(r,s,skip){var a=[null,null,null,null,null,null,null,null],rest=[];
 onShelf(r,s).forEach(function(p){if(p.id===skip)return;var i=p.pos;if(typeof i==='number'&&i>=0&&i<8&&i===Math.floor(i)&&!a[i])a[i]=p;else rest.push(p)});
 rest.forEach(function(p){for(var i=0;i<8;i++)if(!a[i]){a[i]=p;break}});return a}
function door(s){
 var a=doorSlots(room(),s),h='<i class="dbg"></i>';
 for(var k=0;k<4;k++)h+='<div class="rack" data-rack="'+k+'">'+[0,1].map(function(j){var p=a[k*2+j];return p?itB(p,s):'<span class="slot"></span>'}).join('')+'</div>';
 return h;
}
function tgt(s){return ''}


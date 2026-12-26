/* Ansicht Uebersicht
   renderHome, Panel (renderPanel), Tab-Leiste, Haltbarkeit (x*-Funktionen), Produkt-Menue (opnHtml), renderOver.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Rendern ---------- */
/* Reihen an den Türen mit der Türperspektive verzerren: 2D-Matrix aus der echten 3D-Transformation der Türfläche (am Mittelpunkt der Reihe linearisiert) */
function projectRacks(){
 try{
  [].forEach.call(document.querySelectorAll('.door'),function(d){
   var bg=d.querySelector('.dbg');if(!bg)return;
   var cs=getComputedStyle(bg),M=new DOMMatrix(cs.transform==='none'?undefined:cs.transform),o=cs.transformOrigin.split(' '),ox=parseFloat(o[0])||0,oy=parseFloat(o[1])||0;
   function P(x,y){var q=new DOMPoint(x-ox,y-oy,0,1).matrixTransform(M),w=q.w||1;return {x:q.x/w+ox,y:q.y/w+oy}}
   [].forEach.call(d.querySelectorAll('.rack'),function(r){
    var rx=r.offsetLeft,ry=r.offsetTop,w=r.offsetWidth,h=r.offsetHeight,cx=rx+w/2,cy=ry+h-12,s=10;
    var p0=P(cx,cy),pl=P(rx,cy),pr=P(rx+w,cy),pv=P(cx,cy+s),pv2=P(cx,cy-s);
    var a=(pr.x-pl.x)/w,b=(pr.y-pl.y)/w,c=(pv.x-pv2.x)/(2*s),dd=(pv.y-pv2.y)/(2*s);
    var e=p0.x-rx-a*(w/2)-c*(h-12),f=p0.y-ry-b*(w/2)-dd*(h-12);
    r.style.transform='matrix('+a+','+b+','+c+','+dd+','+e+','+f+')';
   });
  });
 }catch(err){}
}
function renderHome(){
 var r=room();
 $('roomName').textContent=r.n;$('roomDots').innerHTML=S.rooms.length>1?S.rooms.map(function(x){return '<b'+(x===r?' class="on"':'')+'></b>'}).join(''):'';
 $('roomIcon').innerHTML='<span class="ri" style="display:block;width:24px;height:24px">'+svg(r.k).replace('<svg','<svg width="24" height="24"')+'</span>';
 var cf=cfgOf(r);
 var cab=cf.d?'<div class="door l'+tgt(DL)+'" data-shelf="'+DL+'">'+door(DL)+'</div>':'';
 cab+='<div class="inner"><button class="lamp" data-lamp="1" aria-label="Licht an oder aus"><i></i></button>';
 for(var s=0;s<cf.n;s++){
  var its=shelfHtml(r,s);
  cab+='<div class="shelf'+tgt(s)+'" data-shelf="'+s+'">'+shelfBox(r,s)+'<div class="board"></div></div>';
 }
 if(cf.y==='k'){cab+='<div class="fdiv"><span>❄ Tiefkühler</span></div><div class="frz" style="flex:'+cf.f+'">';
  for(var fs=10;fs<10+cf.f;fs++){var fits=shelfHtml(r,fs);cab+='<div class="shelf'+tgt(fs)+'" data-shelf="'+fs+'">'+shelfBox(r,fs)+'<div class="board"></div></div>'}
  cab+='</div>'}
 cab+='</div>'+(cf.d?'<div class="door r'+tgt(DR)+'" data-shelf="'+DR+'">'+door(DR)+'</div>':'');
 var ce=$('cab');ce.className='cab'+(cf.d?'':' nodoors')+(cf.l?'':' nolight')+(cf.y==='k'?' fridge':'');ce.setAttribute('style',themeStyle(themesOf(cf)[cf.t],cf.l));ce.innerHTML=cab;$('stage').style.setProperty('--n',cf.n+(cf.y==='k'?cf.f:0));
 ui.pop=null;
 var tv=!!OPT().tv,unp=r.p.filter(function(p){return p.s==null}).length;$('stage').classList.toggle('notray',!tv);
 var hs=$('hsrow'),hq0=$('hq');if(hs){var hv=hq0?hq0.value:'';hs.innerHTML='<div class="hsw"><span class="hsi">'+I.search+'</span><input id="hq" type="search" placeholder="Im Schrank suchen" autocomplete="off" aria-label="Im Schrank suchen" value="'+esc(hv)+'"></div><button class="hstg'+(tv?' on':'')+'" data-htg="1" aria-pressed="'+tv+'">'+I.home+'Lager'+(unp?' · '+unp:'')+'</button>';if(hq0&&document.activeElement===hq0){var nq=$('hq');nq.focus();nq.setSelectionRange(hv.length,hv.length)}}
 var lm=ui.tm==='l';
 var tray='<div class="thead"><div class="tseg"><button data-tm="p" class="'+(lm?'':'on')+'">Produkte</button><button data-tm="l" class="'+(lm?'on':'')+'">Deko</button></div><button class="tdelb'+(ui.tdel?' on':'')+'" data-tdel="1" aria-label="Löschen-Modus" aria-pressed="'+(!!ui.tdel)+'"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14h30M19 14V9h10v5M13 14l2 27h18l2-27"/></svg></button><button class="add" id="btnAdd">'+I.plus+(lm?'Neu':'Hinzufügen')+'</button></div><div class="strip'+(ui.tdel?' tdm':'')+'" id="strip">';
 if(lm){if(!LB(r).filter(function(l){return !l.d||l.tpl}).length)tray+='<div class="empty">Noch keine Deko. Tippe auf Neu.</div>';LB(r).forEach(function(l){if(l.d&&!l.tpl)return;if(l.d){tray+='<button class="lcard dcard" data-lid="'+l.id+'" aria-label="Trennwand"><span class="dvp" style="'+dvVars(l)+'"></span><span class="dvt">Trennwand</span></button>';return}tray+='<button class="lcard" data-lid="'+l.id+'" aria-label="'+esc(l.t)+'"><span class="lb k'+(l.c||0)+' pv">'+esc(l.t)+'</span>'+(lbOk(r,l)?'<span class="chk">'+I.chk+'</span>':'')+'</button>'})}
 else{if(!r.p.length)tray+='<div class="empty">Noch nichts hier. Tippe auf Hinzufügen.</div>';
 r.p.map(function(p,i){return [p,i]}).sort(function(a,b){return (b[0].t||0)-(a[0].t||0)||a[1]-b[1]}).forEach(function(x){var p=x[0];tray+='<button class="pc" data-pid="'+p.id+'" aria-label="'+esc(p.n)+'">'+psvg(p)+(qtyText(p)?'<em class="q">'+qtyText(p)+'</em>':'')+(p.s!=null?'<span class="chk">'+I.chk+'</span>':'')+'<span>'+esc(p.n)+'</span></button>'});
 }
 $('tray').innerHTML=tray+'</div>';
 renderPanel();
 projectRacks();
}
function panelActs(p){var h='';
 if(p.s!=null)h+='<button class="used" data-act="used">'+I.chk+'Verbraucht</button>';
 if(ui.panel&&ui.panel.tray)h+='<div class="prow">'+(p.s!=null?'<button data-act="unplace">Ins Lager</button>':'')+'<button data-act="del">Löschen</button></div>';
 return h}
/* Verbraucht: raus aus dem Schrank, Menge leeren, auf die Einkaufsliste (wenn aktiv) */
function usedUp(id){var p=prod(id);if(!p)return;var r=roomOf(id),os=p.s,op=p.pos,oq=p.q,onl=cfgOf(r).e;p.s=null;p.q=null;touch(p);var res=listAdd(p,r);save();
 toast(p.n+' ist verbraucht'+(onl?' und kommt auf die Einkaufsliste.':'.'),'Rückgängig',function(){listUndo(res);p.s=os;p.pos=op;p.q=oq;save();renderAll()})}
function niceStep(v){var N=[.01,.02,.05,.1,.2,.25,.5,1,2,5,10,20,25,50,100,125,250,500],b=N[0];N.forEach(function(n){if(Math.abs(n-v)<Math.abs(b-v))b=n});return b}
function useAmt(p){var u=p.u||'pk',m=p.m!=null&&!isNaN(p.m)&&p.m>0?p.m:null,e=p.e!=null&&!isNaN(p.e)&&p.e>0?p.e:null;
 if(u==='st'||u==='pk')e=e||1;else if(!e)e=m?niceStep(m/4):stdAmt(p);
 if(m&&e>m)e=m;return Math.round(e*100)/100}
function packAmt(p){return Math.round((p.m!=null&&!isNaN(p.m)&&p.m>0?p.m:stdAmt(p))*100)/100}
function useOne(id){var p=prod(id);if(!p)return;var am=useAmt(p);
 if(p.q==null||isNaN(p.q)||p.q-am<=0.0001){usedUp(id);return}
 var oq=p.q;p.q=Math.round((p.q-am)*100)/100;touch(p);save();
 toast(p.n+': '+qtyText({q:am,u:p.u})+' gebraucht, noch '+qtyText(p)+'.','Rückgängig',function(){p.q=oq;save();renderAll()})}
function renderPanel(){
 var el=$('panel');
 if(!ui.panel||ui.panel.inline){el.classList.remove('on');el.innerHTML='';return}
 var p=prod(ui.panel.pid);if(!p){ui.panel=null;el.classList.remove('on');return}
 if(ui.panel.view){var qt=qtyText(p);
  el.innerHTML='<div class="phead"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(p.n)+'</span><button class="x" data-act="close" aria-label="Schließen">'+I.x+'</button></div><div class="qrow qstep" style="margin:8px 0 0"><button class="qb" data-qd="-1" aria-label="Weniger">−</button><input id="qtyIn" type="text" inputmode="decimal" autocomplete="off" placeholder="Menge" value="'+(p.q!=null?String(p.q).replace('.',','):'')+'" aria-label="Menge"><button class="qb" data-qd="1" aria-label="Mehr">+</button></div><div class="qrow" style="margin:6px 0 0">'+uSel('qtyU',p.u)+'</div>'+xField(p)+panelActs(p);
  
  el.classList.add('on');return}
 var h='<div class="phead">Produkt platzieren<button class="x" data-act="close" aria-label="Schließen">'+I.x+'</button></div>'+
  '<div class="pimg">'+psvg(p)+'</div><div class="pname">'+esc(p.n)+'</div><div class="plabel">Menge:</div><div class="qrow"><input id="qtyIn" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 2" value="'+(p.q!=null?p.q:'')+'" aria-label="Menge">'+uSel('qtyU',p.u)+'</div>'+xField(p)+'<div class="plabel">Platz wählen:</div>';
 h+='<div class="sopts">'+locs(room()).map(function(i){return '<button class="opt'+(ui.panel.sel===i?' on':'')+'" data-sel="'+i+'"><span>'+where(i)+'</span></button>'}).join('')+'</div>';
 h+='<button class="ok" data-act="confirm">Bestätigen</button><div class="prow">'+
  (p.s!=null?'<button data-act="unplace">Ins Lager</button>':'')+'<button data-act="del">Löschen</button></div>';
 el.innerHTML=h;el.classList.add('on');try{el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
function renderTabs(){
 var sf=$('scanFab');if(sf)sf.hidden=ui.tab!=='over'||!!room().all;var rb=$('roomBtn');if(rb){var hide=ui.tab==='list'||ui.tab==='rec'||ui.tab==='todo';rb.style.display=hide?'none':'';if(hide&&ui.menu){ui.menu=false;renderMenu()}}
 var gb=$('btnSettings');if(gb)gb.style.visibility=(ui.tab==='cats'||ui.tab==='todo')?'hidden':'';
 var br=document.querySelector('header .brand');if(br){var tt=ui.tab==='over'?esc(room().n):ui.tab==='list'?'Einkaufsliste':ui.tab==='rec'?'Wochenplan':ui.tab==='todo'?'Aufgaben':'';br.innerHTML=tt?'<b>'+tt+'</b>':''}
 var t=[['over','Übersicht','bars'],['list','Einkauf','cart'],['rec','Wochenplan','book'],['todo','Aufgaben','todo']];
 $('tabs').innerHTML=t.map(function(x){return '<button data-tab="'+x[0]+'" class="'+(ui.tab===x[0]?'on':'')+((x[0]==='over'&&xSoon())||(x[0]==='todo'&&tdAlert())?' xdot':'')+'"'+(ui.tab===x[0]?' aria-current="page"':'')+'>'+I[x[2]]+'<span>'+x[1]+'</span></button>'}).join('');
 ['home','cats','over','favs','list','rec','todo'].forEach(function(v){$('v-'+v).classList.toggle('on',ui.tab===v)});renderStrip();
}
function placedCount(r){return r.p.filter(function(p){return p.s!=null}).length}
function renderCats(){
 var h='<h2>Räume</h2><div class="grid2">';
 S.rooms.forEach(function(r){var n=placedCount(r),t=r.p.length;if(r.all){S.rooms.forEach(function(x){t+=x.p.length;n+=placedCount(x)})}
  h+='<div class="rcw"><button class="rcx rcn" data-renroom="'+r.id+'" aria-label="Raum '+esc(r.n)+' umbenennen"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15l.8-3.6L12.4 2.8a1.7 1.7 0 0 1 2.4 2.4L6.2 13.8z"/></svg></button><button class="rcx" data-delroom="'+r.id+'" aria-label="Raum '+esc(r.n)+' löschen">'+I.x+'</button><button class="rc" data-room="'+r.id+'">'+svg(r.k).replace('<svg','<svg width="44" height="44"')+'<b>'+esc(r.n)+'</b><small>'+n+' von '+t+' eingeräumt</small><div class="bar"><i style="width:'+(t?Math.round(n/t*100):0)+'%"></i></div></button></div>'});
 h+='<div class="rc new"><input id="newRoom" maxlength="20" placeholder="Neuer Raum" autocomplete="off" aria-label="Name des neuen Raums"><button data-act="addroom">Raum anlegen</button></div></div>';
 $('catsBody').innerHTML=h;
}
function OPT(){return S.opt||(S.opt={})}
/* Produkt fliegt als kleines Symbol in den Einkauf-Tab */
function flyToCart(btn,p){
 try{var row=btn.closest('.orow'),ic=row&&row.querySelector('.row svg'),dst=document.querySelector('#tabs [data-tab="list"] svg');if(!ic||!dst||!ic.animate)return;
  var a=ic.getBoundingClientRect(),d=dst.getBoundingClientRect(),g=document.createElement('div');
  g.className='flyic';g.innerHTML=psvg(p);g.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px';document.body.appendChild(g);
  var dx=d.left+d.width/2-(a.left+a.width/2),dy=d.top+d.height/2-(a.top+a.height/2);
  var an=g.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(dx*.45)+'px,'+(dy*.45-70)+'px) scale(1.15)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+dy+'px) scale(.3)',opacity:.6}],{duration:650,easing:'cubic-bezier(.45,.05,.55,.95)'});
  an.onfinish=function(){g.remove();var t=dst.closest('button');if(t&&t.animate)t.animate([{transform:'scale(1)'},{transform:'scale(1.3)'},{transform:'scale(1)'}],{duration:320,easing:'ease-out'})};
 }catch(e){}}
function onList(p){var nm=p.n.toLowerCase();return LST().filter(function(x){return x.n.toLowerCase()===nm&&!x.done})[0]}
function xList(p){return p.xl||(p.x?[p.x]:[])}
function xFirst(p){var l=xList(p);return l.length?l[0]:null}
function xDaysOf(x){var a=String(x).split('-');if(a.length!==3)return null;var d=new Date(+a[0],+a[1]-1,+a[2]),t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5)}
function xDays(p){var f=xFirst(p);return f?xDaysOf(f):null}
function xFmt(x){if(!x)return '';var a=x.split('-');return a[2]+'.'+a[1]+'.'+a[0]}
function xStD(d){return d==null?'':d<0?'xr':d<=3?'xo':d<=7?'xy':''}
function xState(p){return xStD(xDays(p))}
function xTxD(d,x){return d<0?'abgelaufen':d===0?'heute':d===1?'morgen':d<=3?'in '+d+' Tagen':xFmt(x).slice(0,6)}
function xParse(v){var d=String(v).replace(/\D/g,'');if(d.length===4)d+=new Date().getFullYear();if(d.length<6||d.length===7)return null;var dd=+d.slice(0,2),mm=+d.slice(2,4),yy=d.length>=8?+d.slice(4,8):2000+ +d.slice(4,6);var dt=new Date(yy,mm-1,dd);if(dt.getDate()!==dd||dt.getMonth()!==mm-1)return null;return yy+'-'+('0'+mm).slice(-2)+'-'+('0'+dd).slice(-2)}
function xMask(v){var d=String(v).replace(/\D/g,'').slice(0,8),o=d.slice(0,2);if(d.length>2)o+='.'+d.slice(2,4);if(d.length>4)o+='.'+d.slice(4);return o}
function xAdd(p,x){var l=xList(p).slice();if(l.indexOf(x)<0)l.push(x);l.sort();p.xl=l;delete p.x}
function xDel(p,x){p.xl=xList(p).filter(function(y){return y!==x});delete p.x;if(!p.xl.length)delete p.xl}
function xChips(p){return xList(p).map(function(x){var d=xDaysOf(x);return '<button class="xchip '+xStD(d)+'" data-xdel="'+x+'" aria-label="Datum '+xFmt(x)+' entfernen"><b>'+xFmt(x)+'</b>'+(d<=3?'<em>'+xTxD(d,x)+'</em>':'')+'<span>✕</span></button>'}).join('')}
function xField(p){return '<div class="plabel" style="margin-top:8px">Ablaufdaten:</div><div id="xchips" class="xchips">'+xChips(p)+'</div><div class="qrow xrow"><input id="expIn" type="text" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="TT.MM.JJJJ" aria-label="Ablaufdatum hinzufügen"><button class="xadd" data-act="xadd" aria-label="Datum hinzufügen">'+I.plus+'</button></div>'}
function xPills(p){var l=xList(p);if(!l.length)return '';return '<span class="xds">'+l.slice(0,4).map(function(x){var d=xDaysOf(x);return '<span class="xd '+xStD(d)+'">'+xTxD(d,x)+'</span>'}).join('')+(l.length>4?'<span class="xd">+'+(l.length-4)+'</span>':'')+'</span>'}
function xSoon(){return S.rooms.some(function(r){return r.p.some(function(p){var d=xDays(p);return d!=null&&d<=3})})}
function xCommit(p,raw,keep){var x=xParse(raw);if(!x)return false;xAdd(p,x);touch(p);save();var c=$('xchips');if(c)c.innerHTML=xChips(p);var ei=$('expIn');if(ei)ei.value='';renderOver();renderHome();if(ui.oopen){var e2=$('expIn');if(e2)e2.focus()}return true}
function isLow(p){return p.m!=null&&p.q!=null&&!isNaN(p.q)&&p.q<p.m}
function opnHtml(p){return '<div class="opn pmx"><div class="pm-s"><span class="pm-l">Menge</span><div class="pm-q"><div class="qrow qstep"><button class="qb" data-qd="-1" aria-label="Weniger">−</button><input id="qtyIn" type="text" inputmode="decimal" autocomplete="off" placeholder="Menge" value="'+(p.q!=null?String(p.q).replace('.',','):'')+'" aria-label="Menge"><button class="qb" data-qd="1" aria-label="Mehr">+</button></div><div class="qrow pm-u">'+uSel('qtyU',p.u)+'</div></div></div><div class="pm-s"><span class="pm-l">Ablaufdatum</span><div id="xchips" class="xchips">'+xChips(p)+'</div><div class="qrow xrow pm-xr"><input id="expIn" type="text" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="Ablaufdatum TT.MM.JJJJ" aria-label="Ablaufdatum hinzufügen"><button class="xadd" data-act="xadd" aria-label="Datum hinzufügen">'+I.plus+'</button></div></div><div class="pm-a"><button class="pm-del" data-act="del">'+I.trash+'Löschen</button><button class="pm-ok" data-act="close">Fertig</button></div></div>'}
function opnHtmlOld(p){return '<div class="opn"><div class="orw1"><div class="qrow qstep" style="margin:0"><button class="qb" data-qd="-1" aria-label="Weniger">−</button><input id="qtyIn" type="text" inputmode="decimal" autocomplete="off" placeholder="Menge" value="'+(p.q!=null?String(p.q).replace('.',','):'')+'" aria-label="Menge"><button class="qb" data-qd="1" aria-label="Mehr">+</button></div><div class="qrow" style="margin:0">'+uSel('qtyU',p.u)+'</div></div><div class="orw2"><span class="plabel">Ablauf</span><div id="xchips" class="xchips">'+xChips(p)+'</div><div class="qrow xrow"><input id="expIn" type="text" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="TT.MM.JJJJ" aria-label="Ablaufdatum hinzufügen"><button class="xadd" data-act="xadd" aria-label="Datum hinzufügen">'+I.plus+'</button></div></div><div class="prow"><button data-act="del">Löschen</button><button data-act="close">Fertig</button></div></div>'}
function renderOver(){
 var r=room(),o=OPT(),n=placedCount(r),t=r.p.length;
 var h='';ui.oe=false;
 function rows(list){if(ui.oe)return list.map(function(p){var q=qtyText(p)||'0';return '<div class="orow"><div class="row">'+psvgC(p)+'<span class="nm"><span class="nt">'+esc(p.n)+'</span>'+xPills(p)+'</span></div><div class="ost"><button data-oq="-1" data-id="'+p.id+'" aria-label="weniger">−</button><b'+(isLow(p)?' class="low"':'')+'>'+q+'</b><button data-oq="1" data-id="'+p.id+'" aria-label="mehr">+</button><button class="odel" data-odel="'+p.id+'" aria-label="'+esc(p.n)+' löschen">'+I.trash+'</button></div></div>'}).join('');return list.map(function(p){var on=!!onList(p),q=qtyText(p);return '<div class="orow'+(ui.oopen===p.id?' open':'')+'" data-pid="'+p.id+'"><button class="row" data-open="'+p.id+'">'+psvgC(p)+'<span class="nm"><span class="nt">'+esc(p.n)+'</span>'+xPills(p)+'</span>'+(q?'<small'+(isLow(p)?' class="low"':'')+'>'+q+'</small>':'')+'</button><button class="ocart'+(on?' on':'')+'" data-ocart="'+p.id+'" aria-label="'+esc(p.n)+' auf die Einkaufsliste'+(on?' (schon '+(onList(p).c||1)+'x)':'')+'">'+I.cart+(on&&(onList(p).c||1)>1?'<b class="cn">'+onList(p).c+'</b>':'')+'</button></div>'+(ui.oopen===p.id?opnHtml(p):'')}).join('')}
 var l=r.p.slice();if(o.onlyIn)l=l.filter(function(p){return p.s!=null});
 var oq=String(ui.oq||'').trim().toLowerCase(),ovf=$('ovIn')&&document.activeElement===$('ovIn');
 ui.osug=[];var sg='';
 if(oq){l=l.filter(function(p){return p.n.toLowerCase().indexOf(oq)>=0});
  var have={};r.p.forEach(function(p){have[p.n.toLowerCase()]=1});var seen={},cs=[];
  CAT.forEach(function(g){g[1].forEach(function(x){var k=x[0].toLowerCase();if(seen[k]||have[k])return;var n=k.indexOf(oq),a=String(x[5]||'').toLowerCase().indexOf(oq);if(n<0&&a<0)return;seen[k]=1;cs.push([x,n===0?0:n>0?1:2])})});
  cs.sort(function(a,b){return a[1]-b[1]||a[0][0].length-b[0][0].length});ui.osug=cs.slice(0,5).map(function(c){return {x:c[0]}});
  if(!have[oq]&&!seen[oq])ui.osug.push({cn:String(ui.oq).trim()});
  ui.oqty=ui.oqty||{};
  sg='<div class="lsug">'+ui.osug.map(function(u,i){var x=u.x,key=u.cn?'#c':x[0],un=u.cn?'pk':x[2],step=(!u.cn&&x[7])||((un==='g'||un==='ml')?100:1),q=ui.oqty[key];if(q==null)q=(!u.cn&&!isNaN(x[6])&&x[6]>0)?x[6]:1;u.q=q;u.un=un;u.step=step;u.key=key;
   return '<div class="osr"><button class="osn" data-osug="'+i+'">'+(u.cn?'<span class="osp">＋</span>':svgC(x[1],x[3],x[4]))+'<span class="ost2"><span>'+esc(u.cn?u.cn:x[0])+'</span><small>'+(u.cn?'neu anlegen':'hinzufügen')+'</small></span></button><span class="osq"><button data-osq="'+i+'|-1" aria-label="weniger">−</button><b>'+qtyText({q:q,u:un})+'</b><button data-osq="'+i+'|1" aria-label="mehr">+</button></span><button class="osa" data-osug="'+i+'" aria-label="hinzufügen">'+I.plus+'</button></div>'}).join('')+'</div>'}
 h+='<div class="addrow"><input id="ovIn" maxlength="30" placeholder="'+(r.all?'Produkte durchsuchen':'Produkt suchen oder hinzufügen')+'" autocomplete="off" aria-label="'+(r.all?'Produkte durchsuchen':'Produkt suchen oder hinzufügen')+'" value="'+esc(ui.oq||'')+'"></div>';
 var by=o.sort||'az';
 l.sort(function(a,b){
  if(by==='az'){var oa=a.o==null?1e9:a.o,ob=b.o==null?1e9:b.o;if(oa!==ob)return oa-ob}
  if(by==='low'){var d=(isLow(b)?1:0)-(isLow(a)?1:0);if(d)return d}
  else if(by==='recent'){var d2=(b.t||0)-(a.t||0);if(d2)return d2}
  return a.n.localeCompare(b.n,'de')});
 var wx=l.filter(function(p){return xFirst(p)}).sort(function(a,b){return xFirst(a)<xFirst(b)?-1:xFirst(a)>xFirst(b)?1:((a.o==null?1e9:a.o)-(b.o==null?1e9:b.o))||a.n.localeCompare(b.n,'de')}),nx=l.filter(function(p){return !xFirst(p)});
 if(wx.length){var so=wx.filter(function(p){return xDays(p)<=3}),la=wx.filter(function(p){return xDays(p)>3});
  if(so.length)h+='<div class="xhead warn">⚠ Läuft bald ab · 3 Tage oder weniger</div><div class="group xwarn">'+rows(so)+'</div>';
  if(la.length)h+='<div class="xhead">Mit Ablaufdatum, zuerst ablaufend oben</div><div class="group">'+rows(la)+'</div>';
  if(nx.length)h+='<div class="xhead">Ohne Ablaufdatum</div><div class="group">'+rows(nx)+'</div>'}
 else if(l.length)h+='<div class="group">'+rows(l)+'</div>';
 if(oq&&!r.all)h+=sg;$('overBody').innerHTML=h;if(ovf){var oi=$('ovIn');if(oi){oi.focus();oi.setSelectionRange(oi.value.length,oi.value.length)}}var tb=document.querySelector('#tabs button:nth-child(2)');if(tb)tb.classList.toggle('xdot',xSoon());
}
/* Lange halten, dann ziehen: Produkte in der Übersicht von Hand sortieren */

/* Dialoge: Katalog, Produkt, Einstellungen
   catSheet, prodSheet, cabSheet, optSheet, settingsSheet.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
function catSheet(){
 var shown=[];
 function inRoom(nm){return room().p.some(function(p){return p.n.toLowerCase()===nm.toLowerCase()})}
 function find(q){q=q.trim().toLowerCase();var seen={},out=[];if(!q)return out;
  CAT.forEach(function(g){g[1].forEach(function(x){var k=x[0].toLowerCase();if(seen[k])return;var n=k.indexOf(q),a=String(x[5]||'').toLowerCase().indexOf(q);if(n<0&&a<0)return;seen[k]=1;out.push([x,n===0?0:n>0?1:2])})});
  out.sort(function(a,b){return a[1]-b[1]||a[0][0].length-b[0][0].length});return out.map(function(o){return o[0]})}
 function body(){var c=CAT[catCur],q=catQ.trim();shown=q?find(q):c[1];
  var cg=catGrp(catCur);
  return (q?'':'<div class="cgrp">'+CATG.map(function(g,i){return '<button class="'+(i===cg?'on':'')+'" data-grp="'+i+'">'+grpLab(g[0])+'</button>'}).join('')+'</div><div class="cchips">'+CATG[cg][1].map(function(nm){var i=CAT.findIndex(function(x){return x[0]===nm});return '<button class="'+(i===catCur?'on':'')+'" data-cat="'+i+'">'+nm+'</button>'}).join('')+'</div>')+'<div class="cgrid">'+
   (shown.length?shown.map(function(x,i){var on=inRoom(x[0]);return '<button class="cc'+(on?' in':'')+'" data-add="'+i+'" aria-label="'+esc(x[0])+(on?' (schon vorhanden)':'')+'">'+svg(x[1],x[3],x[4])+(on?'<span class="chk">'+I.chk+'</span>':'')+'<span>'+esc(x[0])+'</span></button>'}).join(''):'<div class="cempty">Nichts gefunden. Unten kannst du ein eigenes Produkt erstellen.</div>')+'</div>'}
 catQ='';
 sheet('<h3>Produkt hinzufügen</h3><div class="csearch"><input id="catQ" type="search" placeholder="Produkt suchen…" autocomplete="off" aria-label="Produkt suchen"></div><div id="catBody">'+body()+'</div><button class="cown" data-own="1">Nichts dabei? Eigenes Produkt erstellen</button><button class="ok" id="catDone">Fertig</button>');
 $('sheet').classList.add('cat');
 var ft=$('sheet').querySelector('.sfoot'),ow=$('sheet').querySelector('.cown');if(ft&&ow)ft.insertBefore(ow,ft.firstChild);
 var qi=$('catQ');if(qi)qi.addEventListener('input',function(){catQ=qi.value;$('catBody').innerHTML=body();var g=$('catBody').querySelector('.cgrid');if(g)g.scrollTop=0});
 $('sheet').onclick=function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.grp!=null){var gi=CAT.findIndex(function(x){return x[0]===CATG[+b.dataset.grp][1][0]});if(gi>=0)catCur=gi;catQ='';if(qi)qi.value='';$('catBody').innerHTML=body();return}
  if(b.dataset.cat!=null){catCur=+b.dataset.cat;catQ='';if(qi)qi.value='';$('catBody').innerHTML=body();return}
  if(b.dataset.add!=null){var x=shown[+b.dataset.add];if(!x||inRoom(x[0]))return;var np=P(x[0],x[1],null,{a:x[3],b:x[4]});if(np.m==null)np.u=x[2];touch(np);room().p.push(np);save();renderHome();renderOver();var gs=$('catBody').querySelector('.cgrid'),st=gs?gs.scrollTop:0;$('catBody').innerHTML=body();gs=$('catBody').querySelector('.cgrid');if(gs)gs.scrollTop=st;var tr=$('strip');if(tr)tr.scrollLeft=0;return}
  if(b.dataset.own){closeSheet();prodSheet();return}
  if(b.id==='catDone')closeSheet()};
}
function prodSheet(editId){
 var ep=editId?prod(editId):null;
 var sel=ep?ep.k:'jar',col=-1,cust='',dest=ep?ep.s:null;
 var COLS=[['#e6b865','#b4852f'],['#c98d4d','#8a5a24'],['#efe6d2','#cdbb94'],['#b7c9a8','#6f8a62'],['#9fc0d6','#5d8fb0'],['#d9b8d3','#8b5f86'],['#e8a0a0','#a65555'],['#4c4c4c','#2c2c2c']];
 if(ep&&ep.a){var fi=-1;COLS.forEach(function(c,i){if(c[0]===ep.a)fi=i});if(fi>=0)col=fi;else{col=-2;cust=ep.a}}
 function shade(h){var n=parseInt(h.slice(1),16),r=Math.round((n>>16&255)*.72),g=Math.round((n>>8&255)*.72),b=Math.round((n&255)*.72);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
 function ca(){return col===-2?cust:col>=0?COLS[col][0]:undefined}
 function cb(){return col===-2?shade(cust):col>=0?COLS[col][1]:undefined}
 function sw(i,a,b,lab){return '<button class="sw'+(i===col?' on':'')+'" data-col="'+i+'" aria-label="'+lab+'" aria-pressed="'+(i===col)+'" style="background:linear-gradient(135deg,'+a+' 0 50%,'+b+' 50%)"></button>'}
 function cols(){var d=ICONS[sel];return '<label class="sw custom'+(col===-2?' on':'')+'" aria-label="Eigene Farbe"'+(col===-2?' style="background:'+cust+'"':'')+'><input type="color" id="custCol" value="'+(cust||'#6f8a62')+'"></label>'+sw(-1,d.a,d.b,'Standardfarbe')+COLS.map(function(c,i){return sw(i,c[0],c[1],'Farbe '+(i+1))}).join('')}
 function icons(){return KINDS.map(function(k){return '<button class="ic'+(k===sel?' on':'')+'" data-kind="'+k+'" aria-label="'+ICONS[k].l+'">'+svg(k,ca(),cb())+'</button>'}).join('')}
 function thumb(){var e=$('icons'),t=$('ithumb');if(!e||!t)return;var h=e.clientHeight,sh=e.scrollHeight,th=sh>h?Math.max(28,h*h/sh):h;t.style.height=th+'px';t.style.top=(sh>h?e.scrollTop/(sh-h)*(h-th):0)+'px'}
 function refresh(){$('addPrev').innerHTML=svg(sel,ca(),cb());$('icons').innerHTML=icons();$('cols').innerHTML=cols();thumb()}
 sheet('<h3>'+(ep?'Produkt bearbeiten':'Produkt hinzufügen')+'</h3><div class="pnrow"><div class="pimg cfgprev sq" id="addPrev"></div><div class="pnf"><label for="newName">Name</label><input id="newName" maxlength="24" placeholder="'+ICONS[sel].l+'" value="'+(ep?esc(ep.n):'')+'" autocomplete="off" autocapitalize="words"></div></div><div class="plabel">Symbol</div><div class="iwrap"><div class="icons" id="icons"></div><div class="itrack" aria-hidden="true"><i id="ithumb"></i></div></div><div class="plabel">Farbe</div><div class="swatches" id="cols"></div><div class="plabel">Mindestmenge</div><div class="qrow"><input id="minIn" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 2" value="'+(ep&&ep.m!=null?String(ep.m).replace('.',','):'')+'" aria-label="Mindestmenge">'+uSel('minU',ep&&ep.u)+'</div><button class="ok" id="addOk">'+(ep?'Speichern':'Hinzufügen')+'</button>');
 refresh();
 $('icons').onscroll=thumb;thumb();
 $('icons').onclick=function(e){var b=e.target.closest('.ic');if(!b)return;sel=b.dataset.kind;$('newName').placeholder=ICONS[sel].l;refresh()};
 $('cols').onclick=function(e){var b=e.target.closest('button.sw');if(!b)return;col=+b.dataset.col;refresh()};
 $('cols').oninput=function(e){if(e.target.id!=='custCol')return;col=-2;cust=e.target.value;$('addPrev').innerHTML=svg(sel,ca(),cb());$('icons').innerHTML=icons();[].forEach.call(this.querySelectorAll('.sw'),function(s){s.classList.toggle('on',s.classList.contains('custom'))});e.target.parentNode.style.background=cust};
 $('addOk').onclick=function(){var n=$('newName').value.trim()||ICONS[sel].l;
  if(ep){ep.n=n;ep.k=sel;ep.a=ca();ep.b=cb();readMin(ep);touch(ep);save();closeSheet();renderAll();return}
  var p=P(n,sel,null,{a:ca(),b:cb()});readMin(p);touch(p);room().p.push(p);save();closeSheet();renderAll();
  var st=$('strip');if(st)st.scrollLeft=0};
}
function cabSheet(){
 var r=room(),c=cfgOf(r),w={n:c.n,d:c.d,l:c.l,t:c.t};
 function lost(){return r.p.filter(function(p){return p.s!=null&&(p.s<DL?p.s>=w.n:!w.d)}).length}
 function opt(k,v,label,on){return '<button class="opt'+(on?' on':'')+'" data-c="'+k+'" data-v="'+v+'" aria-pressed="'+on+'">'+label+'</button>'}
 function draw(){
  var lo=lost();
  sheet('<h3>Schrank anpassen</h3><div class="cabprev">'+cabPrev(w)+'</div>'+
   '<div class="plabel">Fächer</div><div class="stepper"><button data-c="n" data-v="-1" aria-label="Ein Fach weniger"'+(w.n<=1?' disabled':'')+'>−</button><b>'+w.n+'</b><button data-c="n" data-v="1" aria-label="Ein Fach mehr"'+(w.n>=6?' disabled':'')+'>+</button></div>'+
   '<div class="plabel">Türen</div><div class="seg">'+opt('d','1','Mit Türen',w.d)+opt('d','0','Ohne Türen',!w.d)+'</div>'+
   '<div class="plabel">Licht</div><div class="seg">'+opt('l','1','Licht an',w.l)+opt('l','0','Licht aus',!w.l)+'</div>'+
   '<div class="plabel">Farbe: '+TN[w.t]+'</div><div class="swatches">'+Object.keys(THEMES).map(function(k){var th=THEMES[k];return '<button class="sw'+(k===w.t?' on':'')+'" data-c="t" data-v="'+k+'" aria-label="'+TN[k]+'" aria-pressed="'+(k===w.t)+'" style="background:linear-gradient(135deg,'+th.d1+' 0 50%,'+th.fr+' 50%)"></button>'}).join('')+'</div>'+
   (lo?'<p class="note">'+(lo===1?'Ein Produkt kommt':lo+' Produkte kommen')+' ins Lager.</p>':'')+
   '<button class="ok" data-c="ok">Übernehmen</button>');
 }
 draw();
 $('sheet').onclick=function(e){
  var b=e.target.closest('[data-c]');if(!b||b.disabled)return;
  var k=b.dataset.c,v=b.dataset.v;
  if(k==='ok'){
   var n=lost();
   r.p.forEach(function(p){if(p.s!=null&&(p.s<DL?p.s>=w.n:!w.d))p.s=null});
   r.c={n:w.n,d:w.d,l:w.l,t:w.t};save();ui.panel=null;closeSheet();renderAll();
   toast(n?'Schrank angepasst, '+(n===1?'1 Produkt':n+' Produkte')+' im Lager.':'Schrank angepasst.');return;
  }
  if(k==='n')w.n=Math.max(1,Math.min(6,w.n+(+v)));
  else if(k==='d')w.d=v==='1';
  else if(k==='l')w.l=v==='1';
  else if(k==='t')w.t=v;
  draw();
 };
}
function tgl(k,on,label,at){return '<button class="srow tgrow" data-'+(at||'s')+'="'+k+'" data-v="'+(on?'0':'1')+'" role="switch" aria-checked="'+on+'"><span>'+label+'</span><i class="tg'+(on?' on':'')+'"></i></button>'}
function setVis(){var r=room(),c=cfgOf(r),k=c.y==='k';
 function step(key,val,min,max,label){return '<div class="srow"><span>'+label+'</span><div class="stepper"><button data-s="'+key+'" data-v="-1" aria-label="'+label+' weniger"'+(val<=min?' disabled':'')+'>−</button><b>'+val+'</b><button data-s="'+key+'" data-v="1" aria-label="'+label+' mehr"'+(val>=max?' disabled':'')+'>+</button></div></div>'}
 return '<div class="settop"><div class="cabprev">'+cabPrev(c)+'</div><div class="seg vseg"><button class="opt'+(!k?' on':'')+'" data-s="y" data-v="s">Schrank</button><button class="opt'+(k?' on':'')+'" data-s="y" data-v="k">Kühlschrank</button></div></div>'+
  '<div class="sgrp">'+step('n',c.n,1,6,k?'Kühlfächer':'Fächer')+(k?step('f',c.f,1,4,'Tiefkühlfächer'):'')+
  '<div class="srow col"><span>Farbe: <b>'+TN[c.t]+'</b></span><div class="swatches">'+Object.keys(themesOf(c)).map(function(x){var th=themesOf(c)[x];return '<button class="sw'+(x===c.t?' on':'')+'" data-s="t" data-v="'+x+'" aria-label="'+TN[x]+'" aria-pressed="'+(x===c.t)+'" style="background:linear-gradient(135deg,'+th.d1+' 0 50%,'+th.fr+' 50%)"></button>'}).join('')+'</div></div></div>'+
  '<div class="sgrp">'+tgl('d',c.d,'Türen')+tgl('l',c.l,'Licht')+tgl('k',c.k,'Schilder mit Menge')+'</div>'}
function optSheet(title,html,fn){sheet('<h3>'+title+'</h3>'+html);$('sheet').onclick=function(e){var b=e.target.closest('[data-o]');if(!b)return;fn(b,b.dataset.o,b.dataset.v)}}
function armBtn(b,txt){if(!b.classList.contains('armed')){b.classList.add('armed');b.dataset.txt=b.textContent;b.textContent=txt;return false}return true}
function settingsSheet(){
 var t=ui.tab,o=OPT();
 if(t==='over'){return optSheet('Einstellungen: Übersicht','<div class="plabel">Sortierung</div><div class="seg"><button class="opt'+((o.sort||'az')==='az'?' on':'')+'" data-o="sort" data-v="az">A–Z</button><button class="opt'+(o.sort==='low'?' on':'')+'" data-o="sort" data-v="low">Knapp</button><button class="opt'+(o.sort==='recent'?' on':'')+'" data-o="sort" data-v="recent">Zuletzt</button></div><div class="sgrp">'+tgl('onlyIn',!!o.onlyIn,'Nur Produkte im Schrank','o')+'</div>',function(b,k,v){if(k==='sort')o.sort=v;else if(k==='onlyIn')o.onlyIn=!o.onlyIn;save();renderOver();settingsSheet()})}
 if(t==='list'){var rr=room(),cc=cfgOf(rr);return optSheet('Einstellungen: Einkauf','<div class="sgrp">'+tgl('auto',cc.e,'Genommenes aus '+esc(rr.n)+' automatisch auf die Liste','o')+'</div><div class="setrow"><button class="btn2" data-o="clear">Erledigte entfernen</button><button class="btn2 danger" data-o="wipe">Liste leeren</button></div>',function(b,k){
   if(k==='auto'){var c2=rr.c||(rr.c={});c2.e=!cfgOf(rr).e;save();settingsSheet()}
   else if(k==='clear'){S.list=LST().filter(function(x){return !x.done});save();renderAll();closeSheet()}
   else if(k==='wipe'){if(!armBtn(b,'Wirklich leeren?'))return;S.list=[];save();renderAll();closeSheet()}})}
 if(t==='rec'){return optSheet('Einstellungen: Wochenplan','<div class="sgrp">'+tgl('ing',!!o.ing,'Zutaten beim Einplanen auf die Einkaufsliste','o')+'</div><div class="setrow"><button class="btn2" data-o="wlist">Zutaten der Woche auf die Liste</button><button class="btn2 danger" data-o="wclear">Woche leeren</button></div>',function(b,k){
   if(k==='ing'){o.ing=!o.ing;save();settingsSheet()}
   else if(k==='wlist'){var all=[],PL=PLN();Object.keys(PL).forEach(function(d){PL[d].forEach(function(m){var r2=m.rid?rfind(m.rid):null;if(r2)ingLines(r2.i).forEach(function(x){all.push(x)})})});var sb=document.querySelector('[data-o="wlist"]');if(all.length){addToList(all);var la=lastAdded.slice();closeSheet();setTimeout(function(){flyIngs(document.querySelector('#v-rec .wcell button')||document.querySelector('#tabs [data-tab="rec"]'),la)},250)}else closeSheet();toast(all.length?'Zutaten stehen auf der Einkaufsliste.':'In der Woche sind keine Rezepte mit Zutaten.')}
   else if(k==='wclear'){if(!armBtn(b,'Wirklich leeren?'))return;S.plan={};save();renderRecipes();closeSheet()}})}
 sheet('<h3>Einstellungen: '+(cfgOf(room()).y==='k'?'Kühlschrank':'Schrank')+'</h3>'+setVis()+'<div class="setfoot"><button id="sClear">Schrank leeren</button><button class="danger" id="sReset">Zurücksetzen</button></div>');
 $('sClear').onclick=function(){room().p.forEach(function(p){p.s=null});save();closeSheet();renderAll();toast('Alle Produkte liegen im Lager.')};
 var armed=false;$('sReset').onclick=function(){if(!armed){armed=true;this.classList.add('armed');this.textContent='Wirklich alles zurücksetzen?';return}S=demo();save();ui.panel=null;closeSheet();renderAll()};
 
 $('sheet').onclick=function(e){var b=e.target.closest('[data-s]');if(!b)return;var r=room(),c=cfgOf(r),k=b.dataset.s,v=b.dataset.v;
  var moved=[],on=c.n,of=c.f,oy=c.y,ot=c.t;if(k==='n'){var nn=Math.max(1,Math.min(6,c.n+(+v)));r.p.forEach(function(p){if(p.s!=null&&p.s>=nn&&p.s<10){moved.push([p,p.s,p.pos]);p.s=null}});c.n=nn}else if(k==='f'){var ff=Math.max(1,Math.min(4,c.f+(+v)));r.p.forEach(function(p){if(p.s!=null&&p.s>=10+ff&&p.s<DL){moved.push([p,p.s,p.pos]);p.s=null}});c.f=ff}else if(k==='y'){c.y=v;c.t=v==='k'?'kweiss':'graphit';if(v!=='k')r.p.forEach(function(p){if(p.s!=null&&p.s>=10&&p.s<DL){moved.push([p,p.s,p.pos]);p.s=null}})}else if(k==='t')c.t=v;else if(k==='l')c.l=v==='1';else if(k==='k')c.k=v==='1';else if(k==='e')c.e=v==='1';else if(k==='d'){c.d=v==='1';if(!c.d)r.p.forEach(function(p){if(p.s>=DL)p.s=null})}
  r.c=c;save();ui.panel=null;renderAll();settingsSheet();if(moved.length)toast((moved.length===1?'1 Produkt':moved.length+' Produkte')+' ins Lager gelegt.','Rückgängig',function(){moved.forEach(function(m){m[0].s=m[1];m[0].pos=m[2]});var cc=cfgOf(r);cc.n=on;cc.f=of;cc.y=oy;cc.t=ot;r.c=cc;save();renderAll();if($('scrim').classList.contains('on'))settingsSheet()})};
 
}

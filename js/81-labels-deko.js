/* Etiketten und Dekor
   dekoSheet, dvSheet, labelSheet und Ziehen von Etiketten (l*).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var LCOLS=[['#fffaf0','#f2e4c6'],['#d9edcd','#a9cf9a'],['#dcecf6','#a9cbe3'],['#f7d8ce','#e3a595'],['#fcefb8','#f0d36b']],LPRE=['Frühstück','Backen','Snacks','Konserven','Pasta & Reis','Getränke','Gewürze','Öl & Essig','Süsses','Putzen'];
function dekoSheet(){sheet('<h3>Deko hinzufügen</h3><div class="dkpick"><button data-dk="l"><span class="lb k1 pv">Beschriftung</span><small>Text für Fächer</small></button><button data-dk="d"><span class="dvp"></span><b>Trennwand</b><small>teilt ein Fach</small></button></div>');
 $('sheet').onclick=function(e){var b=e.target.closest('button');if(!b||!b.dataset.dk)return;if(b.dataset.dk==='l'){labelSheet();return}
 
  dvSheet()}}
var DVC=[['#e2b67f','#a8733d','Holz'],['#f4f1ea','#bdb5a2','Weiss'],['#8a5a34','#4d2f16','Dunkelholz'],['#9fd37a','#4f8a35','Grün'],['#8fc3e3','#3d6f94','Blau'],['#6a6a6a','#2a2a2a','Schwarz']],DVH=[['100%','Ganz'],['66%','Mittel'],['38%','Niedrig']];
function dvPct(l){return l.dp!=null?l.dp:[100,66,38][l.dh||0]||100}
function dvVars(l){var c=DVC[l.dc||0]||DVC[0];return '--d0:'+c[0]+';--d1:'+c[1]+';--dh:'+dvPct(l)+'%;--dn:'+dvPct(l)}
function dvSheet(ed){var col=ed?(ed.dc||0):0,hh=ed?dvPct(ed):100,cnt=1;
 function prev(){var f=$('dvPrev');if(f)f.innerHTML='<span class="dvp" style="'+dvVars({dc:col,dp:hh})+'"></span>'}
 function draw(){$('dvCols').innerHTML=DVC.map(function(c,i){return '<button class="sw'+(i===col?' on':'')+'" data-dc="'+i+'" aria-label="'+c[2]+'" aria-pressed="'+(i===col)+'" style="background:linear-gradient(135deg,'+c[0]+' 0 50%,'+c[1]+' 50%)"></button>'}).join('');
  var hv=$('dvHr');if(hv&&+hv.value!==hh)hv.value=hh;var ht=$('dvHt');if(ht)ht.textContent=hh+' %';prev();var n=$('dvN');if(n)n.textContent=cnt}
 sheet('<h3>'+(ed?'Trennwand bearbeiten':'Trennwand hinzufügen')+'</h3><div class="lbprev" id="dvPrev"></div><div class="dvrow"><div class="dvc"><div class="plabel">Farbe</div><div class="swatches" id="dvCols"></div></div><div class="dvh"><div class="plabel">Höhe <span id="dvHt" class="dvht"></span></div><input type="range" id="dvHr" min="20" max="100" step="1" value="'+hh+'" aria-label="Höhe"><div class="hbt"><button data-hs="-5" aria-label="Niedriger">−</button><button data-hs="5" aria-label="Höher">+</button></div></div></div>'+
  (ed?'<div class="lbacts"><button class="dg" data-lbact="del">Löschen</button></div>':'')+'<button class="ok" id="dvOk">'+(ed?'Speichern':'Hinzufügen')+'</button>');
 draw();$('dvHr').oninput=function(){hh=+this.value;var ht=$('dvHt');if(ht)ht.textContent=hh+' %';prev()};
 $('sheet').onclick=function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.dc!=null){col=+b.dataset.dc;draw();return}
  if(b.dataset.hs!=null){hh=Math.max(20,Math.min(100,hh+(+b.dataset.hs)));draw();return}
  if(b.dataset.dn!=null){cnt=Math.max(1,Math.min(8,cnt+(+b.dataset.dn)));draw();return}
  if(b.dataset.lbact==='home'){ed.s=null;save();closeSheet();renderAll();return}
  if(b.dataset.lbact==='del'){var rr=roomOf2(ed);rr.lb=rr.lb.filter(function(x){return x!==ed});save();closeSheet();renderAll();return}
  if(b.id==='dvOk'){if(ed){ed.dc=col;ed.dp=hh}else{LB().unshift({id:nid(),d:1,tpl:1,t:'Trennwand',c:0,dc:col,dp:hh,s:null,px:.5})}
   save();closeSheet();renderAll();var st=$('strip');if(st)st.scrollLeft=0}}}
function labelSheet(ed){
 var col=ed?(ed.c||0):0;
 function prev(){var v=$('lbIn').value.trim()||'Beschriftung';$('lbPrev').innerHTML='<span class="lb k'+col+' pv">'+esc(v)+'</span>'}
 function cols(){$('lbCols').innerHTML=LCOLS.map(function(c,i){return '<button class="sw'+(i===col?' on':'')+'" data-lc="'+i+'" aria-label="Farbe '+(i+1)+'" aria-pressed="'+(i===col)+'" style="background:linear-gradient(135deg,'+c[0]+' 0 50%,'+c[1]+' 50%)"></button>'}).join('')}
 sheet('<h3>'+(ed?'Beschriftung bearbeiten':'Beschriftung hinzufügen')+'</h3><div class="lbprev" id="lbPrev"></div><label for="lbIn">Text</label><input id="lbIn" maxlength="18" placeholder="z. B. Backen" value="'+(ed?esc(ed.t):'')+'" autocomplete="off" autocapitalize="words"><div class="plabel">Vorschläge</div><div class="lbpre" id="lbPre">'+LPRE.map(function(t){return '<button data-pre="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div><div class="plabel">Farbe</div><div class="swatches" id="lbCols"></div>'+(ed?'<div class="lbacts">'+(ed.s!=null?'<button data-lbact="home">Ins Lager</button>':'')+'<button class="dg" data-lbact="del">Löschen</button></div>':'')+'<button class="ok" id="lbOk">'+(ed?'Speichern':'Hinzufügen')+'</button>');
 cols();prev();
 $('lbIn').oninput=prev;
 $('sheet').onclick=function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.pre!=null){$('lbIn').value=b.dataset.pre;prev();return}
  if(b.dataset.lc!=null){col=+b.dataset.lc;cols();prev();return}
  if(b.dataset.lbact==='home'){ed.s=null;save();closeSheet();renderAll();return}
  if(b.dataset.lbact==='del'){var rr=roomOf2(ed);rr.lb=rr.lb.filter(function(x){return x!==ed});save();closeSheet();renderAll();return}
  if(b.id==='lbOk'){var t=$('lbIn').value.trim();if(!t){$('lbIn').focus();return}
   if(ed){ed.t=t;ed.c=col}else{LB().unshift({id:nid(),t:t,c:col,s:null,px:.5})}
   save();closeSheet();renderAll();var st=$('strip');if(st)st.scrollLeft=0}}}
function roomOf2(l){for(var i=0;i<S.rooms.length;i++)if((S.rooms[i].lb||[]).indexOf(l)>=0)return S.rooms[i];return room()}
var lp=null,ld=null;
function lStart(){if(!lp||ld||(ui.tdel&&lp.tray))return;var l=lbFind(lp.id),cl=false;if(!l){lp=null;return}
 if(l.d&&l.tpl){l={id:nid(),d:1,t:'Trennwand',c:0,dc:l.dc,dp:l.dp,dh:l.dh,s:null,px:.5};cl=true}
 var g=document.createElement('div');if(l.d){g.className='dv gh';g.style.cssText=dvVars(l)}else{g.className='lb gh k'+(l.c||0);g.textContent=l.t}document.body.appendChild(g);ld={g:g,l:l,hot:null,tr:false,cl:cl};lp.el.classList.add('src');
 try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}lMove(lp.lx,lp.ly)}
function lMove(x,y){if(!ld)return;ld.g.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) scale(1.12)';
 var s=shelfAt(x,y);if(s!==ld.hot){document.querySelectorAll('[data-shelf].hot').forEach(function(e){e.classList.remove('hot')});if(s!=null&&s<DL){var el=document.querySelector('[data-shelf="'+s+'"]');if(el)el.classList.add('hot')}ld.hot=s}
 var tr=s==null&&ld.l.s!=null&&overTray(x,y);if(tr!==ld.tr){$('tray').classList.toggle('hot',tr);ld.tr=tr}}
function lEnd(drop,x,y){var l=ld&&ld.l,cl=ld&&ld.cl,gw=ld?ld.g.getBoundingClientRect().width/(ld.l.d?1:1.15)*(8.5/11)/1.0:0;if(ld){ld.g.remove();ld=null}document.querySelectorAll('[data-shelf].hot').forEach(function(e){e.classList.remove('hot')});$('tray').classList.remove('hot');
 if(drop&&l){var s=shelfAt(x,y);
  if(s!=null&&s>=DL)toast('Beschriftungen kommen in die Fächer, nicht an die Türen.');
  else if(s!=null){var it=document.querySelector('[data-shelf="'+s+'"] .items');if(it){var b=it.getBoundingClientRect(),px=b.width>0?(x-b.left)/b.width:.5;l.s=s;var hf=l.d?.012:Math.min(.5,(gw/2+2)/Math.max(1,b.width));l.px=Math.max(hf,Math.min(1-hf,px));if(cl)LB(roomOf2(l)).push(l);save()}}
  else if(l.s!=null&&overTray(x,y)){if(l.d&&!l.tpl){var rr=roomOf2(l);rr.lb=rr.lb.filter(function(q){return q!==l})}else l.s=null;save()}}
 renderHome()}
document.addEventListener('pointerdown',function(e){
 if(lp||ld||drag||(e.pointerType==='mouse'&&e.button!==0))return;
 var el=e.target.closest&&e.target.closest('[data-lid]');if(!el)return;
 lp={el:el,id:el.dataset.lid,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:Date.now(),tray:el.classList.contains('lcard'),touch:e.pointerType!=='mouse',timer:null};
 if(lp.touch&&lp.tray)lp.timer=setTimeout(function(){if(lp&&!ld)lStart()},260)});
document.addEventListener('pointermove',function(e){
 if(!lp)return;lp.lx=e.clientX;lp.ly=e.clientY;
 if(!ld){var dx=e.clientX-lp.x,dy=e.clientY-lp.y,ax=Math.abs(dx),ay=Math.abs(dy);
  if(lp.tray&&lp.touch){if(ay>8&&dy<0&&ay>ax*.7){clearTimeout(lp.timer);lStart()}else if(ax>10){clearTimeout(lp.timer);lp=null;return}}
  else if(ax+ay>6)lStart()}
 if(ld){e.preventDefault();lMove(e.clientX,e.clientY)}},{passive:false});
function lRel(e,cancel){if(!lp)return;clearTimeout(lp.timer);var pr=lp;lp=null;
 if(ld){lp=null;lEnd(!cancel,e.clientX,e.clientY);return}
 pr.el.classList.remove('src');
 if(!cancel&&Math.abs(e.clientX-pr.x)<10&&Math.abs(e.clientY-pr.y)<10&&Date.now()-pr.t<600){var l=lbFind(pr.id);if(l){if(ui.tdel&&pr.tray)delLabel(l);else if(l.d)dvSheet(l);else labelSheet(l)}}}
document.addEventListener('pointerup',function(e){lRel(e,false)});
document.addEventListener('pointercancel',function(e){lRel(e,true)});
document.addEventListener('contextmenu',function(e){e.preventDefault()});

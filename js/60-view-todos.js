/* Ansicht Aufgaben
   Aufgaben: Wiederholung (td*), Satz-Parser tdParseQ, Karten, Wischen (ts*), tdForm, renderTodos.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Aufgaben ---------- */
var TPRE=[['Abfall rausbringen','🗑️',7],['Geschirrspüler ausräumen','🍽️',1],['Geschirrspüler starten','🫧',1],['Waschmaschine laufen lassen','🧺',3],['Wäsche aufhängen','👕',3],['Staubsaugen','🧹',7],['Haustier füttern','🐾',1],['Pflanzen giessen','🪴',3],['Einkaufen gehen','🛒',7],['Küche putzen','🧽',7],['Bad putzen','🛁',7],['WC putzen','🚽',7],['Boden wischen','🪣',14],['Wäsche zusammenlegen','🧦',7],['Briefkasten leeren','📬',2],['Altpapier und Karton','♻️',14],['Altglas wegbringen','🍾',30],['Kühlschrank ausmisten','🧊',14],['Bettwäsche wechseln','🛏️',14],['Fenster putzen','🪟',30],['Kaffeemaschine entkalken','☕',30]];
var TEM=['✅','🗑️','♻️','🍾','🍽️','🫧','🧺','👕','🧦','🧹','🪣','🛁','🚽','🧽','🧼','🧴','🧊','🪴','🛏️','🪟','☕','📬','🛒','🐾','🚗','🔧','💡','🔥','📦','📞','💊','🧾','🪥','🧸','🍳','🥘','🧯','🔑','📅','⏰','🚿','🧻','🪠','🌿','🌧️','🔋'];
var WDN=['So','Mo','Di','Mi','Do','Fr','Sa'],WDO=[1,2,3,4,5,6,0];
function TD(){return S.todos||(S.todos=[])}
function tdToday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function tdAdd(x,n){var a=x.split('-'),d=new Date(+a[0],+a[1]-1,+a[2]+n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function tdWd(x){var a=x.split('-');return new Date(+a[0],+a[1]-1,+a[2]).getDay()}
function tdNext(t){var T=tdToday();if(t.m==='wd'&&t.wd&&t.wd.length){for(var i=1;i<=7;i++){var x=tdAdd(T,i);if(t.wd.indexOf(tdWd(x))>=0)return x}}return tdAdd(T,Math.max(1,t.iv||1))}
function tdFrom(t,x){if(t.m==='wd'&&t.wd&&t.wd.length){for(var i=0;i<7;i++){var y=tdAdd(x,i);if(t.wd.indexOf(tdWd(y))>=0)return y}}return x}
function tdRep(t){if(t.m==='wd'&&t.wd&&t.wd.length)return 'jeden '+WDO.filter(function(w){return t.wd.indexOf(w)>=0}).map(function(w){return WDN[w]}).join(', ');if(t.m==='every'){var n=t.iv||1;return n===1?'täglich':n===7?'wöchentlich':n===14?'alle 2 Wochen':n===30?'monatlich':'alle '+n+' Tage'}return 'einmalig'}
function tdWhen(t){var d=xDaysOf(t.d);if(d==null)return '';if(d<0)return d===-1?'seit gestern überfällig':'seit '+(-d)+' Tagen überfällig';if(d===0)return 'heute';if(d===1)return 'morgen';return WDN[tdWd(t.d)]+' '+xFmt(t.d).slice(0,6)}
function tdAlert(){return TD().some(function(t){return !t.done&&t.d&&xDaysOf(t.d)<=0})}
var WDL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],MONS=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
var tdSel=null,tdQv='';
function tdDiff(a,b){var p=a.split('-'),q=b.split('-');return Math.round((Date.UTC(+q[0],+q[1]-1,+q[2])-Date.UTC(+p[0],+p[1]-1,+p[2]))/864e5)}
function tdOcc(t,x){if(t.done)return false;var n=Math.max(1,t.iv||1);if(t.m==='wd'&&t.wd&&t.wd.length)return x>=t.d&&t.wd.indexOf(tdWd(x))>=0;if(t.m==='every'){var k=tdDiff(t.d,x);return k>=0&&k%n===0}return t.d===x}
function tdDay(x){var a=x.split('-');return +a[2]+'. '+MONS[+a[1]-1]}
function tdLabel(x){var T=tdToday(),k=tdDiff(T,x);return k===0?'Heute':k===1?'Morgen':k===-1?'Gestern':WDL[tdWd(x)]}
function tdSets(){var T=tdToday(),all=TD(),isDT=function(t){return t.l===T&&!t.done&&t.m&&t.m!=='once'&&t.pd},open=all.filter(function(t){return !t.done&&!isDT(t)}),sortF=function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.n.localeCompare(b.n,'de')};
 return {T:T,all:all,od:open.filter(function(t){return t.d<T}).sort(sortF),td0:open.filter(function(t){return t.d===T}).sort(sortF),doneT:all.filter(function(t){return t.l===T&&(t.done||isDT(t)||(t.m&&t.m!=='once'&&t.pd))}),open:open}}
function tdCard(t,mode){var T=tdToday(),d=tdDiff(T,t.d),od=mode==='od',cls='lrow tpc'+(od?' od':'')+(mode==='dn'?' dn':'')+(mode==='fut'?' fut':''),meta=tdRep(t)+(mode==='fut'?' · '+tdWhen(t):'')+(od?' · '+(d===-1?'seit gestern':'seit '+(-d)+' Tagen'):'');
 return '<div class="'+cls+'" data-tid="'+t.id+'" data-tm="'+mode+'"><button class="tpm" data-tedit="'+t.id+'"><span class="tpe">'+t.e+'</span><span class="tpt"><b>'+esc(t.n)+'</b><small>'+meta+'</small></span></button>'+(mode==='fut'?'':'<button class="tpk" '+(mode==='dn'?'data-tundo':'data-tdone')+'="'+t.id+'" aria-label="'+esc(t.n)+(mode==='dn'?' wieder öffnen':' erledigt')+'">'+I.chk+'</button>')+'</div>'}
function tdSec(title,list,mode,cls){if(!list.length)return '';return '<div class="xhead'+(cls==='warn'?' warn':'')+'">'+title+' · '+list.length+'</div><div class="group">'+list.map(function(t){return tdCard(t,mode)}).join('')+'</div>'}
function renderTodosOld(){var el=$('todoBody');if(!el)return;var St=tdSets(),T=St.T,all=St.all;if(!tdSel)tdSel=T;var sel=tdSel,isT=sel===T,k=tdDiff(T,sel);
 var wd=tdWd(sel),mon=tdAdd(sel,-((wd+6)%7)),days=[];for(var i=0;i<7;i++)days.push(tdAdd(mon,i));
 function cnt(x){if(x===T)return St.od.length+St.td0.length;if(x<T)return 0;return all.filter(function(t){return tdOcc(t,x)}).length}
 var list=isT?[]:k>0?all.filter(function(t){return tdOcc(t,sel)}).sort(function(a,b){return a.n.localeCompare(b.n,'de')}):[];
 var nOpen=St.od.length+St.td0.length,nDone=St.doneT.length,tot=nOpen+nDone,pc=tot?nDone/tot:0,C=2*Math.PI*26;
 var head,sub;
 if(isT){head=!all.length?'Aufgaben':nOpen===0&&tot>0?'Alles erledigt':nOpen===0?'Heute frei':nOpen===1?'Noch 1 Aufgabe':'Noch '+nOpen+' Aufgaben';sub=!all.length?'Schreib unten deine erste Aufgabe':tot===0?'Nichts geplant für heute':nDone+' von '+tot+' erledigt'+(St.od.length?' · '+St.od.length+' überfällig':'')}
 else{var n=cnt(sel);head=tdLabel(sel)+', '+tdDay(sel);sub=k<0?'Vergangenheit':n===0?'Nichts geplant':n===1?'1 Aufgabe geplant':n+' Aufgaben geplant'}
 var ring='<svg class="tpring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="#e4dac6" stroke-width="7"/><circle cx="32" cy="32" r="26" fill="none" stroke="'+(isT&&nOpen===0&&tot>0?'#3d9a58':'#2d5c3f')+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-(isT?pc:0))).toFixed(1)+'" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle" font-size="'+(isT?17:20)+'" font-weight="800" fill="#2d5c3f">'+(isT?(tot?nDone+'/'+tot:'–'):cnt(sel))+'</text></svg>';
 var h='<div class="tphero">'+ring+'<div class="tpht"><b>'+head+'</b><small>'+sub+'</small></div>'+(isT?'':'<button class="tpback" data-tday="'+T+'">Heute</button>')+'</div>';
 h+='<div class="tpwk"><button class="tpar" data-twk="-1" aria-label="Vorherige Woche"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2L4 7l5 5"/></svg></button>'+days.map(function(x){var n=cnt(x),dots='';for(var q=0;q<Math.min(n,3);q++)dots+='<u></u>';return '<button class="tpd'+(x===sel?' on':'')+(x===T?' today':'')+(x<T?' past':'')+'" data-tday="'+x+'" aria-label="'+WDL[tdWd(x)]+' '+tdDay(x)+'"><small>'+WDN[tdWd(x)]+'</small><b>'+(+x.slice(8))+'</b><i>'+dots+'</i></button>'}).join('')+'<button class="tpar" data-twk="1" aria-label="Nächste Woche"><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2l5 5-5 5"/></svg></button></div>';
 h+='<div class="tpq"><div class="tpqr"><input id="tqIn" type="text" maxlength="80" autocomplete="off" autocapitalize="sentences" placeholder="Neue Aufgabe schreiben …" value="'+esc(tdQv)+'" aria-label="Neue Aufgabe"><button class="tpqb" data-tqadd="1" aria-label="Hinzufügen">'+I.plus+'</button></div><div class="tpqp" id="tqPrev"></div></div>';
 if(!all.length)h+='<div class="tpempty"><b>Noch keine Aufgaben</b><span>Schreib einfach einen Satz oder tippe auf einen Vorschlag.</span></div><div class="tdpre">'+TPRE.map(function(x,i){return '<button data-tqpre="'+i+'"><i>'+x[1]+'</i>'+esc(x[0])+'</button>'}).join('')+'</div>';
 else if(isT){h+=tdSec('Überfällig',St.od,'od','warn')+tdSec('Heute',St.td0,'td');
  if(!nOpen)h+='<div class="tpempty"><b>'+(tot?'Alles erledigt 🎉':'Heute ist nichts offen')+'</b><span>'+(tot?'Gönn dir eine Pause.':'Genieß den freien Tag.')+'</span></div>';
  h+=tdSec('Heute erledigt',St.doneT,'dn','dn');
  var up=[];var seen={};for(var u=1;u<=7&&up.length<6;u++){var ux=tdAdd(T,u);all.forEach(function(t){if(!seen[t.id]&&tdOcc(t,ux)){seen[t.id]=1;up.push({t:t,x:ux})}})}
  if(up.length)h+='<div class="tph">Als Nächstes<em>'+up.length+'</em></div><div class="tpl">'+up.slice(0,6).map(function(o){return '<div class="tpc fut" data-tid="'+o.t.id+'"><button class="tpm" data-tedit="'+o.t.id+'"><span class="tpe">'+o.t.e+'</span><span class="tpt"><b>'+esc(o.t.n)+'</b><small>'+tdRep(o.t)+'</small></span><span class="tpw">'+(tdDiff(T,o.x)===1?'Morgen':WDN[tdWd(o.x)]+' '+tdDay(o.x).split('.')[0]+'.')+'</span></button></div>'}).join('')+'</div>'}
 else{h+=list.length?tdSec(tdLabel(sel)+' · '+tdDay(sel),list,'fut'):'<div class="tpempty"><b>'+(k<0?'Keine Einträge':'Nichts geplant')+'</b><span>'+(k<0?'Erledigte Aufgaben erscheinen nur am selben Tag.':'Schreib oben etwas hin, zum Beispiel „Pflanzen giessen morgen“.')+'</span></div>'}
 var had=document.activeElement&&document.activeElement.id==='tqIn',sc=el.scrollTop;el.innerHTML=h;el.scrollTop=sc;var qi=$('tqIn');if(had&&qi){qi.focus();try{qi.setSelectionRange(qi.value.length,qi.value.length)}catch(x){}}tdPrev()}
function tdListHtml(){var St=tdSets(),T=St.T,all=St.all,q=String(tdQv||'').trim().toLowerCase(),F=function(l){return q?l.filter(function(t){return t.n.toLowerCase().indexOf(q)>=0}):l};
 var nOpen=St.od.length+St.td0.length,nDone=St.doneT.length,h='';
 var later=St.open.filter(function(t){return t.d>T}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.n.localeCompare(b.n,'de')});
 var pre=q?'':'<div class="tdpre">'+TPRE.map(function(x,i){return '<button data-tqpre="'+i+'"><i>'+x[1]+'</i>'+esc(x[0])+'</button>'}).join('')+'</div>';
 if(!all.length)return pre;
 h+=tdSec('Überfällig',F(St.od),'od','warn')+tdSec('Heute',F(St.td0),'td');
 if(!q&&!nOpen)h+='<div class="tpempty"><b>Heute nichts offen</b></div>';
 return h+tdSec('Später',F(later),'fut')+pre}
function tdFlt(){var l=$('tdList');if(l)l.innerHTML=tdListHtml()}
function renderTodos(){var el=$('todoBody');if(!el)return;
 var h='';
 
 h+='<div class="tpq"><div class="tpqr"><input id="tqIn" type="text" maxlength="80" autocomplete="off" autocapitalize="sentences" placeholder="Neue Aufgabe" value="'+esc(tdQv)+'" aria-label="Neue Aufgabe"><button class="tpqb" data-tqadd="1" aria-label="Hinzufügen">'+I.plus+'</button></div><div class="tpqp" id="tqPrev"></div></div>';
 h+='<div id="tdList">'+tdListHtml()+'</div>';
 var had=document.activeElement&&document.activeElement.id==='tqIn',sc=el.scrollTop;el.innerHTML=h;el.scrollTop=sc;var qi=$('tqIn');if(had&&qi){qi.focus();try{qi.setSelectionRange(qi.value.length,qi.value.length)}catch(x){}}tdPrev()}
/* Satz-Eingabe */
var TKEY=[[/müll|abfall|kehricht/,'🗑️'],[/papier|karton/,'♻️'],[/glas/,'🍾'],[/geschirr|spül/,'🍽️'],[/wäsche|wasch/,'🧺'],[/saug/,'🧹'],[/wisch|boden/,'🪣'],[/bad|dusch/,'🛁'],[/\bwc\b|klo/,'🚽'],[/küche|herd|backofen/,'🧽'],[/kühlschrank/,'🧊'],[/pflanz|blume|giess|gieß/,'🪴'],[/bett/,'🛏️'],[/fenster/,'🪟'],[/kaffee|entkalk/,'☕'],[/post|brief/,'📬'],[/einkauf|einkaufen/,'🛒'],[/katze|hund|tier|füttern|futter/,'🐾'],[/auto|reifen/,'🚗'],[/anruf|telefon|anrufen/,'📞'],[/rechnung|steuer|bezahl/,'🧾'],[/arzt|zahn|termin/,'📅'],[/medikament|tablet|pille/,'💊'],[/sport|training|joggen/,'💪']];
var TWD={montag:1,montags:1,dienstag:2,dienstags:2,mittwoch:3,mittwochs:3,donnerstag:4,donnerstags:4,freitag:5,freitags:5,samstag:6,samstags:6,sonntag:0,sonntags:0};
function tdParseQ(text){var t=' '+String(text||'').toLowerCase().replace(/\s+/g,' ').trim()+' ';if(t.trim()==='')return null;var T=tdToday(),m='once',iv=7,wd=[],d=null,hit=false;
 t=vDates(t);t=t.replace(/«(\d{4}-\d\d-\d\d)»/,function(a,x){d=x;return ' '});
 function cut(re,fn){var r=t.match(re);if(r){t=t.replace(re,' ');if(fn)fn(r);return true}return false}
 var wdRe=/\s(?:jeden|jede|immer|an jedem)?\s*((?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)s?(?:\s*(?:,|und)\s*(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)s?)*)\s/;
 var rec=/\s(?:jeden|jede|jedes|immer|an jedem)\s+(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)/.test(t)||/(montags|dienstags|mittwochs|donnerstags|freitags|samstags|sonntags)/.test(t);
 if(rec&&cut(wdRe,function(r){m='wd';r[1].split(/\s*(?:,|und)\s*/).forEach(function(w){var n=TWD[w.trim()];if(n!=null&&wd.indexOf(n)<0)wd.push(n)});hit=true})){}
 else if(cut(/\s(täglich|jeden tag|jeden morgen|jeden abend)\s/,function(){m='every';iv=1;hit=true})){}
 else if(cut(/\s(wöchentlich|jede woche|jeder woche|einmal pro woche)\s/,function(){m='every';iv=7;hit=true})){}
 else if(cut(/\s(zweiwöchentlich|alle zwei wochen|alle 2 wochen|vierzehntäglich)\s/,function(){m='every';iv=14;hit=true})){}
 else if(cut(/\s(monatlich|jeden monat|einmal im monat)\s/,function(){m='every';iv=30;hit=true})){}
 else if(cut(/\salle\s+(\d+|zwei|drei|vier|fünf|sechs|sieben|zehn)\s+(tage|tagen|wochen|monate|monaten)\s/,function(r){var n=/^\d+$/.test(r[1])?+r[1]:VNUM[r[1]];m='every';iv=/^woche/.test(r[2])?7*n:/^monat/.test(r[2])?30*n:n;hit=true})){}
 else{var one=t.match(/\s(?:am|nächsten|nächste|diesen|an)?\s*(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s/);if(one&&!d){t=t.replace(one[0],' ');var w=TWD[one[1]];for(var i=0;i<8;i++){var x=tdAdd(T,i);if(tdWd(x)===w&&(i>0||true)){d=x;break}}}}
 if(!d){if(cut(/\s(heute)\s/))d=T}
 var nm=t.replace(/\b(am|bis|um|ab|den|jeden|jede|an|bitte|erinnere|mich|erinnerung|aufgabe)\b/g,' ').replace(/\s+/g,' ').trim();
 if(nm.length<2)return null;nm=nm.charAt(0).toUpperCase()+nm.slice(1);
 var o={n:nm,e:'✅',m:m,iv:iv,wd:wd,d:d||T},low=nm.toLowerCase();for(var q=0;q<TKEY.length;q++)if(TKEY[q][0].test(low)){o.e=TKEY[q][1];break}
 if(m==='wd'&&!wd.length){o.m='once'}if(o.m==='wd'&&!d)o.d=tdFrom(o,T);else if(o.m==='wd')o.d=tdFrom(o,d);
 return o}
function tdPrev(){var el=$('tqPrev'),i=$('tqIn');if(!el||!i)return;tdQv=i.value;var q=i.value.trim().toLowerCase();if(!q){el.innerHTML='';return}
 var h='',n=0,exact=false;
 TPRE.forEach(function(x,k){var nm=x[0].toLowerCase();if(nm===q)exact=true;if(nm.indexOf(q)>=0&&n<5){n++;h+='<div class="tsg"><span class="tsge">'+x[1]+'</span><span class="tsgt"><b>'+esc(x[0])+'</b><small>'+tdRep({m:'every',iv:x[2]})+'</small></span><button class="tsgb" data-tqpre="'+k+'" aria-label="'+esc(x[0])+' hinzufügen">'+I.plus+'</button></div>'}});
 var o=tdParseQ(i.value);if(o&&!exact)h+='<div class="tsg"><span class="tsge">'+o.e+'</span><span class="tsgt"><b>„'+esc(o.n)+'“ neu anlegen</b><small>'+tdRep(o)+' · '+tdWhen({d:o.d})+'</small></span><button class="tsgb" data-tqadd="1" aria-label="Neu anlegen">'+I.plus+'</button></div>';
 el.innerHTML=h?'<div class="tsgl">'+h+'</div>':''}
function tdQAdd(){var i=$('tqIn');if(!i)return;var o=tdParseQ(i.value);if(!o){tdPick();return}o.id=nid();TD().push(o);tdQv='';save();renderTabs();var T=tdToday();if(tdSel!==T&&tdDiff(T,o.d)>=0&&tdWd(o.d)>=0)tdSel=o.d;renderTodos();
 var td=o,msg=td.n+' · '+tdRep(td)+' · '+tdWhen({d:td.d});toast(msg,'Rückgängig',function(){S.todos=TD().filter(function(x){return x.id!==td.id});save();renderTabs();renderTodos()})}
function tdPick(){var h='<h3>Neue Aufgabe</h3><div class="tdf"><div class="tdc"><div class="tdsug">'+TPRE.map(function(x,i){return '<button data-tpp="'+i+'"><i>'+x[1]+'</i>'+esc(x[0])+'</button>'}).join('')+'</div></div></div><button class="ok" data-tpown="1">Eigene Aufgabe erstellen</button>';sheet(h);$('sheet').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.tpown!=null){tdSheet();return}if(b.dataset.tpp!=null){var x=TPRE[+b.dataset.tpp];if(TD().some(function(y){return !y.done&&y.n.toLowerCase()===x[0].toLowerCase()})){closeSheet();return}var o={id:nid(),n:x[0],e:x[1],m:'every',iv:x[2],wd:[],d:tdToday()};TD().push(o);save();closeSheet();renderTabs();renderTodos()}}}
function tdDel(id){S.todos=TD().filter(function(x){return x.id!==id});save();renderTabs();renderTodos()}
function tdSnz(id){var t=TD().filter(function(x){return x.id===id})[0];if(!t)return;var od=t.d,T=tdToday();t.d=tdAdd(T,1);if(t.m==='wd')t.d=tdFrom(t,t.d);save();renderTabs();renderTodos();toast(t.n+' auf morgen verschoben.','Rückgängig',function(){t.d=od;save();renderTabs();renderTodos()})}
/* Wischen auf Karten */
var tsw=null,tsT=0;
document.addEventListener('pointerdown',function(e){var c=e.target.closest&&e.target.closest('.tpc');if(!c||ui.tab!=='todo'||e.target.closest('.tpk'))return;tsw={r:c,x:e.clientX,y:e.clientY,dx:0,on:false,md:c.dataset.tm}});
document.addEventListener('pointermove',function(e){if(!tsw)return;var dx=e.clientX-tsw.x,dy=e.clientY-tsw.y;
 if(!tsw.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){tsw=null;return}if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.4){if(dx>0&&(tsw.md==='fut'||tsw.md==='dn')){tsw=null;return}tsw.dir=dx>0?1:-1;tsw.on=true;tsw.rdy=false;tsw.r.classList.add('swing');var lb=document.createElement('span');lb.className='swa '+(tsw.dir>0?'tdn':'tsn');lb.innerHTML=tsw.dir>0?I.chk+'Erledigt':'Löschen'+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';tsw.r.appendChild(lb);tsw.lb=lb}else return}
 var a=Math.abs(dx),T=90,v=a<=T?a:T+(a-T)*.3;tsw.dx=(tsw.dir>0?Math.max(0,dx):Math.min(0,dx));var sg=tsw.dir>0?v:-v;tsw.r.style.setProperty('--sx',sg+'px');tsw.lb.style.width=v+'px';tsw.lb.style[tsw.dir>0?'left':'right']='0';var rdy=a>=T;if(rdy!==tsw.rdy){tsw.rdy=rdy;tsw.lb.classList.toggle('rdy',rdy)}});
function tsEnd(){if(!tsw)return;var s0=tsw;tsw=null;if(!s0.on)return;tsT=Date.now();var r=s0.r,id=r.dataset.tid,ok=Math.abs(s0.dx)>=90;
 if(ok){var w=r.offsetWidth;r.classList.add('swgo');r.style.setProperty('--sx',(s0.dir>0?w:-w)+'px');s0.lb.style.width=w+'px';setTimeout(function(){if(s0.dir>0)tdDone(id);else tdDel(id)},200)}
 else{r.classList.add('swback');r.style.setProperty('--sx','0px');s0.lb.style.width='0px';setTimeout(function(){r.classList.remove('swing','swback');r.style.removeProperty('--sx');if(s0.lb.parentNode)s0.lb.remove()},420)}}
document.addEventListener('pointerup',tsEnd);document.addEventListener('pointercancel',tsEnd);
document.addEventListener('click',function(e){if(Date.now()-tsT<350){e.stopPropagation();e.preventDefault()}},true);
function tdUndo(id){var t=TD().filter(function(x){return x.id===id})[0];if(!t)return;if(t.done){t.done=false}else if(t.pd){t.d=t.pd}delete t.pd;delete t.l;save();renderTabs();renderTodos()}
function tdDone(id){var t=TD().filter(function(x){return x.id===id})[0];if(!t)return;var row=document.querySelector('[data-tid="'+id+'"]');if(row)row.classList.toggle('fin',!t.done);setTimeout(function(){if(t.done){t.done=false;delete t.l;delete t.pd}else if(t.m==='once'||!t.m){t.done=true;t.l=tdToday()}else{t.pd=t.d;t.l=tdToday();t.d=tdNext(t)}save();renderTabs();renderTodos()},340)}
var tf=null,tdPk=false;
function tdSheet(id){tdPk=false;var t=id?TD().filter(function(x){return x.id===id})[0]:null;tf=t?{id:t.id,n:t.n,e:t.e,m:t.m||'once',iv:t.iv||7,wd:(t.wd||[]).slice(),d:t.d}:{n:'',e:'✅',m:'every',iv:7,wd:[],d:tdToday()};tdForm(!!t)}
function tdForm(ed,keepFocus){var n0=$('tdN');if(n0)tf.n=n0.value;var d0=$('tdD');if(d0&&d0.value!==undefined){var pv=xParse(d0.value);if(pv)tf.d=pv}
 var h='<h3>'+(ed?'Aufgabe bearbeiten':'Neue Aufgabe')+'</h3><div class="tdf">';
 if(!ed)h+='<div class="tdc"><span class="tdl">Schnell wählen</span><div class="tdsug">'+TPRE.map(function(x,i){return '<button data-tpre="'+i+'"><i>'+x[1]+'</i>'+esc(x[0])+'</button>'}).join('')+'</div></div>';
 h+='<div class="tdc"><span class="tdl">Aufgabe</span><div class="tdnm"><button type="button" class="tdem'+(tdPk?' on':'')+'" data-tpk="1" aria-label="Symbol ändern">'+tf.e+'</button><input id="tdN" maxlength="40" placeholder="z. B. Abfall rausbringen" value="'+esc(tf.n)+'" autocomplete="off" autocapitalize="sentences" aria-label="Aufgabe"></div>'+(tdPk?'<div class="rcem">'+TEM.map(function(e){return '<button data-tem="'+e+'" class="'+(tf.e===e?'on':'')+'">'+e+'</button>'}).join('')+'</div>':'')+'</div>';
 h+='<div class="tdc"><span class="tdl">Wiederholen</span><div class="seg">'+[['once','Einmalig'],['every','Intervall'],['wd','Wochentage']].map(function(x){return '<button class="opt'+(tf.m===x[0]?' on':'')+'" data-tm="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
 if(tf.m==='every')h+='<div class="tdiv"><button data-tiv="-1" aria-label="Weniger">−</button><span>alle <b>'+tf.iv+'</b> '+(tf.iv===1?'Tag':'Tage')+'</span><button data-tiv="1" aria-label="Mehr">+</button></div><div class="tdq">'+[[1,'Täglich'],[3,'3 Tage'],[7,'Wöchentlich'],[14,'2 Wochen'],[30,'Monatlich']].map(function(x){return '<button data-tivs="'+x[0]+'" class="'+(tf.iv===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>';
 if(tf.m==='wd')h+='<div class="tdwd">'+WDO.map(function(w){return '<button data-twd="'+w+'" class="'+(tf.wd.indexOf(w)>=0?'on':'')+'">'+WDN[w]+'</button>'}).join('')+'</div>';
 h+='</div><div class="tdc"><span class="tdl">'+(tf.m==='once'?'Fällig am':'Startet am')+'</span><div class="qrow xrow"><input id="tdD" type="text" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="TT.MM.JJJJ" value="'+xFmt(tf.d)+'" aria-label="Datum"><button class="tdsm" data-tdd="0">Heute</button><button class="tdsm" data-tdd="1">Morgen</button></div><div class="tdsum2">'+tdRep(tf)+(tf.d?' · '+tdWhen({d:tf.d}):'')+'</div></div></div>';
 if(ed)h+='<div class="lbacts"><button class="dg" data-tdel="1">Löschen</button></div>';
 h+='<button class="ok" id="tdOk">'+(ed?'Speichern':'Hinzufügen')+'</button>';
 sheet(h);if(keepFocus){}
 $('tdD').oninput=function(){this.value=xMask(this.value)};
 $('sheet').onclick=function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.tpre!=null){var x=TPRE[+d.tpre];tf.n=x[0];tf.e=x[1];tf.m='every';tf.iv=x[2];$('tdN').value=x[0];tdForm(ed);return}
  if(d.tpk!=null){tdPk=!tdPk;tdForm(ed);return}
  if(d.tem!=null){tf.e=d.tem;tdPk=false;tdForm(ed);return}
  if(d.tm!=null){tf.m=d.tm;tdForm(ed);return}
  if(d.tiv!=null){tf.iv=Math.max(1,Math.min(365,tf.iv+ +d.tiv));tdForm(ed);return}
  if(d.tivs!=null){tf.iv=+d.tivs;tdForm(ed);return}
  if(d.twd!=null){var w=+d.twd,i=tf.wd.indexOf(w);if(i>=0)tf.wd.splice(i,1);else tf.wd.push(w);tdForm(ed);return}
  if(d.tdd!=null){tf.d=tdAdd(tdToday(),+d.tdd);tdForm(ed);return}
  if(d.tdel!=null){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich löschen?';return}S.todos=TD().filter(function(x){return x.id!==tf.id});save();closeSheet();renderTabs();renderTodos();return}
  if(b.id==='tdOk'){var nm=$('tdN').value.trim();if(!nm){$('tdN').focus();return}var dv=xParse($('tdD').value)||tf.d||tdToday();if(tf.m==='wd'&&!tf.wd.length){tf.wd=[tdWd(dv)]}
   var o={n:nm,e:tf.e,m:tf.m,iv:tf.iv,wd:tf.m==='wd'?tf.wd.slice():[],d:dv};if(o.m==='wd')o.d=tdFrom(o,dv);
   if(tf.id){var t=TD().filter(function(x){return x.id===tf.id})[0];if(t){t.n=o.n;t.e=o.e;t.m=o.m;t.iv=o.iv;t.wd=o.wd;t.d=o.d;t.done=false}}else{o.id=nid();TD().push(o)}
   save();closeSheet();renderTabs();renderTodos()}}}
function renderAll(){if(ui.tab==='home')ui.tab='over';renderTabs();renderHome();renderCats();renderOver();renderFavs();renderList();renderRecipes();renderTodos();renderMenu()}


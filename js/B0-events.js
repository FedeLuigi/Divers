/* Globaler Klick-Handler
   Ein document-click-Listener, der per closest([data-...]) alle Aktionen verteilt.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
document.addEventListener('click',function(e){
 var t=e.target;
 var scrim=t.id==='scrim';if(scrim){closeSheet();return}
 if(ui.menu&&!t.closest('#roomMenu')&&!t.closest('#roomBtn')&&!t.closest('#rmore')){ui.menu=false;renderMenu()}
 if(ui.panel&&Date.now()-(ui.panelAt||0)>450&&!ui.oopen&&!t.closest('#panel,.it,.pc,#sheet,#scrim,.toast,#toast,.usel')&&document.body.contains(t)){ui.panel=null;$('panel').classList.remove('on');document.querySelectorAll('[data-shelf].target').forEach(function(x){x.classList.remove('target')});renderHome()}
 var b;
 if((b=t.closest('[data-tdone]'))){tdDone(b.dataset.tdone);return}
 if((b=t.closest('[data-tundo]'))){tdUndo(b.dataset.tundo);return}
 if((b=t.closest('[data-tday]'))){tdSel=b.dataset.tday;renderTodos();return}
 if((b=t.closest('[data-twk]'))){tdSel=tdAdd(tdSel||tdToday(),7*+b.dataset.twk);renderTodos();return}
 if((b=t.closest('[data-tqadd]'))){tdQAdd();return}
 if((b=t.closest('[data-tedit]'))){tdSheet(b.dataset.tedit);return}
 if((b=t.closest('[data-tnew]'))){tdSheet();return}
 if((b=t.closest('[data-tqpre]'))){var qp0=TPRE[+b.dataset.tqpre];tdQv='';if(TD().some(function(x){return !x.done&&x.n.toLowerCase()===qp0[0].toLowerCase()})){renderTodos();return}TD().push({id:nid(),n:qp0[0],e:qp0[1],m:'every',iv:qp0[2],wd:[],d:tdToday()});save();renderTabs();tdSel=tdToday();renderTodos();return}
 if((b=t.closest('[data-tclr]'))){S.todos=TD().filter(function(x){return !x.done});save();renderTodos();return}
 if((b=t.closest('[data-tab]'))){ui.tab=b.dataset.tab;ui.panel=null;ui.oopen=null;renderAll();return}
 if(t.closest('#btnSettings,[data-gear]')){settingsSheet();return}
 var tmb=t.closest('[data-tm]');if(tmb){ui.tm=tmb.dataset.tm;renderHome();return}
 if(t.closest('#btnAdd')){if(ui.tm==='l')dekoSheet();else catSheet();return}
 if(t.closest('#roomBtn')||t.closest('#rmore')){ui.menu=!ui.menu;renderMenu();return}
 if((b=t.closest('[data-delroom]'))){var did=b.dataset.delroom;
  var di=-1;S.rooms.forEach(function(x,i){if(x.id===did)di=i});if(di<0)return;
  var drm=S.rooms[di],wasCur=S.room===did,dn=drm.p.length;
  S.rooms.splice(di,1);var fresh=null;if(!S.rooms.length){fresh={id:'r'+Date.now().toString(36),n:'Neuer Raum',k:roomIcon('Neuer Raum'),p:[]};S.rooms.push(fresh)}if(wasCur||!S.rooms.some(function(x){return x.id===S.room}))S.room=S.rooms[0].id;
  ui.panel=null;ui.menu=false;save();renderAll();
  toast(drm.n+' gelöscht'+(dn?' ('+dn+(dn===1?' Produkt)':' Produkte)'):'')+'.','Rückgängig',function(){if(fresh)S.rooms=S.rooms.filter(function(x){return x!==fresh});S.rooms.splice(Math.min(di,S.rooms.length),0,drm);if(wasCur)S.room=drm.id;save();renderAll()});return}
 if((b=t.closest('[data-renroom]'))){var rr0=S.rooms.filter(function(x){return x.id===b.dataset.renroom})[0];if(!rr0)return;sheet('<h3>Raum umbenennen</h3><label for="rnIn">Name</label><input id="rnIn" maxlength="20" value="'+esc(rr0.n)+'" autocomplete="off" autocapitalize="words"><button class="ok" data-rensave="'+rr0.id+'">Speichern</button>');return}
 if((b=t.closest('[data-rensave]'))){var rr1=S.rooms.filter(function(x){return x.id===b.dataset.rensave})[0],nn=$('rnIn').value.trim();if(!rr1||!nn){$('rnIn').focus();return}rr1.n=nn;rr1.k=roomIcon(nn);save();closeSheet();renderAll();return}
 if((b=t.closest('[data-tdel]'))){ui.tdel=!ui.tdel;renderHome();return}
 if((b=t.closest('[data-lamp]'))){var lr=room(),lc=lr.c||(lr.c={});lc.l=!cfgOf(lr).l;save();renderHome();return}
 if((b=t.closest('[data-mgr]'))){ui.menu=false;ui.panel=null;ui.tab='cats';renderAll();return}
 if((b=t.closest('[data-room]'))){S.room=b.dataset.room;ui.menu=false;ui.panel=null;ui.oopen=null;if(ui.tab==='cats')ui.tab='over';save();renderAll();return}
 if((b=t.closest('[data-usel]'))){b.closest('.usel').classList.toggle('open');return}
 if((b=t.closest('[data-uopt]'))){var us=b.closest('.usel');us.dataset.val=b.dataset.uopt;us.querySelector('.ubtn span').textContent=b.textContent;us.classList.remove('open');us.querySelectorAll('[data-uopt]').forEach(function(x){x.classList.toggle('on',x===b)});
  if(us.id==='qtyU'){var up=ui.panel&&prod(ui.panel.pid);if(up){var nu=us.dataset.val,ou=up.u||'pk';if(nu!==ou){up.q=convU(up.q,ou,nu);if(up.m!=null)up.m=convU(up.m,ou,nu);up.e=null;var qi=$('qtyIn');if(qi&&up.q!=null)qi.value=String(up.q).replace('.',',')}up.u=nu;touch(up);save();updQ(up);renderOver()}}
  if(us.id==='minU'){var mi=$('minIn'),nu2=us.dataset.val;if(mi&&us.dataset.old&&us.dataset.old!==nu2){var mv=parseFloat(String(mi.value).replace(',','.'));if(!isNaN(mv))mi.value=String(convU(mv,us.dataset.old,nu2)).replace('.',',')}us.dataset.old=nu2}return}
 if((b=t.closest('[data-ract]'))){var ra=b.dataset.ract,rid=b.dataset.id,rd=b.dataset.d,RC=RCP(),PL=PLN();
  if(ra==='sub'){rsub=b.dataset.v;renderRecipes()}
  else if(ra==='iadd'){var rw=$('rcRows');rw.insertAdjacentHTML('beforeend',irowHtml());var ins=rw.querySelectorAll('.in');ins[ins.length-1].focus();try{ins[ins.length-1].scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}
  else if(ra==='irm'){var ir=b.closest('.irow');if(ir){if(document.querySelectorAll('#rcRows .irow').length>1)ir.remove();else{ir.querySelector('.ia').value='';ir.querySelector('.in').value='';ir.querySelector('.iu').value=''}}}
  else if(ra==='rslot'){rcSl=+b.dataset.sl;$('rcPick').innerHTML=rcPickHtml()}
  else if(ra==='rem'){var ee=b.dataset.e;if(rcSl===0&&!ee)return;rcE[rcSl]=ee;if(rcSl===0&&!rcE[0])rcE[0]='🍽️';rcK='e:'+rcE[0]+(rcE[1]?'+'+rcE[1]:'');var pv0=$('rcPrev');if(pv0)pv0.innerHTML=svg(rcK);$('rcPick').innerHTML=rcPickHtml();document.querySelectorAll('.dpick button').forEach(function(x){x.classList.remove('on')})}
  else if(ra==='ricon'){rcK=b.dataset.k;rcFromK(rcK);$('rcPick').innerHTML=rcPickHtml();var pv=$('rcPrev');if(pv)pv.innerHTML=svg(rcK);document.querySelectorAll('.dpick button').forEach(function(x){x.classList.toggle('on',x===b)})}
  else if(ra==='new'){recipeCatSheet()}
  else if(ra==='edit'||ra==='mopen'){if(rfind(rid)){closeSheet();recipeSheet(rid)}}
  else if(ra==='rsave'){var rn=$('rcN').value.trim();if(!rn){$('rcN').focus();return}var rr=rid?rfind(rid):null;if(!rr){rr={id:nid()};RC.push(rr)}rr.n=rn;rr.k=rcK;rr.i=irowsText();rr.z=$('rcZ').value;save();closeSheet();renderRecipes();toast('Rezept gespeichert.')}
  else if(ra==='rlist'){var rl=rfind(rid),ln=rl?ingLines(rl.i):[];if(!ln.length){toast('Hier sind noch keine Zutaten eingetragen.');return}var an=addToList(ln);flyIngs(b,lastAdded);toast(an?an+(an===1?' Zutat steht':' Zutaten stehen')+' jetzt auf der Einkaufsliste.':'Alle Zutaten standen schon auf der Liste.')}
  else if(ra==='rdel'){if(!b.classList.contains('armed')){b.classList.add('armed');b.textContent='Wirklich löschen?';return}
   var gone=rfind(rid);if(gone){Object.keys(PL).forEach(function(k){PL[k].forEach(function(m){if(m.rid===rid){m.rid=null;m.t=gone.n}})});S.recipes=RC.filter(function(x){return x.id!==rid})}save();closeSheet();renderRecipes();toast('Rezept gelöscht.')}
  else if(ra==='pick'){pickSheet(+rd)}
  else if(ra==='pickr'){(PL[rd]||(PL[rd]=[])).push({id:nid(),rid:rid});autoIng(rid);save();closeSheet();rsub='w';renderRecipes()}
  else if(ra==='pickt'){var tx=$('mealIn').value.trim();if(!tx){$('mealIn').focus();return}(PL[rd]||(PL[rd]=[])).push({id:nid(),t:tx});save();closeSheet();renderRecipes()}
  else if(ra==='mdel'){PL[rd]=(PL[rd]||[]).filter(function(m){return m.id!==rid});save();closeSheet();renderRecipes()}
  else if(ra==='wlist'){var all=[];Object.keys(PL).forEach(function(k){PL[k].forEach(function(m){var r2=m.rid?rfind(m.rid):null;if(r2)ingLines(r2.i).forEach(function(x){all.push(x)})})});if(!all.length){toast('In den geplanten Rezepten stehen keine Zutaten.');return}var wn=addToList(all);flyIngs(b,lastAdded);toast(wn?wn+' Zutaten auf der Einkaufsliste.':'Alles stand schon auf der Liste.')}
  else if(ra==='wclear'){if(!b.classList.contains('armed')){b.classList.add('armed');b.textContent='Wirklich leeren?';return}S.plan={};save();renderRecipes()}
  return}
 if((b=t.closest('[data-xdel]'))){var pd=ui.panel&&prod(ui.panel.pid);if(pd){xDel(pd,b.dataset.xdel);touch(pd);save();$('xchips').innerHTML=xChips(pd);renderOver();renderHome()}return}
 if((b=t.closest('[data-act="xadd"]'))){var pa=ui.panel&&prod(ui.panel.pid),ea=$('expIn');if(pa&&ea&&ea.value)xCommit(pa,ea.value);var e3=$('expIn');if(e3)e3.focus();return}
 if((b=t.closest('[data-osq]'))){var sp=b.dataset.osq.split('|'),su=(ui.osug||[])[+sp[0]];if(su){ui.oqty=ui.oqty||{};ui.oqty[su.key]=Math.max(0,Math.round((su.q+(+sp[1])*su.step)*100)/100);renderOver()}return}
 if((b=t.closest('[data-fa]'))){fabRun(b.dataset.fa);return}
 if((b=t.closest('[data-vgo]'))){var vt=$('vTx');if(vt)voiceRun(vt.value);return}
 if((b=t.closest('[data-vmic]'))){voiceToggle();return}
 if((b=t.closest('[data-vundo]'))){voiceUndo();return}
 if((b=t.closest('[data-scpick]'))){var sf2=$('scFile');if(sf2)sf2.click();return}
 if((b=t.closest('[data-scgo]'))){var mi=$('scMan');if(mi)scanHandle(mi.value);return}
 if((b=t.closest('[data-scsave]'))){scanSave(b.dataset.scsave);return}
 if((b=t.closest('[data-osug]'))){var us=(ui.osug||[])[+b.dataset.osug];if(us){var np;if(us.cn){var ic=iconFor(us.cn);np=P(us.cn,ic.k,null,{a:ic.a,b:ic.b});np.u='pk'}else{var cx=us.x;np=P(cx[0],cx[1],null,{a:cx[3],b:cx[4]});if(np.m==null)np.u=cx[2]}np.q=us.q;if(!np.u)np.u='pk';touch(np);delete ui.oqty[us.key];room().p.push(np);ui.oq='';if(us.cn){ui.oopen=np.id;ui.panelAt=Date.now();ui.panel={pid:np.id,sel:0,view:true,tray:false,inline:true}}save();renderAll();if(us.cn){var ro2=document.querySelector('.orow.open');if(ro2&&ro2.scrollIntoView)try{ro2.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(x){}toast(np.n+' angelegt. Menge und Einheit wählen.')}else{var oi2=$('ovIn');if(oi2)oi2.focus();toast(np.n+' hinzugefügt.')}}return}
 if((b=t.closest('[data-oadd]'))){catSheet();return}
 if((b=t.closest('[data-oe]'))){ui.oe=!ui.oe;renderOver();return}
 if((b=t.closest('[data-oq]'))){var op=prod(b.dataset.id);if(op){var os=op.e||((op.u==='g'||op.u==='ml')?100:1),ov=(op.q==null||isNaN(op.q))?0:op.q;ov=Math.max(0,Math.round((ov+(+b.dataset.oq)*os)*100)/100);op.q=ov;if(!op.u)op.u='pk';touch(op);save();renderOver();renderHome()}return}
 if((b=t.closest('[data-odel]'))){delProd(b.dataset.odel);return}
 if((b=t.closest('[data-htg]'))){OPT().tv=!OPT().tv;save();renderHome();return}
 if((b=t.closest('[data-qd]'))){var qp=ui.panel&&prod(ui.panel.pid);
  if(qp){var qs=(qp.u==='g'||qp.u==='ml')?100:1,qv=(qp.q==null||isNaN(qp.q))?0:qp.q;qv=Math.max(0,Math.round((qv+(+b.dataset.qd)*qs)*100)/100);if(qv===0&&+b.dataset.qd<0&&qp.s!=null&&qp.q>0){ui.panel=null;ui.oopen=null;usedUp(qp.id);renderAll();return}qp.q=qv;touch(qp);if(!qp.u)qp.u='pk';save();var qi=$('qtyIn');if(qi)qi.value=String(qv).replace('.',',');updQ(qp);renderOver();renderFavs()}
  return}
 if((b=t.closest('[data-lact]'))){var la=b.dataset.lact,lid=b.dataset.id,LL=LST();
  if(la==='sug'){var sx=(ui.sug||[])[+b.dataset.i];if(sx)listAddSug(sx);return}
  if(la==='add'){var li=$('listIn'),ln=li.value.trim();if(!ln){li.focus();return}
   var dup=LL.filter(function(x){return x.n.toLowerCase()===ln.toLowerCase()})[0];
   if(dup)dup.done=false;else{var ic=iconFor(ln);LL.push({id:nid(),n:ln,k:ic.k,a:ic.a,b:ic.b,done:false})}save();renderList();var l2=$('listIn');if(l2)l2.focus()}
  else if(la==='toggle'){LL.forEach(function(x){if(x.id===lid)x.done=!x.done});save();renderList()}
  else if(la==='step'){var sd=+b.dataset.d;LL.forEach(function(x){if(x.id!==lid)return;var c0=x.c||1;if(x.q!=null&&x.u){var stp=lstepOf(x.u),nt=Math.round((x.q*c0+sd*stp)*100)/100;if(nt<stp)nt=stp;x.q=nt;x.c=1}else x.c=Math.max(1,c0+sd)});save();renderList()}
  else if(la==='del'){S.list=LL.filter(function(x){return x.id!==lid});save();renderList()}
  else if(la==='clear'){S.list=LL.filter(function(x){return !x.done});save();renderList()}
  return}
 if((b=t.closest('[data-ocart]'))){var cp=prod(b.dataset.ocart);if(cp){flyToCart(b,cp);var ex=onList(cp);if(ex){if(ex.q==null)setBuy(ex,cp);ex.c=(ex.c||1)+1}else{var L2=LST(),nm2=cp.n.toLowerCase(),old=L2.filter(function(x){return x.n.toLowerCase()===nm2})[0];if(old){old.done=false;old.c=1;setBuy(old,cp)}else{var ne={id:nid(),n:cp.n,k:cp.k,a:cp.a,b:cp.b,c:1,done:false};setBuy(ne,cp);L2.push(ne)}}save();renderOver();renderList()}return}
 if((b=t.closest('[data-open]'))){var id=b.dataset.open;if(ui.oopen===id){ui.oopen=null;ui.panel=null}else{var pp=prod(id);if(!pp)return;ui.oopen=id;ui.panelAt=Date.now();ui.panel={pid:id,sel:0,view:true,tray:false,inline:true}}renderOver();var ro=document.querySelector('.orow.open');if(ro&&ro.scrollIntoView)try{ro.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(x){}return}
 if((b=t.closest('[data-sel]'))){if(ui.panel){ui.panel.sel=+b.dataset.sel;renderHome()}return}
 if((b=t.closest('[data-act]'))){
  var a=b.dataset.act,p=ui.panel&&prod(ui.panel.pid);
  if(a==='close'){if(ui.oopen){ui.oopen=null;ui.panel=null;renderOver()}else closePanel()}
  else if(a==='confirm'&&p){var sel=ui.panel.sel,name=p.n;ui.panel=null;if(place(p.id,sel))renderAll();else renderHome()}
  else if(a==='more'&&p){ui.panel.view=false;renderHome()}
  else if(a==='edit'&&p){var eid=p.id;ui.panel=null;renderHome();prodSheet(eid)}
  else if(a==='fav'&&p){p.f=!p.f;save();renderPanel();renderFavs();renderOver()}
  else if(a==='used'&&p){delete p.xl;delete p.x;ui.panel=null;usedUp(p.id);renderAll()}
  else if(a==='unplace'&&p){unplace(p.id);ui.panel=null;renderAll()}
  else if(a==='del'&&p){delProd(p.id)}
  else if(a==='addroom'){var inp=$('newRoom'),n=inp.value.trim();if(!n){inp.focus();return}
   S.rooms.push({id:'r'+Date.now().toString(36),n:n,k:roomIcon(n),p:[]});save();renderAll()}
 }
});


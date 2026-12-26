/* Daten und Zustand
   Zustand S (localStorage "myhome.v1"), Migrationen, save(), room(), prod(), esc(), $().
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Daten ---------- */
var uid=0;function nid(){return 'p'+Date.now().toString(36)+(uid++)}
var PRESET={'eier':['st',6],'mehl':['kg',.5],'zucker':['kg',.5],'reis':['kg',.5],'nudeln':['pk',1],'brot':['st',1],'müsli':['pk',1],'honig':['pk',1],'konfitüre':['pk',1],'schokolade':['st',2],'chips':['pk',1],'konserven':['st',3],'tomatensauce':['pk',2],'ketchup':['pk',1],'olivenöl':['l',.5],'öl':['l',.5],'butter':['pk',1],'käse':['pk',1],'joghurt':['pk',4],'milch':['l',2],'fisch':['pk',1],'fleisch':['pk',1],'salat':['st',1],'pizza':['st',2],'eiscreme':['pk',1],'tiefkühlgemüse':['pk',2],'wasser':['l',6],'saft':['l',1],'kaffee':['pk',1],'tee':['pk',1],'kakao':['pk',1],'sirup':['l',.5],'salz':['pk',1],'pfeffer':['pk',1],'paprika':['pk',1],'zimt':['pk',1],'curry':['pk',1],'oregano':['pk',1],'knoblauch':['st',1],'muskat':['pk',1],'spülmittel':['pk',1],'allzweckreiniger':['pk',1],'spülspray':['pk',1],'glasreiniger':['pk',1],'wc-reiniger':['pk',1],'schwamm':['st',2],'waschmittel':['pk',1],'weichspüler':['pk',1],'geschirrtabs':['pk',1],'müllsäcke':['pk',1],'zahnpasta':['st',2],'deo':['st',1],'seife':['pk',1],'shampoo':['pk',1],'duschgel':['pk',1],'toilettenpapier':['pk',2],'taschentücher':['pk',2],'küchenrolle':['pk',2],'alufolie':['st',1],'backpapier':['st',1],'handtücher':['st',2]};
function presetMin(p){var x=PRESET[String(p.n).trim().toLowerCase()];if(!x)return;if(p.m==null&&(p.u==null||p.u===x[0]||p.q==null)){p.u=x[0];p.m=x[1];if(x[2]!=null)p.e=x[2]}}
function P(n,k,sh,o){o=o||{};var p={id:nid(),n:n,k:k,s:sh,pos:0,f:!!o.f,a:o.a,b:o.b};presetMin(p);return p}
var RMI={
rm_kueche:function(){return '<rect x="10" y="30" width="44" height="26" rx="4" fill="#d9d3c6"/><rect x="15" y="37" width="34" height="15" rx="3" fill="#6b6559"/><circle cx="21" cy="33.5" r="1.8" fill="#8c8678"/><circle cx="32" cy="33.5" r="1.8" fill="#8c8678"/><circle cx="43" cy="33.5" r="1.8" fill="#8c8678"/><rect x="18" y="18" width="28" height="12" rx="2.5" fill="#c9573f"/><rect x="13" y="21" width="6" height="3" rx="1.5" fill="#a8432f"/><rect x="45" y="21" width="6" height="3" rx="1.5" fill="#a8432f"/><path d="M26 14q-3-3 0-6M33 14q-3-3 0-6M40 14q-3-3 0-6" stroke="#b9b2a2" stroke-width="2" fill="none" stroke-linecap="round"/>'},
rm_bad:function(){return '<path d="M12 32V16a6 6 0 0 1 12 0" fill="none" stroke="#9db3bf" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="22" r="5" fill="#bfe3f2"/><circle cx="48" cy="16" r="3.5" fill="#bfe3f2"/><circle cx="46" cy="26" r="2.5" fill="#bfe3f2"/><path d="M6 32h52v6a14 14 0 0 1-14 14H20A14 14 0 0 1 6 38z" fill="#e9f0f3" stroke="#9db3bf" stroke-width="2.5" stroke-linejoin="round"/><rect x="14" y="52" width="5" height="5" rx="1.5" fill="#9db3bf"/><rect x="45" y="52" width="5" height="5" rx="1.5" fill="#9db3bf"/>'},
rm_vorrat:function(){return '<rect x="10" y="6" width="44" height="52" rx="4" fill="#b07d4d"/><rect x="14" y="10" width="17" height="44" rx="2" fill="#c9955f"/><rect x="33" y="10" width="17" height="44" rx="2" fill="#c9955f"/><circle cx="27" cy="32" r="1.8" fill="#6b4524"/><circle cx="37" cy="32" r="1.8" fill="#6b4524"/>'},
rm_wohn:function(){return '<rect x="10" y="20" width="44" height="24" rx="7" fill="#7f9bb0"/><rect x="5" y="30" width="12" height="20" rx="5" fill="#6a869c"/><rect x="47" y="30" width="12" height="20" rx="5" fill="#6a869c"/><rect x="13" y="34" width="38" height="16" rx="4" fill="#94b0c4"/><rect x="12" y="50" width="4" height="6" fill="#5a4326"/><rect x="48" y="50" width="4" height="6" fill="#5a4326"/>'},
rm_schlaf:function(){return '<rect x="6" y="12" width="6" height="44" rx="2" fill="#8c6038"/><rect x="52" y="32" width="6" height="24" rx="2" fill="#8c6038"/><rect x="10" y="38" width="44" height="12" rx="3" fill="#f3efe6"/><rect x="14" y="30" width="14" height="10" rx="4" fill="#fff" stroke="#d6cfbd" stroke-width="1.5"/><path d="M26 38h28v12H26z" fill="#6f9fd0"/><rect x="10" y="50" width="44" height="3" fill="#b07d4d"/>'},
rm_buero:function(){return '<rect x="14" y="8" width="36" height="25" rx="3" fill="#3b4048"/><rect x="17" y="11" width="30" height="19" rx="1.5" fill="#9ec6e0"/><rect x="29" y="33" width="6" height="7" fill="#3b4048"/><rect x="6" y="40" width="52" height="5" rx="2" fill="#b07d4d"/><rect x="10" y="45" width="5" height="12" fill="#8c6038"/><rect x="49" y="45" width="5" height="12" fill="#8c6038"/>'},
rm_keller:function(){return '<rect x="14" y="12" width="22" height="18" rx="2" fill="#d9a978"/><rect x="8" y="30" width="26" height="26" rx="2" fill="#c9955f"/><rect x="34" y="38" width="22" height="18" rx="2" fill="#b07d4d"/><path d="M8 40h26M21 30v10M34 46h22" stroke="#8c6038" stroke-width="2.5"/>'},
rm_garage:function(){return '<path d="M6 40l5-12a6 6 0 0 1 5.500-4h31a6 6 0 0 1 5.500 4l5 12v10H6z" fill="#c9573f"/><path d="M15 29h14v9H12zM33 29h16l4 9H33z" fill="#cfe6f2"/><circle cx="18" cy="50" r="6" fill="#2b2a26"/><circle cx="46" cy="50" r="6" fill="#2b2a26"/><circle cx="18" cy="50" r="2.5" fill="#bbb"/><circle cx="46" cy="50" r="2.5" fill="#bbb"/>'},
rm_garten:function(){return '<rect x="29" y="38" width="6" height="18" fill="#8c6038"/><circle cx="32" cy="24" r="16" fill="#5f9f4d"/><circle cx="22" cy="30" r="9" fill="#74b25f"/><circle cx="42" cy="30" r="9" fill="#74b25f"/><rect x="8" y="54" width="48" height="4" rx="2" fill="#7cae5f"/>'},
rm_kind:function(){return '<circle cx="16" cy="16" r="7" fill="#c9955f"/><circle cx="48" cy="16" r="7" fill="#c9955f"/><circle cx="32" cy="32" r="20" fill="#d9a978"/><circle cx="25" cy="28" r="2.5" fill="#3b2a1a"/><circle cx="39" cy="28" r="2.5" fill="#3b2a1a"/><ellipse cx="32" cy="38" rx="7" ry="5.500" fill="#f1dcc0"/><ellipse cx="32" cy="36" rx="2.500" ry="1.800" fill="#3b2a1a"/>'},
rm_flur:function(){return '<rect x="14" y="6" width="36" height="52" rx="3" fill="#b07d4d"/><rect x="19" y="11" width="26" height="20" rx="2" fill="#c9955f"/><rect x="19" y="35" width="26" height="18" rx="2" fill="#c9955f"/><circle cx="43" cy="34" r="2.500" fill="#e6c36b"/>'},
rm_wasch:function(){return '<rect x="10" y="6" width="44" height="52" rx="5" fill="#eef1f3" stroke="#b9c4c9" stroke-width="2.500"/><circle cx="32" cy="36" r="14" fill="#9ec6e0" stroke="#7b8d96" stroke-width="3"/><path d="M24 36q4-5 8 0t8 0" stroke="#fff" stroke-width="2.500" fill="none"/><rect x="15" y="11" width="10" height="5" rx="2" fill="#b9c4c9"/><circle cx="43" cy="13.500" r="2.500" fill="#7b8d96"/>'},
rm_balkon:function(){return '<path d="M32 34V16" stroke="#4f8a3f" stroke-width="3" stroke-linecap="round"/><path d="M32 30q-14 0-16-14 14 0 16 14zM32 24q12 0 16-14-14 0-16 14z" fill="#6fae4f"/><path d="M20 38h24l-3 18H23z" fill="#c9573f"/><rect x="18" y="34" width="28" height="6" rx="2" fill="#d9694f"/>'},
rm_alle:function(){return '<rect x="8" y="8" width="22" height="22" rx="6" fill="#2f5d40"/><rect x="34" y="8" width="22" height="22" rx="6" fill="#6fae4f"/><rect x="8" y="34" width="22" height="22" rx="6" fill="#6fae4f"/><rect x="34" y="34" width="22" height="22" rx="6" fill="#2f5d40"/>'}
};
var RMK={'🍳':'kueche','🛁':'bad','🥫':'vorrat','🗄':'vorrat','🛋':'wohn','🛏':'schlaf','💻':'buero','📦':'keller','🚗':'garage','🌳':'garten','🧸':'kind','🚪':'flur','🧺':'wasch','🪴':'balkon'};
var ROOMI=[[/schrank|regal/,'🗄'],[/k(ü|ue)che|kochen|essen/,'🍳'],[/keller/,'📦'],[/garten|rasen|beet/,'🌳'],[/wohnzimmer|stube|wohnung|salon|lounge/,'🛋️'],[/bad|dusche|wc|toilette/,'🛁'],[/schlaf|bett/,'🛏️'],[/kind|spiel/,'🧸'],[/garage|auto|carport/,'🚗'],[/balkon|terrasse|sitzplatz/,'🪴'],[/b(ü|ue)ro|arbeit|studio|homeoffice/,'💻'],[/estrich|dach|galerie/,'🏠'],[/speise|vorrat|pantry|kammer/,'🥫'],[/waschk|wasch|wäsche/,'🧺'],[/g(ä|ae)ste/,'🛏️'],[/flur|gang|eingang|garderobe|diele/,'🚪'],[/werkstatt|hobby|bastel/,'🔧'],[/k(ü|ue)hl|frigo/,'🧊'],[/tiefk(ü|ue)hl|gefrier/,'❄️'],[/ferien|chalet|hütte|wochenend/,'🏖️'],[/tier|hund|katze/,'🐾'],[/bar|wein/,'🍷'],[/ess/,'🍽️']];
function roomEmo(n){var t=String(n||'').toLowerCase();for(var i=0;i<ROOMI.length;i++)if(ROOMI[i][0].test(t))return ROOMI[i][1];return '🏠'}
function roomIcon(n){var e=roomEmo(n),v=RMK[e.replace(/\uFE0F/g,'')];return v?'v:rm_'+v:'e:'+e}
function demo(){
 var r=[
  {id:'kueche',n:'Küche',k:'pot',p:[P('Nudeln','jar',0,{a:'#e6b865',b:'#b4852f'}),
   P('Müsli','jar',1,{a:'#c98d4d',b:'#8a5a24'}),P('Haferflocken','jar',1,{a:'#efe6d2',b:'#cdbb94'}),
   P('Olivenöl','oil',2),P('Reiniger','bottle',null)]},
  {id:'bad',n:'Badezimmer',k:'dispenser',p:[P('Seifenspender','dispenser',0),P('Shampoo','bottle',0,{a:'#d9b8d3',b:'#8b5f86'}),P('Reinigungsspray','spray',null)]},
  {id:'vorrat',n:'Vorratsschrank',k:'jar',p:[P('Reis','jar',0,{a:'#efe7d2',b:'#cdbb94'}),P('Nudeln','jar',0,{a:'#e6b865',b:'#b4852f'}),P('Teedose','tin',1),P('Müslibox','cereal',1),P('Öl','oil',2)]}
 ];
 r.forEach(function(room){var c=[0,0,0];room.p.forEach(function(p){if(p.s!=null)p.pos=c[p.s]++})});
 return {room:'kueche',rooms:r,v:4};
}
var S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||!S.rooms||!S.rooms.length)S=demo();
if(!S.v){var NOBUY=['Topf','Teller','Tasse','Brotbox','Korb','Wasserkocher','Weinglas','Handtücher'];
 S.rooms.forEach(function(r){r.p=r.p.filter(function(p){return NOBUY.indexOf(p.n)<0});[0,1,2].forEach(function(s){onShelf(r,s).forEach(function(p,i){p.pos=i})})});
 S.v=2;save()}
if(S.v<3){S.rooms.forEach(function(r){r.p.forEach(function(p){if(p.s===3)p.s=DL;else if(p.s===4)p.s=DR})});S.v=3;save()}
if(S.v<4){S.rooms.forEach(function(r){r.p.forEach(presetMin)});S.v=4;save()}
var DEFQ={pk:1,st:1,kg:.5,l:1,g:500,ml:500};
/* aus 70-actions.js hierher verschoben: wird beim Laden (Migration unten) schon gebraucht */
function fixUnits(p){var u=p.u||'pk';if(u==='g'||u==='ml'){if(p.m!=null&&p.m>0&&p.m<10)p.m=DEFQ[u];if(p.q!=null&&p.q>0&&p.q<10)p.q=p.m||DEFQ[u]}
 if((u==='kg'||u==='l')&&p.m!=null&&p.m>50)p.m=DEFQ[u]}
if(S.v<5){S.rooms.forEach(function(r){r.p.forEach(function(p){if(p.s==null&&p.q==null&&p.m==null)return;fixUnits(p)})});S.v=5;save()}
if(S.v<6){S.rooms.forEach(function(r){if(r.all)return;if(['pot','dispenser','jar'].indexOf(r.k)>=0||r.k==='e:'+roomEmo(r.n))r.k=roomIcon(r.n)});if(!S.rooms.some(function(r){return r.all}))S.rooms.unshift({id:'all',all:true,n:'Alle',k:'v:rm_alle',p:[]});S.v=6;save()}
function ensureAll(){if(!S.rooms.some(function(r){return r.all}))S.rooms.unshift({id:'all',all:true,n:'Alle',k:'v:rm_alle',p:[]});else{var a=S.rooms.filter(function(r){return r.all})[0];if(S.rooms[0]!==a){S.rooms.splice(S.rooms.indexOf(a),1);S.rooms.unshift(a)}}}
ensureAll();
function save(){ensureAll();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function room(){if(S.room==='all')return allRoom();return S.rooms.filter(function(r){return r.id===S.room&&!r.all})[0]||S.rooms.filter(function(r){return !r.all})[0]||S.rooms[0]}
/* Raum "Alle": zeigt alle Produkte aller Räume; Änderungen werden in die echten Räume zurückgeschrieben */
function allRoom(){var real=S.rooms.filter(function(r){return !r.all}),arr=[];real.forEach(function(r){r.p.forEach(function(p){arr.push(p)})});
 function sync(){var set=new Set(arr);real.forEach(function(r){for(var i=r.p.length-1;i>=0;i--)if(!set.has(r.p[i]))r.p.splice(i,1)});arr.forEach(function(p){if(real[0]&&!real.some(function(r){return r.p.indexOf(p)>=0}))real[0].p.push(p)})}
 var pr=new Proxy(arr,{get:function(t,k){if(k==='push'||k==='splice'||k==='unshift'||k==='pop'||k==='shift')return function(){var x=Array.prototype[k].apply(t,arguments);sync();return x};return t[k]}});
 return {id:'all',all:true,n:'Alle',k:'v:rm_alle',get p(){return pr},set p(v){arr.length=0;Array.prototype.push.apply(arr,v);sync()}}}
function prod(id,r){var rs=r?[r]:S.rooms;for(var i=0;i<rs.length;i++)for(var j=0;j<rs[i].p.length;j++)if(rs[i].p[j].id===id)return rs[i].p[j];return null}
function roomOf(id){for(var i=0;i<S.rooms.length;i++)for(var j=0;j<S.rooms[i].p.length;j++)if(S.rooms[i].p[j].id===id)return S.rooms[i];return null}
function onShelf(r,s){return r.p.filter(function(p){return p.s===s}).sort(function(a,b){return a.pos-b.pos})}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(id){return document.getElementById(id)}


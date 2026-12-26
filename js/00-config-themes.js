/* Konfiguration und Fach-Themes
   Konstanten (KEY, CAP), Fach-Themes (THEMES) und Schrank-Vorschau. Reste der Schrank-Ansicht.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var GEAR='<svg width="24" height="24" viewBox="0 0 26 26" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="13" cy="13" r="8.2" stroke-width="4.2" stroke-dasharray="3.3 2.7"/><circle cx="13" cy="13" r="6.4" stroke-width="2.6"/><circle cx="13" cy="13" r="2.6" stroke-width="2.6"/></svg>';
var CAP=8, KEY='myhome.v1', DL=100, DR=101;
/* Schrank-Farbwelten: Tür, Rahmen, Rückwand, Licht */
var THEMES={
graphit:{d1:'#958e85',d2:'#777068',de:'#aaa298',fr:'#3a3632',b1:'#4f3b2d',b2:'#715542',glow:'rgba(255,220,160,.55)'},
eiche:{d1:'#cfa876',d2:'#b08655',de:'#dfbf91',fr:'#8a5f36',b1:'#caa77a',b2:'#dcbf93',glow:'rgba(255,236,190,.7)'},
weiss:{d1:'#f3efe8',d2:'#dcd5c9',de:'#ffffff',fr:'#d4ccbe',b1:'#e6dece',b2:'#f2ecdf',glow:'rgba(255,244,214,.8)'},
salbei:{d1:'#a9bfa4',d2:'#86a081',de:'#bfd2ba',fr:'#56704f',b1:'#60795a',b2:'#7f987a',glow:'rgba(255,240,190,.5)'},
marine:{d1:'#59749a',d2:'#3d5575',de:'#7690b3',fr:'#243349',b1:'#2c4059',b2:'#41597a',glow:'rgba(255,235,190,.45)'},
terrakotta:{d1:'#d08c68',d2:'#ad6a4d',de:'#e2a684',fr:'#7a4330',b1:'#8d543d',b2:'#aa6c50',glow:'rgba(255,225,170,.5)'}
};
var TN={graphit:'Graphit',eiche:'Eiche',weiss:'Weiß',salbei:'Salbei',marine:'Marine',terrakotta:'Terrakotta'};
function where(s){return s===DL?'Tür links':s===DR?'Tür rechts':s>=10&&s<DL?'Tiefkühler '+(s-9):'Fach '+(s+1)}
function atWhere(s){return s>=DL?'an der '+where(s):'in '+where(s)}
var FTHEMES={
kweiss:{d1:'#f3f6f8',d2:'#dde4e8',de:'#ffffff',fr:'#c9d2d7',b1:'#dbe9ee',b2:'#f4fafc',glow:'rgba(210,240,255,.75)'},
edelstahl:{d1:'#c5cbd0',d2:'#a2aab1',de:'#dfe4e8',fr:'#8d969d',b1:'#d3dde2',b2:'#eef4f7',glow:'rgba(220,240,255,.7)'},
mint:{d1:'#bfe3d4',d2:'#8fc7b2',de:'#d6f0e5',fr:'#6fae98',b1:'#d7efe6',b2:'#f0faf6',glow:'rgba(220,255,240,.7)'},
creme:{d1:'#f1e3c8',d2:'#dcc79f',de:'#fbf0da',fr:'#c9b184',b1:'#f2e8d2',b2:'#fbf6ea',glow:'rgba(255,244,214,.8)'}
};
TN.kweiss='Weiß';TN.edelstahl='Edelstahl';TN.mint='Mint';TN.creme='Creme';
function themesOf(c){return c.y==='k'?FTHEMES:THEMES}
function cfgOf(r){var c=r.c||{},y=c.y==='k'?'k':'s',T=y==='k'?FTHEMES:THEMES;return {y:y,n:Math.max(1,Math.min(6,c.n||4)),f:Math.max(1,Math.min(4,c.f||2)),d:c.d!==false,l:c.l!==false,t:T[c.t]?c.t:(y==='k'?'kweiss':'graphit'),k:c.k!==false,e:c.e!==false}}
function locs(r){var c=cfgOf(r),a=[];for(var i=0;i<c.n;i++)a.push(i);if(c.y==='k')for(var j=0;j<c.f;j++)a.push(10+j);if(c.d)a.push(DL,DR);return a}
function themeStyle(th,l){return '--d1:'+th.d1+';--d2:'+th.d2+';--de:'+th.de+';--fr:'+th.fr+';--b1:'+th.b1+';--b2:'+th.b2+(l?';--glow:'+th.glow:'')}
function cabPrev(w){
 var th=themesOf(w)[w.t],x0=w.d?28:14,x1=w.d?112:126,s='<svg viewBox="0 0 140 100" aria-hidden="true">';
 if(w.d)s+='<path d="M4 12 28 16V88L4 92z" fill="'+th.d1+'" stroke="'+th.de+'" stroke-width="2"/><path d="M136 12 112 16V88L136 92z" fill="'+th.d1+'" stroke="'+th.de+'" stroke-width="2"/>';
 s+='<rect x="'+x0+'" y="8" width="'+(x1-x0)+'" height="86" rx="3" fill="'+th.fr+'"/><rect x="'+(x0+4)+'" y="12" width="'+(x1-x0-8)+'" height="74" fill="'+th.b2+'"/>';
 if(w.l)s+='<ellipse cx="70" cy="22" rx="30" ry="11" fill="#ffe7a8" opacity=".4"/><rect x="62" y="12" width="16" height="3" rx="1.5" fill="#fff3d6"/>';
 else s+='<rect x="'+(x0+4)+'" y="12" width="'+(x1-x0-8)+'" height="74" fill="#000" opacity=".22"/>';
 var fr=w.y==='k',H1=fr?74*w.n/(w.n+w.f):74,bc=fr?'#cfe3ea':'#b07d4d';
 for(var i=0;i<w.n;i++){var y=12+H1*(i+1)/w.n;s+='<rect x="'+(x0+4)+'" y="'+(y-4)+'" width="'+(x1-x0-8)+'" height="4" fill="'+bc+'"/>'}
 if(fr){s+='<rect x="'+(x0+4)+'" y="'+(12+H1)+'" width="'+(x1-x0-8)+'" height="'+(74-H1)+'" fill="#bcdcee"/><rect x="'+(x0+4)+'" y="'+(12+H1-1)+'" width="'+(x1-x0-8)+'" height="3" fill="#8d9ca4"/>';
  for(var j=0;j<w.f-1;j++){var y2=12+H1+(74-H1)*(j+1)/w.f;s+='<rect x="'+(x0+4)+'" y="'+(y2-3)+'" width="'+(x1-x0-8)+'" height="3" fill="#ffffff"/>'}}
 return s+'</svg>';
}


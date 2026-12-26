/* Sprach-Eingabe
   Spracherkennung und deutscher Parser fuer Menge, Einheit, Ablaufdatum (vParse, vDates, voice*).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Sprach-Eingabe ---------- */
var VOICE={rec:null,on:false,err:false,undo:[]};
var VNUM={ein:1,eins:1,eine:1,einen:1,einem:1,einer:1,zwei:2,zwo:2,drei:3,vier:4,'fünf':5,sechs:6,sieben:7,acht:8,neun:9,zehn:10,elf:11,'zwölf':12,'fünfzehn':15,zwanzig:20,dreissig:30,'dreißig':30,'vierzig':40,'fünfzig':50,hundert:100,zweihundert:200,dreihundert:300,vierhundert:400,'fünfhundert':500,sechshundert:600,siebenhundert:700,achthundert:800,neunhundert:900,tausend:1000};
var VMON=['januar','februar','märz','april','mai','juni','juli','august','september','oktober','november','dezember'];
var VUNITS=[[/^(kilo|kilogramm|kg)$/,'kg'],[/^(gramm|gr|g)$/,'g'],[/^(liter|l)$/,'l'],[/^(milliliter|ml)$/,'ml'],[/^(deziliter|dl)$/,'dl'],[/^(zentiliter|cl)$/,'cl'],[/^(stück|stücke|stk|stuck)$/,'st'],[/^(packung|packungen|pack|packs|päckli|päckchen|pkg|flasche|flaschen|dose|dosen|becher|beutel|glas|gläser|bund|tafel|tafeln|schachtel|schachteln|tüte|tüten|kiste|kisten)$/,'pk']];
function vIso(d,m,y){var t=new Date();t.setHours(0,0,0,0);var hasY=y!=null;if(!hasY)y=t.getFullYear();else if(y<100)y+=2000;var dt=new Date(y,m-1,d);if(dt.getDate()!==d||dt.getMonth()!==m-1)return null;if(!hasY&&dt<t){y++;dt=new Date(y,m-1,d)}return dt.getFullYear()+'-'+('0'+(dt.getMonth()+1)).slice(-2)+'-'+('0'+dt.getDate()).slice(-2)}
function vRel(n,u){var d=new Date();d.setHours(0,0,0,0);if(/^tag/.test(u))d.setDate(d.getDate()+n);else if(/^woche/.test(u))d.setDate(d.getDate()+7*n);else d.setMonth(d.getMonth()+n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function vDates(t){var kw='(?:(?:ablaufdatum|läuft ab|laeuft ab|verfällt|haltbar|mhd|mindesthaltbarkeit\\w*|ablauf)\\s+)?(?:(?:bis|am|zum|ab|den)\\s+)?',mon=VMON.join('|'),w=Object.keys(VNUM).join('|');
 function R(src,fn,kwReq){t=t.replace(new RegExp((kwReq?'(?:(?:ablaufdatum|läuft ab|laeuft ab|verfällt|haltbar|mhd|mindesthaltbarkeit\\w*|ablauf)\\s+)(?:(?:bis|am|zum|ab|den)\\s+)?':kw)+src,'g'),function(){var a=[].slice.call(arguments),x=fn(a);return x?' «'+x+'» ':a[0]})}
 R('(\\d{1,2})\\.?\\s*('+mon+')(?:\\s+(\\d{4}))?\\b',function(a){return vIso(+a[1],VMON.indexOf(a[2])+1,a[3]?+a[3]:null)});
 R('(\\d{1,2})\\s*\\.\\s*(\\d{1,2})\\s*\\.\\s*(\\d{2,4})',function(a){return vIso(+a[1],+a[2],+a[3])});
 R('(\\d{1,2})\\s*\\.\\s*(\\d{1,2})\\s*\\.?(?!\\d)',function(a){return vIso(+a[1],+a[2],null)},true);
 R('in\\s+(\\d+|'+w+')\\s+(tag\\w*|woche\\w*|monat\\w*)',function(a){var n=/^\d+$/.test(a[1])?+a[1]:VNUM[a[1]];return vRel(n,a[2])});
 R('übermorgen',function(){return vRel(2,'tag')});R('morgen',function(){return vRel(1,'tag')});
 R('nächste[rnm]?\\s+(woche|monat)',function(a){return vRel(1,a[1])});
 return t}
function vParse(text){var t=' '+String(text||'').toLowerCase().replace(/[!?]/g,' ').replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ')+' ';
 t=vDates(t);
 var segs=t.split(/\s+(?:und|dann|sowie|ausserdem|außerdem|plus)\s+|[,;]|\.\s+|\.$/),out=[];
 segs.forEach(function(sg){var tk=sg.trim().split(/\s+/).filter(Boolean),x=null,q=null,u=null,rest=[];
  tk=tk.filter(function(w){var m=w.match(/^«(\d{4}-\d\d-\d\d)»$/);if(m){x=m[1];return false}return true});
  for(var i=0;i<tk.length;i++){var w=tk[i],nx=tk[i+1],v=null,used=0;
   if(q==null){
    if(/^\d+(\.\d+)?$/.test(w)){v=parseFloat(w);used=1}
    else if(/^(\d+)x$/.test(w)){v=+w.slice(0,-1);used=1}
    else if(/^halb(es|er|en|e)?$/.test(w)){v=.5;used=1}
    else if(w==='anderthalb'||w==='eineinhalb'){v=1.5;used=1}
    else if(VNUM[w]!=null){v=VNUM[w];used=1;if(nx&&/^halb(es|er|en|e)?$/.test(nx)&&v===1){v=.5;used=2}}
    if(v!=null){var un=null,uw=tk[i+used];if(uw){VUNITS.forEach(function(p){if(!un&&p[0].test(uw))un=p[1]})}
     if(un){q=v;u=un;i+=used;continue}
     if(/^\d+(\.\d+)?$/.test(w)||/^(\d+)x$/.test(w)||VNUM[w]>1||used===2){q=v;i+=used-1;continue}
     if(VNUM[w]===1){q=1;continue}}
    var un2=null;VUNITS.forEach(function(p){if(!un2&&p[0].test(w))un2=p[1]});if(un2&&i<tk.length-1&&!rest.length){q=1;u=un2;continue}}
   if(/^(von|bitte|ich|habe|hab|kaufe|gekauft|füge|hinzu|hinzufügen|noch|auch|mal|x)$/.test(w))continue;
   rest.push(w)}
  var nm=rest.join(' ').replace(/\s+/g,' ').trim();if((!nm||nm.length<2)&&x&&out.length&&!out[out.length-1].x){out[out.length-1].x=x;return}if(!nm||nm.length<2)return;
  nm=nm.replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase()});
  var cb=CATBY[nm.toLowerCase()];if(cb)nm=cb[0];
  if(u==='dl'){q=q*100;u='ml'}else if(u==='cl'){q=q*10;u='ml'}
  if(u==='g'&&q>=1000&&q%1000===0){q/=1000;u='kg'}if(u==='ml'&&q>=1000&&q%1000===0){q/=1000;u='l'}
  if(!u){CAT.forEach(function(g){g[1].forEach(function(c){if(!u&&c[0].toLowerCase()===nm.toLowerCase()&&c[2]==='st')u='st'})})}
  out.push({n:nm,q:q==null?1:q,u:u||'pk',x:x})});
 return out}
function vDe(iso){return iso.slice(8)+'.'+iso.slice(5,7)+'.'+iso.slice(0,4)}
function vMsg(t,bad){var m=$('vMsg');if(m){m.textContent=t;m.style.color=bad?'#a8281f':''}}
function voiceSheet(){VOICE.undo=[];VOICE.err=false;
 sheet('<h3>Produkte sprechen</h3><button class="vmic" id="vMic" data-vmic="1" aria-label="Aufnahme starten"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="3" width="8" height="14" rx="4"/><path d="M6 13a8 8 0 0016 0M14 21v4M10 25h8"/></svg></button>'+
  '<p class="note" id="vMsg" style="margin:0 0 8px;text-align:center">Tippe aufs Mikrofon und sprich los.</p>'+
  '<textarea class="vtx" id="vTx" placeholder="Oder hier tippen oder diktieren" aria-label="Text"></textarea>'+
  '<p class="note" style="margin:6px 0 0">Beispiel: „Zwei Liter Milch, läuft ab am 5. Januar, und 500 Gramm Mehl“</p>'+
  '<button class="ok" data-vgo="1" style="margin-top:12px">Hinzufügen</button><div id="vRes"></div>')}
function voiceStop(){var r=VOICE.rec;if(r){r.onend=null;r.onerror=null;r.onresult=null;try{r.abort()}catch(e){}}VOICE.rec=null;VOICE.on=false}
function voiceToggle(){if(VOICE.on){var r=VOICE.rec;if(r)try{r.stop()}catch(e){}return}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){vMsg('Spracherkennung gibt es hier nicht. Tippe oder diktiere mit der Tastatur ins Feld.',true);return}
 var rec=new SR();rec.lang='de-DE';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;VOICE.rec=rec;VOICE.err=false;var tx=$('vTx');if(tx)tx.value='';
 rec.onstart=function(){VOICE.on=true;var m=$('vMic');if(m)m.classList.add('on');vMsg('Ich höre zu …')};
 rec.onresult=function(e){var f='',im='';for(var i=0;i<e.results.length;i++){var tt=e.results[i][0].transcript;if(e.results[i].isFinal)f+=tt+' ';else im+=tt}var el=$('vTx');if(el)el.value=(f+im).trim()};
 rec.onerror=function(e){VOICE.err=true;var c=e&&e.error;vMsg(c==='not-allowed'||c==='service-not-allowed'?'Das Mikrofon ist hier gesperrt. Erlaube es in den Einstellungen oder tippe ins Feld.':c==='no-speech'?'Ich habe nichts gehört. Versuch es nochmal.':c==='network'?'Keine Verbindung zur Spracherkennung.':'Das hat nicht geklappt ('+c+').',true)};
 rec.onend=function(){VOICE.on=false;var m=$('vMic');if(m)m.classList.remove('on');var el=$('vTx'),t=el?el.value.trim():'';if(t&&!VOICE.err)voiceRun(t);else if(!VOICE.err)vMsg('Ich habe nichts gehört. Tippe nochmal aufs Mikrofon.',true)};
 try{rec.start()}catch(x){vMsg('Mikrofon konnte nicht gestartet werden.',true)}}
function catMatch(s){var cl=function(t){return String(t).toLowerCase().replace(/\s*\(.*\)/,'').replace(/[^a-zäöüéèàâêîôûç0-9]+/g,' ').trim()},q=' '+cl(s)+' ',tk=q.trim().split(' ');if(q.trim().length<3)return null;var best=null,bs=0;
 CAT.forEach(function(g){g[1].forEach(function(x){var n=cl(x[0]),sc=0;
  if(q===' '+n+' ')sc=1000;else if(n.length>=3&&q.indexOf(' '+n)>=0)sc=500+n.length;
  if(sc<500)String(x[5]||'').toLowerCase().split(' ').forEach(function(t){if(t.length>=4&&q.indexOf(' '+t)>=0)sc=Math.max(sc,100+t.length)});
  if(!sc)tk.forEach(function(t){if(t.length>=5&&n.indexOf(t)===0)sc=Math.max(sc,50+t.length)});
  if(sc>bs){bs=sc;best=x}})});return best}
function voiceRun(text){var items=vParse(text),el=$('vTx');if(!items.length){vMsg('Ich habe kein Produkt verstanden. Sag zum Beispiel „Zwei Liter Milch“.',true);return}
 var r=room(),rows=[];
 items.forEach(function(it){var cm=catMatch(it.n);if(cm)it.n=cm[0];var ex=r.p.filter(function(p){return p.n.toLowerCase()===it.n.toLowerCase()&&(p.u||'pk')===it.u})[0],line;
  if(ex){var oq=ex.q,ox=(ex.xl||[]).slice();ex.q=Math.round(((ex.q==null||isNaN(ex.q)?0:ex.q)+it.q)*100)/100;if(it.x)xAdd(ex,it.x);touch(ex);VOICE.undo.push(function(){ex.q=oq;if(ox.length)ex.xl=ox;else delete ex.xl});line=[ex.n,'+'+qtyText({q:it.q,u:it.u}),it.x]}
  else{var ic=cm?{k:cm[1],a:cm[3],b:cm[4]}:iconFor(it.n),np=P(it.n,ic.k,null,{a:ic.a,b:ic.b});if(np.m!=null&&np.u!==it.u){delete np.m;delete np.e}np.u=it.u;np.q=it.q;if(it.x)xAdd(np,it.x);touch(np);r.p.push(np);VOICE.undo.push(function(){var i=r.p.indexOf(np);if(i>=0)r.p.splice(i,1)});line=[np.n,qtyText(np),it.x]}
  rows.push('<li><i>✓</i>'+esc(line[0])+'<small>'+esc(line[1])+(line[2]?'<br>bis '+vDe(line[2]):'')+'</small></li>')});
 save();renderOver();renderHome();if(el)el.value='';vMsg(items.length===1?'1 Produkt hinzugefügt.':items.length+' Produkte hinzugefügt.');
 var rs=$('vRes');if(rs)rs.innerHTML='<ul class="vres">'+rows.join('')+'</ul><button class="scbtn" data-vundo="1" style="width:100%;margin-top:12px">Rückgängig</button>'}
function voiceUndo(){VOICE.undo.splice(0).reverse().forEach(function(f){f()});save();renderAll();var rs=$('vRes');if(rs)rs.innerHTML='';vMsg('Zurückgenommen.')}

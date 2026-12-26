/* Strichcode-Scanner
   BarcodeDetector bzw. ZXing, Open-Food/Beauty/Products-Facts-Abfrage, gemerkte Codes (S.bc), scan-/bc-Funktionen.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
/* ---------- Strichcode-Scanner ---------- */
var SCAN={st:null,tm:null,run:false,dec:null};
function scanStop(){SCAN.run=false;if(SCAN.tm){clearTimeout(SCAN.tm);SCAN.tm=null}if(SCAN.st){SCAN.st.getTracks().forEach(function(t){t.stop()});SCAN.st=null}}
function scanMsg(t,bad){var m=$('scMsg');if(m){m.textContent=t;m.style.color=bad?'#a8281f':''}}
var BCFMT=['ean_13','ean_8','upc_a','upc_e','code_128','code_39'];
function scanDecoder(){if(SCAN.dec)return SCAN.dec;
 if(window.BarcodeDetector){var det=new BarcodeDetector({formats:BCFMT});SCAN.dec=Promise.resolve(function(src){return det.detect(src).then(function(r){return r&&r[0]?r[0].rawValue:null}).catch(function(){return null})});return SCAN.dec}
 SCAN.dec=new Promise(function(res,rej){function ready(){var Z=window.ZXing,h=new Map();h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E,Z.BarcodeFormat.CODE_128,Z.BarcodeFormat.CODE_39]);h.set(Z.DecodeHintType.TRY_HARDER,true);var rd=new Z.MultiFormatReader();rd.setHints(h);
   res(function(src){var w=src.videoWidth||src.naturalWidth||src.width,hh=src.videoHeight||src.naturalHeight||src.height;if(!w||!hh)return Promise.resolve(null);var sc=Math.min(1,1400/Math.max(w,hh)),c=document.createElement('canvas');c.width=Math.round(w*sc);c.height=Math.round(hh*sc);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
    try{var bm=new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(c)));return Promise.resolve(rd.decode(bm).getText())}catch(e){return Promise.resolve(null)}})}
  if(window.ZXing){ready();return}
  var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';sc.onload=ready;sc.onerror=function(){SCAN.dec=null;rej(new Error('zx'))};document.head.appendChild(sc)});
 return SCAN.dec}
function scanSheet(){
 sheet('<h3>Strichcode scannen</h3><div class="scv" id="scBox"><video id="scVid" playsinline muted autoplay></video><div class="scl"></div></div><p class="note" id="scMsg" style="margin:0 0 6px">Kamera wird gestartet …</p>'+
  '<button class="scbtn" data-scpick="1" style="width:100%">Foto aufnehmen oder wählen</button><input id="scFile" type="file" accept="image/*" hidden>'+
  '<div class="plabel">Oder Nummer eintippen:</div><div class="qrow xrow"><input id="scMan" type="text" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="z. B. 7610200012345" aria-label="Strichcode-Nummer"><button class="xadd" data-scgo="1" aria-label="Suchen">'+I.search+'</button></div>');
 scanStart()}
function scanStart(){var v=$('scVid');
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){scanNoCam();return}
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false}).then(function(st){
  if(!$('scVid')){st.getTracks().forEach(function(t){t.stop()});return}
  SCAN.st=st;v.srcObject=st;var pl=v.play();if(pl&&pl.catch)pl.catch(function(){});SCAN.run=true;scanMsg('Halte den Strichcode ins Feld.');
  scanDecoder().then(function(dec){var busy=false;(function loop(){if(!SCAN.run)return;SCAN.tm=setTimeout(function(){if(!SCAN.run)return;if(busy||v.readyState<2){loop();return}busy=true;dec(v).then(function(c){busy=false;if(c&&SCAN.run){SCAN.run=false;scanHandle(c)}else loop()})},230)})()}).catch(function(){scanMsg('Scanner konnte nicht geladen werden. Nimm ein Foto oder tippe die Nummer ein.',true)})
 }).catch(function(){scanNoCam()})}
function scanNoCam(){var b=$('scBox');if(b)b.classList.add('off');scanMsg('Live-Kamera nicht verfügbar. Nimm ein Foto vom Strichcode oder tippe die Nummer ein.',true)}
function scanPhoto(f){if(!f)return;scanStop();scanMsg('Foto wird gelesen …');var url=URL.createObjectURL(f),img=new Image();
 img.onload=function(){scanDecoder().then(function(dec){return dec(img)}).then(function(c){URL.revokeObjectURL(url);if(c)scanHandle(c);else scanMsg('Kein Strichcode erkannt. Foto näher, gerade und scharf machen oder die Nummer eintippen.',true)}).catch(function(){URL.revokeObjectURL(url);scanMsg('Scanner konnte nicht geladen werden. Tippe die Nummer ein.',true)})};
 img.onerror=function(){URL.revokeObjectURL(url);scanMsg('Foto konnte nicht gelesen werden.',true)};img.src=url}
function bcUnit(q,u){u=String(u||'').toLowerCase();q=+q;if(!(q>0))return null;if(u==='cl'){q*=10;u='ml'}else if(u==='dl'){q*=100;u='ml'}else if(u==='mg'){q/=1000;u='g'}if(u==='g'&&q>=1000&&q%1000===0){q/=1000;u='kg'}if(u==='ml'&&q>=1000&&q%1000===0){q/=1000;u='l'}return ['g','kg','ml','l'].indexOf(u)>=0?{q:Math.round(q*100)/100,u:u}:null}
function bcParse(pr){var n=String(pr.product_name_de||pr.product_name||pr.generic_name_de||'').replace(/\s+/g,' ').trim();if(!n)return null;if(n.length>48){var cut=n.slice(0,48),sp=cut.lastIndexOf(' ');n=(sp>20?cut.slice(0,sp):cut).trim()}
 var qu=bcUnit(pr.product_quantity,pr.product_quantity_unit);if(!qu){var m=String(pr.quantity||'').match(/([\d.,]+)\s*(kg|g|ml|cl|dl|l)\b/i);if(m)qu=bcUnit(parseFloat(m[1].replace(',','.')),m[2])}
 return {n:n,q:qu?qu.q:1,u:qu?qu.u:'pk',br:String(pr.brands||'').split(',')[0].trim()}}
var BCHOSTS=['world.openfoodfacts.org','world.openbeautyfacts.org','world.openproductsfacts.org'];
function bcFetch(host,code){var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},7000);
 return fetch('https://'+host+'/api/v2/product/'+code+'.json?fields=product_name,product_name_de,generic_name_de,brands,quantity,product_quantity,product_quantity_unit',ac?{signal:ac.signal}:{}).then(function(r){clearTimeout(t);return r.ok?r.json():null}).then(function(j){return j&&j.status===1&&j.product?bcParse(j.product):null}).catch(function(){clearTimeout(t);return 'err'})}
function bcLookup(code){var i=0,err=0;return (function next(){if(i>=BCHOSTS.length)return Promise.resolve(err===BCHOSTS.length?'err':null);return bcFetch(BCHOSTS[i++],code).then(function(r){if(r==='err'){err++;return next()}if(r)return r;return next()})})()}
function scanHandle(raw){var code=String(raw).replace(/\D/g,'');if(code.length<6){scanMsg('Das ist kein gültiger Strichcode.',true);return}
 scanStop();scanMsg('Suche '+code+' …');var b=$('scBox');if(b)b.classList.add('off');
 var k=(S.bc||{})[code];if(k){scanAdd(code,k);return}
 bcLookup(code).then(function(r){if(r&&r!=='err'){(S.bc||(S.bc={}))[code]={n:r.n,q:r.q,u:r.u};save();scanAdd(code,r)}else scanUnknown(code,r==='err')})}
function scanAdd(code,info){var r=room(),cm=catMatch(String(info.n)),nm=cm?cm[0]:String(info.n),ex=r.p.filter(function(p){return p.bc===code})[0]||r.p.filter(function(p){return p.n.toLowerCase()===nm.toLowerCase()})[0],q=info.q||1,u=info.u||'pk';closeSheet();
 if(ex&&(ex.u||'pk')===u){var oq=ex.q;ex.q=Math.round(((ex.q==null||isNaN(ex.q)?0:ex.q)+q)*100)/100;ex.bc=ex.bc||code;touch(ex);save();renderAll();toast(ex.n+': +'+qtyText({q:q,u:u})+', jetzt '+qtyText(ex)+'.','Rückgängig',function(){ex.q=oq;save();renderAll()});return}
 var ic=cm?{k:cm[1],a:cm[3],b:cm[4]}:iconFor(nm),np=P(nm,ic.k,null,{a:ic.a,b:ic.b});if(np.m!=null&&np.u!==u){delete np.m;delete np.e}np.u=u;np.q=q;np.bc=code;touch(np);r.p.push(np);ui.oq='';save();renderAll();
 toast(np.n+' hinzugefügt ('+qtyText(np)+').','Rückgängig',function(){var i=r.p.indexOf(np);if(i>=0)r.p.splice(i,1);save();renderAll()})}
function scanUnknown(code,offline){
 sheet('<h3>Neuer Strichcode</h3><p class="note" style="margin:0 0 8px">'+(offline?'Keine Verbindung zur Datenbank.':'Dieser Code ist in der Datenbank nicht zu finden.')+' Gib dem Produkt einen Namen, ich merke mir den Code für das nächste Mal.</p><div class="plabel">Code: '+esc(code)+'</div>'+
  '<div class="qrow"><input id="scName" type="text" autocomplete="off" placeholder="Produktname" maxlength="48" aria-label="Produktname"></div>'+
  '<div class="qrow" style="margin-top:8px;gap:8px"><input id="scQ" type="text" inputmode="decimal" autocomplete="off" placeholder="Menge" value="1" aria-label="Menge" style="flex:1;min-width:0"><select id="scU" class="scsel" aria-label="Einheit">'+UNITS.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>'}).join('')+'</select></div>'+
  '<button class="ok" data-scsave="'+esc(code)+'" style="margin-top:12px">Speichern und hinzufügen</button>');
 var n=$('scName');if(n)setTimeout(function(){n.focus()},120)}
function scanSave(code){var n=$('scName'),nm=n?n.value.replace(/\s+/g,' ').trim():'';if(!nm){if(n){n.focus();n.style.borderColor='#c63a2a'}return}
 var q=parseFloat(String($('scQ').value).replace(',','.'));if(!(q>0))q=1;var u=$('scU').value||'pk',info={n:nm,q:q,u:u};(S.bc||(S.bc={}))[code]=info;save();scanAdd(code,info)}
document.addEventListener('change',function(e){if(e.target.id==='scFile'){scanPhoto(e.target.files&&e.target.files[0]);e.target.value=''}});
document.addEventListener('input',function(e){if(e.target.id==='tqIn'){tdPrev();tdFlt()}});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='tqIn'){e.preventDefault();tdQAdd();return}if(e.key==='Enter'&&e.target.id==='scMan'){e.preventDefault();scanHandle(e.target.value)}if(e.key==='Enter'&&e.target.id==='scName'){e.preventDefault();var b=document.querySelector('[data-scsave]');if(b)b.click()}});

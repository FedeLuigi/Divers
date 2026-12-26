/* Ansicht Einkauf
   Zutaten-Katalog (ING_MAP, iconFor), Vorschlaege (sug*), renderList, Wischen in der Einkaufsliste (ls*).
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var ING_UNITS='kg|g|mg|ml|dl|cl|l|el|tl|esslöffel|teelöffel|prise|prisen|stk|stück|stücke|dose|dosen|bund|zehe|zehen|scheibe|scheiben|packung|pack|pkg|pck|becher|glas|gläser|schuss|handvoll|würfel|blatt|blätter|zweig|zweige|stange|stangen|kopf|knolle|tasse|tassen|etwas|ein|eine|einen|einem|einer|paar|gross|grosse|grosser|kleine|kleiner|mittelgrosse|frische|frischer|frisches|gehackte|geriebene|geriebener|reife|reifer';
function cleanIng(t){var q=String(t||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[,;:].*$/,' ').replace(/[\d½¼¾][\d.,\/½¼¾\-–]*/g,' ');
 var re=new RegExp('(^|\\s)('+ING_UNITS+')(?=\\s|$|\\.)','g');q=q.replace(re,' ').replace(re,' ').replace(/[.]/g,' ').replace(/\s+/g,' ').trim();return q}
var ING_MAP=[
 [/tiefkühl|tk-/,'frozen'],[/\beis\b|eiscreme|glace|gelato/,'icecream'],[/pizza/,'pizza'],
 [/müsli|haferflocken|cornflakes|granola|porridge/,'cereal'],
 [/tomatensauce|tomatenmark|passata|tomaten.*dose|dosentomaten|geschälte tomaten|mais\b|bohnen|kichererbsen|konserve|kokosmilch/,'can'],
 [/brühe|bouillon|suppe|fond/,'soup'],
 [/spaghetti|pasta|nudel|penne|tagliatelle|lasagne|fusilli|makkaroni|maccheroni|rigatoni|gnocchi|ravioli|tortellini|farfalle|cannelloni/,'pasta'],
 [/\beier?\b|eigelb|eiweiss|eiweiß/,'eggs'],
 [/milch|sahne|rahm|haferdrink|mandeldrink|drink\b/,'milk'],
 [/butter|margarine|ghee/,'butter'],
 [/käse|parmesan|mozzarella|feta|gruyère|gruyere|emmentaler|halloumi|raclette|ricotta|mascarpone|pecorino|gorgonzola|cheddar/,'cheese'],
 [/joghurt|jogurt|quark|skyr/,'yogurt'],
 [/tortilla|wrap\b|wraps|fladen|pita/,'bag'],[/brot|toast|brötchen|baguette|semmel|zopf|ciabatta|gipfeli|croissant|brezel/,'loaf'],[/guetzli|keks|biskuit|plätzchen|waffel|lebkuchen|kuchen/,'cookie'],
 [/schokolade|kakao|nutella|schoggi|schoko/,'choc'],
 [/kaffee|espresso/,'coffee'],[/\btee\b|tee$/,'tin'],
 [/honig|ahornsirup|sirup/,'honey'],
 [/mehl|stärke|backpulver|hefe|griess|grieß|semmelbrösel|paniermehl|natron/,'flour'],
 [/öl\b|olivenöl|rapsöl|sonnenblumenöl|sesamöl|kokosöl|essig/,'oil'],
 [/ketchup|mayo|mayonnaise|senf|sauce|sosse|soße|sojasauce|sojasosse|pesto|tahini|sambal|dressing/,'ketchup'],
 [/salz|pfeffer|zimt|curry|oregano|muskat|gewürz|kräuter|thymian|basilikum|rosmarin|petersilie|schnittlauch|kümmel|kurkuma|chili|vanille|dill|lorbeer|koriander|paprikapulver|kreuzkümmel|zimtstange|safran/,'spice'],
 [/zucker|reis\b|risotto|couscous|bulgur|quinoa|linsen|nüsse|nuss\b|mandeln|rosinen|marmelade|konfitüre|erdnuss|sesam|kürbiskerne|sonnenblumenkerne|chia|leinsamen|polenta|hirse/,'jar'],
 [/wasser|sprudel|mineral/,'water'],[/cola|bier\b|fanta|sprite|rivella|energy|tonic|ginger ale/,'sodacan'],[/wein\b|prosecco|sekt|champagner|whisky|wodka|\bgin\b|\brum\b|likör/,'wine'],[/saft|limonade|getränk|sirup/,'juice'],
 [/fisch|lachs|thunfisch|forelle|garnele|shrimp|crevetten|kabeljau|sardine|filet.*fisch|scampi/,'fish'],
 [/steak|filet|entrecôte|entrecote/,'steak'],[/fleisch|hack|poulet|huhn|hähnchen|schnitzel|speck|wurst|schinken|rind|schwein|salami|lamm|pute|bacon|geschnetzelte|cervelat|chorizo|gulasch|wienerli/,'tray'],
 [/brokkoli|broccoli|blumenkohl/,'broccoli'],[/pilz|champignon|steinpilz/,'mushroom'],[/gurke|zucchini|aubergine|lauch|porree|maiskolben/,'cuke'],[/kartoffel|erdäpfel|süsskartoffel|ingwer|sellerie/,'potato'],[/karotte|rüebli|möhre|radies|frühlingszwiebel|spargel/,'carrot'],[/zwiebel|knoblauch|kohlrabi|fenchel|rande|rote bete/,'onion'],[/banane/,'banana'],[/traube|beere|kirsche|dattel/,'berries'],[/salat|spinat|rucola|schnittlauch|koriander|minze|kohl|mangold|nüssli|feldsalat|kräuter/,'leafy'],[/apfel|äpfel|birne|orange|mandarine|clementine|zitrone|limette|pfirsich|nektarine|aprikose|pflaume|zwetschge|kiwi|mango|ananas|melone|avocado|feige|granatapfel|tomate|peperoni|paprika|kürbis|kokos|grapefruit/,'fruit'],
 [/salat|gurke|zucchini|aubergine|brokkoli|karotte|rüebli|möhre|zwiebel|knoblauch|lauch|spinat|kohl|kartoffel|erdäpfel|tomate|paprika|pilz|champignon|sellerie|fenchel|erbsen|gemüse|rucola|avocado|apfel|äpfel|banane|zitrone|orange|birne|beere|obst|ingwer|limette|kürbis|mangold|radiesli|rettich|peperoni|frühlingszwiebel|trauben|erdbeer|himbeer|mango|ananas|pfirsich/,'salad']];
function ingIcon(t){var q=cleanIng(t);if(!q)return null;for(var i=0;i<ING_MAP.length;i++)if(ING_MAP[i][0].test(q)){var k=ING_MAP[i][1],ic=ICONS[k];return ic?{k:k,a:ic.a,b:ic.b}:null}return null}
function iconFor(nm){var raw=String(nm||'').trim().toLowerCase(),q=cleanIng(raw)||raw,c=[];if(!q)return {k:'basket'};
 S.rooms.forEach(function(r){r.p.forEach(function(p){c.push([p.n.toLowerCase(),p.k,p.a,p.b])})});
 CAT.forEach(function(g){g[1].forEach(function(x){c.push([x[0].toLowerCase(),x[1],x[3],x[4]])})});
 var m=c.filter(function(x){return x[0]===q})[0]||(q.length>=3&&c.filter(function(x){return x[0].length>=3&&(x[0].indexOf(q)===0||q.indexOf(x[0])>=0)})[0]);
 if(m&&ICONS[m[1]])return {k:m[1],a:m[2],b:m[3]};
 return ingIcon(raw)||{k:'basket'}}
function LST(){return S.list||(S.list=[])}
/* Vorschläge beim Eintippen in der Einkaufsliste */
function sugFind(txt){var q=cleanIng(txt)||String(txt||'').trim().toLowerCase();if(!q)return[];var seen={},out=[];
 function push(n,k,a,b,src,pr,pid,al){var key=n.toLowerCase();if(seen[key])return;var i=key.indexOf(q);if(i<0){if(al&&String(al).toLowerCase().indexOf(q)>=0)i=2;else return}seen[key]=1;out.push({n:n,k:k,a:a,b:b,src:src,pid:pid,sc:(i===0?0:1)+(pr||0)})}
 S.rooms.forEach(function(r){r.p.forEach(function(p){push(p.n,p.k,p.a,p.b,qtyText(p)||'–',0,p.id)})});
 CAT.forEach(function(g){g[1].forEach(function(x){push(x[0],x[1],x[3],x[4],'',.5,null,x[5])})});
 out.sort(function(a,b){return a.sc-b.sc||a.n.length-b.n.length});return out.slice(0,4)}
function sugUpdate(txt){var el=$('listSug');if(!el)return;ui.sug=sugFind(txt);
 el.innerHTML=ui.sug.length?'<div class="lsug">'+ui.sug.map(function(x,i){return '<button data-lact="sug" data-i="'+i+'">'+svgC(x.k,x.a,x.b)+'<span>'+esc(x.n)+'</span>'+(x.src?'<small>'+esc(x.src)+'</small>':'')+'</button>'}).join('')+'</div>':''}
function listAddSug(x){var L=LST(),q=null,u=null,pp=x.pid?prod(x.pid):null;
 if(pp){var b=buyAmt(pp);q=b.q;u=b.u}else{var pr=PRESET[x.n.toLowerCase()];if(pr){u=pr[0];q=pr[1]}}
 var ex=L.filter(function(e){return e.n.toLowerCase()===x.n.toLowerCase()})[0];
 if(ex){if(ex.done){ex.done=false;ex.c=1}else ex.c=(ex.c||1)+1;if(ex.q==null&&q!=null){ex.q=q;ex.u=u}}
 else{var e={id:nid(),n:x.n,k:x.k,a:x.a,b:x.b,c:1,done:false};if(q!=null){e.q=q;e.u=u}L.push(e)}
 save();ui.sug=[];renderList();var l2=$('listIn');if(l2)l2.focus()}
function lstepOf(u){return u==='g'||u==='ml'?100:(u==='kg'||u==='l')?.5:1}
function lqty(x){var c=x.c||1;if(!x.done){var tx;if(x.q!=null&&x.u)tx=qtyText({q:Math.round(x.q*c*100)/100,u:x.u});else tx=c+'×';
  return '<span class="lst"><button data-lact="step" data-d="-1" data-id="'+x.id+'" aria-label="Weniger">−</button><b>'+tx+'</b><button data-lact="step" data-d="1" data-id="'+x.id+'" aria-label="Mehr">+</button></span>'}
 if(x.q!=null&&x.u){var one=qtyText({q:x.q,u:x.u});
  return c>1?'<span class="lq"><b>'+qtyText({q:x.q*c,u:x.u})+'</b><small>'+c+' × '+one+'</small></span>':'<span class="lq"><b>'+one+'</b></span>'}
 return c>1?'<span class="lc">'+c+'×</span>':''}
function renderList(){
 var L=LST(),el=$('listBody');if(!el)return;
 var h='<div class="addrow"><input id="listIn" maxlength="30" placeholder="Etwas hinzufügen" autocomplete="off" aria-label="Neuer Eintrag"><button data-lact="add">Hinzufügen</button></div><div id="listSug"></div>';
 var sc0=el.querySelector('.lscroll .group'),st0=sc0?sc0.scrollTop:0;
 h+='<div class="lscroll">';
 if(L.length)h+='<div class="group">'+L.slice().sort(function(a,b){return (b.done?1:0)-(a.done?1:0)}).map(function(x){return '<div class="lrow'+(x.done?' done':'')+'" data-lact="toggle" data-id="'+x.id+'" role="button" aria-pressed="'+!!x.done+'"><span class="lchk">'+I.chk+'</span>'+svgC(x.k||'basket',x.a,x.b)+'<span class="ln">'+esc(x.n)+'</span>'+lqty(x)+'<button class="lx" data-lact="del" data-id="'+x.id+'" aria-label="'+esc(x.n)+' entfernen">'+I.x+'</button></div>'}).join('')+'</div>';
 if(L.some(function(x){return x.done}))h+='<button class="lclear" data-lact="clear">Erledigte entfernen</button>';
 h+='</div>';
 el.innerHTML=h;var sc1=el.querySelector('.lscroll .group');if(sc1&&st0)sc1.scrollTop=st0;
}
/* Wischen nach links löscht Einträge der Einkaufsliste */
var lsw=null,lsT=0;
document.addEventListener('pointerdown',function(e){if(ui.tab!=='list')return;var r=e.target.closest&&e.target.closest('#listBody .lrow[data-id]');if(!r||e.target.closest('button'))return;lsw={r:r,x:e.clientX,y:e.clientY,dx:0,on:false}});
document.addEventListener('pointermove',function(e){if(!lsw)return;var dx=e.clientX-lsw.x,dy=e.clientY-lsw.y;
 if(!lsw.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){lsw=null;return}if(dx<-12&&Math.abs(dx)>Math.abs(dy)*1.4){lsw.on=true;lsw.r.classList.add('lswing');var l=document.createElement('span');l.className='lswa';l.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>Löschen';lsw.r.appendChild(l);lsw.lb=l}else return}
 var a=Math.max(0,-dx),T=90,v=a<=T?a:T+(a-T)*.3;lsw.dx=-a;lsw.r.style.transform='translateX('+(-v)+'px)';var rdy=a>=T;if(rdy!==lsw.rdy){lsw.rdy=rdy;lsw.lb.classList.toggle('rdy',rdy)}});
function lsEnd(){if(!lsw)return;var s=lsw;lsw=null;if(!s.on)return;lsT=Date.now();var r=s.r,id=r.dataset.id;
 if(s.dx<=-90){r.style.transition='transform .2s ease-in,opacity .2s';r.style.transform='translateX(-'+r.offsetWidth+'px)';r.style.opacity='0';setTimeout(function(){S.list=LST().filter(function(x){return x.id!==id});save();renderList()},210)}
 else{r.style.transition='transform .42s cubic-bezier(.25,1.6,.45,1)';r.style.transform='translateX(0)';setTimeout(function(){r.classList.remove('lswing');r.style.transition='';r.style.transform='';if(s.lb.parentNode)s.lb.remove()},430)}}
document.addEventListener('pointerup',lsEnd);document.addEventListener('pointercancel',lsEnd);
document.addEventListener('click',function(e){if(Date.now()-lsT<350){e.stopPropagation();e.preventDefault()}},true);
/* ---------- Rezepte und Wochenplan ---------- */

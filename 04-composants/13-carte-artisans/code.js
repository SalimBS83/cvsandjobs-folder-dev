// ===== 03-sources/js/02-v2-artisans.js, ligne 793 =====
/* Carte « Artisans à proximité » : barre de filtres compacte (demande du 28/11)
   Le champ V1 #mpq est déplacé dans la barre. Les selects V1 #mpm / #mprad restent en place (cachés) et pilotent toujours la carte :
   les puces « Métier » / « Rayon » ouvrent une petite liste lisible, et un choix met à jour le select puis déclenche son « change » V1. */
function mapBar(){
 const pan=q("#mpan"),ps=q("#mpan .mps"),sm=q("#mpm"),sr=q("#mprad");
 if(!pan||!ps||!sm||!sr||pan.classList.contains("v2-mpbar"))return;
 const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const IM=svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 13h18"/><path d="M11 13v2h2v-2"/>');
 const IR=svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>');
 const CH=svg('<path d="m6 9 6 6 6-6"/>'),OK=svg('<path d="M20 6 9 17l-5-5"/>');
 const row=document.createElement("div");row.className="v2-mprow";
 const pop=document.createElement("ul");pop.className="v2-mpop";pop.id="v2mpop";pop.setAttribute("role","listbox");pop.hidden=true;
 const chip=(sel,ic,lab)=>{const c=document.createElement("button");c.type="button";c.className="v2-mpc";c.setAttribute("aria-haspopup","listbox");c.setAttribute("aria-expanded","false");c.innerHTML=ic+`<span class="v2-mpv"></span>`+CH.replace("<svg",'<svg class="v2-mpd"');c.dataset.lab=lab;c._sel=sel;return c};
 const cm=chip(sm,IM,"Métier"),cr=chip(sr,IR,"Rayon");
 pan.insertBefore(row,ps);row.append(ps,cm,cr);pan.append(pop);
 /* 28/11 : 2e ligne « Gouvernorat » puis « Délégation » (liste des délégations du gouvernorat choisi) — Tunisie seulement */
 const IG=svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),ID=svg('<path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z"/><path d="M9 4v13M15 7v13"/>');
 MP.gv="";MP.dl="";
 /* 29/11 : remise à zéro (carte ouverte depuis une fiche, voir mapSearch) */
 window.v2GovReset=()=>{if(!MP.gv&&!MP.dl)return;MP.gv="";MP.dl="";fire();updG()};
 window.v2MapOk=p=>{if(!MP.gv)return true;const l=v2Loc(p),c=l.c;if(l.g!==MP.gv)return false;return !MP.dl||c===MP.dl||MP.dl.startsWith(c+" ")};
 const fire=()=>sm.dispatchEvent(new Event("change",{bubbles:true}));
 const fk=(opts,get,set)=>({get options(){return opts()},get value(){return get()},set value(v){set(v)},dispatchEvent(){fire();updG()}});
 const sg=fk(()=>[{value:"",textContent:"Tous les gouvernorats"},...Object.keys(DLG).map(g=>({value:g,textContent:g}))],()=>MP.gv,v=>{if(v!==MP.gv)MP.dl="";MP.gv=v});
 const sd=fk(()=>[{value:"",textContent:"Toutes les délégations"},...(DLG[MP.gv]||[]).map(d=>({value:d,textContent:d}))],()=>MP.dl,v=>{MP.dl=v});
 const row2=document.createElement("div");row2.className="v2-mprow2";
 const cg=chip(sg,IG,"Gouvernorat"),cd=chip(sd,ID,"Délégation");cg.classList.add("v2-mpc2");cd.classList.add("v2-mpc2");
 row2.append(cg,cd);row.after(row2);
 const vis=()=>{row2.hidden=(CFR[S.country]||"Tunisie")!=="Tunisie"};
 const updG=()=>{
  cg.querySelector(".v2-mpv").textContent=MP.gv||"Gouvernorat";cg.classList.toggle("on",!!MP.gv);cg.title=MP.gv?"Gouvernorat : "+MP.gv:"Filtrer par gouvernorat";cg.setAttribute("aria-label",cg.title);
  cd.querySelector(".v2-mpv").textContent=MP.dl||"Délégation";cd.classList.toggle("on",!!MP.dl);cd.classList.toggle("off",!MP.gv);
  cd.title=!MP.gv?"Choisissez d’abord un gouvernorat.":(MP.dl?"Délégation : "+MP.dl:"Filtrer par délégation");cd.setAttribute("aria-label",cd.title);
  vis();
 };
 updG();const pyl=q("#mppay");if(pyl)pyl.addEventListener("change",()=>setTimeout(updG,0));
 pan.classList.add("v2-mpbar");pan.setAttribute("role","search");
 const upd=()=>{
  const m=sm.value,r=+sr.value||0;
  cm.querySelector(".v2-mpv").textContent=m||"Métier";cm.classList.toggle("on",!!m);cm.title=m?"Métier : "+m:"Filtrer par métier";cm.setAttribute("aria-label",cm.title);
  cr.querySelector(".v2-mpv").textContent=r?r+" km":"Rayon";cr.classList.toggle("on",!!r);cr.classList.toggle("off",sr.disabled);
  cr.title=sr.disabled?"Rayon : activez « Ma position »":(r?"Rayon : "+r+" km":"Filtrer par rayon autour de ma position");cr.setAttribute("aria-label",cr.title);
 };
 sm.addEventListener("change",upd);sr.addEventListener("change",upd);
 const mo=new MutationObserver(upd);mo.observe(sm,{childList:true});mo.observe(sr,{attributes:true,attributeFilter:["disabled"]});
 let cur=null;
 const close=f=>{if(!cur)return;pop.hidden=true;cur.setAttribute("aria-expanded","false");const c=cur;cur=null;if(f)c.focus()};
 const pick=li=>{const s=cur._sel;s.value=li.dataset.v;s.dispatchEvent(new Event("change",{bubbles:true}));close(true)};
 const open=c=>{
  const s=c._sel;cur=c;c.setAttribute("aria-expanded","true");pop.setAttribute("aria-label",c.dataset.lab);
  const opts=[...s.options].map(o=>({v:o.value,t:c===cr&&o.value==="0"?"Tous (sans rayon)":o.textContent}));
  pop.innerHTML=opts.map((o,i)=>`<li role="option" data-v="${h(o.v)}" aria-selected="${o.v===s.value}"><i>${o.v===s.value?OK:""}</i><span>${h(o.t)}</span></li>`).join("");
  pop.hidden=false;
  const pr=pan.getBoundingClientRect(),cb=c.getBoundingClientRect(),w=pop.offsetWidth;
  let l=cb.right-pr.left-w;if(l+pr.left<12)l=12-pr.left;
  pop.style.left=l+"px";pop.style.top=(cb.bottom-pr.top+10)+"px";
  const a=pop.querySelector('[aria-selected="true"]')||pop.firstElementChild;if(a){a.classList.add("v2-act");a.scrollIntoView({block:"nearest"})}
 };
 [cm,cr,cg,cd].forEach(c=>c.addEventListener("click",e=>{
  e.stopPropagation();
  if(cur===c)return close();close();
  if(c===cd&&!MP.gv){q("#mpr").hidden=true;open(cg);return}
  /* Rayon inactif tant que la position est inconnue : un appui demande la position (même action que le bouton « Ma position ») */
  if(c===cr&&sr.disabled){const l=q("#mpl");if(l)l.click();return}
  q("#mpr").hidden=true;open(c);
 }));
 pop.addEventListener("click",e=>{const li=e.target.closest("li");if(li)pick(li)});
 document.addEventListener("click",e=>{if(cur&&!pop.contains(e.target))close()});
 /* Clavier : flèches, Entrée, Échap (Échap ferme la liste sans fermer la carte) */
 window.addEventListener("keydown",e=>{
  if(!cur)return;
  const L=[...pop.children],i=L.findIndex(x=>x.classList.contains("v2-act"));
  if(e.key==="Escape"){e.stopPropagation();e.preventDefault();close(true)}
  else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const n=L[Math.max(0,Math.min(L.length-1,i+(e.key==="ArrowDown"?1:-1)))];L.forEach(x=>x.classList.remove("v2-act"));n.classList.add("v2-act");n.scrollIntoView({block:"nearest"})}
  else if(e.key==="Enter"&&i>=0){e.preventDefault();pick(L[i])}
  else if(e.key==="Tab")close();
 },true);
 addEventListener("resize",()=>close());
 upd();
 /* Texte de recherche plus court sur mobile pour qu'il reste lisible en entier */
 /* 29/11 : la recherche accepte aussi adresses et lieux (voir mapSearch) */
 const qi=q("#mpq"),PHL="Rue, quartier, ville ou délégation…",mq=matchMedia("(max-width:640px)"),ph=()=>{qi.placeholder=mq.matches&&document.activeElement!==qi?"Rue, ville…":PHL};
 qi.addEventListener("focus",ph);qi.addEventListener("blur",ph); /* mobile : texte court, complet quand le champ prend toute la largeur */
 qi.setAttribute("aria-label","Rechercher une rue, un quartier, une ville ou une délégation");
 ph();if(mq.addEventListener)mq.addEventListener("change",ph);
}
mapBar();

// ===== 03-sources/js/02-v2-artisans.js, ligne 882 =====
/* Barre de la carte, retouches mobile (28/11, après-midi)
   - au toucher du champ, les puces Métier / Rayon se replient : la recherche prend toute la largeur
   - plus de contour jaune carré ni de croix bleue du navigateur : la barre entière s'entoure de jaune, et une croix ronde efface le texte
   - bouton pour masquer / afficher la barre (une loupe ronde la remplace, avec le nombre de filtres actifs)
   - le nombre d'artisans s'affiche 3 s quand il change, puis disparaît (il ne cache plus la carte) */
function mapBar2(){
 const pan=q("#mpan.v2-mpbar"),row=q(".v2-mprow"),qi=q("#mpq");
 if(!pan||!row||!qi||q(".v2-mphide"))return;
 const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M7 7l10 10M17 7 7 17"/></svg>';
 const UP='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m6 15 6-6 6 6"/></svg>';
 const SR='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></g></svg>';
 const clr=document.createElement("button");clr.type="button";clr.className="v2-mpclr";clr.hidden=true;clr.setAttribute("aria-label","Effacer la recherche");clr.innerHTML=X;
 qi.after(clr);
 const sync=()=>{clr.hidden=!qi.value};
 qi.addEventListener("input",sync);
 clr.addEventListener("mousedown",e=>e.preventDefault());
 clr.addEventListener("click",()=>{qi.value="";sync();q("#mpr").hidden=true;qi.focus()});
 const hide=document.createElement("button");hide.type="button";hide.className="v2-mphide";hide.title="Masquer la barre de recherche";hide.setAttribute("aria-label","Masquer la barre de recherche");hide.innerHTML=UP;
 row.append(hide);
 const open=document.createElement("button");open.type="button";open.className="v2-mpopen";open.title="Afficher la recherche et les filtres";open.setAttribute("aria-label","Afficher la recherche et les filtres");open.innerHTML=SR+'<span class="v2-mpbadge" hidden></span>';
 pan.append(open);
 const badge=()=>{const n=(q("#mpm").value?1:0)+((+q("#mprad").value||0)?1:0)+(MP.gv?1:0)+(MP.dl?1:0),b=open.querySelector(".v2-mpbadge");b.textContent=n;b.hidden=!n};
 q("#mpm").addEventListener("change",badge);q("#mprad").addEventListener("change",badge);
 hide.addEventListener("click",()=>{pan.classList.add("v2-min");q("#mpr").hidden=true;badge();open.focus()});
 open.addEventListener("click",()=>{pan.classList.remove("v2-min");qi.focus()});
 /* Nombre d'artisans : affiché brièvement quand il change */
 const cnt=q("#mpcnt");let last="",tm=0;
 const flash=()=>{const t=cnt.textContent;if(!t||t===last)return;last=t;cnt.classList.add("v2-show");clearTimeout(tm);tm=setTimeout(()=>cnt.classList.remove("v2-show"),3000)};
 new MutationObserver(flash).observe(cnt,{childList:true,characterData:true,subtree:true});
 document.addEventListener("click",e=>{if(e.target.closest("[data-near],[data-mapat]")){last="";cnt.classList.remove("v2-show")}},true);
}
mapBar2();

// ===== 03-sources/js/02-v2-artisans.js, ligne 923 =====
/* Carte : carte épurée depuis une fiche + recherche d'adresses et de lieux (demande du 29/11)
   1) « Voir sur la carte » (fiche artisan, ou itinéraire) : la barre ne garde que la recherche + Métier + Rayon.
      Les puces Gouvernorat / Délégation sont masquées et leurs filtres remis à zéro (l'artisan reste visible).
      Ouverture normale de la carte : puces conservées.
   2) Recherche (comme Google Maps, pour trouver les artisans autour d'un lieu) : villes de la liste V1 (instantané)
      + rues, adresses, quartiers, villes, délégations et gouvernorats, en français ou en arabe (29/11 : commerces et
      autres lieux nommés exclus, la recherche ne sert pas à trouver un artisan par son nom)
      via Photon (géocodeur OpenStreetMap public, sans clé, appelé depuis le navigateur).
      Suggestions pendant la saisie (3 lettres min., attente 350 ms), limitées au pays choisi à l'entrée du site
      (Tunisie par défaut) et classées près de la zone affichée. Un choix recentre la carte et pose un repère rouge
      (effacé par la croix du champ, une nouvelle recherche ou la fermeture de la carte).
      Sans réseau : message clair, les villes restent proposées.
   BACKEND : Photon public = usage raisonnable, sans garantie. En production : proxy /api/geocode?q=…&pays=tn
   (cache + quota) vers Photon auto-hébergé, ou service avec clé (Google Places, Mapbox). Même format de réponse. */
function mapSearch(){
 const qi=q("#mpq"),box=q("#mpr"),pan=q("#mpan");
 if(!qi||!box||!pan||window.v2MapSearch)return;window.v2MapSearch=1;
 /* 1) carte ouverte depuis une fiche : sans Gouvernorat / Délégation */
 const _open=mapOpen;
 mapOpen=function(o){const f=!!(o&&(o.at||o.locate));pan.classList.toggle("v2-noloc",f);if(f&&window.v2GovReset)v2GovReset();return _open.apply(this,arguments)};
 /* 2) recherche d'adresses et de lieux */
 const BB={tn:"7.5,30.2,11.6,37.6",eg:"24.6,21.9,36.9,31.7",sa:"34.5,16.3,55.7,32.2",ae:"51.5,22.6,56.4,26.1",qa:"50.7,24.4,51.7,26.2",sy:"35.7,32.3,42.4,37.4"};
 const cc=()=>{const s=q("#mppay"),p=(s&&s.value)||CFR[S.country]||"Tunisie";return PAYS_ISO[p]||"tn"};
 const IPL='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
 let cities=[],geo=[],st="",qq="",tm=0,ac=null,mk=null;
 const lab=f=>{const p=f.properties||{},rue=[p.street,p.housenumber].filter(Boolean).join(" ");
  const main=p.name||rue||p.city||"";const sub=[p.name?rue:"",p.district||p.locality,p.city||p.county,p.state].filter((x,i,a)=>x&&x!==main&&a.indexOf(x)===i);
  return{n:main,s:sub.join(", ")}};
 const show=()=>{
  if(!qq.trim()){box.hidden=true;return}
  const c=cities.map(plBtn).join("");
  const g=geo.map(x=>`<button type="button" class="mpri v2-geo" data-lat="${x.lat}" data-lng="${x.lng}"${x.bb?` data-bb="${x.bb}"`:` data-z="15"`} data-pl="${h(x.n)}">${IPL}<span class="v2-gt"><b>${h(x.n)}</b>${x.s?`<small>${h(x.s)}</small>`:""}</span></button>`).join("");
  const m=st==="load"?"Recherche en cours…":st==="off"?"Pas de connexion internet : seules les villes sont proposées.":st==="err"?"La recherche ne répond pas. Réessayez dans un instant.":(!c&&!g&&st==="ok")?"Aucun résultat trouvé.":(!c&&!g)?"Tapez au moins 3 lettres.":"";
  box.innerHTML=c+g+(m?`<div class="mpri none v2-gst${st==="off"||st==="err"?" v2-gerr":""}" role="status">${m}</div>`:"");box.hidden=false;
 };
 async function find(t){
  if(ac)ac.abort();geo=[];
  if(t.trim().length<3){st="";show();return}
  if(navigator.onLine===false){st="off";show();return}
  st="load";show();
  const a=ac=new AbortController(),to=setTimeout(()=>a.abort(),8000),k=cc(),c=MP.map&&MP.map.getCenter();
  const lg=(document.documentElement.lang||"fr").slice(0,2);
  try{
   const r=await fetch("https://photon.komoot.io/api/?limit=15&layer=house&layer=street&layer=locality&layer=district&layer=city&layer=county&layer=state&q="+encodeURIComponent(t)+"&lang="+(lg==="en"?"en":lg==="ar"?"default":"fr")+"&bbox="+BB[k]+(c?"&lat="+c.lat.toFixed(4)+"&lon="+c.lng.toFixed(4):""),{signal:a.signal});
   if(!r.ok)throw new Error(r.status);
   const j=await r.json();if(a!==ac)return;
   const seen=new Set(cities.map(x=>nm(x.n)));
   /* lieux seulement : rues, adresses, quartiers, localités, délégations… (pas de commerces ni d'établissements) */
   const LIEU=new Set(["place","highway","boundary","building","landuse"]);
   geo=(j.features||[]).filter(f=>(f.properties.countrycode||"").toLowerCase()===k&&LIEU.has(f.properties.osm_key)&&!(f.properties.osm_key==="building"&&f.properties.name)).map(f=>{const l=lab(f),e=f.properties.extent;
    return{...l,lng:f.geometry.coordinates[0],lat:f.geometry.coordinates[1],bb:e?[e[3],e[1],e[0],e[2]].join(","):""}})
    .filter(x=>x.n&&!seen.has(nm(x.n+"|"+x.s))&&(seen.add(nm(x.n+"|"+x.s)),!(cities.some(y=>nm(y.n)===nm(x.n))&&!x.s))).slice(0,6);
   st="ok";
  }catch(e){if(a!==ac)return;st=navigator.onLine===false||e.name==="AbortError"||e instanceof TypeError?"off":"err"}
  finally{clearTimeout(to)}
  if(a===ac){ac=null;show()}
 }
 plShow=function(a,t){cities=a||[];qq=t||"";show()};
 plSearch=function(t){clearTimeout(tm);cities=locPl(t);qq=t;find(t)};
 qi.addEventListener("input",()=>{qq=qi.value;clearTimeout(tm);if(ac){ac.abort();ac=null}geo=[];
  if(!qq.trim()){st="";box.hidden=true;return}
  st=qq.trim().length<3?"":"load";show();tm=setTimeout(()=>find(qq),350)});
 const unmark=()=>{if(mk){mk.remove();mk=null}};
 const _go=plGo;
 plGo=function(b){
  if(!b.dataset.pl){_go(b);return}
  unmark();box.hidden=true;qi.value=b.dataset.pl;const x=q(".v2-mpclr");if(x)x.hidden=false;qi.blur();
  const lng=+b.dataset.lng,lat=+b.dataset.lat;
  if(b.dataset.bb){const[s,n,w,e]=b.dataset.bb.split(",").map(Number);MP.map.fitBounds([[w,s],[e,n]],{maxZoom:15,padding:60})}
  else MP.map.flyTo({center:[lng,lat],zoom:+b.dataset.z||15});
  const el=document.createElement("div");el.className="v2-geomk";el.innerHTML=PIN+`<span>${h(b.dataset.pl)}</span>`;
  mk=new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat([lng,lat]).addTo(MP.map);
 };
 document.addEventListener("click",e=>{if(e.target.closest(".v2-mpclr"))unmark()});
 const _cl=mapClose;mapClose=function(){unmark();return _cl.apply(this,arguments)};
 addEventListener("offline",()=>{if(!box.hidden&&qq.trim().length>=3){if(ac)ac.abort();ac=null;st="off";show()}});
}
mapSearch();

// ===== 03-sources/js/02-v2-artisans.js, ligne 987 =====
/* Carte « Artisans à proximité » : version épurée (demande du 28/11, après-midi)
   - fond de carte : style V1 « Bright » (OpenFreeMap) conservé
   - marqueurs 3D (épingle jaune en relief + ombre au sol + photo/initiales), regroupements en bulles 3D
   - fiche de l'artisan dans un seul panneau : flottant en bas à gauche (ordinateur), feuille en bas d'écran (mobile)
   - point « Ma position » bleu avec halo
   Le script V1 n'est pas réécrit : mapInit, mkDraw, mapMe et calcAndDrawRoute sont enveloppées ou remplacées ici.
   La carte a besoin d'internet (librairie unpkg.com + fond de carte tiles.openfreemap.org). */
if(typeof mapInit==="function"&&typeof mapSay==="function"&&typeof MP==="object"){
 const STYLE="https://tiles.openfreemap.org/styles/bright"; /* style V1 « Bright » conservé (choix de Slayem, 28/11) ; autres styles possibles : positron, liberty */
 const MSG="Le fond de carte ne s’affiche pas. Vérifiez la connexion internet, puis ouvrez le site dans Chrome ou Safari (pas dans un aperçu WhatsApp, Drive ou e-mail).";
 const mapm=q("#mapm");
 /* Dégradés partagés par toutes les épingles */
 mapm.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="v2pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#f2c418"/><stop offset="1" stop-color="#b98a00"/></linearGradient>
<linearGradient id="v2pgo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a42"/><stop offset=".5" stop-color="#16161a"/><stop offset="1" stop-color="#000"/></linearGradient>
<radialGradient id="v2ph" cx=".32" cy=".22" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs></svg>
<div class="v2-mpcard" id="v2mpcard" role="dialog" aria-label="Artisan" hidden></div>`);
 const card=q("#v2mpcard");
 const pinSvg='<svg class="v2-mk-svg" viewBox="0 0 48 60" aria-hidden="true"><path class="v2-mk-body" d="M24 1.5C11.6 1.5 1.5 11.3 1.5 23.6 1.5 39.6 24 58.5 24 58.5S46.5 39.6 46.5 23.6C46.5 11.3 36.4 1.5 24 1.5z"/><path d="M24 1.5C11.6 1.5 1.5 11.3 1.5 23.6c0 3 .8 6.2 2.1 9.3C7 20 14.6 10 24 8.6c6 .9 11.4 4.6 15.2 9.6-2.6-9.6-8.5-16.7-15.2-16.7z" fill="url(#v2ph)"/><circle cx="24" cy="23" r="15.5" fill="#fff"/></svg>';
 /* Photo de l'artisan, ou ses initiales si la photo ne se charge pas */
 const avHtml=p=>p.img?`<img src="${p.img}" alt="" data-i="${h(ini(p.n))}" onerror="this.parentNode.textContent=this.dataset.i">`:h(ini(p.n));
 let actId=null;
 const closeCard=()=>{card.hidden=true;actId=null;qa(".v2-mk.on").forEach(x=>x.classList.remove("on"));mapm.classList.remove("v2-cardon")};
 const openCard=p=>{
  actId=p.id;qa(".v2-mk").forEach(x=>x.classList.toggle("on",+x.dataset.aid===p.id));
  const km=MP.me&&p.pos?fmtKm(hav(MP.me,p.pos)):"";
  /* Ville de l'artisan toujours affichée ; distance visiteur → artisan ajoutée seulement si la position du visiteur est connue (MP.me) */
  const city=p.v?v2Loc(p).c:"";
  /* Numéro : masqué si l'artisan a désactivé « Afficher mon numéro au public » (HID, comme sur sa fiche V1) */
  const tel=HID.has(p.id)?null:dat(p).tel,tl=(tel||"").replace(/[^+\d]/g,"");
  const rate=AV[p.id]?`<span class="v2-mpc-st">★ <b>${RT[p.id].toFixed(1)}</b> <i>(${AV[p.id]} avis)</i></span>`:`<span class="v2-mpc-st v2-new0">Nouveau</span>`;
  card.innerHTML=`<button type="button" class="v2-mpc-x" aria-label="Fermer">×</button>
<div class="v2-mpc-top"><div class="v2-mpc-av" style="background:${p.c}">${avHtml(p)}</div>
<div class="v2-mpc-id"><b class="v2-mpc-n">${h(p.n)}</b><span class="v2-mpc-j">${h(p.r)}</span>
<span class="v2-mpc-meta">${rate}${city||km?`<span class="v2-mpc-d"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>${h(city)}${km?`<b class="v2-mpc-km" title="Distance depuis votre position">${city?" · ":""}${h(km)}</b>`:""}</span>`:""}</span></div></div>
<div class="v2-mpc-act${tel?" v2-3":""}">${tel?`<a class="v2-mpc-b v2-pri" href="tel:${tl}" title="Appeler ${h(p.n)} : ${h(tel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Appeler</a>`:""}<button type="button" class="v2-mpc-b${tel?"":" v2-pri"}" data-route="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m3 11 18-8-8 18-2-8-8-2z"/></svg>Itinéraire</button>
<button type="button" class="v2-mpc-b" data-v2prof="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></g></svg><span class="v2-lg">Voir le profil</span><span class="v2-sh">Profil</span></button></div>${tel?`<div class="v2-mpc-tel" dir="ltr">${h(tel)}</div>`:""}`;
  card.setAttribute("aria-label",p.n);card.hidden=false;mapm.classList.add("v2-cardon");
 };
 card.addEventListener("click",e=>{
  if(e.target.closest(".v2-mpc-x")){closeCard();return}
  const pb=e.target.closest("[data-v2prof]");if(pb){const id=+pb.dataset.v2prof;closeCard();mapProfile(id)}
 });
 /* Marqueurs */
 mkDraw=function(){
  const m=MP.map;if(!m)return;
  clearMapMarkers();
  const L0=mpList();
  q("#mpcnt").textContent=L0.length?L0.length+" artisan"+(L0.length>1?"s":"")+" sur la carte":"Aucun artisan dans cette zone. Changez de métier ou élargissez le rayon.";
  if(actId&&!L0.some(p=>p.id===actId))closeCard();
  const R0=m.getZoom()>=15?0:60,cl=[];
  L0.forEach(p=>{
   const pt=m.project([p.pos.lng,p.pos.lat]);
   const c=R0&&cl.find(c=>Math.abs(c.x-pt.x)<R0&&Math.abs(c.y-pt.y)<R0);
   if(c){c.items.push(p);const n=c.items.length;c.x=(c.x*(n-1)+pt.x)/n;c.y=(c.y*(n-1)+pt.y)/n}
   else cl.push({x:pt.x,y:pt.y,items:[p]});
  });
  cl.forEach(c=>{
   const el=document.createElement("div");el.className="v2-mkw";
   if(c.items.length===1){
    const p=c.items[0];
    el.innerHTML=`<button type="button" class="v2-mk${p.id===actId?" on":""}" data-aid="${p.id}" aria-label="${h(p.n)}, ${h(p.r)}"><span class="v2-mk-lab"><b class="v2-mk-n">${h(p.n)}</b><span class="v2-mk-j">${h(p.r)}</span></span><span class="v2-mk-pin">${pinSvg}<span class="v2-mk-av" style="background:${p.c}">${avHtml(p)}</span></span><span class="v2-mk-sh"></span></button>`;
    el.addEventListener("click",e=>{
     e.stopPropagation();
     if(actId===p.id){closeCard();return}
     openCard(p);
     const pt=m.project([p.pos.lng,p.pos.lat]),H=m.getContainer().clientHeight;
     if(innerWidth<=640&&pt.y>H-260)m.easeTo({center:[p.pos.lng,p.pos.lat],offset:[0,-90],duration:400});
    });
    MP.markers.push(new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat([p.pos.lng,p.pos.lat]).addTo(m));
   }else{
    const n=c.items.length,la=c.items.reduce((a,p)=>a+p.pos.lat,0)/n,ln=c.items.reduce((a,p)=>a+p.pos.lng,0)/n;
    el.innerHTML=`<button type="button" class="v2-mkc${n>9?" xl":n>4?" l":""}" aria-label="${n} artisans : zoomer">${n}</button>`;
    el.addEventListener("click",e=>{e.stopPropagation();const b=new maplibregl.LngLatBounds();c.items.forEach(p=>b.extend([p.pos.lng,p.pos.lat]));m.fitBounds(b,{padding:90,maxZoom:16})});
    MP.markers.push(new maplibregl.Marker({element:el,anchor:"center"}).setLngLat([ln,la]).addTo(m));
   }
  });
 };
 /* Point « Ma position » : bleu avec halo */
 if(typeof mapMe==="function"){const _mm=mapMe;mapMe=function(){_mm();if(MP.dot){const d=MP.dot.getElement();d.style.cssText="";d.className="v2-me"}}}
 /* Itinéraire : la fiche se ferme pour laisser la place au panneau d'itinéraire */
 /* Itinéraire (28/11) : la ligne disparaissait car la V1 ne l'ajoute que si map.isStyleLoaded() est vrai ;
    or cette valeur est fausse tant que des tuiles se chargent (juste après la localisation ou un déplacement de la carte).
    Ici la ligne est ajoutée dès que le style est prêt (sinon au prochain « idle »), en bleu (choix de Slayem, 28/11),
    et le panneau durée / distance est plus compact. clearRoute V1 reste valable (mêmes id de source / calques). */
 const rp=q("#mproute .mprc");
 if(rp)rp.innerHTML=`<div class="mpri-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 17h14M6.5 17v2M17.5 17v2M4 17v-4l2-5.5A2 2 0 0 1 7.9 6h8.2a2 2 0 0 1 1.9 1.5L20 13v4"/><circle cx="7.5" cy="13.5" r="1" fill="currentColor"/><circle cx="16.5" cy="13.5" r="1" fill="currentColor"/></svg></div><div class="mpri-t"><div class="mpri-main"><b id="mprMin">--</b><span class="v2-rsep">·</span><span id="mprKm">--</span></div><div class="mpri-sub">En voiture vers <b id="mprName"></b> · <span id="mprRole"></span></div></div><button type="button" class="mpri-x" id="mprClear" title="Effacer l’itinéraire" aria-label="Effacer l’itinéraire">×</button>`;
 const routeLayer=(m,gj)=>{
  const add=()=>{
   if(m.getSource("osrm-route-src"))m.getSource("osrm-route-src").setData(gj);
   else m.addSource("osrm-route-src",{type:"geojson",data:gj});
   const L=[["osrm-route-casing",{"line-color":"#0d47a1","line-width":["interpolate",["linear"],["zoom"],8,6,16,11],"line-opacity":.45}],["osrm-route-line",{"line-color":"#1a73e8","line-width":["interpolate",["linear"],["zoom"],8,3,16,6],"line-opacity":1}]];
   L.forEach(([id,paint])=>{
    if(m.getLayer(id))Object.entries(paint).forEach(([k,v])=>m.setPaintProperty(id,k,v));
    else m.addLayer({id,type:"line",source:"osrm-route-src",layout:{"line-join":"round","line-cap":"round"},paint});
   });
  };
  try{add()}catch(e){m.once("idle",()=>{try{add()}catch(_){}})}
 };
 /* Itinéraire (29/11, choix de Slayem) : le bouton « Itinéraire » de la fiche carte ouvre Google Maps
    (nouvel onglet, mode voiture) vers la position de l'artisan, au lieu du trajet bleu de démonstration.
    Écouteur en phase de capture : passe avant les gestionnaires V1, et window.open reste dans le clic (pas bloqué). */
 document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-route]");if(!b)return;
  const p=(typeof P!=="undefined"?P:[]).find(a=>a.id===+b.dataset.route);if(!p||!p.pos)return;
  const lat=Array.isArray(p.pos)?p.pos[0]:p.pos.lat,lng=Array.isArray(p.pos)?p.pos[1]:p.pos.lng;
  if(lat==null||lng==null)return;
  e.preventDefault();e.stopPropagation();
  window.open("https://www.google.com/maps/dir/?api=1&destination="+lat+","+lng+"&travelmode=driving","_blank","noopener");
 },true);
 if(typeof calcAndDrawRoute==="function"){
  calcAndDrawRoute=async function(p){
   closeCard();
   if(!p||!p.pos)return;
   if(!MP.me){
    mapLocate(ok=>{if(ok&&MP.me)calcAndDrawRoute(p);else mapSay("Veuillez autoriser l’accès à votre position pour calculer l’itinéraire.",1)},true);
    return;
   }
   try{
    const res=await fetch("https://router.project-osrm.org/route/v1/driving/"+MP.me.lng+","+MP.me.lat+";"+p.pos.lng+","+p.pos.lat+"?overview=full&geometries=geojson");
    const data=await res.json();
    if(data.code!=="Ok"||!data.routes||!data.routes.length){mapSay("Impossible de trouver un itinéraire routier vers cet artisan.",1);return}
    const r=data.routes[0],km=r.distance/1000,min=Math.max(1,Math.round(r.duration/60));
    const m=MP.map;
    routeLayer(m,{type:"Feature",properties:{},geometry:r.geometry});
    q("#mprMin").textContent=min>=60?Math.floor(min/60)+" h "+String(min%60).padStart(2,"0"):min+" min";
    q("#mprKm").textContent=(km<10?km.toFixed(1).replace(".",","):Math.round(km))+" km";
    q("#mprName").textContent=p.n;q("#mprRole").textContent=p.r;
    q("#mproute").hidden=false;
    const b=new maplibregl.LngLatBounds();r.geometry.coordinates.forEach(pt=>b.extend(pt));
    m.fitBounds(b,{padding:{top:innerWidth<=640?150:120,bottom:innerWidth<=640?130:110,left:50,right:50},maxZoom:15});
    mapSay("");
   }catch(err){mapSay("Erreur de connexion au service d’itinéraire.",1)}
  };
 }
 if(typeof mapClose==="function"){const _mc=mapClose;mapClose=function(){closeCard();_mc()}}
 const _mi=mapInit;
 mapInit=function(){
  /* Style du fond de carte (STYLE ci-dessus) appliqué au moment de créer la carte */
  const M0=maplibregl.Map;
  maplibregl.Map=function(o){if(o&&typeof o.style==="string"&&/openfreemap/.test(o.style))o.style=STYLE;return new M0(o)};
  maplibregl.Map.prototype=M0.prototype;
  try{_mi()}catch(e){mapSay("Ce navigateur ne peut pas afficher la carte (WebGL désactivé). Essayez Chrome ou Safari à jour.",1);throw e}
  finally{maplibregl.Map=M0}
  if(!MP.map)return;
  let ok=false;MP.map.once("load",()=>{ok=true;if(q("#mpst.err"))mapSay("")});
  MP.map.on("error",e=>{if(!ok&&e&&e.error&&/style|fetch|load/i.test(String(e.error.message||e.error)))mapSay(MSG,1)});
  setTimeout(()=>{if(!ok)mapSay(MSG,1)},12000);
  MP.map.on("click",e=>{const t=e.originalEvent&&e.originalEvent.target;if(!t||!t.closest||!t.closest(".v2-mkw"))closeCard()});
 };
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!card.hidden&&!mapm.hidden){e.stopImmediatePropagation();closeCard()}},true);
}

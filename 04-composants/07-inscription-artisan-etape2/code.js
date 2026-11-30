// ===== 03-sources/js/02-v2-artisans.js, ligne 284 =====
/* Étape 2 V1 « Où travaillez-vous ? » (28/11) : Pays sur toute la largeur, puis 2 listes côte à côte :
   Tunisie = Gouvernorat | Délégation, autres pays = Ville | Quartier (liste dépendante de la 1re).
   Bloc position : texte court « lieu de travail », boutons sur toute la largeur.
   Le profil créé reçoit v = "Délégation, Gouvernorat" ou "Quartier, Ville". */
function dlStep(){
 const R=q("#reg"),PY=q("#rgP",R),V=q("#rgV",R),N=q("#rgN",R);if(!PY||!V||!N||q("#rgDl",R))return;
 const row=V.closest(".rrow"),lab=q('label[for="rgV"]',R),E=()=>q("#rgE",R);
 row.before(PY.parentNode);PY.parentNode.classList.add("v2py");
 V.parentNode.insertAdjacentHTML("afterend",'<div id="rgDlW"><label for="rgDl">Délégation</label><select id="rgDl"></select></div>');
 const D=q("#rgDl",R),D_lab=q('label[for="rgDl"]',R);
 const lb=q(".locb>label",R),hi=q(".locb .lhint",R);
 if(lb)lb.innerHTML='Position de votre lieu de travail <em class="opt">facultatif</em>';
 if(hi)hi.textContent="Atelier, garage ou local : les clients proches vous trouvent sur la carte.";
 const up=()=>{const L=lvOf(PY.value);lab.textContent=L[0];D_lab.textContent=L[1];
  const o=q("option[value='']",V);if(o)o.textContent="Choisir";
  D.innerHTML=dlOpts(V.value,RW.deleg,V.value?"Choisir":"Choisir");D.disabled=!V.value};
 PY.addEventListener("change",()=>{RW.deleg="";up()});
 V.addEventListener("change",()=>{RW.deleg="";up()});
 D.addEventListener("change",()=>{RW.deleg=D.value;E().textContent=""});
 up();
 const go=N.onclick;
 N.onclick=e=>{const L=lvOf(PY.value);
  if(!V.value){E().textContent="Choisissez votre "+L[0].toLowerCase()+".";V.focus();return}
  if(!D.value){E().textContent="Choisissez votre "+L[1].toLowerCase()+".";D.focus();return}
  RW.deleg=D.value;if(go)go.call(N,e)};
}

// ===== 03-sources/js/01-v1-site.js, ligne 972 =====
function locInit(){
 locSt();
 $("#rgPick").onclick=()=>{openPick()};
 $("#rgGps").onclick=()=>{
  if(!navigator.geolocation){toast("Localisation non disponible sur cet appareil");return}
  navigator.geolocation.getCurrentPosition(g=>{
   RW.pos={lat:g.coords.latitude,lng:g.coords.longitude};
   locSt();
   openPick().then(()=>setPin(RW.pos.lat,RW.pos.lng,true));
  },e=>toast(e.code===1?"Localisation refusée. Placez le repère sur la carte, ou ne partagez pas votre position.":"Position indisponible pour le moment"),{enableHighAccuracy:true,timeout:10000})
 };
 $("#rgV").addEventListener("change",()=>{
  const c=CXY[$("#rgV").value];
  if(RMP&&!RW.pos&&c)RMP.flyTo({center:[c[1],c[0]],zoom:12});
 });
 if(RW.pos)openPick();
}

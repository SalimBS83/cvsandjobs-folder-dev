// ===== 03-sources/js/02-v2-artisans.js, ligne 1238 =====
const AXD={},MAXA={fold:4,ph:8,sk:12,bd:6,xp:10};

// ===== 03-sources/js/02-v2-artisans.js, ligne 1290 =====
/* ----- fenêtres ----- */
function axPhotoModal(p){
 /* 28/11 : plus de grande fenêtre. Sans photo : le choix de fichier s'ouvre directement. Avec photo : mini menu (Remplacer / Supprimer). */
 const pick=()=>axPick(false,async l=>{const u=await axRead(l[0],480,true);if(u){p.img=u;const d=q("#axph");if(d&&d.open)d.close();render();say("Photo mise à jour")}});
 if(!p.img){pick();return}
 const d=dlg("axph","Photo de profil",`<div class="axpm"><button type="button" id="axpc">${AXI.cam} Remplacer la photo</button><button type="button" id="axpd" class="dng">${AXI.trash} Supprimer la photo</button></div>`,"");
 q("#axpc",d).onclick=pick;
 q("#axpd",d).onclick=()=>{p.img="";d.close();render();say("Photo supprimée")};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1298 =====
function axLocModal(p){
 /* 28/11 : 2 listes côte à côte (Tunisie : Gouvernorat | Délégation ; autres pays : Ville | Quartier)
    + « Utiliser ma position » / « Placer sur la carte » (carte dans la fenêtre, repère déplaçable). */
 const pr=(p.v||"").split(",").map(s=>s.trim());let pos=p.pos?{lat:p.pos.lat,lng:p.pos.lng}:null,mp=null,mk=null;
 const cOf=v=>DLG[v]?"Tunisie":Object.keys(CTY).find(k=>k!=="Tunisie"&&(CTY[k]||[]).includes(v));
 const pays=cOf(pr[1])||cOf(pr[0])||Object.keys(CTY).find(k=>k===pr[1])||"Tunisie",L=lvOf(pays),l1=pays==="Tunisie"?Object.keys(DLG):CTY[pays];
 const g0=l1.includes(pr[0])?pr[0]:l1.includes(pr[1])?pr[1]:"",d0=g0?dlFind(g0,pr[0]===g0?(pr[1]||g0):pr[0]):"";
 const d=dlg("axlc","Ma localisation",`<p class="axn">Lieu de votre activité (atelier, garage, local…). Les clients proches vous trouvent grâce à cette position.</p>
 <form id="axlf" novalidate><div class="axl2"><div class="v2-fg"><label class="v2-lab" for="axl-gv">${L[0]}</label><select id="axl-gv" class="v2-in"><option value="">Choisir</option>${l1.map(k=>`<option${k===g0?" selected":""}>${h(k)}</option>`).join("")}</select></div>
 <div class="v2-fg"><label class="v2-lab" for="axl-d">${L[1]}</label><select id="axl-d" class="v2-in"${g0?"":" disabled"}>${dlOpts(g0,d0,g0?"Choisir":"Choisir")}</select></div></div></form>
 <div class="axlb"><button type="button" class="v2-btn ghost" id="axl-g">${IC.pin} Utiliser ma position</button><button type="button" class="v2-btn ghost" id="axl-m">${IC.pin} Placer sur la carte</button></div>
 <div class="axlmap" id="axl-map" hidden></div><small class="axls" id="axl-s" aria-live="polite"></small><div class="axe" id="axl-e" role="alert"></div>`,
 `<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axlf" class="v2-btn">Enregistrer</button>`);
 const err=t=>{q("#axl-e",d).textContent=t},G=q("#axl-gv",d),D=q("#axl-d",d),st=q("#axl-s",d);
 const stx=()=>{st.textContent=pos?"Position enregistrée ✓":"Aucune position : vous n’apparaissez pas sur la carte."};stx();
 const pin=(lat,lng,fly)=>{pos={lat:+lat.toFixed(5),lng:+lng.toFixed(5)};d.dataset.g="1";stx();
  if(mp){if(!mk){mk=new maplibregl.Marker({draggable:true,color:"#e53935"}).setLngLat([lng,lat]).addTo(mp);mk.on("dragend",()=>{const c=mk.getLngLat();pos={lat:+c.lat.toFixed(5),lng:+c.lng.toFixed(5)};stx()})}else mk.setLngLat([lng,lat]);if(fly)mp.flyTo({center:[lng,lat],zoom:15})}};
 G.onchange=()=>{D.innerHTML=dlOpts(G.value,"",G.value?"Choisir":"Choisir");D.disabled=!G.value;err("")};
 D.onchange=()=>err("");
 q("#axl-g",d).onclick=()=>{if(!navigator.geolocation){st.textContent="Localisation indisponible sur cet appareil.";return}st.textContent="Recherche de votre position…";navigator.geolocation.getCurrentPosition(r=>{pin(r.coords.latitude,r.coords.longitude,true)},()=>{st.textContent="Impossible de vous localiser. Placez le repère sur la carte."},{timeout:8000})};
 q("#axl-m",d).onclick=()=>{const m=q("#axl-map",d);m.hidden=false;if(mp){setTimeout(()=>mp.resize(),50);return}
  loadL().then(()=>{const c=pos?[pos.lat,pos.lng]:(CXY[D.value]||CXY[G.value]||CXY[pr[0]]||CXY[pr[1]]||CC0[S.country]||CC0.Tunisia);
   mp=new maplibregl.Map({container:m,style:OFM_STYLE,center:[c[1],c[0]],zoom:pos?14:11});
   mp.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
   mp.on("click",e=>pin(e.lngLat.lat,e.lngLat.lng));mp.on("load",()=>{if(pos)pin(pos.lat,pos.lng)});
   st.textContent="Touchez la carte pour placer votre repère, puis déplacez-le si besoin.";
  }).catch(()=>{m.hidden=true;st.textContent="La carte n’a pas pu être chargée. Vérifiez votre connexion."})};
 d.addEventListener("close",()=>{if(mp){mp.remove();mp=null;mk=null}},{once:true});
 q("#axlf",d).onsubmit=e=>{e.preventDefault();const r=G.value,c=D.value;
  if(!r){err("Choisissez votre "+L[0].toLowerCase()+".");G.focus();return}
  if(!c){err("Choisissez votre "+L[1].toLowerCase()+".");D.focus();return}
  const ctr=CXY[c]||CXY[r];if(!pos&&ctr)pos={lat:ctr[0],lng:ctr[1]};else if(pos&&ctr&&!d.dataset.g&&(c+r)!==(pr[0]||"")+(pr[1]||""))pos={lat:ctr[0],lng:ctr[1]};
  p.v=r+", "+c;p.pos=pos;d.close();render();say("Localisation mise à jour")};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1332 =====
function axAboutModal(p){
 const d=dlg("axab","À propos de moi",`<form id="axaf" novalidate><div class="v2-fg"><label class="v2-lab" for="axa-t">Présentez-vous en quelques lignes​ <span class="axreq2">(obligatoire)​</span></label><textarea id="axa-t" class="v2-in" maxlength="500" rows="5" placeholder="Votre métier, vos années d’expérience, les zones où vous intervenez…​">${h(p.a||"")}</textarea><div class="axh2"><span class="axe" id="axa-e" role="alert"></span><small id="axa-n"></small></div></div>${axArF("axa-ar",'عرّف بنفسك في بضعة أسطر <span class="axreq" dir="ltr">(obligatoire)</span>',"اشرح باختصار مهنتك وخبرتك والمناطق التي تعمل فيها",arVal(p,"aAr",p.a),500,5)}<small class="axarh">Cette présentation s’affiche quand le site est en arabe.</small></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axaf" class="v2-btn">Enregistrer</button>`);
 const t=q("#axa-t",d),n=()=>{q("#axa-n",d).textContent=t.value.length+" / 500"};n();t.addEventListener("input",()=>{n();q("#axa-e",d).textContent=""});const ta=q("#axa-ar",d);ta.addEventListener("input",()=>{q("#axa-e",d).textContent=""});
 q("#axaf",d).onsubmit=e=>{e.preventDefault();const v=t.value.trim(),va=ta.value.trim();if(v.length<20){q("#axa-e",d).textContent="Écrivez au moins 20 caractères.";t.focus();return}if(!va){q("#axa-e",d).textContent="Saisissez aussi votre présentation en arabe.";ta.focus();return}if(arBad(va)){q("#axa-e",d).textContent=AR_ERR;ta.focus();return}p.a=v;p.aAr=va;arSet(v,va);DET[p.id]=DET[p.id]||{};DET[p.id].ab=v;DET[p.id].abAr=va;d.close();render();say("Présentation mise à jour")};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1337 =====
function axBadgeModal(p){
 const a=axOf(p.id),sel=new Set(a.badges);
 const d=dlg("axbd","Mes badges",`<p class="axn">Choisissez jusqu’à ${MAXA.bd} badges qui rassurent vos clients. Ils s’affichent sous votre nom.</p><div class="axbg">${BDG.map(b=>`<label class="axbc"><input type="checkbox" value="${b[0]}"${sel.has(b[0])?" checked":""}><span>${AXI.chk}${h(b[1])}</span></label>`).join("")}</div><small class="axh" id="axbn" aria-live="polite"></small>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="button" class="v2-btn" id="axbs">Enregistrer</button>`);
 const upd=()=>{const n=qa("input:checked",d).length;q("#axbn",d).textContent=n+" / "+MAXA.bd+" sélectionnés";qa("input",d).forEach(i=>i.disabled=!i.checked&&n>=MAXA.bd)};upd();d.onchange=upd;
 q("#axbs",d).onclick=()=>{const on=new Set(qa("input:checked",d).map(i=>i.value));a.badges=BDG.map(b=>b[0]).filter(k=>on.has(k));d.close();render();say("Badges mis à jour")};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1343 =====
function axXpModal(i){
 const p=axMe(),a=axOf(p.id),c=i>=0?a.xp[i]:null,Y=new Date().getFullYear();
 const mo=s=>`<option value="">Mois</option>`+DOB_M.map((m,j)=>`<option value="${j+1}"${s===j+1?" selected":""}>${m}</option>`).join("");
 const yo=s=>`<option value="">Année</option>`+Array.from({length:51},(_,j)=>Y-j).map(y=>`<option${s===y?" selected":""}>${y}</option>`).join("");
 const F=c&&c.from?[+c.from.slice(0,4),+c.from.slice(5,7)]:[0,0],T=c&&c.to?[+c.to.slice(0,4),+c.to.slice(5,7)]:[0,0];
 const d=dlg("axxp",c?"Modifier l’expérience":"Ajouter une expérience",`<form id="axxf" novalidate>
 <div class="axar2" dir="ltr"><div class="v2-fg"><label class="v2-lab" for="axx-c">Nom de la société​</label><input id="axx-c" class="v2-in" maxlength="60" autocomplete="organization" placeholder="Ex. : Société Sud Travaux" value="${c?h(c.co):""}"></div>${axArF("axx-ca","اسم الشركة","اكتب اسم شركتك أو ورشتك",c?arVal(c,"coAr",c.co):"",60)}</div>${AR_HINT}
 <fieldset class="axfs"><legend class="v2-lab">Début</legend><div class="axrow"><select id="axx-fm" class="v2-in" aria-label="Mois de début">${mo(F[1])}</select><select id="axx-fy" class="v2-in" aria-label="Année de début">${yo(F[0])}</select></div></fieldset>
 <fieldset class="axfs" id="axx-to"><legend class="v2-lab">Fin</legend><div class="axrow"><select id="axx-tm" class="v2-in" aria-label="Mois de fin">${mo(T[1])}</select><select id="axx-ty" class="v2-in" aria-label="Année de fin">${yo(T[0])}</select></div></fieldset>
 <label class="v2-check"><input type="checkbox" id="axx-cur"${c&&c.cur?" checked":""}>J’y travaille actuellement</label><div class="axe" id="axx-e" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axxf" class="v2-btn">Enregistrer</button>`);
 const cur=q("#axx-cur",d),sync=()=>{const on=cur.checked,f=q("#axx-to",d);f.disabled=on;f.classList.toggle("off",on)};sync();cur.onchange=sync;
 q("#axxf",d).onsubmit=e=>{e.preventDefault();
  const co=q("#axx-c",d).value.trim(),fm=+q("#axx-fm",d).value,fy=+q("#axx-fy",d).value,tm=+q("#axx-tm",d).value,ty=+q("#axx-ty",d).value,on=cur.checked,er=m=>{q("#axx-e",d).textContent=m},n=new Date(),now=n.getFullYear()*12+n.getMonth()+1;
  if(co.length<2)return er("Indiquez le nom de la société."),q("#axx-c",d).focus();
  const coAr=q("#axx-ca",d).value.trim();if(arBad(coAr))return er(AR_ERR),q("#axx-ca",d).focus();
  if(!fm||!fy)return er("Choisissez le mois et l’année de début.");
  if(fy*12+fm>now)return er("La date de début ne peut pas être dans le futur.");
  if(!on){if(!tm||!ty)return er("Choisissez la date de fin ou cochez « J’y travaille actuellement ».");if(ty*12+tm<fy*12+fm)return er("La date de fin doit être après la date de début.");if(ty*12+tm>now)return er("La date de fin ne peut pas être dans le futur.")}
  arSet(co,coAr);const o={co,coAr,from:ymS(fy,fm),to:on?"":ymS(ty,tm),cur:on};if(c)a.xp[i]=o;else a.xp.push(o);d.close();render();say(c?"Expérience modifiée":"Expérience ajoutée")};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1430 =====
function axTelModal(p,pre){
 const cur=(DET[p.id]||{}).tel||"",c0=pcSplit(cur,pcDefault()).p,wa0=(DET[p.id]||{}).wa===true;
 const d=dlg("axtl","Modifier mon numéro",`<form id="axtf" novalidate>${cur?`<p class="axcur">Numéro actuel : <b dir="ltr">${h(cur)}</b></p>`:""}<label class="v2-lab" for="rgTl">Nouveau numéro</label>${telField(pre||"",c0.cc)}<p class="axn">Un code SMS vous sera envoyé.</p><label class="v2wa"><input type="checkbox" id="axwa"${wa0?" checked":""}><span>C’est aussi mon WhatsApp</span></label><div class="axe" id="rgE" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axtf" class="v2-btn" id="axtsb">Envoyer le code</button>`);
 const w=q("#rgTlW",d);pcInit(w);
 const wa=()=>q("#axwa",d).checked,sb=q("#axtsb",d);
 /* Le bouton s'adapte : numéro inchangé + case WhatsApp modifiée → « Enregistrer » (pas de SMS) */
 const upd=()=>{const same=pcRead(w).tel.replace(/\D/g,"")===cur.replace(/\D/g,"")||!pcRead(w).d.length;sb.textContent=same&&wa()!==wa0?"Enregistrer":"Envoyer le code";q("#rgE",d).textContent=""};
 q("#rgTl",d).addEventListener("input",upd);q("#axwa",d).addEventListener("change",upd);
 q("#axtf",d).onsubmit=e=>{e.preventDefault();const r=pcRead(w),er=m=>{const x=q("#rgE",d);x.textContent=m;x.classList.remove("shk");void x.offsetWidth;x.classList.add("shk")};
  const same=r.d.length&&r.tel.replace(/\D/g,"")===cur.replace(/\D/g,"");
  if(!r.d.length||same){ /* aucun nouveau numéro : seule la case WhatsApp peut changer */
   if(wa()!==wa0){DET[p.id]=DET[p.id]||{};DET[p.id].wa=wa();d.close();render();say(wa()?"WhatsApp activé":"WhatsApp retiré");return}
   return er(same?"C’est déjà votre numéro actuel.":`Le numéro doit contenir ${r.p.len} chiffres.`),q("#rgTl",d).focus();
  }
  if(r.d.length!==r.p.len)return er(`Le numéro doit contenir ${r.p.len} chiffres.`),q("#rgTl",d).focus();
  const w1=wa();
  /* API: POST /api/artisan/telephone/code {tel} */
  d.close();otpModal(r.tel,()=>{/* API: POST /api/artisan/telephone/verifier {tel, code, whatsapp} */DET[p.id]=DET[p.id]||{};DET[p.id].tel=r.tel;DET[p.id].wa=w1;render();say("Numéro mis à jour")},()=>axTelModal(p,r.tel));
 };
 setTimeout(()=>q("#rgTl",d).focus(),30);
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1371 =====
function axFold(fid){
 const p=axMe(),a=axOf(p.id),f=a.fold.find(x=>x.id===fid);if(!f)return;
 const E=axEd();let d;
 /* visiteur : le dossier s'ouvre directement en diaporama */
 if(!E){if(f.photos.length)axView(f.photos,0,f.name);else say("Ce dossier est vide");return}
 const draw=()=>{
  const n=f.photos.length;
  const body=`<div class="axar2" dir="ltr"><div class="v2-fg"><label class="v2-lab" for="axfnm">Nom du dossier​</label><input id="axfnm" class="v2-in" maxlength="30" value="${h(f.name)}"></div>${axArF("axfnma","اسم المجلد","اكتب اسم المجلد",arVal(f,"nameAr",f.name),30)}</div><div class="axg">${f.photos.map((ph,i)=>`<div class="axph"><button type="button" data-ph="${i}" aria-label="Agrandir la photo ${i+1}">${axThumb(ph)}</button><button type="button" class="axx" data-phdel="${i}" aria-label="Supprimer la photo ${i+1}">×</button></div>`).join("")}${n<MAXA.ph?`<button type="button" class="axph add" data-phadd="1" aria-label="Ajouter des photos"><span>+</span><small>Ajouter</small></button>`:""}</div><small class="axh">${n} / ${MAXA.ph} photos${n>=MAXA.ph?" · maximum atteint":""}${n?" · touchez une photo pour l’agrandir":""}</small>`;
  const foot=`<button type="button" class="v2-btn ghost dng" data-fdel>${AXI.trash} Supprimer le dossier</button><button type="button" class="v2-btn" data-v2close>Terminer</button>`;
  d=dlg("axfd",h(f.name),body,foot,true);
 };
 draw();
 d.onclick=ev=>{const g=s=>ev.target.closest&&ev.target.closest(s);let x;
  if(x=g("[data-ph]"))axView(f.photos,+x.dataset.ph,f.name);
  else if(x=g("[data-phdel]")){f.photos.splice(+x.dataset.phdel,1);draw()}
  else if(g("[data-phadd]")){axPick(true,async l=>{const room=MAXA.ph-f.photos.length;if(l.length>room)say("Maximum "+MAXA.ph+" photos par dossier");const us=await Promise.all(l.slice(0,room).map(z=>axRead(z,1280)));us.filter(Boolean).forEach(u=>f.photos.push({u}));draw()})}
  else if(g("[data-fdel]")){axAsk("Supprimer le dossier « "+h(f.name)+" » et ses "+f.photos.length+" photo"+(f.photos.length>1?"s":"")+" ?","Supprimer",()=>{a.fold=a.fold.filter(z=>z!==f);d.close();render();say("Dossier supprimé")})}
 };
 d.onchange=ev=>{if(ev.target.id==="axfnm"){const v=ev.target.value.trim();if(v.length<2||a.fold.some(z=>z!==f&&z.name.toLowerCase()===v.toLowerCase())){ev.target.value=f.name;say(v.length<2?"Nom trop court":"Un dossier porte déjà ce nom");return}const ar=arVal(f,"nameAr",f.name);f.name=v;f.nameAr=ar;arSet(v,ar);q("#axfd-t",d).textContent=v}
  else if(ev.target.id==="axfnma"){const v=ev.target.value.trim();if(arBad(v)){ev.target.value=arVal(f,"nameAr",f.name);say(AR_ERR);return}f.nameAr=v;arSet(f.name,v)}};
 d.onkeydown=null;
 d.onclose=()=>render();
}

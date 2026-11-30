// ===== 03-sources/js/02-v2-artisans.js, ligne 307 =====
/* Étape 3 : à la création, le profil est enregistré « Délégation, Gouvernorat » (ou « Quartier, Ville »). API: POST /api/comptes {…, gouvernorat, delegation} */
function dlStep3(){
 const N=q("#rgN",q("#reg"));if(!N)return;const go=N.onclick;
 N.onclick=e=>{const v=RW.deleg&&RW.ville?RW.ville+", "+RW.deleg:"",n0=NID;if(go)go.call(N,e);
  if(v&&NID!==n0){const p=P.find(x=>x.id===NID&&x.t==="a");if(p){p.v=v;render()}}};
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 315 =====
/* Étape 3 : nom et prénom EN ARABE en plus des lettres latines (28/11). Les deux écritures sont obligatoires :
   le site affiche le nom latin en français / anglais et le nom arabe en arabe (V2LANG.addName, v2-langues.js).
   API: POST /api/comptes {…, prenom, nom, prenomAr, nomAr} */
function name3(){
 const R=q("#reg"),N=q("#rgN",R),pr=q("#rgPr",R);if(!N||!pr||q("#rgPrA",R))return;
 const nm=q("#rgNm",R),row=pr.closest(".rrow"),E=m=>{q("#rgE",R).textContent=m};
 /* ​ (invisible) : ces libellés latins ont leur propre traduction (arabe : First name / Last name) */
 q('label[for="rgPr"]',R).textContent="Prénom​";q('label[for="rgNm"]',R).textContent="Nom​";pr.placeholder="Entrez votre prénom​";nm.placeholder="Entrez votre nom​";
 /* 2 lignes : Prénom | الإسم  puis  Nom | اللقب */
 const cP=pr.parentNode,cN=nm.parentNode,mk=(id,l,ph,v)=>{const d=document.createElement("div");d.dir="rtl";d.style.textAlign="right";d.innerHTML='<label for="'+id+'">'+l+'</label><input id="'+id+'" dir="rtl" lang="ar" autocomplete="off" maxlength="40" placeholder="'+ph+'" value="'+h(v||"")+'">';return d};
 const r2=document.createElement("div");r2.className="rrow";
 row.appendChild(mk("rgPrA","الإسم","أدخل اسمك",RW.prA));r2.appendChild(cN);r2.appendChild(mk("rgNmA","اللقب","أدخل لقبك",RW.nmA));
 /* même position dans toutes les langues : latin à gauche, arabe à droite (lignes forcées en gauche-droite) */
 [row,r2].forEach(r=>{r.dir="ltr"});[cP,cN].forEach(c=>{c.dir="ltr";c.style.textAlign="left"});
 row.after(r2);r2.insertAdjacentHTML("afterend",'<small class="v2-sm">Les deux écritures sont obligatoires : votre nom s’affiche en arabe quand le site est en arabe, en lettres latines sinon.</small>');
 const a=q("#rgPrA",R),b=q("#rgNmA",R);
 a.addEventListener("input",()=>{RW.prA=a.value;E("")});b.addEventListener("input",()=>{RW.nmA=b.value;E("")});
 const AR=/^[\u0600-\u06FF\u0750-\u077F][\u0600-\u06FF\u0750-\u077F\s'’-]*$/,go=N.onclick;
 N.onclick=e=>{
  RW.prA=a.value.trim();RW.nmA=b.value.trim();
  if(pr.value.trim()&&nm.value.trim()){
   if(!RW.prA||!RW.nmA){(RW.prA?b:a).focus();setTimeout(()=>E("Saisissez votre prénom et votre nom en arabe."),0);return}
   if(!AR.test(RW.prA)||!AR.test(RW.nmA)){(AR.test(RW.prA)?b:a).focus();setTimeout(()=>E("Prénom et nom en arabe : lettres arabes uniquement."),0);return}
  }
  const n0=NID,ara=RW.prA+" "+RW.nmA,wa=!!(q("#rgWa")&&q("#rgWa").checked);if(go)go.call(N,e);
  if(NID!==n0){const p=P.find(x=>x.id===NID&&x.t==="a");if(p){p.wa=wa;DET[p.id]=DET[p.id]||{};DET[p.id].wa=wa;p.na=ara;if(window.V2LANG)V2LANG.addName(p.n,p.na);render()}}
 };
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 344 =====
/* Étape 3 « Numéro affiché aux clients » (28/11) : le numéro doit être vérifié par SMS.
   - Compte créé par téléphone : numéro pré-rempli, non modifiable ici, badge vert « Vérifié ».
   - Sinon : « Recevoir le code par SMS » → code (démo 1234) → badge vert « Vérifié ».
   Changer le numéro après vérification retire le badge. API: POST /api/auth/sms/envoyer {tel} / verifier {tel, code} */
function tel3(){
 const R=q("#reg"),w=q("#rgTlW",R),N=q("#rgN",R);if(!w||!N||q("#rgTv",R))return;
 const lab=q('label[for="rgTl"]',R),inp=q("#rgTl",R),cc=q(".pcb",w),hint=w.nextElementSibling,E=m=>{q("#rgE",R).textContent=m};
 const dig=t=>(t||"").replace(/\D/g,""),cur=()=>dig(pcRead(w).tel),byTel=RW.via==="tel"&&!!RW.tel;
 (hint&&hint.matches("small")?hint:w).insertAdjacentHTML("afterend",'<div class="v2tv"><button type="button" class="ghost" id="rgTv">Recevoir le code par SMS</button><button type="button" class="lnk" id="rgTm" hidden>Modifier le numéro</button></div>');
 if(byTel)RW.telOk=dig(RW.tel);
 const set=ok=>{telBadge(w,ok);q("#rgTv",R).hidden=ok;q("#rgTm",R).hidden=!ok||byTel;
  if(hint&&hint.matches("small"))hint.textContent=ok?(byTel?"Numéro vérifié à la création de votre compte.":"Numéro vérifié par SMS."):"Choisissez l’indicatif, tapez votre numéro, puis vérifiez-le avec le code reçu par SMS."};
 q("#rgTv",R).closest(".v2tv").insertAdjacentHTML("afterend",`<label class="v2wa"><input type="checkbox" id="rgWa"${RW.wa?" checked":""}><span>Ce numéro est aussi mon WhatsApp</span></label>`);
 q("#rgWa",R).onchange=e=>{RW.wa=e.target.checked};
 set(!!RW.telOk&&RW.telOk===cur());
 inp.addEventListener("input",()=>{if(RW.telOk&&RW.telOk!==cur()){RW.telOk="";set(false)}});
 q("#rgTv",R).onclick=()=>{const r=pcRead(w);
  if(r.d.length!==r.p.len){E(`Saisissez un numéro à ${r.p.len} chiffres pour ${r.p.n} (${r.p.cc}), sans l’indicatif.`);inp.focus();return}
  E("");otpModal(r.tel,()=>{RW.telOk=dig(r.tel);RW.tel=r.tel;set(true);say("Numéro vérifié")})};
 q("#rgTm",R).onclick=()=>{RW.telOk="";set(false);inp.focus()};
 const go=N.onclick;
 N.onclick=e=>{const r=pcRead(w);
  if(r.d.length===r.p.len&&RW.telOk!==cur()){E("Vérifiez votre numéro : cliquez sur « Recevoir le code par SMS ».");q("#rgTv",R).focus();return}
  if(go)go.call(N,e)};
}

// ===== 03-sources/js/01-v1-site.js, ligne 1101 =====
function dobField(iso){
 const Y=new Date().getFullYear(),p=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||""),t=p?1:0;
 const y=p?+p[1]:Y-35,m=p?+p[2]:1,d=p?+p[3]:1;
 return `<div class="dobh"><span class="dobl" id="rgDobL">Date de naissance</span><span class="dobage" id="rgDobA" aria-live="polite"></span></div><div class="dob" id="rgDob" role="group" aria-labelledby="rgDobL" dir="ltr" data-t="${t}" data-y="${y}" data-m="${m}" data-d="${d}"><i class="dobband" aria-hidden="true"></i><div class="wh" data-k="d" role="spinbutton" tabindex="0" aria-label="Jour"></div><div class="wh" data-k="m" role="spinbutton" tabindex="0" aria-label="Mois"></div><div class="wh" data-k="y" role="spinbutton" tabindex="0" aria-label="Année"></div></div><small class="v2-sm">Faites défiler chaque molette : jour, mois, année.</small>`;
}

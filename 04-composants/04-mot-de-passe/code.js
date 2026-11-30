// ===== 03-sources/js/02-v2-artisans.js, ligne 612 =====
function eyeify(root){
 qa(".v2-pwb",root).forEach(b=>{
  if(b.dataset.eye)return;b.dataset.eye="1";b.classList.add("v2-eye");
  const i=b.parentNode.querySelector("input"),set=()=>{const s=i.type==="text";b.innerHTML=s?EYE_OFF:EYE;b.setAttribute("aria-label",(s?"Masquer":"Afficher")+" le mot de passe");b.setAttribute("aria-pressed",s);b.title=s?"Masquer":"Afficher"};
  b.onclick=()=>{i.type=i.type==="password"?"text":"password";set();i.focus()};set();
 });
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 619 =====
const pwScore=v=>(v.length>=8)+(/[a-z]/i.test(v)&&/\d/.test(v))+(/[A-Z]/.test(v)&&/[a-z]/.test(v))+(/[^a-z0-9]/i.test(v)||v.length>=12);

// ===== 03-sources/js/02-v2-artisans.js, ligne 411 =====
/* Écran « Définissez votre mot de passe » (30/11, méthode téléphone) : après la vérification du numéro par SMS,
   l'artisan choisit un mot de passe + confirmation. Il se connectera ensuite avec numéro + mot de passe.
   « Enregistrer » → étape 2 « Où travaillez-vous ? ». Retour depuis l'étape 2 = cet écran.
   API: POST /api/auth/inscription-tel {tel, motDePasse} → crée le compte, renvoie la session */
function telPwStep(){
 if(typeof rgDestroy==="function")rgDestroy();
 const R=q("#reg");
 R.innerHTML=`<div class="rgp"><button class="pfb" id="rgB">← Annuler</button><div class="lgc">
 <div class="rprog" aria-label="Étape 1 sur 3"><i class="on"></i><i></i><i></i></div>
 <h1>Définissez votre mot de passe</h1><p>Vous vous connecterez avec votre numéro <b>${h(RW.tel||"")}</b> et ce mot de passe.</p>
 <label for="rgPw">Mot de passe</label><input id="rgPw" type="password" placeholder="6 caractères minimum" autocomplete="new-password" maxlength="64" value="${h(RW.pw||"")}">
 <div class="meter" aria-hidden="true"><i id="rgPwm" style="width:0"></i></div><small class="v2-sm" id="rgPwt">Plus il est long et varié, plus il est sûr.</small>
 <label for="rgPwc">Confirmer le mot de passe</label><input id="rgPwc" type="password" placeholder="Répétez le mot de passe" autocomplete="new-password" maxlength="64" value="${h(RW.pwc||"")}">
 <div class="rerr" id="rgE" role="alert"></div>
 <div class="acts"><button class="ghost" id="v2pb">← Modifier le numéro</button><button class="cta" id="rgN">Enregistrer</button></div>
 </div></div>`;
 const pw=q("#rgPw",R),pc=q("#rgPwc",R),er=m=>{q("#rgE",R).textContent=m};
 const sc=()=>{const s=pwScore(pw.value),m=q("#rgPwm",R);m.style.width=(pw.value?Math.max(s,1):0)*25+"%";m.style.background=["#c0392b","#c0392b","#e0a800","#3a9a5d","#14603a"][s];q("#rgPwt",R).textContent=pw.value?["Très faible","Faible","Moyen","Bon","Excellent"][s]:"Plus il est long et varié, plus il est sûr."};
 pw.addEventListener("input",()=>{sc();er("")});pc.addEventListener("input",()=>er(""));sc();
 if(typeof V2Form!=="undefined")V2Form.enhance(R);eyeify(R);
 q("#rgB",R).onclick=()=>{S.rg=0;RW={};render();scrollTo(0,0)};
 q("#v2pb",R).onclick=()=>{RW.telPw=0;render();scrollTo(0,0)};
 const save=()=>{
  const a=pw.value,b=pc.value;
  if(!a){er("Saisissez un mot de passe.");pw.focus();return}
  if(a.length<6){er("Le mot de passe doit comporter au moins 6 caractères.");pw.focus();return}
  if(!b){er("Confirmez votre mot de passe.");pc.focus();return}
  if(a!==b){er("Les deux mots de passe ne correspondent pas.");pc.focus();return}
  /* API: POST /api/auth/inscription-tel {tel, motDePasse} */
  RW.pw=a;RW.pwc=b;say("Mot de passe enregistré");S.rg=2;render();scrollTo(0,0);
 };
 q("#rgN",R).onclick=save;
 [pw,pc].forEach(i=>i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();save()}}));
 setTimeout(()=>pw.focus(),20);
}

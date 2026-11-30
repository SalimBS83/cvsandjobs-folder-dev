// ===== 03-sources/js/02-v2-artisans.js, ligne 247 =====
/* ---------------------------------------------------------------------
   7. INSCRIPTION ARTISAN
   Étape 1 : choisir comment créer le compte
     - Google → étape suivante directement (boutons V1 ; OAuth côté serveur)
     - Téléphone         → numéro avec l'indicatif et le drapeau du pays choisi
                           à l'arrivée sur le site → code SMS → étape suivante
     - E-mail            → mot de passe + confirmation (écran V1) → étape suivante
   Étapes suivantes : celles de la V1 (renderReg), sans changement :
     2 « Où travaillez-vous ? »  3 « Parlez-nous de vous »  4 « Votre profil est en ligne »
   Avec le téléphone, le numéro vérifié est pré-rempli à l'étape 3.
   --------------------------------------------------------------------- */
function openArtReg(){V2.view=null;S.pid=null;S.jid=null;S.lg=false;S.t="a";RW={};S.rg=1;closeMenus();render();scrollTo(0,0)}

// ===== 03-sources/js/02-v2-artisans.js, ligne 250 =====
const TEL_BTN=`<button type="button" class="sso-btn sso-tel" data-v2tel>${ICO.tel}<span>Continuer avec le téléphone</span></button>`;

// ===== 03-sources/js/02-v2-artisans.js, ligne 372 =====
function telStep(){
 if(typeof rgDestroy==="function")rgDestroy();
 const R=q("#reg");
 R.innerHTML=`<div class="rgp"><button class="pfb" id="rgB">← Annuler</button><div class="lgc">
 <div class="rprog" aria-label="Étape 1 sur 3"><i class="on"></i><i></i><i></i></div>
 <h1>Votre numéro de téléphone</h1><p>Nous vous envoyons un code par SMS pour vérifier votre numéro.</p>
 <label for="rgTl">Numéro de téléphone</label>${telField(RW.telD?(RW.telCc||phoneHere().cc)+" "+RW.telD:"",RW.telCc||phoneHere().cc)}
 <small class="v2-sm">Le drapeau est celui du pays choisi à votre arrivée sur le site. Vous pouvez le changer.</small>
 <div class="rerr" id="rgE" role="alert"></div>
 <div class="v2tv"><button type="button" class="lnk" id="v2tm" hidden>Modifier le numéro</button></div>
 <div class="acts"><button class="ghost" id="v2rb">← Autre méthode</button><button class="cta" id="rgN">Recevoir le code</button></div>
 </div></div>`;
 const t=q("#rgTl"),w=q("#rgTlW"),er=m=>{q("#rgE").textContent=m};
 q("#rgB").onclick=()=>{S.rg=0;RW={};render();scrollTo(0,0)};
 q("#v2rb").onclick=()=>{RW.mode=null;RW.telV=0;render()};
 pcInit(w,()=>{const r=pcRead(w);RW.telD=r.d;RW.telCc=r.p.cc;er("")});
 t.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();go()}});
 q("#rgN").onclick=go;
 function go(){
  if(RW.telV){RW.telPw=1;render();scrollTo(0,0);return} /* numéro vérifié : au clic sur « Continuer », écran « Définissez votre mot de passe » (30/11) */
  const r=pcRead(w),ph=r.p,d=r.d;
  if(d.length!==ph.len){er(`Saisissez un numéro à ${ph.len} chiffres, sans l’indicatif.`);t.focus();return}
  RW.telD=d;RW.telCc=ph.cc;
  /* API: POST /api/auth/sms/envoyer {tel} */
  otpModal(ph.cc+" "+fmtTel(d),()=>{
   /* API: POST /api/auth/sms/verifier {tel, code} → numéro vérifié (le compte est créé à l'étape mot de passe) */
   RW.tel=ph.cc+" "+fmtTel(d);RW.via="tel";RW.email="";RW.telV=1;
   say("Numéro vérifié");setV(true);
  });
 }
 const setV=on=>{telBadge(w,on);q("#rgN").textContent=on?"Continuer":"Recevoir le code";q("#v2tm").hidden=!on;q(".v2-sm",q("#reg")).textContent=on?"Numéro vérifié. Cliquez sur « Continuer » pour passer à l’étape suivante.":"Le drapeau est celui du pays choisi à votre arrivée sur le site. Vous pouvez le changer.";er("")};
 q("#v2tm").onclick=()=>{RW.telV=0;RW.via="";RW.tel="";setV(false);t.focus()};
 if(RW.telV)setV(true);
 setTimeout(()=>t.focus(),20);
}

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

// ===== 03-sources/js/02-v2-artisans.js, ligne 179 =====
/* Connexion artisan par téléphone (depuis la page Connexion V1) — 30/11 : numéro + mot de passe
   (le mot de passe est choisi à l'inscription, après la vérification du numéro par SMS).
   « Mot de passe oublié ? » : code SMS (otpModal) puis nouveau mot de passe.
   API: POST /api/auth/connexion-tel {tel, motDePasse} → session */
function openSmsLogin(pre){
 const d=dlg("v2sms","Connexion par téléphone",`<form id="v2smsf" novalidate>
 <label class="v2-lab" for="rgTl">Numéro de téléphone</label>${telField(pre||"",defaultCC())}
 <label class="v2-lab" for="v2sms-pw">Mot de passe</label><input class="v2-in" id="v2sms-pw" type="password" autocomplete="current-password" maxlength="64">
 <p class="axn"><button type="button" class="v2-link" id="v2sms-fg">Mot de passe oublié ?</button></p><div class="axe" id="rgE" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="v2smsf" class="v2-btn">Se connecter</button>`);
 d.classList.add("v2tl");const w=q("#rgTlW",d),pw=q("#v2sms-pw",d);pcInit(w);
 if(typeof V2Form!=="undefined")V2Form.enhance(d);eyeify(d);
 const num=()=>{const r=pcRead(w);if(r.d.length!==r.p.len){telErr(d,`Le numéro doit contenir ${r.p.len} chiffres.`);q("#rgTl",d).focus();return null}return r};
 q("#v2sms-fg",d).onclick=()=>{const r=pcRead(w);d.close();openSmsForgot(r.d?r.tel:"")};
 q("#v2smsf",d).onsubmit=e=>{e.preventDefault();const r=num();if(!r)return;
  if(!pw.value){telErr(d,"Saisissez votre mot de passe.");pw.focus();return}
  /* API: POST /api/auth/connexion-tel {tel, motDePasse} → session */
  d.close();if(typeof setUser==="function")setUser(4);say("Connecté en tant qu’artisan (maquette)");
 };
 setTimeout(()=>q("#rgTl",d).focus(),30);
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 198 =====
/* Mot de passe oublié (téléphone), 30/11 : 1) numéro → « Recevoir le code » ; 2) code SMS (otpModal) ;
   3) fenêtre « Nouveau mot de passe » (mot de passe + confirmation) → connecté.
   API: POST /api/auth/sms/envoyer {tel} puis POST /api/auth/mot-de-passe/reinitialiser {tel, code, motDePasse} */
function openSmsForgot(pre){
 const d=dlg("v2smf","Mot de passe oublié",`<form id="v2smff" novalidate>
 <p class="axn">Saisissez votre numéro : vous recevrez un code par SMS pour choisir un nouveau mot de passe.</p>
 <label class="v2-lab" for="rgTl">Numéro de téléphone</label>${telField(pre||"",defaultCC())}
 <div class="axe" id="rgE" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" id="v2smf-b">Retour</button><button type="submit" form="v2smff" class="v2-btn">Recevoir le code</button>`);
 d.classList.add("v2tl");const w=q("#rgTlW",d);pcInit(w);
 q("#v2smf-b",d).onclick=()=>{const r=pcRead(w);d.close();openSmsLogin(r.d?r.tel:"")};
 q("#v2smff",d).onsubmit=e=>{e.preventDefault();const r=pcRead(w);
  if(r.d.length!==r.p.len){telErr(d,`Le numéro doit contenir ${r.p.len} chiffres.`);q("#rgTl",d).focus();return}
  /* API: POST /api/auth/sms/envoyer {tel} */
  d.close();otpModal(r.tel,()=>openSmsReset(r.tel),()=>openSmsForgot(r.tel));
 };
 setTimeout(()=>q("#rgTl",d).focus(),30);
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 213 =====
/* Mot de passe oublié (téléphone) : après le code SMS, nouveau mot de passe + confirmation → connecté */
function openSmsReset(tel){
 const d=dlg("v2smr","Nouveau mot de passe",`<form id="v2smrf" novalidate>
 <p class="axn">Numéro : <b dir="ltr">${h(tel)}</b></p>
 <label class="v2-lab" for="v2smr-pw">Mot de passe</label><input class="v2-in" id="v2smr-pw" type="password" placeholder="6 caractères minimum" autocomplete="new-password" maxlength="64">
 <label class="v2-lab" for="v2smr-pc">Confirmer le mot de passe</label><input class="v2-in" id="v2smr-pc" type="password" placeholder="Répétez le mot de passe" autocomplete="new-password" maxlength="64">
 <div class="axe" id="rgE" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="v2smrf" class="v2-btn">Enregistrer</button>`);
 d.classList.add("v2tl");if(typeof V2Form!=="undefined")V2Form.enhance(d);eyeify(d);
 const a=q("#v2smr-pw",d),b=q("#v2smr-pc",d);
 q("#v2smrf",d).onsubmit=e=>{e.preventDefault();
  if(!a.value){telErr(d,"Saisissez un mot de passe.");a.focus();return}
  if(a.value.length<6){telErr(d,"Le mot de passe doit comporter au moins 6 caractères.");a.focus();return}
  if(!b.value){telErr(d,"Confirmez votre mot de passe.");b.focus();return}
  if(a.value!==b.value){telErr(d,"Les deux mots de passe ne correspondent pas.");b.focus();return}
  /* API: POST /api/auth/mot-de-passe/reinitialiser {tel, code, motDePasse} → session */
  d.close();say("Mot de passe enregistré");if(typeof setUser==="function")setUser(4);
 };
 setTimeout(()=>a.focus(),30);
}

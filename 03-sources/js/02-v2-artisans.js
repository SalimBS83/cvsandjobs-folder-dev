/* =====================================================================
   CVs and Jobs V2 : module Artisans + optimisation des formulaires
   =====================================================================
   Ce bloc s'ajoute APRÈS le script V1 et le complète sans le réécrire.

   SOMMAIRE
     1. Données de démo (indicatifs téléphoniques, bouton Google)
     2. Utilitaires (échappement HTML, stockage, lecture vocale, icônes)
     6. Fenêtres : rappel par un conseiller, connexion par SMS
     7. Inscription artisan : 1re étape « Google / téléphone / e-mail »,
        puis les étapes de l'inscription V1 (renderReg) sans changement
     8. Inscription générale (choix du profil) : remplace le bouton « S'inscrire » V1 inactif
     9. V2Form : validation accessible + améliorations des formulaires V1
    10. Branchement sur la navigation V1 (render, menus, langue)
    11. Navigation et page Artisans (onglet NEW, recherche, bouton « À proximité »)
    12. Filtre « Ville » sur toutes les pages

   POINTS D'INTÉGRATION BACKEND (cherchez « API: » dans ce fichier)
     POST /api/auth/sms/envoyer {tel}  /  POST /api/auth/sms/verifier {tel, code}
     POST /api/auth/google (OAuth), POST /api/comptes
     POST /api/rappel {nom, tel}
   ===================================================================== */
(function(){
"use strict";

/* ---------------------------------------------------------------------
   1. DONNÉES DE DÉMO
   --------------------------------------------------------------------- */

/* Indicatifs téléphoniques (pays couverts par le site) et nombre de chiffres attendus */
const V2_PHONE=[
 {cc:"+216",c:"Tunisia",n:"Tunisie",f:"🇹🇳",len:8},
 {cc:"+20",c:"Egypt",n:"Égypte",f:"🇪🇬",len:10},
 {cc:"+966",c:"Saudi Arabia",n:"Arabie saoudite",f:"🇸🇦",len:9},
 {cc:"+971",c:"United Arab Emirates",n:"Émirats arabes unis",f:"🇦🇪",len:9},
 {cc:"+974",c:"Qatar",n:"Qatar",f:"🇶🇦",len:8},
 {cc:"+963",c:"Syria",n:"Syrie",f:"🇸🇾",len:9}
];

/* Bouton Google : même rendu que la V1 (injecté depuis renderReg V1) */
const V2_SSO=/*__SSO__*/"<button type=\"button\" class=\"sso-btn sso-google\" data-sso=\"Google\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"#4285F4\" d=\"M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17Z\"/><path fill=\"#34A853\" d=\"M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z\"/><path fill=\"#FBBC05\" d=\"M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15Z\"/><path fill=\"#EA4335\" d=\"M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z\"/></svg><span>Continuer avec Google</span></button>";

/* Tunisie : délégations par gouvernorat (localisation de l'artisan, demande du 28/11).
   Clés = gouvernorats de la V1 (filtre « Gouvernorat », CTY.Tunisie).
   API: GET /api/geo/delegations?gouvernorat=… (référentiel côté serveur) */
const DLG={
 "Ariana":["Ariana Ville","La Soukra","Raoued","Kalâat el-Andalous","Sidi Thabet","Ettadhamen","Mnihla"],
 "Béja":["Béja Nord","Béja Sud","Amdoun","Nefza","Téboursouk","Tibar","Testour","Goubellat","Medjez el-Bab"],
 "Ben Arous":["Ben Arous","Nouvelle Médina","El Mourouj","Hammam Lif","Hammam Chott","Bou Mhel el-Bassatine","Ezzahra","Radès","Mégrine","Mohamedia","Fouchana","Mornag"],
 "Bizerte":["Bizerte Nord","Bizerte Sud","Zarzouna","Menzel Jemil","Menzel Bourguiba","Tinja","Utique","Ghezala","Mateur","Joumine","Sejnane","Ras Jebel","El Alia","Ghar el-Melh"],
 "Gabès":["Gabès Médina","Gabès Ouest","Gabès Sud","Ghannouch","El Hamma","Matmata","Nouvelle Matmata","Mareth","Menzel El Habib","Métouia"],
 "Gafsa":["Gafsa Nord","Gafsa Sud","Sidi Aïch","El Ksar","Oum El Araies","Redeyef","Métlaoui","Mdhilla","El Guettar","Belkhir","Sned"],
 "Jendouba":["Jendouba","Jendouba Nord","Bou Salem","Tabarka","Aïn Draham","Fernana","Ghardimaou","Oued Meliz","Balta-Bou Aouane"],
 "Kairouan":["Kairouan Nord","Kairouan Sud","Echbika","Sbikha","Haffouz","Hajeb El Ayoun","Nasrallah","Chrarda","Bouhajla","Oueslatia","El Alâa","Aïn Djeloula","Menzel Mehiri"],
 "Kasserine":["Kasserine Nord","Kasserine Sud","Ezzouhour","Hassi El Ferid","Sbeïtla","Sbiba","Djedeliane","El Ayoun","Thala","Hidra","Foussana","Fériana","Majel Bel Abbès"],
 "Kébili":["Kébili Nord","Kébili Sud","Douz Nord","Douz Sud","Faouar","Souk Lahad"],
 "Kef":["Kef Est","Kef Ouest","Nebeur","Sakiet Sidi Youssef","Tajerouine","Kalâat Senan","Kalâat Khasba","Djerissa","El Ksour","Dahmani","Sers"],
 "Mahdia":["Mahdia","Bou Merdes","Ouled Chamekh","Chorbane","Hebira","Essouassi","El Djem","Chebba","Melloulèche","Sidi Alouane","Ksour Essef"],
 "Manouba":["Manouba","Den Den","Douar Hicher","Oued Ellil","Mornaguia","Borj El Amri","Djedeida","Tebourba","El Battan"],
 "Médenine":["Médenine Nord","Médenine Sud","Beni Khedache","Ben Gardane","Zarzis","Djerba Houmt Souk","Djerba Midoun","Djerba Ajim","Sidi Makhlouf"],
 "Monastir":["Monastir","Ouerdanine","Sahline","Zéramdine","Beni Hassen","Jemmal","Bembla","Moknine","Bekalta","Teboulba","Ksar Hellal","Ksibet el-Médiouni","Sayada-Lamta-Bou Hajar"],
 "Nabeul":["Nabeul","Dar Chaâbane El Fehri","Béni Khiar","Korba","Menzel Temime","El Mida","Kélibia","Hammam Ghezèze","El Haouaria","Takelsa","Soliman","Menzel Bouzelfa","Béni Khalled","Grombalia","Bou Argoub","Hammamet"],
 "Sfax":["Sfax Ville","Sfax Ouest","Sfax Sud","Sakiet Ezzit","Sakiet Eddaïer","Thyna","Agareb","Djebiniana","El Amra","El Hencha","Menzel Chaker","Ghraïba","Bir Ali Ben Khalifa","Skhira","Mahrès","Kerkennah"],
 "Sidi Bouzid":["Sidi Bouzid Ouest","Sidi Bouzid Est","Jilma","Cebbala Ouled Asker","Bir El Hafey","Sidi Ali Ben Aoun","Menzel Bouzaiane","Meknassy","Souk Jedid","Mezzouna","Regueb","Ouled Haffouz"],
 "Siliana":["Siliana Nord","Siliana Sud","Bou Arada","Gaâfour","El Krib","Bourouis","Makthar","Rouhia","Kesra","Bargou","El Aroussa"],
 "Sousse":["Sousse Ville","Sousse Riadh","Sousse Jawhara","Sousse Sidi Abdelhamid","Hammam Sousse","Akouda","Kalâa Kebira","Sidi Bou Ali","Hergla","Enfidha","Bouficha","Kondar","Sidi El Hani","M’saken","Kalâa Seghira","Zaouiet Ksibet Thrayet"],
 "Tataouine":["Tataouine Nord","Tataouine Sud","Smâr","Bir Lahmar","Ghomrassen","Dhehiba","Remada"],
 "Tozeur":["Tozeur","Degache","Tameghza","Nefta","Hazoua"],
 "Tunis":["Carthage","La Médina","Bab El Bhar","Bab Souika","El Omrane","El Omrane supérieur","Ettahrir","El Menzah","Cité El Khadra","Le Bardo","Séjoumi","Ezzouhour","Hraïria","Sidi Hassine","El Ouardia","El Kabaria","Sidi El Béchir","Djebel Jelloud","La Goulette","Le Kram","La Marsa"],
 "Zaghouan":["Zaghouan","Zriba","Bir Mcherga","Djebel Oust","El Fahs","Nadhour","Saouaf"]
};
/* Autres pays : quartiers par ville (villes = CTY de la V1). API: GET /api/geo/quartiers?ville=… */
const ZN={
 "Le Caire":["Nasr City","Héliopolis","Maadi","Zamalek","Garden City","Choubra","Mokattam","Nouveau Caire"],
 "Alexandrie":["Montaza","Sidi Gaber","Smouha","Miami","Agami","El Raml","Borg El Arab"],
 "Gizeh":["Dokki","Mohandessin","Haram","Agouza","Imbaba","6-Octobre","Cheikh Zayed"],
 "Louxor":["Rive Est","Rive Ouest","Karnak","El Awamia"],
 "Assouan":["Centre-ville","Éléphantine","Sahary","Kom Ombo"],
 "Port-Saïd":["El Sharq","El Arab","El Manakh","Port-Fouad","El Zohour"],
 "Mansourah":["Centre-ville","Toriel","El Gamaa","Talkha"],
 "Tanta":["Centre-ville","Sigar","El Bahr","Kafr Essam"],
 "Charm el-Cheikh":["Naama Bay","Hadaba","Nabq","Sharks Bay","Old Market"],
 "Hurghada":["El Dahar","Sakkala","El Kawther","El Mamsha","Sahl Hasheesh"],
 "Riyad":["Olaya","Al Malaz","Al Sulimaniyah","Al Nakheel","Al Yasmin","Al Muruj","Al Aziziyah","Diriyah"],
 "Djeddah":["Al Balad","Al Rawdah","Al Hamra","Al Safa","Al Shati","Obhur","Al Salamah"],
 "La Mecque":["Al Aziziyah","Al Awali","Al Shawqiyah","Al Zahir","Al Naseem"],
 "Médine":["Quba","Al Aziziyah","Al Khalidiyah","Al Uyun","Sultanah"],
 "Dammam":["Al Faisaliyah","Al Shati","Al Fursan","Al Nuzha","Al Jalawiyah"],
 "Khobar":["Al Aqrabiyah","Al Thuqbah","Al Rakah","Al Ulaya","Corniche"],
 "Tabouk":["Al Muruj","Al Faisaliyah","Al Rawdah","Al Sulaimaniyah"],
 "Abha":["Al Manhal","Al Khalidiyah","Al Mansak","Al Muwazafin"],
 "Dubaï":["Deira","Bur Dubaï","Jumeirah","Al Barsha","Dubai Marina","Business Bay","Al Quoz","Mirdif"],
 "Abou Dabi":["Al Khalidiyah","Al Mushrif","Khalifa City","Al Reem","Musaffah","Al Bateen"],
 "Charjah":["Al Majaz","Al Nahda","Al Qasimia","Muwaileh","Al Khan"],
 "Ajman":["Al Nuaimiya","Al Rashidiya","Al Jurf","Al Rawda"],
 "Ras el-Khaïmah":["Al Nakheel","Al Dhait","Al Hamra","Khuzam"],
 "Fujairah":["Centre-ville","Dibba","Al Faseel","Mirbah"],
 "Al Ain":["Al Jimi","Al Muwaiji","Al Hili","Al Towayya","Zakher"],
 "Doha":["West Bay","Al Sadd","Msheireb","Al Dafna","The Pearl","Al Waab","Bin Mahmoud","Najma"],
 "Al Rayyan":["Muaither","Al Gharafa","Education City","Abu Hamour","Ain Khaled"],
 "Al Wakrah":["Centre-ville","Al Wukair","Mesaieed","Barwa City"],
 "Al Khor":["Centre-ville","Al Thakhira","Simaisma"],
 "Umm Salal":["Umm Salal Mohammed","Umm Salal Ali","Al Kharaitiyat"],
 "Damas":["Mezzeh","Abou Roummaneh","Al Malki","Bab Touma","Kafr Sousseh","Al Midan","Rukn al-Din","Jaramana"],
 "Alep":["Al Aziziyah","Al Jamiliyah","Al Furqan","Al Shahba","Al Hamdaniyah","Bab al-Faraj"],
 "Homs":["Al Hamidiyah","Al Inshaat","Al Waer","Bab Amr","Al Khalidiyah"],
 "Lattaquié":["Al Ziraa","Al Tabiyat","Cheikh Daher","Raml al-Janoubi"],
 "Hama":["Al Hader","Al Murabit","Al Sabouniyah","Bab Qibli"],
 "Tartous":["Centre-ville","Corniche","Al Hamra","Banias"]
};
/* Libellés des 2 niveaux selon le pays : Tunisie = Gouvernorat / Délégation, autres = Ville / Quartier */
const lvOf=pays=>pays==="Tunisie"?["Gouvernorat","Délégation"]:["Ville","Quartier"];
const dlL=k=>DLG[k]||ZN[k]||[];
/* délégation / quartier enregistré → entrée de la liste (« Djerba » → « Djerba Houmt Souk ») */
const dlFind=(g,d)=>{const l=dlL(g);d=(d||"").trim();return l.find(x=>x===d)||(d.length>2&&l.find(x=>x.startsWith(d)))||""};
const dlOpts=(g,v,ph)=>`<option value="">${ph}</option>`+dlL(g).map(x=>`<option${x===v?" selected":""}>${h(x)}</option>`).join("");

/* ---------------------------------------------------------------------
   2. UTILITAIRES
   --------------------------------------------------------------------- */
const q=(s,r=document)=>r.querySelector(s);
const qa=(s,r=document)=>[...r.querySelectorAll(s)];
const h=t=>String(t??"").replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"}[c]));
const say=m=>{if(typeof toast==="function")toast(m)};
const phoneOf=cc=>V2_PHONE.find(p=>p.cc===cc)||V2_PHONE[0];
/* Format lisible : 8 chiffres → 2-3-3, 9 → 2-3-4, 10 → 2-4-4 */
function fmtTel(d){d=String(d).replace(/\D/g,"");const g=d.length<=8?[2,3,3]:d.length===9?[2,3,4]:[2,4,4];let o=[],i=0;for(const n of g){if(i>=d.length)break;o.push(d.slice(i,i+n));i+=n}if(i<d.length)o.push(d.slice(i));return o.join(" ")}
/* sessionStorage protégé : la page fonctionne même si le stockage est bloqué */
const store={get(k){try{return JSON.parse(sessionStorage.getItem(k)||"null")}catch(_){return null}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(_){}},del(k){try{sessionStorage.removeItem(k)}catch(_){}}};
/* Lecture à voix haute (aide pour les artisans qui lisent difficilement) */
const canSpeak="speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
function speak(t){if(!canSpeak)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="fr-FR";u.rate=.95;speechSynthesis.speak(u)}catch(_){}}
const ICO={
 /* Repère + ondes (bouton « À proximité ») : les ondes sont animées en CSS */
 near:'<svg class="v2-pin" width="26" height="26" viewBox="0 0 32 32" aria-hidden="true"><ellipse class="v2-r2" cx="16" cy="26" rx="14" ry="4.2" fill="none" stroke="currentColor" stroke-width="2"/><ellipse class="v2-r1" cx="16" cy="26" rx="7.5" ry="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path class="v2-pd" fill="currentColor" fill-rule="evenodd" d="M16 2a8.5 8.5 0 0 0-8.5 8.5c0 6.2 8.5 15.5 8.5 15.5s8.5-9.3 8.5-15.5A8.5 8.5 0 0 0 16 2zm0 5.2a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6z"/></svg>',
 gps:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="8"/></svg>',
 tel:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
 wa:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.9A8 8 0 1 1 21 12z"/></svg>',
 spk:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'
};

/* Pays courant (choisi à l'arrivée sur le site), au format V1 */
const paysHere=()=>CFR[S.country]||"Tunisie";

/* ---------------------------------------------------------------------
   6. FENÊTRES (<dialog> natif)
   --------------------------------------------------------------------- */
function dlg(id,title,body,foot,wide){
 let d=q("#"+id);
 if(!d){d=document.createElement("dialog");d.id=id;d.className="v2-dlg"+(wide?" wide":"");d.setAttribute("aria-labelledby",id+"-t");document.body.appendChild(d);
  d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-v2close]"))d.close()}); /* clic sur le fond = fermer */
 }
 d.innerHTML=`<div class="v2-dh"><h2 id="${id}-t">${title}</h2><button type="button" class="v2-x" data-v2close aria-label="Fermer">×</button></div><div class="v2-db">${body}</div>${foot?`<div class="v2-df">${foot}</div>`:""}`;
 if(!d.open)d.showModal();
 return d;
}
/* Fenêtres « téléphone » (29/11) : même modèle épuré que « Modifier mon numéro » :
   fenêtre étroite (400 px), texte d'une ligne, champ V1 indicatif + drapeau (telField / pcInit).
   Les drapeaux sont les images SVG intégrées au fichier (fenêtre « Choisir le pays »), pas des emojis
   (absents sur Windows) ni des images distantes. */
const telErr=(d,m)=>{const x=q("#rgE",d);x.textContent=m;x.classList.remove("shk");void x.offsetWidth;x.classList.add("shk")};
/* Rappel par un conseiller : pour les artisans qui préfèrent qu'on les inscrive par téléphone */
function openCallback(){
 const d=dlg("v2cb","Être rappelé",`<form id="v2cbf" novalidate>
 <p class="axn v2tl-i">Un conseiller vous appelle et crée votre profil avec vous. C’est gratuit.</p>
 <label class="v2-lab" for="v2cb-n">Votre prénom</label><input id="v2cb-n" class="v2-in" autocomplete="given-name" maxlength="40">
 <label class="v2-lab" for="rgTl">Votre numéro</label>${telField("",defaultCC())}<div class="axe" id="rgE" role="alert"></div></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="v2cbf" class="v2-btn">Me rappeler</button>`);
 d.classList.add("v2tl");const w=q("#rgTlW",d);pcInit(w);
 q("#v2cbf",d).onsubmit=e=>{e.preventDefault();const r=pcRead(w),n=q("#v2cb-n",d);
  if(n.value.trim().length<2)return telErr(d,"Indiquez votre prénom."),n.focus();
  if(r.d.length!==r.p.len)return telErr(d,`Le numéro doit contenir ${r.p.len} chiffres.`),q("#rgTl",d).focus();
  /* API: POST /api/rappel {prenom, tel} */d.close();say("Merci ! Un conseiller vous rappelle sous 24 h (maquette).")};
 setTimeout(()=>q("#v2cb-n",d).focus(),30);
}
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
function defaultCC(){const c=(typeof S!=="undefined"&&S.country)||"Tunisia";return (V2_PHONE.find(p=>p.c===c)||V2_PHONE[0]).cc}
const ccOptions=cc=>V2_PHONE.map(p=>`<option value="${p.cc}"${p.cc===cc?" selected":""}>${p.f} ${p.cc}</option>`).join("");
/* Saisie du téléphone : chiffres uniquement, espaces ajoutés automatiquement */
function telMask(e){const i=e.target,d=i.value.replace(/\D/g,"").slice(0,12);i.value=fmtTel(d)}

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
/* Indicatif du pays courant (S.country est fixé dans la fenêtre d'accueil V1) */
const phoneHere=()=>V2_PHONE.find(p=>p.c===S.country)||V2_PHONE[0];
const TEL_BTN=`<button type="button" class="sso-btn sso-tel" data-v2tel>${ICO.tel}<span>Continuer avec le téléphone</span></button>`;

if(typeof renderReg==="function"){
 const _renderReg=renderReg;
 renderReg=function(){
  if(S.rg===1&&RW.mode==="tel"){RW.telPw?telPwStep():telStep();return}
  if(S.rg===2)RW.notifActivation=false; /* pas de bandeau bleu « Activez votre compte » à l'étape 2 (demande du 28/11) */
  _renderReg();
  if(S.rg===2)dlStep();
  if(S.rg===3){dlStep3();tel3();name3()}
  /* Étape 1 V1 : ajoute le choix « téléphone » sous Google */
  if(S.rg===1&&!RW.stepPw){
   const R=q("#reg"),fb=q(".sso-google",R);
   if(fb&&!q("[data-v2tel]",R))fb.insertAdjacentHTML("afterend",TEL_BTN);
   const b=q("[data-v2tel]",R);if(b)b.onclick=()=>{RW.mode="tel";render()};
  }
  /* Étape 1 V1, écran « Définissez votre mot de passe » : identique aux autres profils (jauge de robustesse + Afficher/Masquer) */
  if(S.rg===1&&RW.stepPw){
   const R=q("#reg"),pw=q("#rgPw",R);
   if(pw&&!q("#rgPwm",R)){
    pw.insertAdjacentHTML("afterend",'<div class="meter" aria-hidden="true"><i id="rgPwm" style="width:0"></i></div><small class="v2-sm" id="rgPwt">Plus il est long et varié, plus il est sûr.</small>');
    const sc=()=>{const s=pwScore(pw.value),m=q("#rgPwm",R);m.style.width=(pw.value?Math.max(s,1):0)*25+"%";m.style.background=["#c0392b","#c0392b","#e0a800","#3a9a5d","#14603a"][s];q("#rgPwt",R).textContent=pw.value?["Très faible","Faible","Moyen","Bon","Excellent"][s]:"Plus il est long et varié, plus il est sûr."};
    pw.addEventListener("input",sc);sc();
    V2Form.enhance(R);eyeify(R);
   }
  }
  if(S.rg===4)vlFor=null; /* nouvel artisan : sa ville rejoint le filtre « Ville » */
 };
}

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
/* Étape 3 : à la création, le profil est enregistré « Délégation, Gouvernorat » (ou « Quartier, Ville »). API: POST /api/comptes {…, gouvernorat, delegation} */
function dlStep3(){
 const N=q("#rgN",q("#reg"));if(!N)return;const go=N.onclick;
 N.onclick=e=>{const v=RW.deleg&&RW.ville?RW.ville+", "+RW.deleg:"",n0=NID;if(go)go.call(N,e);
  if(v&&NID!==n0){const p=P.find(x=>x.id===NID&&x.t==="a");if(p){p.v=v;render()}}};
}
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

/* Écran « Votre numéro de téléphone » (étape 1, méthode téléphone) */
/* Badge vert « Vérifié » DANS le champ numéro + champ grisé (28/11) */
const telBadge=(w,on)=>{let b=w.querySelector(".v2vb");
 if(on&&!b){b=document.createElement("span");b.className="v2vb";b.innerHTML=AXI.chk+"Vérifié";w.appendChild(b)}
 if(!on&&b)b.remove();
 w.classList.toggle("v2tok",!!on);const i=w.querySelector("input"),c=w.querySelector(".pcb");i.readOnly=!!on;if(c)c.disabled=!!on};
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
/* Petite fenêtre centrée « code SMS » : 4 cases, validation automatique au 4e chiffre,
   collage / remplissage automatique du SMS accepté, renvoi possible après 30 s. */
function otpModal(tel,onOk,onBack){
 let tm=null,left=30;
 let d=q("#v2otp");
 if(!d){d=document.createElement("dialog");d.id="v2otp";d.className="v2-dlg";d.setAttribute("aria-labelledby","v2otp-t");document.body.appendChild(d);
  d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-v2close]"))d.close()}); /* clic sur le fond = fermer */
 }
 {const f=q("#frame");d.dataset.sz=f&&f.classList.contains("m")?"m":f&&f.classList.contains("t")?"t":"d"} /* suit l'écran simulé (Web / Tablette / Mobile) */
 d.innerHTML=`<button type="button" class="v2-x otpx" data-v2close aria-label="Fermer">×</button>
 <h2 id="v2otp-t">Entrez le code reçu</h2>
 <p class="otpd">Code à 4 chiffres envoyé par SMS au <b dir="ltr">${h(tel)}</b>. <button type="button" class="v2-link" id="v2o-ch">Modifier</button></p>
 <div class="otpb" role="group" aria-label="Code à 4 chiffres">${[0,1,2,3].map(i=>`<input class="otpi" inputmode="numeric" pattern="[0-9]*" autocomplete="${i?"off":"one-time-code"}" dir="ltr" aria-label="Chiffre ${i+1} sur 4" aria-describedby="v2oe">`).join("")}</div>
 <div class="otpe" id="v2oe" role="alert" hidden></div>
 <p class="otpr" id="v2o-r" aria-live="polite"></p>
 <p class="otpdemo">Démo : le code est <b>1234</b></p>`;
 if(!d.open)d.showModal();
 const bx=[...d.querySelectorAll(".otpi")],val=()=>bx.map(b=>b.value).join("");
 const er=m=>{const e=q("#v2oe",d);e.textContent=m;e.hidden=!m;bx.forEach(b=>b.classList.toggle("bad",!!m))};
 const stop=()=>clearInterval(tm);
 const tick=()=>{const r=q("#v2o-r",d);
  if(left>0){r.innerHTML=`Renvoyer le code dans <b>0:${String(left).padStart(2,"0")}</b>`;return}
  r.innerHTML=`Code non reçu ? <button type="button" class="v2-link" id="v2o-rs">Renvoyer le code</button>`;
  q("#v2o-rs",d).onclick=()=>{/* API: POST /api/auth/sms/envoyer {tel} */say("Nouveau code envoyé (maquette : 1234)");bx.forEach(b=>b.value="");er("");left=30;start();tick();bx[0].focus()};
 };
 const start=()=>{stop();tm=setInterval(()=>{left--;tick();if(left<=0)stop()},1000)};
 const go=()=>{
  const v=val();
  if(v.length!==4){er("Saisissez les 4 chiffres reçus par SMS.");(bx.find(b=>!b.value)||bx[0]).focus();return}
  if(v!=="1234"){er("Code incorrect. Vérifiez le SMS reçu.");bx.forEach(b=>b.value="");bx[0].focus();return}
  stop();d.close();onOk();
 };
 bx.forEach((b,i)=>{
  b.addEventListener("focus",()=>b.select());
  b.addEventListener("input",()=>{
   const dg=b.value.replace(/\D/g,"");
   if(!dg){b.value="";return}
   /* plusieurs chiffres d'un coup (collage ou code lu dans le SMS) : répartis dans les cases */
   dg.slice(0,4-i).split("").forEach((c,k)=>{bx[i+k].value=c});
   er("");
   bx[Math.min(i+dg.length,3)].focus();
   if(val().length===4)go();
  });
  b.addEventListener("keydown",e=>{
   if(e.key==="Backspace"&&!b.value&&i>0){e.preventDefault();bx[i-1].value="";bx[i-1].focus()}
   else if(e.key==="ArrowLeft"&&i>0){e.preventDefault();bx[i-1].focus()}
   else if(e.key==="ArrowRight"&&i<3){e.preventDefault();bx[i+1].focus()}
   else if(e.key==="Enter"){e.preventDefault();go()}
  });
 });
 d.addEventListener("close",stop,{once:true});
 q("#v2o-ch",d).onclick=()=>{d.close();if(onBack)return onBack();const t=q("#rgTl");if(t)t.focus()};
 tick();start();
 setTimeout(()=>bx[0].focus(),30);
}

/* ---------------------------------------------------------------------
   8. INSCRIPTION GÉNÉRALE (bouton « S'inscrire » / « Créer un compte »)
   --------------------------------------------------------------------- */
const WHO=[{k:"c",e:"🎓",l:"Je cherche un emploi",t:"Je suis un candidat",d:"Trouvez des opportunités d’emploi et échangez avec les entreprises.",b:"Continuer en tant que candidat",u:1},{k:"f",e:"💼",l:"Je suis freelance",t:"Je suis freelance",d:"Présentez vos compétences et échangez avec vos clients.",b:"Continuer en tant que freelance",u:3},{k:"e",e:"🏢",l:"Je recrute",t:"Je suis une entreprise",d:"Publiez vos offres d’emploi et trouvez les bons talents.",b:"Continuer en tant qu’entreprise",u:2},{k:"a",e:"🛠️",l:"Je suis artisan",t:"Je suis artisan",d:"Inscrivez-vous par téléphone et recevez des demandes de clients.",b:"Continuer en tant qu’artisan",u:4,n:1}];
/* Icônes : trait sombre ; le remplissage jaune (.ac) n'apparaît qu'au survol, et en permanence sur la carte Artisan */
const WL_I={
 c:'<path class="ac" d="M24 7c-5 0-8.5 4-8.5 9.5 0 3.7 1.7 6.7 4.2 8.2C13.8 26.4 9.5 30.3 9.5 35v5h29v-5c0-4.7-4.3-8.6-10.2-10.3 2.5-1.5 4.2-4.5 4.2-8.2C32.5 11 29 7 24 7z"/>',
 f:'<rect class="ac" x="10" y="12" width="28" height="19" rx="2.5"/><path d="M6 37h36" stroke-width="3"/>',
 e:'<rect class="ac" x="11" y="8" width="26" height="31" rx="2"/><path d="M16 14h3M22.5 14h3M29 14h3M16 20h3M22.5 20h3M29 20h3M16 26h3M22.5 26h3M29 26h3" stroke-width="2.4"/><path d="M21 39v-6h6v6"/><path d="M6 39h36" stroke-width="2.4"/>',
 a:'<g transform="rotate(45 24 24)"><rect class="ac" x="21.5" y="17" width="5" height="25" rx="2.5"/><path class="ac" d="M17.5 5h4.5v6a2 2 0 0 0 4 0V5h4.5v7a6.5 6.5 0 0 1-13 0z"/></g><g transform="rotate(-45 24 24)"><rect class="ac" x="21.5" y="14" width="5" height="28" rx="2.5"/><rect class="ac" x="14" y="7" width="20" height="9" rx="2"/></g>'};
const wlIco=k=>`<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${WL_I[k]}</svg>`;
let SG={who:""};
/* Inscription Candidat / Freelance / Entreprise : même parcours et même style que l'inscription artisan (V1 #reg),
   sans téléphone ni SMS.
     Étape 1 : Google → étape 2 directement ; ou e-mail → « Définissez votre mot de passe » (mot de passe + confirmation) → étape 2
     Étape 2 : Prénom, Nom, (Entreprise), Pays, conditions → « Créer mon compte »
     Fin     : compte créé (e-mail : rappel du lien d'activation, compte « Non activé » jusqu'au clic)
   API: POST /api/auth/google {role} (OAuth) ; POST /api/comptes {role, email, motdepasse, prenom, nom, entreprise, pays} → st:"inact" + e-mail d'activation */
const SGT={
 c:{t:"Créez votre compte candidat",p:"Gratuit. Créez votre CV et postulez aux offres en un clic.",i:"Vos informations",ip:"Elles apparaissent sur votre CV.",ok:"Créez maintenant votre CV pour être visible des recruteurs.",go:"Créer mon CV"},
 f:{t:"Créez votre compte freelance",p:"Gratuit. Présentez vos services et trouvez des missions.",i:"Vos informations",ip:"Elles apparaissent sur votre profil freelance.",ok:"Complétez votre profil pour recevoir vos premières missions.",go:"Compléter mon profil"},
 e:{t:"Créez votre compte entreprise",p:"Gratuit. Publiez vos offres et trouvez les bons talents.",i:"Votre entreprise",ip:"Ces informations apparaissent sur vos offres.",ok:"Publiez votre première offre et recevez des candidatures.",go:"Publier une offre"}
};
let SR={};
const signBar=n=>`<div class="rprog" aria-label="Étape ${n} sur 2">${[1,2].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</div>`;
function signRender(){
 const R=q("#v2sign");
 R.classList.toggle("v2-wel",!SG.who);R.classList.toggle("v2-rg",!!SG.who);
 if(!SG.who){
  SR={};
  R.innerHTML=`<section class="wl" aria-labelledby="v2s-h"><h1 tabindex="-1" id="v2s-h" class="wl-h">Bienvenue sur CVs and Jobs</h1><p class="wl-sub">Choisissez comment vous souhaitez utiliser la plateforme</p>
  <div class="wl-g">${WHO.map(w=>`<article class="wl-c${w.n?" wl-new":""}">${w.n?`<span class="wl-tag">NEW</span><i class="wl-shine" aria-hidden="true"></i>`:""}<div class="wl-ic">${wlIco(w.k)}</div><h2>${w.t}</h2><p>${w.d}</p><button type="button" class="wl-b" data-who="${w.k}">${w.b}</button></article>`).join("")}</div>
  <p class="wl-foot">Déjà inscrit ? <button type="button" class="v2-link" data-m="login">Se connecter</button></p><button type="button" class="wl-later" id="v2s-x">Peut-être plus tard</button></section>`;
 }else{
  const w=WHO.find(x=>x.k===SG.who),T=SGT[SG.who],ent=SG.who==="e",st=SR.st||1;
  const E='<div class="rerr" id="rgE" role="alert"></div>';
  let b="";
  if(st===1&&!SR.stepPw){
   b=signBar(1)+`<h1 tabindex="-1" id="v2s-h">${T.t}</h1><p>${T.p}</p>${V2_SSO}<div class="or">ou avec votre e-mail</div>
   <label for="v2s-e">${ent?"E-mail professionnel":"Adresse e-mail"}</label><input id="v2s-e" type="email" inputmode="email" autocomplete="email" maxlength="120" placeholder="vous@exemple.com" value="${h(SR.email||"")}">${E}
   <div class="acts"><span></span><button class="cta" id="rgN">Continuer</button></div>
   <p class="sm v2-sgl">Déjà inscrit ? <button type="button" class="v2-link" data-m="login">Se connecter</button></p>`;
  }else if(st===1){
   b=signBar(1)+`<h1 tabindex="-1" id="v2s-h">Définissez votre mot de passe</h1><p>Pour sécuriser votre compte <b>${h(SR.email)}</b>.</p>
   <label for="v2s-pw">Mot de passe</label><input id="v2s-pw" type="password" placeholder="6 caractères minimum" autocomplete="new-password" maxlength="64">
   <div class="meter" aria-hidden="true"><i id="v2s-pwm" style="width:0"></i></div><small class="v2-sm" id="v2s-pwt">Plus il est long et varié, plus il est sûr.</small>
   <label for="v2s-pwc">Confirmer le mot de passe</label><input id="v2s-pwc" type="password" placeholder="Répétez le mot de passe" autocomplete="new-password" maxlength="64">${E}
   <div class="acts"><button class="ghost" id="v2s-be">← Modifier l’e-mail</button><button class="cta" id="rgN">Enregistrer</button></div>`;
  }else if(st===2){
   SR.pays=SR.pays||paysHere();
   const top=SR.via==="Google"?`<div class="v2-gok" role="status">${V2_GI}<span>Compte Google connecté</span></div>`
    :""; /* e-mail : pas de bandeau à l'étape 2 (demande du 28/11) ; le rappel d'activation reste sur l'écran final */
   b=signBar(2)+top+`<h1 tabindex="-1" id="v2s-h">${T.i}</h1><p>${T.ip}</p>
   ${ent?`<label for="v2s-co">Nom de l’entreprise</label><input id="v2s-co" autocomplete="organization" maxlength="80" value="${h(SR.co||"")}">`:""}
   <div class="rrow"><div><label for="v2s-p">Prénom</label><input id="v2s-p" autocomplete="given-name" maxlength="40" value="${h(SR.prenom||"")}"></div><div><label for="v2s-n">Nom</label><input id="v2s-n" autocomplete="family-name" maxlength="40" value="${h(SR.nom||"")}"></div></div>
   <label for="v2s-pa">Pays</label><select id="v2s-pa" autocomplete="country-name">${opt(SIX_COUNTRIES,SR.pays)}</select>
   <label class="v2-cgu"><input type="checkbox" id="v2s-ok"${SR.okc?" checked":""}><span>J’accepte les <a href="#" data-noop="1">conditions d’utilisation</a> et la <a href="#" data-noop="1">politique de confidentialité</a>.</span></label>${E}
   <div class="acts"><button class="ghost" id="v2s-b2">Retour</button><button class="cta" id="rgN">Créer mon compte</button></div>`;
  }else{
   b=`<div class="okc">✓</div><h1 tabindex="-1" id="v2s-h" style="text-align:center">Bienvenue ${h(SR.prenom||"")} !</h1><p style="text-align:center">Votre compte ${w.t.replace(/^Je suis (un |une )?/,"").toLowerCase()} est créé. ${T.ok}</p>
   ${SR.via==="Google"?"":`<p class="v2-sm" style="text-align:center">Pensez à activer votre compte avec le lien envoyé à <b>${h(SR.email)}</b>.</p>`}
   <button class="cta" id="rgN">${T.go}</button>`;
  }
  R.innerHTML=`<div class="rgp v2-sg"><button class="pfb" id="v2s-b">← ${st===3?"Retour au site":"Changer de profil"}</button><div class="lgc">${b}</div></div>`;
  const g=s=>q(s,R),er=m=>{const e=g("#rgE");if(e)e.textContent=m};
  const go=n=>{SR.st=n;signRender();scrollTo(0,0)};
  const enter=(els,f)=>els.forEach(i=>i&&i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();f()}}));
  g("#v2s-b").onclick=()=>{if(st===3){signDone(w);return}SG.who="";signRender()};
  qa("[data-sso]",R).forEach(x=>x.onclick=()=>{/* API: POST /api/auth/google {role} (OAuth) → compte activé tout de suite */SR.via="Google";SR.email="";SR.stepPw=false;say("Connecté avec Google (maquette)");go(2)});
  if(st===1&&!SR.stepPw){
   const f=()=>{const em=g("#v2s-e").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){er("Saisissez une adresse e-mail valide.");g("#v2s-e").focus();return}SR.email=em;SR.via="";SR.stepPw=true;signRender()};
   g("#rgN").onclick=f;enter([g("#v2s-e")],f);
  }else if(st===1){
   const pw=g("#v2s-pw"),pc=g("#v2s-pwc");
   pw.addEventListener("input",()=>{const s=pwScore(pw.value),m=g("#v2s-pwm");m.style.width=(pw.value?Math.max(s,1):0)*25+"%";m.style.background=["#c0392b","#c0392b","#e0a800","#3a9a5d","#14603a"][s];g("#v2s-pwt").textContent=pw.value?["Très faible","Faible","Moyen","Bon","Excellent"][s]:"Plus il est long et varié, plus il est sûr.";er("")});
   pc.addEventListener("input",()=>er(""));
   const f=()=>{
    if(!pw.value){er("Saisissez un mot de passe.");pw.focus();return}
    if(pw.value.length<6){er("Le mot de passe doit comporter au moins 6 caractères.");pw.focus();return}
    if(!pc.value){er("Confirmez votre mot de passe.");pc.focus();return}
    if(pw.value!==pc.value){er("Les deux mots de passe ne correspondent pas.");pc.focus();return}
    /* API: POST /api/comptes {role, email, motdepasse} → compte « Non activé » + e-mail d'activation */
    say("E-mail d’activation envoyé à "+SR.email);go(2);
   };
   g("#rgN").onclick=f;enter([pw,pc],f);
   g("#v2s-be").onclick=()=>{SR.stepPw=false;signRender()};
   V2Form.enhance(R);eyeify(R);
  }else if(st===2){
   const keep=()=>{SR.prenom=g("#v2s-p").value.trim();SR.nom=g("#v2s-n").value.trim();SR.pays=g("#v2s-pa").value;SR.okc=g("#v2s-ok").checked;if(ent)SR.co=g("#v2s-co").value.trim()};
   const nm=/^[\p{L}][\p{L}\s'’-]*$/u;
   const f=()=>{keep();
    if(ent&&SR.co.length<2){er("Saisissez le nom de votre entreprise.");g("#v2s-co").focus();return}
    if(!SR.prenom||!nm.test(SR.prenom)){er("Saisissez votre prénom (lettres uniquement).");g("#v2s-p").focus();return}
    if(!SR.nom||!nm.test(SR.nom)){er("Saisissez votre nom (lettres uniquement).");g("#v2s-n").focus();return}
    if(!SR.okc){er("Merci d’accepter les conditions d’utilisation pour continuer.");g("#v2s-ok").focus();return}
    /* API: PUT /api/comptes/moi {prenom, nom, entreprise, pays} */
    go(3);
   };
   g("#rgN").onclick=f;enter(qa("input:not([type=checkbox])",R),f);
   qa("input,select",R).forEach(i=>i.addEventListener("input",()=>er("")));
   g("#v2s-b2").onclick=()=>{keep();SR.st=1;signRender()};
  }else{
   g("#rgN").onclick=()=>signDone(w);
  }
 }
 const x=q("#v2s-x");if(x)x.onclick=v2Close;
 qa("[data-who]",R).forEach(b=>b.onclick=()=>{if(b.dataset.who==="a"){openArtReg();return}SG.who=b.dataset.who;SR={};signRender();scrollTo(0,0)});
 setTimeout(()=>{const t=q("#v2s-h");if(t)t.focus()},20);
}
const V2_GI=(V2_SSO.match(/<svg[\s\S]*?<\/svg>/)||[""])[0];
function signDone(w){const g=SR.via==="Google";SG.who="";SR={};V2.view=null;q("#v2sign").classList.remove("v2-rg");if(typeof setUser==="function")setUser(w.u);scrollTo(0,0);say(g?"Bienvenue ! Compte créé avec Google (maquette)":"Bienvenue ! Pensez à activer votre compte depuis votre e-mail (maquette)")}
/* Inscription : « Afficher / Masquer » remplacés par une icône œil / œil barré (comme le formulaire d'origine) */
const EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.9 8.3 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m3 3 18 18"/></svg>';
function eyeify(root){
 qa(".v2-pwb",root).forEach(b=>{
  if(b.dataset.eye)return;b.dataset.eye="1";b.classList.add("v2-eye");
  const i=b.parentNode.querySelector("input"),set=()=>{const s=i.type==="text";b.innerHTML=s?EYE_OFF:EYE;b.setAttribute("aria-label",(s?"Masquer":"Afficher")+" le mot de passe");b.setAttribute("aria-pressed",s);b.title=s?"Masquer":"Afficher"};
  b.onclick=()=>{i.type=i.type==="password"?"text":"password";set();i.focus()};set();
 });
}
const pwScore=v=>(v.length>=8)+(/[a-z]/i.test(v)&&/\d/.test(v))+(/[A-Z]/.test(v)&&/[a-z]/.test(v))+(/[^a-z0-9]/i.test(v)||v.length>=12);

/* ---------------------------------------------------------------------
   9. V2Form : validation accessible, réutilisable
   - Règles déclarées dans data-v2rules="required|min:10|email|tel:#idIndicatif|pw|name|code|checked"
   - Message d'erreur sous le champ (aria-describedby + aria-invalid)
   - Validation à la sortie du champ, puis en direct tant qu'il est en erreur
   - À l'envoi : focus sur le premier champ en erreur
   --------------------------------------------------------------------- */
const V2Form={
 msg:{required:"Ce champ est obligatoire.",min:n=>`Écrivez au moins ${n} caractères.`,email:"Adresse e-mail invalide (exemple : nom@domaine.com).",pw:"8 caractères minimum, avec au moins une lettre et un chiffre.",name:"Utilisez seulement des lettres.",code:"Le code contient 4 chiffres.",checked:"Merci de cocher cette case pour continuer.",tel:n=>`Le numéro doit contenir ${n} chiffres.`},
 check(el){
  const rules=(el.dataset.v2rules||"").split("|").filter(Boolean),v=el.type==="checkbox"?el.checked:String(el.value||"").trim();
  for(const r of rules){const [k,arg]=r.split(":");
   if(k==="required"&&!v)return this.msg.required;
   if(k==="checked"&&!el.checked)return this.msg.checked;
   if(!v)continue;
   if(k==="min"&&v.length<+arg)return this.msg.min(arg);
   if(k==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return this.msg.email;
   if(k==="pw"&&(v.length<8||!/[a-z]/i.test(v)||!/\d/.test(v)))return this.msg.pw;
   if(k==="name"&&!/^[\p{L}][\p{L}\s'’-]{0,}$/u.test(v))return this.msg.name;
   if(k==="code"&&!/^\d{4}$/.test(v))return this.msg.code;
   if(k==="tel"){const sel=arg&&document.querySelector(arg),len=phoneOf(sel?sel.value:"+216").len;if(v.replace(/\D/g,"").length!==len)return this.msg.tel(len)}
  }
  return "";
 },
 errEl(el){
  const id=(el.id||("v2f"+Math.random().toString(36).slice(2,8)))+"-err";if(!el.id)el.id=id.slice(0,-4);
  let e=document.getElementById(id);
  if(!e){e=document.createElement("div");e.className="v2-err";e.id=id;e.setAttribute("aria-live","polite");
   const anchor=el.closest(".v2-tel,.v2-pw,.v2-check")||el;anchor.after(e);
   const db=(el.getAttribute("aria-describedby")||"").split(" ").filter(Boolean);if(!db.includes(id)){db.push(id);el.setAttribute("aria-describedby",db.join(" "))}}
  return e;
 },
 setError(el,m){this.errEl(el).textContent=m;if(m)el.setAttribute("aria-invalid","true");else el.removeAttribute("aria-invalid")},
 validate(el){const m=this.check(el);this.setError(el,m);return !m},
 validateAll(form){let first=null;qa("[data-v2rules]",form).forEach(el=>{if(el.closest("[hidden]"))return;if(!this.validate(el)&&!first)first=el});if(first)first.focus();return !first},
 live(form){
  form.addEventListener("focusout",e=>{const el=e.target;if(el.matches&&el.matches("[data-v2rules]")&&(el.value||el.type==="checkbox"))this.validate(el)});
  form.addEventListener("input",e=>{const el=e.target;if(el.getAttribute&&el.getAttribute("aria-invalid")==="true")this.validate(el)});
  form.addEventListener("change",e=>{const el=e.target;if(el.type==="checkbox"&&el.matches("[data-v2rules]"))this.validate(el);if(el.tagName==="SELECT"){const t=form.querySelector(`[data-v2rules*="tel:#${el.id}"]`);if(t&&t.value)this.validate(t)}});
 },
 bind(form,onValid){this.live(form);this.enhance(form);form.addEventListener("submit",e=>{e.preventDefault();if(this.validateAll(form))onValid()})},
 /* Ajoute « Afficher / Masquer » à chaque champ mot de passe (V1 et V2) */
 enhance(root){
  qa('input[type="password"]:not([data-v2pw])',root).forEach(i=>{
   i.dataset.v2pw="1";const w=document.createElement("span");w.className="v2-pw";i.before(w);w.appendChild(i);
   const b=document.createElement("button");b.type="button";b.className="v2-pwb";b.textContent="Afficher";b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Afficher le mot de passe");
   b.onclick=()=>{const s=i.type==="password";i.type=s?"text":"password";b.textContent=s?"Masquer":"Afficher";b.setAttribute("aria-pressed",s);b.setAttribute("aria-label",(s?"Masquer":"Afficher")+" le mot de passe");i.focus()};
   w.appendChild(b);
  });
 }
};

/* Optimisation de la page Connexion V1 (#lgp) sans toucher à son HTML d'origine */
function enhanceLogin(){
 const box=q("#lgp .lgc");if(!box||box.dataset.v2)return;box.dataset.v2="1";
 const em=q("#lge"),pw=q("#lgpw");
 em.dataset.v2rules="required|email";em.setAttribute("inputmode","email");em.required=true;
 pw.dataset.v2rules="required";pw.required=true;
 V2Form.enhance(box);V2Form.live(box);
 /* Entrée = se connecter */
 [em,pw].forEach(i=>i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();q("#lgp [data-lgok]").click()}}));
}
/* Fenêtres V1 (projet, recommandation) : focus piégé, Échap, retour du focus */
function enhanceModals(){
 qa(".modal").forEach(m=>{
  if(m.dataset.v2)return;m.dataset.v2="1";let back=null;
  new MutationObserver(()=>{const on=m.classList.contains("on");if(on&&!back)back=document.activeElement;if(!on&&back){try{back.focus()}catch(_){}back=null}}).observe(m,{attributes:true,attributeFilter:["class"]});
  m.addEventListener("keydown",e=>{
   if(!m.classList.contains("on"))return;
   if(e.key==="Escape"){const x=m.querySelector(".rmx");if(x)x.click();return}
   if(e.key!=="Tab")return;
   const f=qa('button:not([disabled]),input,textarea,select,a[href],[tabindex]:not([tabindex="-1"])',m).filter(x=>x.offsetParent!==null);if(!f.length)return;
   const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  });
 });
 /* Projet : l'erreur de lien est reliée au champ pour les lecteurs d'écran */
 const pl=q("#pjl"),pe=q("#pjer");if(pl&&pe){pl.setAttribute("aria-describedby","pjer");pe.setAttribute("role","alert")}
}
/* Lien d'évitement « Aller au contenu » (premier élément tabulable de la page) */
function addSkip(){
 if(q(".v2-skip"))return;const a=document.createElement("a");a.className="v2-skip";a.href="#v2-content";a.textContent="Aller au contenu";document.body.prepend(a);
 const t=document.createElement("span");t.id="v2-content";t.tabIndex=-1;const nav=q(".site .nav");if(nav)nav.after(t);
}

/* ---------------------------------------------------------------------
   10. BRANCHEMENT SUR LA NAVIGATION V1
   - Onglet « Artisans » : inchangé (V1)
   - « Je suis artisan, je m'inscris » → inscription artisan V1 (section 7)
   - « S'inscrire » / « Créer un compte » → inscription générale V2
   --------------------------------------------------------------------- */
const V2={view:null,shown:null};
const V2X=[]; /* fonctions appelées après chaque rendu : f(vue) */
function v2Sync(){
 const cur=V2.view;
 q("#v2sign").hidden=cur!=="sign";
 if(cur){[".wrap","#prof","#job","#reg","#lgp",".hdad"].forEach(s=>{const e=q(s);if(e)e.hidden=true})}
 if(cur!==V2.shown){V2.shown=cur;if(cur==="sign")signRender()}
 if(S.lg)enhanceLogin();
 const site=q(".site");if(site)site.scrollLeft=0;
 searchPh();
 if(S.pid)profMap();
 const fb=q("#fbn");if(fb&&S.vl.size)fb.textContent=(+fb.textContent||0)+S.vl.size;
 V2X.forEach(f=>f(cur)); /* extensions (ex. espace admin) */
}
function openSign(){SG.who="";V2.view="sign";V2.shown=null;S.lg=false;S.rg=0;closeMenus();render();scrollTo(0,0)}
function v2Close(){V2.view=null;S.t="a";render();scrollTo(0,0)}
function closeMenus(){try{closeP()}catch(_){}try{closeM()}catch(_){}const am=q("#nauthm"),ab=q("#nauthb");if(am)am.hidden=true;if(ab)ab.setAttribute("aria-expanded","false")}

/* Écoute en phase de capture : passe AVANT les gestionnaires V1 */
document.addEventListener("click",e=>{
 const t=e.target,g=s=>t.closest&&t.closest(s);
 if(g("#lgp [data-lgok]")&&!V2Form.validateAll(q("#lgp .lgc"))){e.preventDefault();e.stopImmediatePropagation();return} /* connexion V1 : on valide avant */
 if(g("[data-reg]")){e.preventDefault();e.stopImmediatePropagation();openArtReg();return}
 if(g('[data-m="reg"]')||g("#lgp [data-noop]")){e.preventDefault();e.stopImmediatePropagation();openSign();return}
 if(g('#v2sign [data-m="login"]')){V2.view=null;return}
 if(g("[data-nv],#sType button,#sUser button,[data-m],[data-pid],[data-job],[data-me]"))V2.view=null;
},true);

/* Actions du module V2 (délégation) */
document.addEventListener("click",e=>{
 const t=e.target,g=s=>t.closest&&t.closest(s);let x;
 if(x=g("[data-v2demo]")){e.preventDefault();say(x.dataset.v2demo+" (maquette : numéro fictif)");return} /* En production : retirer data-v2demo pour laisser le lien tel:/wa.me s'ouvrir */
 if(x=g("[data-v2me]")){const id=+x.dataset.v2me;V2.view=null;S.meA=id;setUser(4);S.t="a";S.pid=id;render();scrollTo(0,0);return}
 if(x=g("[data-say]")){speak(x.dataset.say);return}
 if(x=g("[data-v2]")){const k=x.dataset.v2;
  if(k==="wizard")openArtReg();else if(k==="callback")openCallback();else if(k==="smslogin")openSmsLogin();else if(k==="forgot")say("Un lien de réinitialisation sera envoyé par e-mail (maquette).");
 }
});

/* Enveloppe les fonctions V1 render() et setLang() (déclarations globales du script V1) */
const _render=render;render=function(){if(typeof cityFilter==="function")cityFilter();_render();v2Sync()};



/* ---------------------------------------------------------------------
   11. NAVIGATION ET PAGE ARTISANS (demandes du 22/11)
   - « Nouveau » remplacé par une animation (CSS section 7)
   - recherche du haut adaptée quand l'onglet Artisans est actif
   - « À proximité de moi » devient « À proximité » (bouton jaune, repère + ondes), placé à côté du titre ; il ouvre la carte V1
   - filtre Pays masqué : « Réinitialiser » ne compte plus le pays
   --------------------------------------------------------------------- */
function navTweaks(){
 qa('.nl[data-nv="a"],.npi[data-nv="a"]').forEach(b=>{if(b.querySelector(".v2-new"))return;const t=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!t)return;const s=document.createElement("span");s.className="v2-new";s.textContent=t.textContent.trim();t.replaceWith(s);const d=document.createElement("i");d.className="v2-tag";d.setAttribute("aria-hidden","true");s.after(d)});tabLang("FR");
 const nb=q("#aq .near");const mh=q(".main .mh");
 if(nb&&mh&&!nb.classList.contains("v2-near")){nb.classList.add("v2-near");nb.querySelector("svg").outerHTML=ICO.near;nb.querySelector("span:last-child").classList.add("v2-near-t");nb.querySelector(".v2-near-t").textContent="Autour de moi";nb.setAttribute("aria-label","Autour de moi : voir les artisans sur la carte");mh.insertBefore(nb,q("#fbtn"))}
 nearLang("FR");
}
/* Bouton « À proximité » : libellé selon la langue */
const NEAR={FR:["Autour de moi","Autour de moi : voir les artisans sur la carte"],EN:["Near me","Near me: see artisans on the map"],AR:["بالقرب منّي","بالقرب منّي: عرض الحرفيين على الخريطة"]};
function nearLang(l){const t=NEAR[l]||NEAR.FR,nb=q(".mh .v2-near");if(!nb)return;const s=nb.querySelector(".v2-near-t");if(s)s.textContent=t[0];nb.setAttribute("aria-label",t[1])}
/* Texte de recherche : version longue si elle tient entièrement dans le champ, sinon version courte */
const PH={def:{gs:null,nsi:null},a:"Rechercher un artisan : plombier, électricien, peintre…",aS:"Plombier, électricien, peintre…",dS:"Talent, compétence…"};
let phCtx=null;
function fits(i,t){try{phCtx=phCtx||document.createElement("canvas").getContext("2d");const cs=getComputedStyle(i);phCtx.font=cs.fontSize+" "+cs.fontFamily;return !i.clientWidth||phCtx.measureText(t).width<=i.clientWidth-4}catch(_){return true}}
function searchPh(){
 const art=S.t==="a"&&!V2.view;
 [["#gs","gs"],["#nsi","nsi"]].forEach(([sel,k])=>{const i=q(sel);if(!i)return;if(PH.def[k]===null)PH.def[k]=i.placeholder;const L=art?PH.a:PH.def[k],Sh=art?PH.aS:PH.dS;i.placeholder=fits(i,L)?L:Sh;i.setAttribute("aria-label",art?"Rechercher un artisan":"Rechercher")});
 const nb=q(".mh .v2-near");if(nb)nb.hidden=!(S.t==="a"&&!S.pid&&!S.lg&&!S.jid&&!S.rg&&!V2.view);
}
/* Libellés de l'onglet selon la langue : « Artisans » / « حرفيين », étiquette NEW dans toutes les langues */
const TAB={FR:["Artisans","NEW","Artisans (nouveau)"],EN:["Artisans","NEW","Artisans (new)"],AR:["حرفيين","NEW","حرفيين (جديد)"]};
function tabLang(l){const t=TAB[l]||TAB.FR;qa('.nl[data-nv="a"],.npi[data-nv="a"]').forEach(b=>{const n=b.querySelector(".v2-new"),g=b.querySelector(".v2-tag");if(n){n.textContent=t[0];n.lang=l==="AR"?"ar":"";n.dir=l==="AR"?"rtl":""}if(g){g.textContent=t[1];g.lang=l==="AR"?"ar":""}b.setAttribute("aria-label",t[2])})}
if(typeof setLang==="function"){const _sl=setLang;setLang=function(c){_sl(c);tabLang(c);nearLang(c)}}
/* Fiche artisan : bouton « Voir sur la carte » dans l'en-tête (ouvre la carte V1 sur l'artisan) */
function profMap(){
 const pm=q("#prof .pm");if(!pm||pm.querySelector(".v2-seemap"))return;
 const p=P.find(x=>x.id===S.pid);if(!p||p.t!=="a"||!p.pos)return;
 pm.insertAdjacentHTML("beforeend",`<button type="button" class="v2-seemap" data-mapat="${p.id}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>Voir sur la carte</button>`);
}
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
/* ---------------------------------------------------------------------
   12. FILTRE « VILLE » SUR TOUTES LES PAGES (étiquette NEW)
   Options = villes présentes dans les données de la page affichée
   (Candidats, Offres, Freelancers ou Artisans). Accroche V1 : v2Ok(p)
   dans le filtre de render(). API: GET /api/villes?type=candidats|offres|…
   --------------------------------------------------------------------- */
S.vl=new Set();
const cityOf=p=>v2Loc(p).c;
const VL={k:"vl",t:"Ville",o:[]};F.unshift(VL);
window.v2Ok=p=>{if(!S.vl.size)return true;const c=cityOf(p);return S.t==="a"?[...S.vl].some(v=>v===c||v.startsWith(c+" ")):S.vl.has(c)};
/* Démo : villes d'artisans qui ne sont pas une délégation → délégation réelle (même format « Délégation, Gouvernorat » que l'inscription) */
P.forEach(p=>{if(p.t==="a"){if(p.v==="Tunis, Tunis")p.v="La Médina, Tunis";else if(p.v==="Ennasr, Ariana")p.v="Ariana Ville, Ariana"}
 if(p.v){const a=String(p.v).split(", ");if(a.length===2&&!V2GOV.has(a[0])&&V2GOV.has(a[1]))p.v=a[1]+", "+a[0]}}); /* affichage « Gouvernorat, Délégation » pour tous les profils */
let vlFor=null;
let phT=0;window.addEventListener("resize",()=>{clearTimeout(phT);phT=setTimeout(searchPh,150)});
/* 28/11 : page Artisans = « Gouvernorat » puis « Délégation » (dépendante des gouvernorats cochés), puis Métier, Années.
   Autres pages : « Ville » comme avant. */
const F_ORD=F.slice();
function vlOpts(){
 if(S.t==="a"&&paysHere()==="Tunisie"){ /* Délégation = les délégations des gouvernorats cochés (liste officielle DLG) */
  VL.o=S.gs.size===1?[...S.gs].flatMap(g=>(DLG[g]||[]).map(d=>[d,d])):[]; /* 29/11 : un seul gouvernorat, sinon Délégation désactivée */
  [...S.vl].forEach(v=>{if(!VL.o.some(o=>o[0]===v))S.vl.delete(v)});return}
 const src=(S.t==="j"?J:P).filter(p=>p.t===S.t&&(S.t!=="a"||getArtCountry(p)===paysHere())&&(S.t!=="a"||!S.gs.size||S.gs.has(v2Loc(p).g)));
 VL.o=[...new Set(src.map(cityOf).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"fr")).map(c=>[c,c]);
 [...S.vl].forEach(v=>{if(!VL.o.some(o=>o[0]===v))S.vl.delete(v)});
}
function vlPanel(){
 const d=q('.dd[data-k="vl"] .ddp');if(!d)return;
 if(S.t==="a"&&paysHere()==="Tunisie"&&S.gs.size!==1){d.innerHTML='<p class="vlh">'+(S.gs.size?"Choisissez un seul gouvernorat.":"Choisissez d’abord un gouvernorat.")+'</p>';return}
 d.innerHTML=VL.o.map(([v,l])=>`<label><input type="checkbox" name="vl" data-k="vl" data-v="${v}"> ${l}</label>`).join("")}
let gsSig="";
function cityFilter(force){
 if(!force&&vlFor===S.t)return;vlFor=S.t;
 const tun=()=>S.t==="a"&&paysHere()==="Tunisie";
 VL.t=tun()?"Délégation":"Ville";
 F.length=0;
 if(tun()){const g=F_ORD.find(f=>f.k==="gs"),r=F_ORD.filter(f=>f!==g&&f!==VL);F.push(g,VL,...r)}else F.push(...F_ORD);
 gsSig=[...S.gs].join("|");vlOpts();
 buildF();vlPanel();
 sync();
}
const _sync2=sync;sync=function(){
 _sync2();
 if(S.t==="a"){const s=[...S.gs].join("|");if(s!==gsSig){gsSig=s;vlOpts();vlPanel();_sync2()}}
};
if(typeof resetAll==="function"){const _ra=resetAll;resetAll=function(){S.vl.clear();_ra()}}
if(typeof openD==="function"&&typeof closeD==="function"){let vs=null;const _od=openD,_cd=closeD;openD=function(){vs=[...S.vl];_od()};closeD=function(ok){if(!ok&&vs&&$(".side").classList.contains("open"))S.vl=new Set(vs);_cd(ok)}}
const _sync=sync;sync=function(){_sync();const r=q("#rst");if(r)r.disabled=!qa("#chips .chip").some(c=>!c.querySelector('[data-rm^="ps|"]'))};
/* 29/11 (page Artisans, Tunisie) : « Délégation » active seulement si UN seul gouvernorat est coché (choix multiple des
   délégations de ce gouvernorat) ; nombre d'artisans au bout de chaque ligne Gouvernorat / Délégation
   (à droite, à gauche en arabe ; chiffres latins, span data-nt non traduit). API: GET /api/artisans/compte?pays=… */
function gvCnt(){const g={},c={};
 P.forEach(p=>{if(p.t!=="a"||getArtCountry(p)!==paysHere())return;const l=v2Loc(p);g[l.g]=(g[l.g]||0)+1;const k=l.g+"|"+l.c;c[k]=(c[k]||0)+1});
 return{g:x=>g[x]||0,d:(gv,dl)=>Object.keys(c).reduce((n,k)=>{const[a,b]=k.split("|");return n+(a===gv&&(dl===b||dl.startsWith(b+" "))?c[k]:0)},0)}}
/* 29/11 : Métier dépend du Gouvernorat / de la Délégation cochés : seuls les métiers présents là sont listés
   (un métier déjà coché reste visible), chacun avec son nombre d'artisans. */
function mtDeco(){
 if(S.t!=="a")return;const dm=q('.dd[data-k="mt"]');if(!dm)return;
 const loc=S.gs.size||S.vl.size,c={};
 P.forEach(p=>{if(p.t!=="a"||getArtCountry(p)!==paysHere())return;if(S.gs.size&&!S.gs.has(v2Loc(p).g))return;if(S.vl.size&&!v2Ok(p))return;c[p.r]=(c[p.r]||0)+1});
 dm.querySelectorAll(".ddp label").forEach(l=>{const v=l.querySelector("input").dataset.v,n=c[v]||0;
  l.style.display=loc&&!n&&!S.mt.has(v)?"none":"";
  let s=l.querySelector(".v2-nb");if(!s){s=document.createElement("span");s.className="v2-nb";s.setAttribute("data-nt","");l.appendChild(s)}s.textContent=n});
}
function gvDeco(){
 mtDeco();
 const dv=q('.dd[data-k="vl"]'),tun=S.t==="a"&&paysHere()==="Tunisie";if(!tun){if(dv){dv.classList.remove("v2-off");dv.querySelector(".ddb").disabled=false}return}
 const n=gvCnt(),nb=(l,x)=>{let s=l.querySelector(".v2-nb");if(!s){s=document.createElement("span");s.className="v2-nb";s.setAttribute("data-nt","");l.appendChild(s)}s.textContent=x};
 qa('.dd[data-k="gs"] .ddp label').forEach(l=>nb(l,n.g(l.querySelector("input").dataset.v)));
 const one=S.gs.size===1,g1=[...S.gs][0];
 if(dv){const b=dv.querySelector(".ddb");dv.classList.toggle("v2-off",!one);b.disabled=!one;
  if(!one){dv.classList.remove("open");dv.querySelector(".ddp").hidden=true;b.setAttribute("aria-expanded","false");b.title=S.gs.size?"Choisissez un seul gouvernorat.":"Choisissez d’abord un gouvernorat."}else b.removeAttribute("title");
  if(one)dv.querySelectorAll(".ddp label").forEach(l=>nb(l,n.d(g1,l.querySelector("input").dataset.v)))}
}
const _sync3=sync;sync=function(){_sync3();gvDeco()};

/* Barre de contrôle de l'aperçu (Profil / Écran / Visiteur / Thème) : on la masque ou l'affiche à volonté (28/11).
   Une petite languette reste en haut au centre. Par défaut : visible sur grand écran, masquée sur téléphone ; le choix est mémorisé. */
(function(){
 const bar=q(".tool");if(!bar||q("#toolTg"))return;
 let st=null;try{st=localStorage.getItem("v2tool")}catch(e){}
 const b=document.createElement("button");b.type="button";b.id="toolTg";b.setAttribute("data-nt","");
 const set=on=>{bar.classList.toggle("v2-toolh",!on);b.setAttribute("aria-expanded",String(on));b.title=on?"Masquer la barre de l’aperçu":"Afficher la barre de l’aperçu";b.setAttribute("aria-label",b.title);b.classList.toggle("on",on);try{localStorage.setItem("v2tool",on?"1":"0")}catch(e){}};
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 document.body.appendChild(b);
 b.onclick=()=>set(bar.classList.contains("v2-toolh"));
 set(st==null?innerWidth>640:st==="1");
})();
/* Démarrage */
addSkip();enhanceModals();V2Form.enhance(document);enhanceLogin();if(typeof render==="function")render(); /* ré-affiche avec « Gouvernorat, Délégation » *//* ---------------------------------------------------------------------
   11. ESPACE ARTISAN : « Modifier mon profil »
   - Vue normale = exactement ce que voit le visiteur (+ un bandeau pour l'artisan)
   - « Modifier mon profil » : chaque section reçoit ses outils (✎ modifier, × retirer, + ajouter)
   - « Enregistrer » : retour à l'aperçu visiteur. « Annuler » : tout revient comme avant.
   - Données : P (nom, ville, photo, à propos, savoir-faire), DET (téléphone), AXD (badges, expériences, dossiers)
   API: PUT /api/artisan/profil {photo, localisation, apropos, savoirfaire, badges}
   API: POST|PUT|DELETE /api/artisan/experiences ; /api/artisan/dossiers (max 4) et /dossiers/{id}/photos (max 8)
   API: POST /api/artisan/telephone/code puis /verifier (le numéro ne change qu'après vérification SMS)
   --------------------------------------------------------------------- */
const AXD={},MAXA={fold:4,ph:8,sk:12,bd:6,xp:10};
const BDG=[["devis","Devis gratuit"],["urgence","Intervention urgente"],["dispo","Disponible 7j/7"],["domicile","Déplacement à domicile"],["garantie","Travail garanti"],["facture","Facture fournie"],["materiel","Matériel fourni"],["paiement","Paiement après travaux"],["rapide","Réponse rapide"],["ponctuel","Ponctuel"],["propre","Chantier propre"],["certif","Diplômé ou certifié"]];
const COMPA=["Entreprise Al Amal","Société Sud Travaux","Groupe Batipro","Atelier Ben Youssef","Maison Carthage Services","Établissements Mansour"];
const ED={on:false,id:0,snap:null,saved:false,focus:"",welcome:false};
const svgI=(d,w)=>`<svg viewBox="0 0 24 24" width="${w||16}" height="${w||16}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const AXI={pen:svgI('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),trash:svgI('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/>'),cam:svgI('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',20),chk:svgI('<path d="m5 12 5 5 9-10"/>',13),eye:svgI('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',20),plus:svgI('<path d="M12 5v14M5 12h14"/>',22)};
const bdLab=k=>(BDG.find(b=>b[0]===k)||[0,k])[1];
const ymS=(y,m)=>y+"-"+String(m).padStart(2,"0");
const fYM=s=>MS[+s.slice(5,7)-1]+" "+s.slice(0,4);
const durTxt=(f,t)=>{const n=new Date(),a=+f.slice(0,4)*12+ +f.slice(5,7),b=t?+t.slice(0,4)*12+ +t.slice(5,7):n.getFullYear()*12+n.getMonth()+1,m=Math.max(1,b-a),y=Math.floor(m/12),r=m%12;return(y?y+" an"+(y>1?"s":""):"")+(y&&r?" ":"")+(r?r+" mois":"")};
const axMe=()=>P.find(x=>x.id===S.pid);
const axEd=()=>ED.on&&OWN()===S.pid;
function axOf(id){
 if(AXD[id])return AXD[id];
 const a=ART.find(x=>x&&x.id===id),n=new Date(),Y=n.getFullYear(),M=n.getMonth()+1,o={badges:[],xp:[],fold:[]};
 if(a){
  const ks=BDG.map(b=>b[0]);
  o.badges=[0,1,2].map(i=>ks[(id+i*3)%ks.length]).filter((k,i,s)=>s.indexOf(k)===i);
  const y=Math.max(2,a.y||2),mid=Math.min(y-1,Math.max(1,Math.round(y/2)));
  o.xp=[{co:COMPA[id%6],from:ymS(Y-mid,M),to:"",cur:true},{co:COMPA[(id+2)%6],from:ymS(Y-y,(id%12)+1),to:ymS(Y-mid,M),cur:false}];
  o.fold=(a.g||[]).slice(0,4).map((l,i)=>({id:"f"+id+"_"+i,name:l,photos:[1,2,3].map(j=>({l:l+" "+j,c:gcol[(i+j)%6]}))}));
 }
 return AXD[id]=o;
}
const axSnap=p=>{axArFill(p);return JSON.stringify({v:p.v,pos:p.pos,img:p.img,a:p.a,k:p.k,aAr:p.aAr,kAr:p.kAr,tel:(DET[p.id]||{}).tel,ab:(DET[p.id]||{}).ab,ax:axOf(p.id)})};
function axRestore(p){const s=JSON.parse(ED.snap);p.v=s.v;p.pos=s.pos;p.img=s.img;p.a=s.a;p.k=s.k;DET[p.id]=DET[p.id]||{};DET[p.id].tel=s.tel;DET[p.id].ab=s.ab;AXD[p.id]=s.ax;p.aAr=s.aAr;p.kAr=s.kAr;axArSync(p)}
const axPen=(k,label,txt)=>`<button type="button" class="aed" data-aed="${k}" aria-label="${h(label)}" title="${h(label)}">${AXI.pen}<span>${txt||"Modifier"}</span></button>`;
/* 29/11 : chaque texte libre saisi par l'artisan a 2 champs dans la même fenêtre : français (lettres latines) + arabe
   (présentation, savoir-faire, nom de société, nom de dossier), comme Prénom / Nom à l'inscription.
   Le texte arabe ne s'affiche que si le site est en arabe ; s'il est vide, le texte français s'affiche (repli).
   Maquette : l'arabe passe par le dictionnaire de v2-langues.js (V2LANG.setAr / arOf).
   API : {presentation, presentationAr}, savoirFaire [{fr, ar}], experiences [{societe, societeAr, …}], dossiers [{nom, nomAr, …}] */
const AR_RE=/[\u0600-\u06FF\u0750-\u077F]/;
const arOf=fr=>(fr&&window.V2LANG&&V2LANG.arOf?V2LANG.arOf(fr):"")||"";
const arSet=(fr,ar)=>{if(fr&&window.V2LANG&&V2LANG.setAr)V2LANG.setAr(fr,ar||"")};
const arVal=(o,k,fr)=>o&&o[k]!=null?o[k]:arOf(fr);
const arBad=v=>!!v&&!AR_RE.test(v);
const AR_ERR="Le champ arabe doit être écrit en lettres arabes.";
const AR_HINT=`<small class="axarh">Le texte arabe s’affiche quand le site est en arabe. Laissé vide, le texte français s’affiche.</small>`;
const axArF=(id,lab,ph,v,max,rows)=>`<div class="v2-fg axar" dir="rtl"><label class="v2-lab" for="${id}">${lab}</label>${rows?`<textarea id="${id}" class="v2-in" dir="rtl" lang="ar" maxlength="${max}" rows="${rows}" placeholder="${ph}">${h(v||"")}</textarea>`:`<input id="${id}" class="v2-in" dir="rtl" lang="ar" maxlength="${max}" autocomplete="off" placeholder="${ph}" value="${h(v||"")}">`}</div>`;
/* fixe la valeur arabe de chaque texte (utile pour « Annuler » les modifications) */
function axArFill(p){const a=axOf(p.id);p.aAr=arVal(p,"aAr",p.a);p.kAr=(p.k||[]).map((x,i)=>arVal(p.kAr,i,x));a.xp.forEach(x=>{x.coAr=arVal(x,"coAr",x.co)});a.fold.forEach(f=>{f.nameAr=arVal(f,"nameAr",f.name)})}
function axArSync(p){const a=axOf(p.id);arSet(p.a,p.aAr);(p.k||[]).forEach((x,i)=>arSet(x,(p.kAr||[])[i]));a.xp.forEach(x=>arSet(x.co,x.coAr));a.fold.forEach(f=>arSet(f.name,f.nameAr))}
const axThumb=ph=>ph.u?`<img src="${ph.u}" alt="" loading="lazy">`:`<span class="axt" style="background:${ph.c||gcol[0]}">${h(ph.l||"")}</span>`;

/* ----- fichiers : choix + réduction de la taille (la maquette garde les images en mémoire) ----- */
function axFile(){let f=q("#axfile");if(!f){f=document.createElement("input");f.type="file";f.id="axfile";f.accept="image/*";f.hidden=true;f.setAttribute("aria-hidden","true");document.body.appendChild(f)}return f}
function axPick(multi,cb){const f=axFile();f.multiple=!!multi;f.value="";f.onchange=()=>{const l=[...f.files].filter(x=>/^image\//.test(x.type));f.value="";if(l.length)cb(l);else say("Choisissez une image (JPG ou PNG).")};f.click()}
function axRead(file,max,square){return new Promise(ok=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{let w=i.width,hh=i.height,sx=0,sy=0,sw=w,sh=hh;if(square){const m=Math.min(w,hh);sx=(w-m)/2;sy=(hh-m)/2;sw=sh=m;w=hh=m}const k=Math.min(1,max/Math.max(w,hh)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(hh*k);c.getContext("2d").drawImage(i,sx,sy,sw,sh,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.84))};i.onerror=()=>ok("");i.src=r.result};r.onerror=()=>ok("");r.readAsDataURL(file)})}
function axAsk(msg,label,cb){const d=dlg("axask","Confirmation",`<p style="margin:0">${msg}</p>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="button" class="v2-btn dng" id="axok">${label}</button>`);q("#axok",d).onclick=()=>{d.close();cb()}}

/* ----- fenêtres ----- */
function axPhotoModal(p){
 /* 28/11 : plus de grande fenêtre. Sans photo : le choix de fichier s'ouvre directement. Avec photo : mini menu (Remplacer / Supprimer). */
 const pick=()=>axPick(false,async l=>{const u=await axRead(l[0],480,true);if(u){p.img=u;const d=q("#axph");if(d&&d.open)d.close();render();say("Photo mise à jour")}});
 if(!p.img){pick();return}
 const d=dlg("axph","Photo de profil",`<div class="axpm"><button type="button" id="axpc">${AXI.cam} Remplacer la photo</button><button type="button" id="axpd" class="dng">${AXI.trash} Supprimer la photo</button></div>`,"");
 q("#axpc",d).onclick=pick;
 q("#axpd",d).onclick=()=>{p.img="";d.close();render();say("Photo supprimée")};
}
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
function axAboutModal(p){
 const d=dlg("axab","À propos de moi",`<form id="axaf" novalidate><div class="v2-fg"><label class="v2-lab" for="axa-t">Présentez-vous en quelques lignes​ <span class="axreq2">(obligatoire)​</span></label><textarea id="axa-t" class="v2-in" maxlength="500" rows="5" placeholder="Votre métier, vos années d’expérience, les zones où vous intervenez…​">${h(p.a||"")}</textarea><div class="axh2"><span class="axe" id="axa-e" role="alert"></span><small id="axa-n"></small></div></div>${axArF("axa-ar",'عرّف بنفسك في بضعة أسطر <span class="axreq" dir="ltr">(obligatoire)</span>',"اشرح باختصار مهنتك وخبرتك والمناطق التي تعمل فيها",arVal(p,"aAr",p.a),500,5)}<small class="axarh">Cette présentation s’affiche quand le site est en arabe.</small></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axaf" class="v2-btn">Enregistrer</button>`);
 const t=q("#axa-t",d),n=()=>{q("#axa-n",d).textContent=t.value.length+" / 500"};n();t.addEventListener("input",()=>{n();q("#axa-e",d).textContent=""});const ta=q("#axa-ar",d);ta.addEventListener("input",()=>{q("#axa-e",d).textContent=""});
 q("#axaf",d).onsubmit=e=>{e.preventDefault();const v=t.value.trim(),va=ta.value.trim();if(v.length<20){q("#axa-e",d).textContent="Écrivez au moins 20 caractères.";t.focus();return}if(!va){q("#axa-e",d).textContent="Saisissez aussi votre présentation en arabe.";ta.focus();return}if(arBad(va)){q("#axa-e",d).textContent=AR_ERR;ta.focus();return}p.a=v;p.aAr=va;arSet(v,va);DET[p.id]=DET[p.id]||{};DET[p.id].ab=v;DET[p.id].abAr=va;d.close();render();say("Présentation mise à jour")};
}
function axBadgeModal(p){
 const a=axOf(p.id),sel=new Set(a.badges);
 const d=dlg("axbd","Mes badges",`<p class="axn">Choisissez jusqu’à ${MAXA.bd} badges qui rassurent vos clients. Ils s’affichent sous votre nom.</p><div class="axbg">${BDG.map(b=>`<label class="axbc"><input type="checkbox" value="${b[0]}"${sel.has(b[0])?" checked":""}><span>${AXI.chk}${h(b[1])}</span></label>`).join("")}</div><small class="axh" id="axbn" aria-live="polite"></small>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="button" class="v2-btn" id="axbs">Enregistrer</button>`);
 const upd=()=>{const n=qa("input:checked",d).length;q("#axbn",d).textContent=n+" / "+MAXA.bd+" sélectionnés";qa("input",d).forEach(i=>i.disabled=!i.checked&&n>=MAXA.bd)};upd();d.onchange=upd;
 q("#axbs",d).onclick=()=>{const on=new Set(qa("input:checked",d).map(i=>i.value));a.badges=BDG.map(b=>b[0]).filter(k=>on.has(k));d.close();render();say("Badges mis à jour")};
}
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
function axFoldNew(){
 const p=axMe(),a=axOf(p.id);if(a.fold.length>=MAXA.fold){say("Maximum "+MAXA.fold+" dossiers");return}
 const d=dlg("axfn","Nouveau dossier",`<form id="axnf" novalidate><div class="axar2" dir="ltr"><div class="v2-fg"><label class="v2-lab" for="axn-n">Nom du dossier​</label><input id="axn-n" class="v2-in" maxlength="30" placeholder="Ex. : Salles de bain" autocomplete="off"></div>${axArF("axn-a","اسم المجلد","اكتب اسم المجلد","",30)}</div><div class="axe" id="axn-e" role="alert"></div><p class="axn" style="margin:0">Vous pourrez ensuite y ajouter jusqu’à ${MAXA.ph} photos. La première sert de miniature.</p></form>`,`<button type="button" class="v2-btn ghost" data-v2close>Annuler</button><button type="submit" form="axnf" class="v2-btn">Créer le dossier</button>`);
 q("#axnf",d).onsubmit=e=>{e.preventDefault();const v=q("#axn-n",d).value.trim();if(v.length<2){q("#axn-e",d).textContent="Donnez un nom à votre dossier (2 lettres minimum).";return}if(a.fold.some(f=>f.name.toLowerCase()===v.toLowerCase())){q("#axn-e",d).textContent="Un dossier porte déjà ce nom.";return}
  const va=q("#axn-a",d).value.trim();if(arBad(va)){q("#axn-e",d).textContent=AR_ERR;q("#axn-a",d).focus();return}arSet(v,va);
  const f={id:"f"+Date.now().toString(36),name:v,nameAr:va,photos:[]};a.fold.push(f);d.close();render();axFold(f.id)};
 setTimeout(()=>q("#axn-n",d).focus(),30);
}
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
/* ----- visionneuse plein écran (diaporama) : flèches, glisser au doigt, clavier ← → Échap ----- */
function axView(list,start,title){
 const L=(list||[]).filter(Boolean),N=L.length;if(!N)return;
 let i=Math.max(0,Math.min(N-1,start|0)),d=q("#axv");
 const ico=s=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
 if(!d){d=document.createElement("dialog");d.id="axv";d.className="axv";d.dir="ltr";document.body.appendChild(d)}
 d.setAttribute("aria-label","Photos : "+(title||""));
 d.classList.toggle("one",N<2);
 d.innerHTML=`<div class="axvt"><span class="axvc" aria-live="polite"></span><b class="axvn">${h(title||"")}</b><button type="button" class="axvx" data-vx aria-label="Fermer">${ico('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div><div class="axvs"><button type="button" class="axva prev" data-vm="-1" aria-label="Photo précédente">${ico('<path d="m15 5-7 7 7 7"/>')}</button><div class="axvf"></div><button type="button" class="axva next" data-vm="1" aria-label="Photo suivante">${ico('<path d="m9 5 7 7-7 7"/>')}</button></div><div class="axvb">${L.map((ph,k)=>`<button type="button" data-vg="${k}" aria-label="Photo ${k+1}">${axThumb(ph)}</button>`).join("")}</div>`;
 const fr=q(".axvf",d),st=q(".axvs",d),cn=q(".axvc",d),tb=[...d.querySelectorAll("[data-vg]")];
 const pre=k=>{const ph=L[(k+N)%N];if(ph&&ph.u){const im=new Image();im.src=ph.u}};
 const show=(k,dir)=>{i=(k+N)%N;const ph=L[i];
  fr.innerHTML=ph.u?`<img src="${ph.u}" alt="${h(title||"Photo")}, photo ${i+1} sur ${N}" draggable="false">`:`<span class="axt axvp" role="img" aria-label="${h(ph.l||"Photo")}" style="background:${ph.c||gcol[0]}">${h(ph.l||"")}</span>`;
  fr.style.transform="";fr.className="axvf"+(dir?(dir>0?" in-r":" in-l"):"");
  cn.textContent=(i+1)+" / "+N;
  tb.forEach((b,k)=>{b.toggleAttribute("aria-current",k===i);if(k===i)b.scrollIntoView({block:"nearest",inline:"center"})});
  pre(i+1);pre(i-1);
 };
 const go=s=>{if(N>1)show(i+s,s)};
 d.onclick=ev=>{const g=s=>ev.target.closest&&ev.target.closest(s);let x;
  if(g("[data-vx]")||ev.target===d||ev.target===st||ev.target===fr)d.close();
  else if(x=g("[data-vm]"))go(+x.dataset.vm);
  else if(x=g("[data-vg]")){const k=+x.dataset.vg;if(k!==i)show(k,k>i?1:-1)}
 };
 d.onkeydown=ev=>{if(ev.key==="ArrowRight"){ev.preventDefault();go(1)}else if(ev.key==="ArrowLeft"){ev.preventDefault();go(-1)}else if(ev.key==="Home"){ev.preventDefault();show(0,-1)}else if(ev.key==="End"){ev.preventDefault();show(N-1,1)}};
 /* glisser (doigt, stylet ou souris) */
 let x0=null,y0=0,dx=0,moved=false;
 st.onpointerdown=ev=>{if(N<2||ev.target.closest("button")||(ev.pointerType==="mouse"&&ev.button))return;x0=ev.clientX;y0=ev.clientY;dx=0;moved=false;fr.style.transition="none"};
 st.onpointermove=ev=>{if(x0===null)return;dx=ev.clientX-x0;if(!moved&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(ev.clientY-y0)){moved=true;try{st.setPointerCapture(ev.pointerId)}catch(e){}}if(moved)fr.style.transform=`translateX(${dx}px)`};
 const end=()=>{if(x0===null)return;fr.style.transition="";const w=Math.min(80,st.clientWidth*.15);if(moved&&Math.abs(dx)>w)go(dx<0?1:-1);else fr.style.transform="";x0=null;if(moved){st.addEventListener("click",e=>e.stopPropagation(),{capture:true,once:true});setTimeout(()=>{moved=false},0)}};
 st.onpointerup=end;st.onpointercancel=end;
 const root=document.documentElement,ov=root.style.overflow;
 d.onclose=()=>{root.style.overflow=ov};
 show(i,0);
 if(!d.open){d.showModal();root.style.overflow="hidden"}
}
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

/* ----- sections affichées (visiteur ET artisan) ----- */
const ArtEd={
 bar(p,own){
  if(!own){if(ED.on&&ED.id===p.id){axRestore(p);ED.on=false}return ""}
  if(ED.id!==p.id){ED.id=p.id;ED.on=false;ED.saved=false;ED.snap=null}
  if(ED.on&&ED.welcome){const g=axProg(p);return `<section class="obar on wel" role="status"><span class="obi">${AXI.chk}</span><div><b>Votre profil est en ligne</b><small>Les clients de ${h(v2Loc(p).c)} peuvent déjà vous trouver. Complétez-le pour recevoir plus d’appels.</small><div class="wprog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${g.pct}" aria-label="Profil complété à ${g.pct} %"><i style="width:${g.pct}%"></i></div><div class="wtd"><span class="wpct">${g.pct} %</span>${g.todo.map(t=>`<button type="button" class="wchip" data-aed="${t[0]}">+ ${t[1]}</button>`).join("")||`<span class="wdone">Profil complet ✓</span>`}</div></div></section>`}
  if(ED.on)return `<section class="obar on" role="status"><span class="obi">${AXI.pen}</span><div><b>Mode modification</b><small>Touchez « Modifier » sur chaque section. Vos clients verront les changements après l’enregistrement.</small></div></section>`;
  return `<section class="obar${ED.saved?" ok":""}" role="status"><span class="obi">${ED.saved?AXI.chk:AXI.eye}</span><div><b>${ED.saved?"Modifications enregistrées":"Votre profil"}</b><small>${ED.saved?"Voici l’aperçu, tel que le voient vos clients.":"C’est exactement ce que voient vos clients."}</small></div><button type="button" class="axy" data-aed="edit">${AXI.pen} Modifier mon profil</button></section>`;
 },
 photo(p,own){return own&&ED.on?`<button type="button" class="aed-cam" data-aed="photo" aria-label="Changer la photo de profil" title="Changer la photo">${AXI.cam}</button>`:""},
 locPen(p,own){return own&&ED.on?axPen("loc","Modifier ma localisation"):""},
 badges(p,own){
  const E=own&&ED.on,a=axOf(p.id);
  return a.badges.map(k=>`<span class="ab2">${AXI.chk}${h(bdLab(k))}${E?`<button type="button" data-aed="bd-del:${k}" aria-label="Retirer le badge ${h(bdLab(k))}">×</button>`:""}</span>`).join("")+(E&&a.badges.length<MAXA.bd?`<button type="button" class="ab2 add" data-aed="bd-add">+ Badge</button>`:"");
 },
 about(p,d,own){
  const E=own&&ED.on;if(!d.ab&&!E)return "";
  return `<section class="pc${E?" ed":""}"><div class="rh"><h3>À propos de moi</h3>${E?axPen("about","Modifier ma présentation"):""}</div>${d.ab?`<p>${h(d.ab)}</p>`:`<p class="axe0">Présentez-vous en quelques lignes pour rassurer vos futurs clients.</p>`}</section>`;
 },
 skills(p,own){
  const E=own&&ED.on,k=p.k||[];if(!k.length&&!E)return "";
  return `<section class="pc${E?" ed":""}"><div class="rh"><h3>Ce que je sais faire</h3></div>${k.length?`<ul class="pk${E?" edk":""}">${k.map((x,i)=>`<li>${h(x)}${E?`<button type="button" data-aed="sk-del:${i}" aria-label="Retirer ${h(x)}">×</button>`:""}</li>`).join("")}</ul>`:`<p class="axe0">Ajoutez ce que vous savez faire : les clients vous trouvent grâce à ces mots.</p>`}${E?`<form class="axadd" data-axf="sk" novalidate><input class="v2-in" id="axsk" maxlength="30" placeholder="Écrivez ce que vous savez faire​" aria-label="Ajouter un savoir-faire" autocomplete="off"><input class="v2-in" id="axska" dir="rtl" lang="ar" maxlength="30" placeholder="اكتب ما تُتقنه بالعربية" aria-label="Savoir-faire en arabe" autocomplete="off"><button class="axs" type="submit"${k.length>=MAXA.sk?" disabled":""}>+ Ajouter</button></form><small class="axh">${k.length} / ${MAXA.sk} savoir-faire</small>`:""}</section>`;
 },
 xp(p,own){
  const E=own&&ED.on,a=axOf(p.id);if(!a.xp.length&&!E)return "";
  const L=a.xp.map((x,i)=>({x,i})).sort((u,v)=>(v.x.cur?"9999-99":v.x.to).localeCompare(u.x.cur?"9999-99":u.x.to)||v.x.from.localeCompare(u.x.from));
  return `<section class="pc${E?" ed":""}" id="axxps"><div class="rh"><h3>Expériences</h3>${E?`<button type="button" class="axs" data-aed="xp-add"${a.xp.length>=MAXA.xp?" disabled":""}>+ Ajouter une expérience</button>`:""}</div>${L.length?`<div class="tlv open">${L.map(({x,i})=>`<div class="ti"><span class="dot"></span><div class="tb axtb"><b>${h(x.co)}</b><div class="tm"><span class="tp">${fYM(x.from)} – ${x.cur?"aujourd’hui":fYM(x.to)}</span><span class="tp">${durTxt(x.from,x.cur?"":x.to)}</span>${x.cur?`<span class="tp cur">En poste</span>`:""}</div>${E?`<div class="rm"><button type="button" data-aed="xp-edit:${i}" aria-label="Modifier l’expérience ${h(x.co)}">${AXI.pen}</button><button type="button" data-aed="xp-del:${i}" aria-label="Supprimer l’expérience ${h(x.co)}">${AXI.trash}</button></div>`:""}</div></div>`).join("")}</div>`:`<p class="axe0">Ajoutez les sociétés pour lesquelles vous avez travaillé et la période.</p>`}</section>`;
 },
 gal(p,own){
  const E=own&&ED.on,a=axOf(p.id),F=a.fold;
  return `<section class="pc${E?" ed":""}"><div class="rh"><h3>Galerie de réalisations</h3>${E?`<button type="button" class="axs" data-aed="fold-new"${F.length>=MAXA.fold?" disabled":""}>+ Nouveau dossier <small>${F.length}/${MAXA.fold}</small></button>`:""}</div>${F.length||E?`<div class="fgrid">${F.map(f=>{const n=f.photos.length;return `<button type="button" class="fold" data-aed="fold-open:${f.id}" aria-label="Ouvrir le dossier ${h(f.name)}, ${n} photo${n>1?"s":""}"><span class="fth">${f.photos[0]?axThumb(f.photos[0]):`<span class="axt empty">${AXI.plus}</span>`}<i class="fcnt">${n}</i>${E?`<i class="fed">${AXI.pen} Modifier</i>`:""}</span><span class="fnm"><b>${h(f.name)}</b><small>${n?n+" photo"+(n>1?"s":""):"Dossier vide"}</small></span></button>`}).join("")}${E&&F.length<MAXA.fold?`<button type="button" class="fold new" data-aed="fold-new"><span class="fth"><span class="axt empty">${AXI.plus}</span></span><span class="fnm"><b>Nouveau dossier</b><small>${F.length} / ${MAXA.fold}</small></span></button>`:""}</div>${E?`<small class="axh">${MAXA.fold} dossiers au maximum, ${MAXA.ph} photos par dossier.</small>`:""}`:`<p>Aucune photo pour le moment.</p>`}</section>`;
 },
 after(p,own){
  const pf=q("#prof .pf");if(!pf)return;
  if(own&&ED.on){
   pf.insertAdjacentHTML("beforeend",`<div class="axbar" role="region" aria-label="Enregistrer les modifications"><span class="axbt"><i></i>Modifications en cours</span><div class="axba"><button type="button" class="axq" data-aed="cancel">Annuler</button><button type="button" class="axy" data-aed="save">Enregistrer</button></div></div>`);
   const t=q('#prof .pct a.cl[href^="tel:"]');if(t)t.insertAdjacentHTML("afterend",`<button type="button" class="aed wide" data-aed="tel">${AXI.pen}<span>Modifier mon numéro</span></button>`);
  }else if(own){const o=q("#prof .pct label.own");if(o)o.remove()}
  if(ED.focus){const el=q(ED.focus);if(el)el.focus();ED.focus=""}
 }
};
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-aed]");if(!b)return;
 const p=axMe();if(!p)return;e.preventDefault();
 const [k,v]=b.dataset.aed.split(":"),a=axOf(p.id);
 if(k==="fold-open"){axFold(v);return}
 if(OWN()!==p.id)return;
 if(k==="edit"){ED.on=true;ED.saved=false;ED.id=p.id;ED.snap=axSnap(p);render();scrollTo(0,0);return}
 if(!ED.on)return;
 if(k==="cancel"){axRestore(p);ED.welcome=false;ED.on=false;ED.saved=false;ED.snap=null;render();scrollTo(0,0);say("Modifications annulées");return}
 if(k==="save"){ED.welcome=false;ED.on=false;ED.saved=true;ED.snap=null;render();scrollTo(0,0);say("Profil mis à jour");return}
 if(k==="sk-focus"){const i=q("#axsk");if(i){i.scrollIntoView({block:"center"});i.focus()}return}
 if(k==="photo")axPhotoModal(p);
 else if(k==="loc")axLocModal(p);
 else if(k==="about")axAboutModal(p);
 else if(k==="tel")axTelModal(p);
 else if(k==="bd-add")axBadgeModal(p);
 else if(k==="bd-del"){a.badges=a.badges.filter(x=>x!==v);render()}
 else if(k==="sk-del"){p.k.splice(+v,1);if(p.kAr)p.kAr.splice(+v,1);render()}
 else if(k==="xp-add")axXpModal(-1);
 else if(k==="xp-edit")axXpModal(+v);
 else if(k==="xp-del")axAsk("Supprimer l’expérience chez « "+h(a.xp[+v].co)+" » ?","Supprimer",()=>{a.xp.splice(+v,1);render();say("Expérience supprimée")});
 else if(k==="fold-new")axFoldNew();
});
document.addEventListener("submit",e=>{
 const f=e.target.closest&&e.target.closest("[data-axf]");if(!f||!axEd())return;e.preventDefault();
 const p=axMe(),i=f.querySelector("input"),v=i.value.trim();
 if(v.length<2){say("Écrivez au moins 2 lettres");i.focus();return}
 if(p.k.some(x=>x.toLowerCase()===v.toLowerCase())){say("Déjà dans votre liste");return}
 if(p.k.length>=MAXA.sk){say("Maximum "+MAXA.sk+" savoir-faire");return}
 const ia=f.querySelector("#axska"),va=ia?ia.value.trim():"";if(arBad(va)){say(AR_ERR);ia.focus();return}
 p.k.push(v);p.kAr=p.kAr||[];p.kAr[p.k.length-1]=va;arSet(v,va);ED.focus="#axsk";render();
});
/* progression du profil : 20 % à la création, +16 % par élément ajouté */
function axProg(p){const a=axOf(p.id),it=[["photo",!!p.img,"Photo"],["about",(p.a||"").length>=20,"Présentation"],["sk-focus",(p.k||[]).length>=3,"3 savoir-faire"],["xp-add",a.xp.length>0,"Une expérience"],["fold-new",a.fold.some(f=>f.photos.length),"Photos de réalisations"]];return{pct:20+16*it.filter(x=>x[1]).length,todo:it.filter(x=>!x[1]).map(x=>[x[0],x[2]])}}
/* appelée par l'inscription : l'artisan arrive sur SON profil, déjà en mode modification */
ArtEd.welcome=id=>{const p=P.find(x=>x.id===id);if(!p)return;ED.on=true;ED.id=id;ED.saved=false;ED.welcome=true;ED.snap=axSnap(p)};
/* badges affichés aussi sur la carte de l'artisan dans la liste (2 maximum, puis « +N ») */
ArtEd.mini=(p,sk)=>{const b=axOf(p.id).badges;if(!b.length)return `<ul class="bad" aria-label="Compétences">${sk}</ul>`;return `<div class="bdw"><ul class="bad bdb" aria-label="Badges">${b.slice(0,2).map(k=>`<li>${AXI.chk.replace('width="13" height="13"','width="11" height="11"')}${h(bdLab(k))}</li>`).join("")}${b.length>2?`<li>+${b.length-2}</li>`:""}</ul><ul class="bad" aria-label="Compétences">${sk}</ul></div>`};
/* ---- Page de connexion : Google, e-mail, et type de compte de la maquette ---- */
const LG={k:0};
const lgKind=v=>/annonceur|pub/i.test(v)?5:/admin/i.test(v)?6:/artisan/i.test(v)?4:/entreprise|company|recrut/i.test(v)?3:/freelance/i.test(v)?2:1;
{const _su=setUser;setUser=function(v){const k=LG.k;LG.k=0;_su(k||v)}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#lgp [data-lgok]");if(b){LG.k=lgKind((q("#lge")||{}).value||"");setTimeout(()=>{LG.k=0})}},true);
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-lgg]");if(!b||b.disabled)return;e.preventDefault();
 const sp=b.querySelector("span"),old=sp.textContent;b.disabled=true;b.setAttribute("aria-busy","true");sp.textContent="Connexion avec Google…";
 /* API: GET /api/auth/google (OAuth) → retour avec la session ; le type de compte vient du serveur */
 setTimeout(()=>{b.disabled=false;b.removeAttribute("aria-busy");sp.textContent=old;const a=S.after;S.after=null;setUser(1);say("Connecté avec Google");if(a){scrollTo(0,0);openRec()}},800);
});
V2X.push(()=>{const p=q("#lgp .lgxp");if(p)p.textContent=S.after?"Connectez-vous pour laisser une recommandation.":"Connectez-vous pour accéder à votre compte."});
window.ArtEd=ArtEd;
navTweaks();sync();
render();
/* Exposé pour le débogage et l'intégration */
window.V2CVJ={form:V2Form,openArtReg,openSign,V2,say,closeMenus,onSync:V2X};
})();

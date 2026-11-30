// ===== 03-sources/js/02-v2-artisans.js, ligne 444 =====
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

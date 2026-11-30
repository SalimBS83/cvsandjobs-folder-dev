// ===== 03-sources/js/02-v2-artisans.js, ligne 148 =====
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

// ===== 03-sources/js/02-v2-artisans.js, ligne 161 =====
/* Fenêtres « téléphone » (29/11) : même modèle épuré que « Modifier mon numéro » :
   fenêtre étroite (400 px), texte d'une ligne, champ V1 indicatif + drapeau (telField / pcInit).
   Les drapeaux sont les images SVG intégrées au fichier (fenêtre « Choisir le pays »), pas des emojis
   (absents sur Windows) ni des images distantes. */
const telErr=(d,m)=>{const x=q("#rgE",d);x.textContent=m;x.classList.remove("shk");void x.offsetWidth;x.classList.add("shk")};

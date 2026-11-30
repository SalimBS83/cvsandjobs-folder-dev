// ===== 03-sources/js/02-v2-artisans.js, ligne 769 =====
/* Bouton « À proximité » : libellé selon la langue */
const NEAR={FR:["Autour de moi","Autour de moi : voir les artisans sur la carte"],EN:["Near me","Near me: see artisans on the map"],AR:["بالقرب منّي","بالقرب منّي: عرض الحرفيين على الخريطة"]};

// ===== 03-sources/js/02-v2-artisans.js, ligne 770 =====
function nearLang(l){const t=NEAR[l]||NEAR.FR,nb=q(".mh .v2-near");if(!nb)return;const s=nb.querySelector(".v2-near-t");if(s)s.textContent=t[0];nb.setAttribute("aria-label",t[1])}

// ===== 03-sources/js/02-v2-artisans.js, ligne 762 =====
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

// ===== 03-sources/js/02-v2-artisans.js, ligne 1190 =====
/* 29/11 (page Artisans, Tunisie) : « Délégation » active seulement si UN seul gouvernorat est coché (choix multiple des
   délégations de ce gouvernorat) ; nombre d'artisans au bout de chaque ligne Gouvernorat / Délégation
   (à droite, à gauche en arabe ; chiffres latins, span data-nt non traduit). API: GET /api/artisans/compte?pays=… */
function gvCnt(){const g={},c={};
 P.forEach(p=>{if(p.t!=="a"||getArtCountry(p)!==paysHere())return;const l=v2Loc(p);g[l.g]=(g[l.g]||0)+1;const k=l.g+"|"+l.c;c[k]=(c[k]||0)+1});
 return{g:x=>g[x]||0,d:(gv,dl)=>Object.keys(c).reduce((n,k)=>{const[a,b]=k.split("|");return n+(a===gv&&(dl===b||dl.startsWith(b+" "))?c[k]:0)},0)}}

// ===== 03-sources/js/02-v2-artisans.js, ligne 1195 =====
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

// ===== 03-sources/js/02-v2-artisans.js, ligne 1203 =====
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

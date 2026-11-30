// ===== 03-sources/js/02-v2-artisans.js, ligne 1395 =====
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

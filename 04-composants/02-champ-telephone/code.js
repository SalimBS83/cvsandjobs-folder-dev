// ===== 03-sources/js/01-v1-site.js, ligne 1040 =====
function telField(tel,pref){
 const x=pcSplit(tel,pref?pcBy(pref):pcDefault()),p=x.p,d=x.d.replace(/^0+/,"").slice(0,p.len);
 const ex=pcFmt("98123456789".slice(0,p.len));
 const fl=c=>`<img data-f="${c}" alt="" width="26" height="18" draggable="false">`;
 return `<div class="pcw" id="rgTlW" dir="ltr" data-cc="${p.cc}"><div class="pcc"><button type="button" class="pcb" id="rgTlB" aria-haspopup="listbox" aria-expanded="false" aria-controls="rgTlList" aria-label="Indicatif du pays : ${p.n} ${p.cc}">${fl(p.c)}<b>${p.cc}</b><i aria-hidden="true">▾</i></button><ul class="pcl" id="rgTlList" role="listbox" tabindex="-1" aria-label="Choisir l’indicatif du pays" hidden>${PCC.map(o=>`<li role="option" id="rgTlO${o.cc.slice(1)}" data-cc="${o.cc}" aria-selected="${o.cc===p.cc}">${fl(o.c)}<span class="n">${o.n}</span><b>${o.cc}</b></li>`).join("")}</ul></div><input id="rgTl" type="tel" inputmode="numeric" autocomplete="tel-national" dir="ltr" placeholder="${ex}" aria-label="Numéro de téléphone, sans l’indicatif" value="${pcFmt(d)}"></div>`;
}

// ===== 03-sources/js/01-v1-site.js, ligne 1046 =====
const pcRead=w=>{const p=pcBy(w.dataset.cc),d=w.querySelector("input").value.replace(/\D/g,"").replace(/^0+/,"");return{p,d,tel:d?p.cc+" "+pcFmt(d):""}};

// ===== 03-sources/js/01-v1-site.js, ligne 1048 =====
function pcInit(w,cb){
 const b=w.querySelector(".pcb"),l=w.querySelector(".pcl"),inp=w.querySelector("input"),ops=[...l.children];
 /* les drapeaux viennent de la fenêtre « Choisir le pays » (aucune image en plus) */
 w.querySelectorAll("img[data-f]").forEach(i=>{const m=document.querySelector('#cty .ctyo[data-country="'+i.dataset.f+'"] img');if(m)i.src=m.src});
 let act=0;
 const mark=()=>{ops.forEach((o,i)=>o.classList.toggle("pca",i===act));l.setAttribute("aria-activedescendant",ops[act].id);ops[act].scrollIntoView({block:"nearest"})};
 const open=()=>{act=Math.max(0,ops.findIndex(o=>o.dataset.cc===w.dataset.cc));l.hidden=false;b.setAttribute("aria-expanded","true");mark();l.focus({preventScroll:true})};
 const close=back=>{l.hidden=true;b.setAttribute("aria-expanded","false");if(back)b.focus()};
 const setP=(p,keep)=>{
  w.dataset.cc=p.cc;
  const bi=b.querySelector("img"),oi=ops.find(o=>o.dataset.cc===p.cc).querySelector("img");
  bi.dataset.f=p.c;bi.src=oi.src;b.querySelector("b").textContent=p.cc;
  b.setAttribute("aria-label","Indicatif du pays : "+p.n+" "+p.cc);
  ops.forEach(o=>o.setAttribute("aria-selected",o.dataset.cc===p.cc));
  inp.placeholder=pcFmt("98123456789".slice(0,p.len));
  inp.value=pcFmt(inp.value.replace(/\D/g,"").replace(/^0+/,"").slice(0,p.len));
  const e=document.getElementById("rgE");if(e)e.textContent="";
  if(cb)cb();
 };
 const pick=i=>{setP(pcBy(ops[i].dataset.cc));close(false);inp.focus()};
 b.addEventListener("click",()=>l.hidden?open():close(true));
 b.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();open()}});
 l.addEventListener("keydown",e=>{
  const k=e.key;
  if(k==="ArrowDown"){e.preventDefault();act=(act+1)%ops.length;mark()}
  else if(k==="ArrowUp"){e.preventDefault();act=(act-1+ops.length)%ops.length;mark()}
  else if(k==="Home"){e.preventDefault();act=0;mark()}
  else if(k==="End"){e.preventDefault();act=ops.length-1;mark()}
  else if(k==="Enter"||k===" "){e.preventDefault();pick(act)}
  else if(k==="Escape"){e.preventDefault();close(true)}
  else if(k==="Tab")close(false);
  else if(k.length===1){const i=ops.findIndex(o=>o.textContent.toLowerCase().startsWith(k.toLowerCase()));if(i>=0){act=i;mark()}}
 });
 ops.forEach((o,i)=>{o.addEventListener("mouseenter",()=>{act=i;mark()});o.addEventListener("click",()=>pick(i))});
 inp.addEventListener("input",()=>{
  let v=inp.value;
  /* numéro collé avec indicatif : +216 98 123 456 ou 00216 98 123 456 */
  if(/^\s*(\+|00)/.test(v)){const x=pcSplit(v,pcBy(w.dataset.cc));if(x.p.cc!==w.dataset.cc)setP(x.p);v=x.d}
  const p=pcBy(w.dataset.cc);
  inp.value=pcFmt(v.replace(/\D/g,"").replace(/^0+/,"").slice(0,p.len));
  const e=document.getElementById("rgE");if(e)e.textContent="";
  if(cb)cb();
 });
 if(!pcDoc){pcDoc=true;document.addEventListener("click",e=>{document.querySelectorAll(".pcl:not([hidden])").forEach(l=>{if(!l.parentNode.contains(e.target)){l.hidden=true;const bb=l.parentNode.querySelector(".pcb");if(bb)bb.setAttribute("aria-expanded","false")}})})}
}

// ===== 03-sources/js/02-v2-artisans.js, ligne 31 =====
/* Indicatifs téléphoniques (pays couverts par le site) et nombre de chiffres attendus */
const V2_PHONE=[
 {cc:"+216",c:"Tunisia",n:"Tunisie",f:"🇹🇳",len:8},
 {cc:"+20",c:"Egypt",n:"Égypte",f:"🇪🇬",len:10},
 {cc:"+966",c:"Saudi Arabia",n:"Arabie saoudite",f:"🇸🇦",len:9},
 {cc:"+971",c:"United Arab Emirates",n:"Émirats arabes unis",f:"🇦🇪",len:9},
 {cc:"+974",c:"Qatar",n:"Qatar",f:"🇶🇦",len:8},
 {cc:"+963",c:"Syria",n:"Syrie",f:"🇸🇾",len:9}
];

// ===== 03-sources/js/02-v2-artisans.js, ligne 231 =====
function defaultCC(){const c=(typeof S!=="undefined"&&S.country)||"Tunisia";return (V2_PHONE.find(p=>p.c===c)||V2_PHONE[0]).cc}

// ===== 03-sources/js/02-v2-artisans.js, ligne 234 =====
/* Saisie du téléphone : chiffres uniquement, espaces ajoutés automatiquement */
function telMask(e){const i=e.target,d=i.value.replace(/\D/g,"").slice(0,12);i.value=fmtTel(d)}

// ===== 03-sources/js/02-v2-artisans.js, ligne 368 =====
/* Écran « Votre numéro de téléphone » (étape 1, méthode téléphone) */
/* Badge vert « Vérifié » DANS le champ numéro + champ grisé (28/11) */
const telBadge=(w,on)=>{let b=w.querySelector(".v2vb");
 if(on&&!b){b=document.createElement("span");b.className="v2vb";b.innerHTML=AXI.chk+"Vérifié";w.appendChild(b)}
 if(!on&&b)b.remove();
 w.classList.toggle("v2tok",!!on);const i=w.querySelector("input"),c=w.querySelector(".pcb");i.readOnly=!!on;if(c)c.disabled=!!on};

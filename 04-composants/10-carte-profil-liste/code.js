// ===== 03-sources/js/01-v1-site.js, ligne 31 =====
function card(p){
 const f=p.t==="f";
 const bs=p.k.slice(0,4).map((k,i)=>`<li class="c1">${k}</li>`).join("")+(p.k.length>4?`<li class="c0">+${p.k.length-4}</li>`:"");
 const perso=`${AGE[p.id]} ans · ${p.v}`;
 const pro=(p.t==="a"?"":`<span class="eb">${p.e||EDU[p.id]}</span>`)+`<span class="xb">${XP[p.id]} d’expérience</span>`;
 const ab=p.a||ABT[p.id];
 const right=f?`<div class="rate">${p.rate?`<b>${p.rate}</b><small>${p.u}</small>`:`<b>Tarif sur demande</b>`}</div>`:`<span></span>`;
 return `<article class="card"><div class="cph"><div class="ph" style="background:${p.c}" aria-hidden="true">${avt(p)}</div><div class="cpl"><span class="cpa">${AGE[p.id]} ans</span><span>${p.v}</span></div></div>
 <div class="mid"><div class="name"><h2>${p.n}</h2></div>
 <div class="role">${p.r}</div><div class="meta2"><span class="g perso">${perso}</span><span class="g pro">${pro}</span></div>${ab?`<div class="about">${ab}</div>`:""}${p.t==="a"&&window.ArtEd?ArtEd.mini(p,bs):`<ul class="bad" aria-label="Compétences">${bs}</ul>`}</div>
 <div class="act"><div class="top">${right}</div>
 ${p.t==="a"?rta(p.id):rt(p.id)}<button class="cta" data-pid="${p.id}">Voir plus</button></div></article>`;
}

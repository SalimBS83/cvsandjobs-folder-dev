// ===== 03-sources/js/01-v1-site.js, ligne 1275 =====
function renderProf(){
 const p=P.find(x=>x.id===S.pid),f=p.t==="f",d=dat(p),n=AV[p.id]||0,e=p.e||EDU[p.id]||"";
 const sec=(t,b)=>b&&!(p.t==="a"&&/^(Exp|Form|Lang|Cert)/.test(t))?`<section class="pc"><h3>${t}</h3>${b}</section>`:"";
 const tl=(a,fn)=>`<div class="tlv">${a.map(fn).join("")}</div>${a.length>3?`<button class="l2" data-tlmore="1">${moreTxt(a.length-3)}</button>`:""}`;
 const ex=(x,i)=>`<div class="ti${i>2?" xtra":""}"><span class="dot"></span><div class="tb"><b>${x.t}</b><div class="tc">${x.c}</div><div class="tm"><span class="tp">${x.d}</span>${x.u?`<span class="tp">${x.u}</span>`:""}</div><p>${x.x}</p></div></div>`;
 const fo=(x,i)=>`<div class="ti${i>2?" xtra":""}"><span class="dot"></span><div class="tb"><b>${x.t}</b><div class="tc">${x.u}</div><div class="tm"><span class="tp">${x.y}</span></div></div></div>`;
 const row=(i,l,v,h)=>v?`<a class="cl" href="${h}${v.replace(/ /g,"")}"><span class="cic">${IC[i]}</span><span class="ctx"><small>${l}</small><b>${v}</b></span><span class="chv">${IC.chv}</span></a>`:`<div class="cl off"><span class="cic">${IC[i]}</span><span class="ctx"><small>${l}</small><b>Non communiqué</b></span></div>`;
 const my=S.mine[S.user+":"+p.id],pages=Math.ceil(d.rv.length/PER),pg=Math.min(S.rpg,Math.max(pages-1,0)),T=n?"button":"div",A=T==="button"?' data-sc="1"':"";
 const list=d.rv.slice(pg*PER,pg*PER+PER);
 const car=pages>1?`<div class="cr2"><button class="cnav" data-pg="${pg-1}" aria-label="Précédentes"${pg?"":" disabled"}>‹</button><div class="dots">${Array.from({length:pages},(_,i)=>`<button class="dt${i===pg?" on":""}" data-pg="${i}" aria-label="Page ${i+1}"></button>`).join("")}</div><span class="cpg">${pg+1} / ${pages}</span><button class="cnav" data-pg="${pg+1}" aria-label="Suivantes"${pg<pages-1?"":" disabled"}>›</button></div>`:"";
 const own=OWN()===p.id,hid=HID.has(p.id),tel=hid&&!own?null:d.tel;
 const ports=f?(PORT[p.id]||[]):[];
 const pf=f&&(ports.length||own)?`<section class="pc"><div class="rh"><h3>Portfolio</h3>${own?'<button class="cta padd" data-padd="1">+ Ajouter un projet</button>':""}</div>${ports.length?`<div class="pgrid">${ports.map((o,i)=>`<article class="pj${own?" own":""}"><b>${esc(o.t)}</b>${o.r?`<span class="eb">${esc(o.r)}</span>`:""}<p>${esc(o.d)}</p><a class="pjl" href="${esc(o.l)}" target="_blank" rel="noopener noreferrer nofollow">Voir le projet ↗</a>${own?rmx(`data-pedit="${i}"`,`data-pdel="${i}"`):""}</article>`).join("")}</div>`:"<p>Aucun projet pour le moment. Ajoutez vos réalisations pour convaincre vos futurs clients.</p>"}</section>`:"";
 const ct=p.t==="a"?ctA(p,d,tel,own):`<section class="pc pct"><h3>Contacter ce ${f?"freelance":"candidat"}</h3><p class="cn">${tel?"Si vous êtes intéressé par mon profil, appelez-moi ou envoyez-moi un e-mail.":"Si vous êtes intéressé par mon profil, envoyez-moi un e-mail."} C’est le seul moyen de me contacter.</p><div class="cbar"></div>${row("tel","Téléphone",tel,"tel:")}${row("mail","E-mail",d.mail,"mailto:")}${own?`<label class="own"><input type="checkbox" data-phtog="1"${hid?"":" checked"}><span class="sw"></span><span><b>Afficher mon numéro au public</b><small>${hid?"Désactivé : le public voit « Non communiqué » à la place du numéro.":"Activé : votre numéro est visible par tous les visiteurs."}</small></span></label>`:""}</section>`;
 $("#prof").innerHTML=`<div class="pf"><button class="pfb" data-back="1">← Retour</button>${p.t==="a"&&window.ArtEd?ArtEd.bar(p,own):""}
 <section class="pfh"><div class="phw"><div class="ph" style="background:${p.c}" aria-hidden="true">${avt(p)}</div>${p.t==="a"&&window.ArtEd?ArtEd.photo(p,own):""}</div>
 <div><h1>${p.n}</h1><div class="rl">${p.r}</div>
 <div class="pm"><span>${IC.pin}<b>${p.v}</b>${p.t==="a"&&window.ArtEd?ArtEd.locPen(p,own):""}</span><span>${IC.cal}${AGE[p.id]} ans</span>${p.pos?`<button type="button" class="pmloc" data-mapat="${p.id}" title="Localiser sur la carte"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg><span>Localisation : <u>Voir sur la carte</u></span></button><button type="button" class="pmloc" data-route="${p.id}" title="Itinéraire en voiture"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 3.3C2 11.4 2 11.7 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg><span>🚗 Itinéraire en voiture</span></button>`:""}</div>
 <div class="pm2">${e?`<span class="eb">${e}</span>`:""}<span class="xb">${XP[p.id]} d’expérience</span>${p.t==="a"?(window.ArtEd?ArtEd.badges(p,own):""):`<span class="eb" style="background:var(--b1bg);color:var(--b1)">${p.s}</span>`}</div></div>
 <div class="pfa">
 ${f?`<div class="prc"><div><b>${p.rate||"Tarif sur demande"}</b>${p.rate?`<small>${p.u}</small>`:""}</div></div>`:""}
 <${T} class="prc"${A}>${IC.us}${p.t==="a"?`<div><b>${n?RT[p.id].toFixed(1)+" ★":"Pas encore d’avis"}</b>${n?`<small>${n} avis · Voir les avis</small>`:""}</div>`:`<div><b>${n} recommandation${n>1?"s":""}</b>${n?"<small>Voir les recommandations</small>":""}</div>`}</${T}></div></section>
 <div class="pbody"><div class="pl">
 ${p.t==="a"&&window.ArtEd?ArtEd.about(p,d,own):sec("À propos de moi",d.ab&&`<p>${d.ab}</p>`)}
 ${p.t==="a"&&window.ArtEd?ArtEd.skills(p,own):sec(p.t==="a"?"Ce que je sais faire":"Compétences",`<ul class="pk">${p.k.map(k=>`<li>${k}</li>`).join("")}</ul>`)}
 ${pf}${p.t==="a"?(window.ArtEd?ArtEd.xp(p,own)+ArtEd.gal(p,own):galA(p,own)):""}
 ${sec("Expériences professionnelles",`<div class="hint">Du plus récent au plus ancien</div>${tl(d.ex,ex)}`)}
 ${sec("Formations",`<div class="hint">Du plus récent au plus ancien</div>${tl(d.fo,fo)}`)}
 ${sec("Langues",LG.map(l=>`<div class="lg"><span>${l[0]}</span><span class="eb">${l[1]}</span></div>`).join(""))}
 ${d.ce.length?sec("Certifications",`<div class="cgrid">${d.ce.map(x=>`<div class="cert"><b>${x.t}</b><small>Délivré en : ${x.d}</small>${x.l?`<a href="${esc(x.l)}" target="_blank" rel="noopener noreferrer nofollow">Voir le certificat</a>`:""}</div>`).join("")}</div>`):""}
 </div>${ct}
 <div class="pr2"><section class="pc pr" id="pr"><div class="rh"><h3>${p.t==="a"?"Avis clients":"Recommandations"}</h3><span class="rpn">${n}</span></div>${OWN()===p.id?"":`<div class="rbtn"><button class="cta addrec" data-addrec="1">${p.t==="a"?(my?"Modifier mon avis":"Ajouter votre avis"):(my?"Modifier ma recommandation":"Ajouter votre recommandation")}</button></div>`}${list.length?`<div class="rvl">${list.map(r=>`<div class="rv${r.me?" mine":""}"><div class="ra${r.co?" co":""}">${r.co?IC.bld:ini(r.n)}</div><div class="rbd"><b>${r.n}</b><small>${r.r} · ${r.d}</small>${r.s?`<div class="rsr" aria-label="${r.s} sur 5">${"★".repeat(r.s)}${"☆".repeat(5-r.s)}</div>`:""}<p>${esc(r.t)}</p></div>${r.me?RM:""}</div>`).join("")}</div>`:(p.t==="a"?"<p>Aucun avis pour le moment.</p>":"<p>Aucune recommandation pour le moment.</p>")}${car}</section></div></div></div>`;
 if(p.t==="a"&&window.ArtEd)ArtEd.after(p,own);fitMail();
}
document.addEventListener("change",e=>{if(e.target.matches("[data-phtog]")){e.target.checked?HID.delete(S.pid):HID.add(S.pid);render()}});
document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let x;
 if(x=g("[data-pid]")){S.pid=+x.dataset.pid;S.rpg=0;render();scrollTo(0,0)}
 else if(g("[data-back]")){S.pid=null;render()}
 else if(x=g("[data-copy]")){try{navigator.clipboard.writeText(x.dataset.copy).catch(()=>{})}catch(_){}toast("Copié")}
 else if(g("[data-addrec],[data-redit]"))openRec();
 else if(g("[data-recdel]"))delRec();
 else if(x=g("[data-pg]")){S.rpg=+x.dataset.pg;render();$("#pr").scrollIntoView({block:"nearest"})}
 else if(g("[data-sc]"))$("#pr").scrollIntoView({behavior:"smooth",block:"start"});
 else if(g("[data-lgback]")){S.lg=false;S.after=null;render()}
 else if(g("[data-lgok]")){const a=S.after;S.after=null;setUser(1);if(a){scrollTo(0,0);openRec()}}
 else if(g("[data-padd]"))openPj(-1);
 else if(x=g("[data-pedit]"))openPj(+x.dataset.pedit);
 else if(x=g("[data-pdel]"))delPj(+x.dataset.pdel);
 else if(x=g("[data-tlmore]")){const t=x.previousElementSibling,o=t.classList.toggle("open");x.textContent=o?"Réduire":moreTxt(t.children.length-3)}
 else if(x=g("[data-job]")){S.jid=+x.dataset.job;S.cpg=0;S.pid=null;S.lg=false;render();scrollTo(0,0)}
 else if(x=g("[data-cpg]")){S.cpg=+x.dataset.cpg;render();const t=$("#jautres");if(t)t.scrollIntoView({block:"nearest"})}
 else if(g("[data-jback]")){S.jid=null;render()}
 else if(x=g("[data-coall]")){S.co=x.dataset.coall;S.jid=null;S.t="j";render();scrollTo(0,0)}
 else if(g("[data-coclear]")){S.co=null;render()}
 else if(x=g("[data-goto]")){const t=$("#"+x.dataset.goto);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}
 else if(g("[data-noop]"))e.preventDefault();
});
render();

// ===== 03-sources/js/02-v2-artisans.js, ligne 1453 =====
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

const P=[
{id:1,t:"c",n:"Slim Bensaad",r:"Enseignant",s:"Education",v:"Le Kef, Kef",e:"Bac + 2",x:"5 à 10 ans",a:"Enseignant passionné, je construis des cours clairs et je suis les progrès de chaque élève.",k:["Pédagogie","Gestion de classe","Microsoft Office","Anglais","Moodle","Communication"],c:"#2f5d8a"},
{id:2,t:"c",n:"Aya Bensaad",r:"Analyste de données",s:"Information Technology",v:"Tunis, Tunis",e:"Master",x:"2 à 5 ans",a:"Je transforme des données brutes en tableaux de bord utiles pour décider vite. J’aime expliquer les chiffres simplement et travailler avec des équipes métier, finance et marketing sur des projets variés.",k:["SQL","Power BI","Python","Excel","Statistiques"],c:"#8a3a5d"},
{id:3,t:"c",n:"Mehdi Trabelsi",r:"Comptable",s:"Finance and Banking",v:"Sfax, Sfax",e:"Licence",x:"5 à 10 ans",a:"Comptabilité générale, clôtures mensuelles et déclarations fiscales.",k:["Sage","Fiscalité","Excel","Audit"],c:"#3a7a5d"},
{id:4,t:"c",n:"Salma Gharbi",r:"Responsable marketing",s:"Marketing and Advertising",v:"Sousse, Sousse",e:"Master",x:"5 à 10 ans",a:"Stratégie de marque, campagnes digitales et suivi des résultats.",k:["SEO","Google Ads","Canva","Rédaction","Analytics","Réseaux sociaux"],c:"#7a5d2f"},
{id:5,t:"c",n:"Karim Jlassi",r:"Infirmier",s:"Healthcare",v:"Monastir, Monastir",e:"Licence",x:"2 à 5 ans",a:"Soins généraux, suivi des patients et travail en équipe.",k:["Soins","Urgences","Hygiène","Arabe","Français"],c:"#4a4a8a"},
{id:6,t:"c",n:"Nour Hamdi",r:"Assistante administrative",s:"Retail and E-commerce",v:"Ariana, Ariana",e:"Bac + 2",x:"0 à 2 ans",a:"Gestion d’agenda, facturation et relation client.",k:["Word","Facturation","Accueil"],c:"#2f7a7a"},
{id:7,t:"c",n:"Walid Mejri",r:"Chauffeur livreur",s:"Transport",v:"Nabeul, Nabeul",e:"Bac",x:"5 à 10 ans",a:"Livraison urgente, connaissance du Grand Tunis et du Cap Bon.",k:["Permis B","Conduite défensive","Ponctualité"],c:"#8a4a2f"},
{id:14,t:"c",n:"Neji Juini",r:"Technicien fibre optique",s:"Télécommunications",v:"Menzel Temime, Nabeul",e:"Bac + 2",x:"5 à 10 ans",a:"Installation, raccordement et maintenance des réseaux fibre FTTH.",k:["Fibre optique","Soudure fibre optique","Utilisation d’un OTDR","Tests de continuité","Installation de boîtiers","Déploiement réseau","Lecture de plans","Respect des normes de sécurité"],c:"#2f6f7a"},
{id:8,t:"f",n:"Ines Chaabane",r:"Développeuse Full Stack",s:"Information Technology",v:"Tunis, Tunis",e:"",x:"5 à 10 ans",a:"",k:["React","Node.js","PostgreSQL","TypeScript","Docker","Figma"],c:"#2f5d8a",rate:"50 DT",u:"par heure"},
{id:9,t:"f",n:"Yassine Ben Ali",r:"Graphiste",s:"Design",v:"Sousse, Sousse",e:"",x:"2 à 5 ans",a:"",k:["Illustrator","Logo","Photoshop","Motion"],c:"#8a3a5d",rate:"250 DT",u:"par jour"},
{id:10,t:"f",n:"Rim Dridi",r:"Rédactrice web",s:"Marketing and Advertising",v:"Sfax, Sfax",e:"",x:"2 à 5 ans",a:"",k:["SEO","Rédaction","Traduction","WordPress","Arabe"],c:"#3a7a5d",rate:"25 DT",u:"par heure"},
{id:11,t:"f",n:"Hatem Zouari",r:"Électricien",s:"Construction",v:"Bizerte, Bizerte",e:"",x:"10 ans et plus",a:"",k:["Installation","Dépannage","Tableaux électriques"],c:"#7a5d2f",rate:"",u:""},
{id:12,t:"f",n:"Sarra Mnif",r:"Consultante RH",s:"Ressources humaines",v:"Tunis, Tunis",e:"",x:"5 à 10 ans",a:"",k:["Recrutement","Paie","Droit du travail","Formation"],c:"#4a4a8a",rate:"400 DT",u:"par jour"},
{id:13,t:"f",n:"Oussama Ferjani",r:"Monteur vidéo",s:"Média",v:"Ariana, Ariana",e:"",x:"2 à 5 ans",a:"",k:["Premiere Pro","After Effects","DaVinci"],c:"#2f7a7a",rate:"35 DT",u:"par heure"}];
const S={t:"c",size:"d",user:0,pid:null,jid:null,co:null,cpg:0,js:"rec",lg:false,after:null,rpg:0,mine:{},av:0,xs:new Set(),ss:new Set(),gs:new Set(),cs:new Set(),ms:new Set(),mt:new Set(),ps:new Set(),q:"",qr:"",rg:0,meA:0,rs:5,country:"Tunisia"};
const AGE={14:28,1:38,2:29,3:41,4:34,5:31,6:26,7:44,8:30,9:27,10:33,11:46,12:37,13:28};
const AV={14:4,1:4,2:12,3:0,4:7,5:2,6:0,7:1,8:19,9:6,10:3,11:0,12:9,13:2};
const XP={14:"5–7 ans",1:"7–10 ans",2:"2–5 ans",3:"5–7 ans",4:"7–10 ans",5:"2–5 ans",6:"6–12 mois",7:"+ 10 ans",8:"5–7 ans",9:"2–5 ans",10:"1–2 ans",11:"+ 10 ans",12:"7–10 ans",13:"1–2 ans"};
const EDU={8:"Master",9:"Licence",10:"Licence",11:"Bac + 2",12:"Master",13:"Licence"};
const ABT={8:"Développeuse web : sites, applications et API pour des équipes produit.",9:"Identités visuelles, logos et supports print pour petites entreprises.",10:"Articles de blog, fiches produit et traduction FR, AR et EN.",11:"Installations électriques, dépannage et mise aux normes.",12:"Recrutement, paie et accompagnement des équipes RH en PME.",13:"Montage de vidéos pour réseaux sociaux et publicités."};
const RT={1:4.8,2:4.6,4:4.3,5:5.0,7:4.0,8:4.9,9:4.7,10:4.5,12:4.8,13:4.2};
const MET=["Plombier","Électricien bâtiment","Maçon","Menuisier","Charpentier","Peintre en bâtiment","Carreleur","Jardinier","Traiteur","Pâtissier","Mécanicien","Soudeur","Climaticien","Couturier","Autre"];
const XT=y=>y<1?"1–6 mois":y<2?"1–2 ans":y<5?"2–5 ans":y<7?"5–7 ans":y<10?"7–10 ans":"+ 10 ans";
const nm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const rta=id=>AV[id]?`<div class="stars"><span class="l"><span class="st">★★★★★<i style="width:${RT[id]/5*100}%">★★★★★</i></span><span class="nb">${RT[id].toFixed(1)}</span></span><span class="nt">${AV[id]} avis</span></div>`:`<div class="stars no"><span class="nb">Pas encore d’avis</span></div>`;
const rt=id=>AV[id]?`<div class="stars"><span class="nb">${AV[id]} recommandation${AV[id]>1?"s":""}</span></div>`:`<div class="stars no"><span class="nb">Aucune recommandation</span></div>`;
const $=s=>document.querySelector(s);
const ini=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("");
const avt=p=>p.img?`<img src="${p.img}" alt="">`:ini(p.n);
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
const adH=`<div class="adwrap"><small>Publicité</small><div class="ad lb"><small>Leaderboard</small>728 × 90</div><div class="ad mb"><small>Mobile Banner</small>320 × 100</div></div>`;
const adM=`<div class="adwrap"><small>Publicité</small><div class="ad lb" style="margin:0"><b>Votre publicité ici</b><small>728 × 90 px</small></div><div class="ad mb"><b>Votre publicité ici</b><small>320 × 100 px</small></div></div>`;
function render(){
 const V=S.rg?4:S.lg?2:S.jid?3:S.pid?1:0;$(".wrap").hidden=V>0;$("#prof").hidden=V!==1;$("#lgp").hidden=V!==2;$("#job").hidden=V!==3;$("#reg").hidden=V!==4;$(".hdad").hidden=V===2||V===4;if(V===1)renderProf();if(V===3)renderJob();if(V===4)renderReg();
 let d=(S.t==="j"?J:P).filter(p=>p.t===S.t&&(!S.co||p.n===S.co));
 d=d.filter(p=>(AV[p.id]||0)>=S.av&&(S.t!=="a"||getArtCountry(p)===(CFR[S.country]||"Tunisie"))&&(!S.ps.size||S.ps.has(getArtCountry(p)))&&(!S.xs.size||S.xs.has(p.t==="j"?p.x:XP[p.id]))&&(!S.ss.size||S.ss.has(p.s))&&(!S.gs.size||S.gs.has(v2Loc(p).g))&&(S.t!=="j"||!S.cs.size||p.ct.some(c=>S.cs.has(c)))&&(S.t!=="j"||!S.ms.size||S.ms.has(p.md))&&(S.t!=="a"||!S.mt.size||S.mt.has(p.r))&&(typeof v2Ok!=="function"||v2Ok(p))&&(S.t!=="a"||!S.q||nm(p.k.join(" ")+" "+p.r+" "+(p.a||"")+" "+p.n).includes(S.q)));
 if(S.t!=="j"&&(S.cs.size||S.ms.size)){S.cs.clear();S.ms.clear();sync()}if(S.t==="a"&&S.ss.size){S.ss.clear();sync()}if(S.t!=="a"&&S.mt.size){S.mt.clear();sync()}$("#fdd").dataset.t=S.t;if(S.t==="j")d=jsort(d);$("#srt").hidden=S.t!=="j";$("#aq").hidden=S.t!=="a";document.querySelectorAll(".qb").forEach(b=>b.classList.toggle("on",nm(b.dataset.q)===S.q));$("#sorts").value=S.js;$("#h1").textContent=S.t==="c"?"Candidats":S.t==="f"?"Freelancers":S.t==="a"?"Artisans":"Jobs";
 $("#cnt").textContent=S.t==="j"?d.length+(d.length>1?" offres d’emploi":" offre d’emploi"):d.length+(d.length>1?" profils":" profil");if(S.t==="j"&&S.co)$("#cnt").innerHTML=pl(d.length,"offre")+" chez <b>"+S.co+'</b> <button class="chx" data-coclear="1">× Toutes les offres</button>';
 let h=S.t==="a"?ipromo():"";
 if(!d.length)h+=`<div class="empty">${S.t==="j"?"Aucune offre":"Aucun profil"} ne correspond à vos filtres.<br><button data-reset="1">Réinitialiser les filtres</button></div>`;
 else d.forEach((p,i)=>{h+=S.t==="j"?jobCard(p):card(p);if(i===4)h+=adM});
 $("#list").innerHTML=h;
 document.querySelectorAll("[data-nv]").forEach(b=>b.classList.toggle("on",b.dataset.nv===S.t));fillRail();listAd();listAdM();renderMe();$("#fbn").textContent=S.xs.size+S.ss.size+S.gs.size+(S.t==="j"?S.cs.size+S.ms.size:0)+(S.t==="a"?S.mt.size:0)||"";renderMenu();
 document.querySelectorAll("#sType button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.t));
}
let tt;function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),1800)}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-go]");if(g){S.t=g.dataset.go;render()}
 if(e.target.closest("[data-reset]"))resetAll();
});
function seg(id,fn){$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$(id).querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));fn(b.dataset.v)})}
function setUser(v){S.lg=false;S.rg=0;S.user=+v;$("#sUser").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v==v));render()}
seg("#sType",v=>{S.pid=null;S.jid=null;S.co=null;S.lg=false;S.rg=0;S.t=v;render()});
seg("#sSize",v=>{closeD(true);closeP();$("#frame").className="frame "+v;setTimeout(fillRail,320)});
seg("#sUser",v=>setUser(v));
seg("#sTheme",v=>{document.documentElement.dataset.theme=v});

const F0=[
{k:"xs",t:"Années d’expérience",o:[["1–6 mois", "1–6 mois"], ["6–12 mois", "6–12 mois"], ["1–2 ans", "1–2 ans"], ["2–5 ans", "2–5 ans"], ["5–7 ans", "5–7 ans"], ["7–10 ans", "7–10 ans"], ["+ 10 ans", "+ 10 ans"]]},{k:"ss",t:"Secteur",o:[["Information Technology", "Information Technology"], ["Healthcare", "Healthcare"], ["Finance and Banking", "Finance and Banking"], ["Education", "Education"], ["Manufacturing", "Manufacturing"], ["Retail and E-commerce", "Retail and E-commerce"], ["Marketing and Advertising", "Marketing and Advertising"], ["Transport", "Transport"], ["Design", "Design"], ["Construction", "Construction"], ["Ressources humaines", "Ressources humaines"], ["Média", "Média"], ["Télécommunications", "Télécommunications"]]},{k:"gs",t:"Gouvernorat",o:[["Ariana", "Ariana"], ["Béja", "Béja"], ["Ben Arous", "Ben Arous"], ["Bizerte", "Bizerte"], ["Gabès", "Gabès"], ["Gafsa", "Gafsa"], ["Jendouba", "Jendouba"], ["Kairouan", "Kairouan"], ["Kasserine", "Kasserine"], ["Kébili", "Kébili"], ["Kef", "Kef"], ["Mahdia", "Mahdia"], ["Manouba", "Manouba"], ["Médenine", "Médenine"], ["Monastir", "Monastir"], ["Nabeul", "Nabeul"], ["Sfax", "Sfax"], ["Sidi Bouzid", "Sidi Bouzid"], ["Siliana", "Siliana"], ["Sousse", "Sousse"], ["Tataouine", "Tataouine"], ["Tozeur", "Tozeur"], ["Tunis", "Tunis"], ["Zaghouan", "Zaghouan"]]}];
const CT=["CDI","CDD","Freelance","Stage","CIVP","Intérim","Saisonnier","Al Karama","Temps plein","Temps partiel"];
F0.push({k:"cs",t:"Type de contrat",o:CT.map(c=>[c,c])});
F0.push({k:"ms",t:"Mode de travail",o:["Sur site","Télétravail","Hybride"].map(c=>[c,c])});
F0.push({k:"mt",t:"Métier",o:MET.map(m=>[m,m])});
F0.push({k:"ps",t:"Pays",o:[["Tunisie","🇹🇳 Tunisie"],["Égypte","🇪🇬 Égypte"],["Arabie saoudite","🇸🇦 Arabie saoudite"],["Émirats arabes unis","🇦🇪 Émirats arabes unis"],["Qatar","🇶🇦 Qatar"],["Syrie","🇸🇾 Syrie"]]});
const F=["ps","mt","cs","ms","ss","gs","xs"].map(k=>F0.find(f=>f.k===k));
const sel=k=>k==="av"?(S.av?[String(S.av)]:[]):[...S[k]];
const lab=(k,v)=>F.find(f=>f.k===k).o.find(o=>o[0]===v)[1];
function buildF(){$("#fdd").innerHTML=F.map(f=>`<div class="dd" data-k="${f.k}"><button class="ddb" aria-expanded="false"><span>${f.t}</span><em class="n"></em></button><div class="ddp" hidden>${f.o.map(([v,l])=>`<label><input type="${f.one?"radio":"checkbox"}" name="${f.k}" data-k="${f.k}" data-v="${v}"> ${l}</label>`).join("")}</div></div>`).join("")}
function sync(){let all=0;
 $("#chips").innerHTML=F.map(f=>sel(f.k).map(v=>{all++;return `<span class="chip">${lab(f.k,v)}<button data-rm="${f.k}|${v}" aria-label="Retirer ${lab(f.k,v)}">×</button></span>`}).join("")).join("");
 $("#rst").disabled=!all;
 document.querySelectorAll(".dd").forEach(d=>{const k=d.dataset.k,a=sel(k);d.querySelector(".n").textContent=a.length||"";d.querySelectorAll("input").forEach(i=>i.checked=a.includes(i.dataset.v))})}
function resetAll(){S.av=0;S.xs.clear();S.ss.clear();S.gs.clear();S.cs.clear();S.ms.clear();S.mt.clear();S.ps.clear();S.q="";S.qr="";$("#aqi").value="";sync();if(!inD())render()}
function closeDD(except){document.querySelectorAll(".dd").forEach(d=>{if(d!==except){d.classList.remove("open");d.querySelector(".ddp").hidden=true;d.querySelector(".ddb").setAttribute("aria-expanded","false")}})}
document.addEventListener("click",e=>{
 const b=e.target.closest(".ddb");
 if(b){const d=b.parentElement,o=!d.classList.contains("open");d.classList.toggle("open",o);d.querySelector(".ddp").hidden=!o;b.setAttribute("aria-expanded",o);return}
 const r=e.target.closest("[data-rm]");
 if(r){const[k,v]=r.dataset.rm.split("|");if(k==="av")S.av=0;else S[k].delete(v);sync();if(!inD())render();return}
 if(e.target.closest("#rst")){resetAll();return}
});
document.addEventListener("change",e=>{const i=e.target.closest(".ddp input");if(!i)return;const k=i.dataset.k,v=i.dataset.v;
 if(k==="av"){S.av=+v}else{i.checked?S[k].add(v):S[k].delete(v)}
 sync();if(!inD())render()});
buildF();sync();
document.addEventListener("click",e=>{const b=e.target.closest("[data-nv]");if(b){S.pid=null;S.jid=null;S.co=null;S.lg=false;S.rg=0;S.t=b.dataset.nv;render()}if(e.target.closest(".foot a"))e.preventDefault()});
const PROMO=`<div class="promo"><h3>Vous cherchez un emploi ?</h3><p>Créez votre profil et laissez les recruteurs vous trouver.</p><button class="cta">Créer mon profil</button></div>`;
const promo=()=>S.t==="a"?(S.user===4?`<div class="promo art"><h3>Votre profil est en ligne</h3><p>Complétez-le pour recevoir plus d’appels.</p><button class="cta" data-me="1">Voir mon profil</button></div>`:`<div class="promo art"><h3>Vous êtes artisan ?</h3><p>Créez votre profil gratuit en 2 minutes. Les clients de votre ville vous trouvent et vous appellent.</p><button class="cta" data-reg="1">Je suis artisan, je m’inscris</button></div>`):PROMO;
const ipromo=()=>`<div class="ipromo">${promo().replace('class="promo art"','class="promo art ip"')}</div>`;
const RAD=`<div class="adwrap"><small>Publicité</small><div class="ad mr"><b>Votre publicité ici</b><small>300 × 250 px</small></div></div>`;
function fillRail(){const r=$("#rail");if(!r||getComputedStyle(r).display==="none")return;const h=$("#list").offsetHeight;let u=S.t==="a"?260:0,i=0,html=S.t==="a"?promo():"";
 while((u<h||i<1)&&i<5){html+=RAD;u+=380;i++;if(i===1&&S.t!=="a"){html+=PROMO;u+=260}}
 r.innerHTML=html;railAd()}
function renderMe(){const m=$("#me");if(!m)return;m.hidden=S.user!==1;if(S.user!==1)return;
 m.innerHTML=`<div class="av">SB</div><h3>Slim Bensaad</h3><p class="po">Enseignant</p><div class="mb"><span class="f">Freelance</span><span>Bac + 2</span><span class="x">7–10 ans d’expérience</span></div><div class="rc"><b>4</b><span>Recommandations</span></div>`}
function renderMenu(){const u=S.user,na=$("#npa");
 $("#nauth").hidden=u!==0;$("#accw").hidden=u===0;$("#npub").hidden=u!==2;$("#npubm").hidden=u!==2;$("#npart").hidden=u!==0;$("#npartm").hidden=u!==0;
 if(na)na.innerHTML=u?(u===2?"":`<button class="npi" data-m="me">Mon profil</button>`)+`<button class="npi" data-m="set">Paramètres</button><button class="npi out" data-m="out">Se déconnecter</button>`:`<div class="nprow"><button class="nbt" data-m="login">Se connecter</button><button class="nbt y" data-m="reg">S’inscrire</button></div>`;
 const m=$("#accm");if(m)m.innerHTML=u?(u===2?"":`<button data-m="me">Mon profil</button>`)+`<button data-m="set">Paramètres</button><button class="out" data-m="out">Se déconnecter</button>`:""}
function closeM(){$("#accm").hidden=true;$("#accb").setAttribute("aria-expanded","false")}
document.addEventListener("click",e=>{const b=e.target.closest("#accb");if(b){const o=$("#accm").hidden;$("#accm").hidden=!o;b.setAttribute("aria-expanded",o);return}
 const m=e.target.closest("[data-m]");if(m){const k=m.dataset.m;closeM();if(k==="login"){S.lg=true;S.after=null;render();scrollTo(0,0)}else if(k==="out"){setUser(0)}else if(k==="me"){const o=OWN(),q=P.find(x=>x.id===o);if(q){S.t=q.t;S.pid=o;S.jid=null;S.lg=false;S.rg=0;S.rpg=0;render();scrollTo(0,0)}}return}
 if(!e.target.closest(".acc"))closeM()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});


/* langue */
const LN={FR:"Français",AR:"العربية",EN:"English"};
function closeL(){const m=$("#langm");if(m){m.hidden=true;$("#langb").setAttribute("aria-expanded","false")}}
/* bannière d'entête : FR (1400×250 + version 3:1 pour le mobile), EN et AR (1400×250). Image toujours affichée en entier */
const ADW="assets/bannieres/entete-fr-1400x250.webp",ADF="assets/bannieres/entete-fr-mobile-3x1.webp",ADA="assets/bannieres/entete-ar-1400x250.webp",ADE="assets/bannieres/entete-en-1400x250.webp",hb=$(".ad.hb"),hb0=hb.innerHTML;
const ADEM="assets/bannieres/entete-en-mobile-3x1.webp",ADAM="assets/bannieres/entete-ar-mobile-3x1.webp";
const AD={fr:{w:ADW,f:ADF},en:{w:ADE,f:ADEM},ar:{w:ADA,f:ADAM}},ALT={fr:"CVs &amp; Jobs : Votre métier, votre source de revenus… Élargissez vos opportunités ! Inscrivez-vous gratuitement",en:"CVs &amp; Jobs: Your trade, your source of income… Expand your opportunities! Sign Up for Free!",ar:"CVs &amp; Jobs: حرفتك مصدر رزقك… وسّع فرصك! سجّل مجانًا"};
let adL="fr",adK="";
function adPick(){const a=AD[adL];if(!a)return;const w=hb.clientWidth,h=hb.clientHeight;if(!w||!h)return;const f=a.f&&Math.abs(Math.log(w/h/3))<Math.abs(Math.log(w/h/5.6)),s=f?a.f:a.w,k=adL+(f?"f":"w");if(k===adK)return;adK=k;hb.classList.add("has");hb.classList.toggle("m3",!!f);hb.style.setProperty("--adimg","url("+new URL(s,document.baseURI).href+")")/* sources séparées : chemin absolu car la variable CSS est lue depuis css/ */;hb.innerHTML='<img src="'+s+'" width="'+(f?2172:1400)+'" height="'+(f?724:250)+'" decoding="async" alt="'+ALT[adL]+'">'}
function applyAd(l){adL=l;adK="";if(AD[l])adPick();else{hb.classList.remove("has","m3");hb.style.removeProperty("--adimg");hb.innerHTML=hb0}}
let adRaf=0;new ResizeObserver(()=>{cancelAnimationFrame(adRaf);adRaf=requestAnimationFrame(adPick)}).observe(hb);
applyAd("fr");
/* protection légère des bannières : pas de menu « Enregistrer l'image », pas de glisser-déposer (n'empêche pas les captures d'écran) */
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest(".ad.has"))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(e.target.closest&&e.target.closest(".ad.has"))e.preventDefault()});
/* 1re, 2e et 3e bannières 300×250 (colonne de droite) : une image par langue ; les suivantes restent des emplacements libres */
const RB={fr:"assets/bannieres/colonne-1-fr-300x250.webp",en:"assets/bannieres/colonne-1-en-300x250.webp",ar:"assets/bannieres/colonne-1-ar-300x250.webp"},RALT={fr:"CVs &amp; Jobs : Votre premier emploi ? Faites le premier pas ! Commencez votre parcours professionnel dès aujourd’hui.",en:"CVs &amp; Jobs: First Job? First Step! Start your professional journey today.",ar:"CVs &amp; Jobs: أول وظيفة؟ أول خطوة! ابدأ رحلتك المهنية اليوم."};
const RB2={fr:"assets/bannieres/colonne-2-fr-300x250.webp",en:"assets/bannieres/colonne-2-en-300x250.webp",ar:"assets/bannieres/colonne-2-ar-300x250.webp"},RALT2={fr:"CVs &amp; Jobs : Vous cherchez un emploi adapté ? Les compétences dont vous avez besoin, au même endroit.",en:"CVs &amp; Jobs: Looking for the Right Job? The skills you need, all in one place.",ar:"CVs &amp; Jobs: تبحث عن موظف مناسب؟ الكفاءات التي تحتاجها في مكان واحد."};
const RB3={fr:"assets/bannieres/colonne-3-fr-300x250.webp",en:"assets/bannieres/colonne-3-en-300x250.webp",ar:"assets/bannieres/colonne-3-ar-300x250.webp"},RALT3={fr:"CVs &amp; Jobs : Des opportunités d’emploi dans divers secteurs. Métiers et artisanat, Services, Secteur opérationnel.",en:"CVs &amp; Jobs: Job Opportunities Across Diverse Sectors. Trades &amp; Crafts, Services, Operational Sectors.",ar:"CVs &amp; Jobs: فرص عمل في قطاعات متنوعة. مهن وحرف، خدمات، تشغيلية."};
const LB={fr:"assets/bannieres/liste-desktop-fr.webp",en:"assets/bannieres/liste-desktop-en.webp",ar:"assets/bannieres/liste-desktop-ar.webp"},LR={fr:"2172/341",en:"2172/339",ar:"2172/348"},LALT={fr:"CVs &amp; Jobs : Votre savoir-faire vous ouvre plus de portes. Un emploi adapté à votre expérience… ou des clients à la recherche de vos compétences. Missions indépendantes, Offres d’emploi. Découvrez vos opportunités.",en:"CVs &amp; Jobs: Your skills open more opportunities. A job that matches your experience… or clients who need your expertise. Freelance Jobs, Job Offers. Discover Your Opportunities.",ar:"CVs &amp; Jobs: مهارتك لها أكثر من طريق. وظيفة تناسب خبرتك… أو عملاء يحتاجون مهارتك. فرص توظيف، أعمال مستقلة. اكتشف فرصك."};
function listAd(){const a=document.querySelector("#list .ad.lb");if(!a)return;const s=LB[adL];if(s){a.classList.add("has");a.style.setProperty("--r",LR[adL]);a.innerHTML='<img src="'+s+'" width="1600" height="'+Math.round(1600*LR[adL].split("/")[1]/LR[adL].split("/")[0])+'" decoding="async" alt="'+LALT[adL]+'">'}else{a.classList.remove("has");a.style.removeProperty("--r");a.innerHTML="<b>Votre publicité ici</b><small>728 × 90 px</small>"}}
const MBI={fr:"assets/bannieres/liste-mobile-fr.webp",en:"assets/bannieres/liste-mobile-en.webp",ar:"assets/bannieres/liste-mobile-ar.webp"},MALT={fr:"CVs &amp; Jobs : Vos compétences ouvrent plus de portes. Un emploi adapté à votre expérience… ou des clients à la recherche de vos compétences. Missions indépendantes, Offres d’emploi. Découvrez vos opportunités.",en:"CVs &amp; Jobs: Your skills open more opportunities. A job that matches your experience… or clients who need your expertise. Freelance Jobs, Job Offers. Discover Your Opportunities.",ar:"CVs &amp; Jobs: مهارتك لها أكثر من طريق. وظيفة تناسب خبرتك… أو عملاء يحتاجون مهارتك. فرص توظيف، أعمال مستقلة. اكتشف فرصك."};
function listAdM(){const a=document.querySelector("#list .ad.mb");if(!a)return;const s=MBI[adL];if(s){a.classList.add("has");a.innerHTML='<img src="'+s+'" width="960" height="320" decoding="async" alt="'+MALT[adL]+'">'}else{a.classList.remove("has");a.innerHTML="<b>Votre publicité ici</b><small>320 × 100 px</small>"}}
function railAd(){const sl=document.querySelectorAll("#rail .ad.mr");[[RB,RALT],[RB2,RALT2],[RB3,RALT3]].forEach(([set,alt],i)=>{const a=sl[i];if(!a)return;const s=set[adL];if(s){a.classList.add("has");a.innerHTML='<img src="'+s+'" width="300" height="250" decoding="async" alt="'+alt[adL]+'">'}else{a.classList.remove("has");a.innerHTML="<b>Votre publicité ici</b><small>300 × 250 px</small>"}})}
function setLang(c){document.querySelectorAll("[data-lc]").forEach(b=>b.classList.toggle("on",b.dataset.lc===c));$("#langt").textContent=c;applyAd(c.toLowerCase());railAd();listAd();listAdM()}
document.addEventListener("click",e=>{const lb=e.target.closest("#langb");
 if(lb){const o=$("#langm").hidden;closeM();closeL();if(o){$("#langm").hidden=false;lb.setAttribute("aria-expanded","true")}return}
 const lc=e.target.closest("[data-lc]");if(lc){setLang(lc.dataset.lc);closeL();toast(LN[lc.dataset.lc]+" (maquette)");return}
 closeL()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeL()});

/* menu connexion (tablette/mobile) */
(function(){var am=document.getElementById("nauthm"),ab=document.getElementById("nauthb");if(!am||!ab)return;
function closeA(){am.hidden=true;ab.setAttribute("aria-expanded","false")}
document.addEventListener("click",function(e){if(e.target.closest("#nauthb")){var o=am.hidden;if(typeof closeM==="function")closeM();if(typeof closeP==="function")closeP();if(typeof closeL==="function")closeL();am.hidden=!o;ab.setAttribute("aria-expanded",String(o));return}closeA()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeA()});
})();
/* navbar tablette/mobile : menu + recherche */
const NP={m:$("#nmp"),s:$("#nsp")},NB={m:$("#nmb"),s:$("#nsb")};
function closeP(){for(const k in NP){NP[k].hidden=true;NB[k].setAttribute("aria-expanded","false")}}
function togP(k){const o=NP[k].hidden;closeP();closeM();if(o){NP[k].hidden=false;NB[k].setAttribute("aria-expanded","true");if(k==="s")setTimeout(()=>$("#nsi").focus(),0)}}
NB.m.onclick=()=>togP("m");NB.s.onclick=()=>togP("s");
document.addEventListener("click",e=>{const inP=e.target.closest(".npanel");
 if(inP&&e.target.closest("[data-nv],[data-m],[data-pub],[data-reg]"))closeP();
 else if(!inP&&!e.target.closest(".nbtn"))closeP()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeP()});
const navSearch=v=>{if(S.t==="a"){S.pid=null;S.rg=0;S.lg=false;S.jid=null;S.qr=v;S.q=nm(v.trim());$("#aqi").value=v;render();scrollTo(0,0)}else toast("Recherche : « "+v+" » (maquette)")};
["#nsi","#gs"].forEach(i=>$(i).addEventListener("keydown",e=>{if(e.key==="Enter"){navSearch(e.target.value);closeP()}}));
const inD=()=>$(".side").classList.contains("open");
let snap=null;
function openD(){const r=$(".site").getBoundingClientRect(),t=$(".tool").offsetHeight,y=Math.max(t,r.top),sd=$(".side");snap={xs:[...S.xs],ss:[...S.ss],gs:[...S.gs],cs:[...S.cs],ms:[...S.ms],mt:[...S.mt]};sd.style.top=(y-r.top)+"px";sd.style.height=(innerHeight-y)+"px";sd.classList.add("open");$("#bk").hidden=false;$("#fbtn").classList.add("gone");document.body.style.overflow="hidden"}
function closeD(ok){if(!inD())return;if(!ok&&snap){S.xs=new Set(snap.xs);S.ss=new Set(snap.ss);S.gs=new Set(snap.gs);S.cs=new Set(snap.cs);S.ms=new Set(snap.ms);S.mt=new Set(snap.mt)}$(".side").classList.remove("open");$("#bk").hidden=true;$("#fbtn").classList.remove("gone");document.body.style.overflow="";snap=null;sync();render()}
$("#fbtn").onclick=openD;$("#apply").onclick=()=>closeD(true);$("#cancel").onclick=()=>closeD(false);$("#bk").onclick=()=>closeD(false);
window.addEventListener("resize",fillRail);
const ic=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={pin:ic('<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),cal:ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),tel:ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),mail:ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),cp:ic('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),us:ic('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 3 6"/>')};
const slug=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ /g,".");
const RV=["Je recommande fortement. Travail sérieux, rigoureux et professionnel.", "Excellent profil, ponctuel et à l’écoute. Il a mené plusieurs missions avec nous et a toujours respecté les délais. Je recommande sans hésitation.", "Très bonne collaboration : qualité du travail, esprit d’équipe et vraie capacité à résoudre les problèmes. Une personne fiable, que je recommande vivement à d’autres entreprises."];
const DET={14:{
rv:[{n:"Slim Bensaad",r:"Responsable réseau – Orange Tunisie",d:"21 sept. 2026",t:"Je recommande fortement Neji. Très compétent, sérieux et professionnel. Il maîtrise parfaitement la fibre optique et respecte les délais. Un plaisir de travailler avec lui."},{n:"Tunisie Câble",r:"Entreprise",co:1,d:"28 août 2026",t:"Nous avons confié à Neji plusieurs chantiers de raccordement FTTH. Travail soigné, délais respectés et très bonne communication avec nos équipes."},{n:"Meriem Khmiri",r:"Chef de projet – Tunisie Télécom",d:"10 juil. 2026",t:"Excellent technicien, rigoureux, il maîtrise parfaitement la fibre optique. Il a contribué à plusieurs projets importants avec professionnalisme et esprit d’équipe. Je le recommande."},{n:"Karim Jlassi",r:"Ingénieur réseaux – Société IT",d:"02 mai 2026",t:"Je recommande Neji pour son professionnalisme et sa capacité à résoudre les problèmes sur le terrain. Travail de qualité, bon esprit d’équipe. Une personne fiable et motivée."}],
tel:"+216 22 000 000",mail:"neji.juini@exemple.tn"}};
const LG=[["Français","Courant"],["Arabe","Langue maternelle"],["Anglais","Intermédiaire"]];
const EXN=[["Hela Mansour","Directrice RH – Groupe Atlas"],["Anis Ben Salah","Chef d’équipe – Tunisie Câble"],["Rania Gharbi","Cheffe de projet – Digital Tunis"],["Sofien Trabelsi","Gérant – SARL Horizon"],["Amel Zribi","Responsable qualité – Medis"],["Fares Kallel","Directeur technique – Techno Sud"],["Lina Ben Youssef","Cliente – Sfax"],["Hichem Jebali","Coordinateur – Cap Services"],["Mouna Riahi","Responsable achats – Delta Group"],["Bilel Hamza","Manager – Sahel Logistique"],["Wafa Bouazizi","Cliente – Sousse"],["Marwen Dhaoui","Directeur – Atelier Nord"]];
const MI=p=>Object.entries(S.mine).filter(([k])=>k.split(":")[1]==p.id).map(([k,v])=>({...v,me:k.split(":")[0]==S.user}));
const mix=(a,b)=>a.flatMap((x,i)=>b[i]?[x,b[i]]:[x]).concat(b.slice(a.length));
const CO=[["Digital Tunis","Entreprise",1],["Groupe Atlas","Entreprise",1],["Sahel Logistique","Entreprise",1],["Techno Sud","Entreprise",1]];
/* Localisation « Gouvernorat, Délégation » (28/11) : v2Loc accepte aussi l'ancien ordre et les villes étrangères. */
const V2GOV=new Set(["Ariana","Béja","Ben Arous","Bizerte","Gabès","Gafsa","Jendouba","Kairouan","Kasserine","Kébili","Kef","Mahdia","Manouba","Médenine","Monastir","Nabeul","Sfax","Sidi Bouzid","Siliana","Sousse","Tataouine","Tozeur","Tunis","Zaghouan"]);
window.v2Loc=p=>{const a=String(p&&p.v||"").split(", "),x=a[0]||"",y=a[1]||"";
 if(V2GOV.has(x)&&(!V2GOV.has(y)||y===x))return{g:x,c:y||x};
 if(V2GOV.has(y))return{g:y,c:x};
 return{g:y,c:x}};
const HID=new Set([3,9]);
const MS=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const dt=i=>{const m=8-i,y=2026+Math.floor(m/12),k=((m%12)+12)%12;return String([21,10,28,15,2,18][i%6]).padStart(2,"0")+" "+MS[k]+" "+y};
const dfr=v=>{const [y,m,d]=v.split("-");return +d+" "+MS[+m-1]+" "+y};
const fmtSal=a=>{const f=n=>n.toLocaleString("fr-FR");return a?(a.length>1?a.map(f).join(" – "):f(a[0]))+" TND":"Confidentiel"};
const jsort=d=>{const c=[...d],mx=p=>p.sal?Math.max(...p.sal):-1;return S.js==="old"?c.sort((a,b)=>a.dt.localeCompare(b.dt)):S.js==="sal"?c.sort((a,b)=>mx(b)-mx(a)):c.sort((a,b)=>b.dt.localeCompare(a.dt))};
const J=[
{id:101,t:"j",r:"Teach Lead",n:"Deep Innov",v:"Ariana City, Ariana",s:"Information Technology",x:"5–7 ans",sal:[3500],ct:["CDI","Temps plein"],md:"Sur site",d:"Nous recherchons un Teach Lead pour encadrer une équipe technique, concevoir des solutions innovantes et accompagner la montée en compétence des développeurs.",dt:"2026-09-17"},
{id:102,t:"j",r:"Développeur Full Stack",n:"Smart Technologies",v:"Tunis, Tunis",s:"Information Technology",x:"2–5 ans",sal:[2000,3000],ct:["CDD","Temps plein"],md:"Hybride",d:"Nous recherchons un développeur Full Stack pour contribuer au développement et à la maintenance de nos plateformes web.",dt:"2026-09-15"},
{id:103,t:"j",r:"Marketing Specialist",n:"Media Plus",v:"Sousse, Sousse",s:"Marketing and Advertising",x:"2–5 ans",sal:null,ct:["Freelance"],md:"Télétravail",d:"Nous recherchons un Marketing Specialist pour développer et mettre en œuvre notre stratégie de communication digitale.",dt:"2026-09-12"},
{id:104,t:"j",r:"Chargé de support client",n:"Orange Tunisie",v:"Tunis, Tunis",s:"Télécommunications",x:"1–2 ans",sal:[1200,1500],ct:["CDD","Temps partiel","Intérim"],md:"Sur site",d:"Assurer le traitement des demandes clients, fournir un support de qualité et contribuer à la satisfaction client.",dt:"2026-09-08"},
{id:105,t:"j",r:"Comptable",n:"Cabinet Karray",v:"Sfax, Sfax",s:"Finance and Banking",x:"2–5 ans",sal:[1400,1800],ct:["CDI","Temps plein"],md:"Sur site",d:"Tenue de la comptabilité de plusieurs clients, clôtures mensuelles et déclarations fiscales avec Sage et Excel.",dt:"2026-09-05"},
{id:106,t:"j",r:"Infirmier aux urgences",n:"Clinique El Amen",v:"Monastir, Monastir",s:"Healthcare",x:"1–2 ans",sal:[1300,1700],ct:["CDI","Temps plein"],md:"Sur site",d:"Accueillir et soigner les patients, surveiller les constantes et travailler en équipe de garde au service des urgences.",dt:"2026-09-03"},
{id:107,t:"j",r:"Technicien fibre optique",n:"Tunisie Câble",v:"Nabeul, Nabeul",s:"Télécommunications",x:"2–5 ans",sal:[1100,1400],ct:["CDD","Temps plein","Intérim","Temps partiel"],md:"Sur site",d:"Installer et raccorder les réseaux FTTH, réaliser les soudures, les mesures OTDR et le dépannage chez les clients.",dt:"2026-09-01"},
{id:108,t:"j",r:"Graphiste motion designer",n:"Studio Créa",v:"Sousse, Sousse",s:"Design",x:"2–5 ans",sal:[1500,2000],ct:["Freelance","Temps partiel"],md:"Télétravail",d:"Créer des identités visuelles, des supports print et des animations pour nos clients de l’hôtellerie et du commerce.",dt:"2026-08-30"},
{id:109,t:"j",r:"Chauffeur livreur",n:"Cap Bon Express",v:"Nabeul, Nabeul",s:"Transport",x:"+ 10 ans",sal:[900,1100],ct:["CDI","Temps plein"],md:"Sur site",d:"Livrer des colis et des marchandises dans le Grand Tunis et le Cap Bon, en respectant les délais et la sécurité.",dt:"2026-08-28"},
{id:110,t:"j",r:"Responsable ressources humaines",n:"Groupe Atlas",v:"Tunis, Tunis",s:"Ressources humaines",x:"5–7 ans",sal:[2500,3200],ct:["CDI","Temps plein"],md:"Hybride",d:"Piloter le recrutement, la paie et la formation pour 200 collaborateurs et construire notre politique RH.",dt:"2026-08-25"},
{id:111,t:"j",r:"Enseignant de français",n:"Collège Les Pionniers",v:"Le Kef, Kef",s:"Education",x:"1–2 ans",sal:[1000,1300],ct:["CDD","Temps partiel"],md:"Sur site",d:"Enseigner le français au collège, préparer les cours et suivre les progrès des élèves tout au long de l’année.",dt:"2026-08-20"},
{id:112,t:"j",r:"Monteur vidéo",n:"Production Lumière",v:"Ariana, Ariana",s:"Média",x:"2–5 ans",sal:null,ct:["Freelance"],md:"Télétravail",d:"Monter des films promotionnels et des contenus pour les réseaux sociaux, avec étalonnage et motion design.",dt:"2026-08-18"},
{id:113,t:"j",r:"Stagiaire développeur web",n:"Digital Tunis",v:"Tunis, Tunis",s:"Information Technology",x:"1–6 mois",sal:[600],ct:["Stage","Temps plein"],md:"Hybride",d:"Stage de 6 mois au sein de l’équipe web : développement de nouvelles pages, tests et corrections, avec un mentor dédié.",dt:"2026-08-15"},
{id:114,t:"j",r:"Serveur en salle",n:"Hôtel Mirage",v:"Hammamet, Nabeul",s:"Retail and E-commerce",x:"1–2 ans",sal:[900,1000],ct:["Saisonnier","CDD","Temps plein","Intérim"],md:"Sur site",d:"Accueil et service en salle pour la prochaine saison d’été, dans un hôtel de bord de mer.",dt:"2026-08-12"},
{id:115,t:"j",r:"Assistant administratif",n:"Cap Gestion",v:"Ariana, Ariana",s:"Finance and Banking",x:"6–12 mois",sal:[800],ct:["CIVP","Temps plein"],md:"Sur site",d:"Contrat d’insertion à la vie professionnelle : gestion des dossiers clients, facturation et accueil, avec un tuteur.",dt:"2026-08-10"},
{id:116,t:"j",r:"Agent d’accueil",n:"Centre Médical Ennour",v:"Sousse, Sousse",s:"Healthcare",x:"1–6 mois",sal:null,ct:["Al Karama","Temps plein"],md:"Sur site",d:"Accueillir et orienter les patients, gérer les rendez-vous et le standard téléphonique du centre médical.",dt:"2026-08-08"},
{id:117,t:"j",r:"Ingénieur DevOps",n:"Deep Innov",v:"Ariana City, Ariana",s:"Information Technology",x:"5–7 ans",sal:[3200,4000],ct:["CDI","Temps plein"],md:"Hybride",d:"Automatiser les déploiements, fiabiliser nos plateformes et renforcer la sécurité de nos environnements cloud.",dt:"2026-09-10"},
{id:118,t:"j",r:"Data Engineer",n:"Deep Innov",v:"Ariana City, Ariana",s:"Information Technology",x:"2–5 ans",sal:[2800,3500],ct:["CDI","Temps plein"],md:"Hybride",d:"Construire et maintenir les pipelines de données qui alimentent nos tableaux de bord et nos modèles.",dt:"2026-09-02"},
{id:119,t:"j",r:"Développeur mobile Flutter",n:"Smart Technologies",v:"Tunis, Tunis",s:"Information Technology",x:"2–5 ans",sal:[2200,3000],ct:["CDI","Temps plein"],md:"Hybride",d:"Développer et publier des applications mobiles pour nos clients, avec une équipe produit et design.",dt:"2026-09-06"},
{id:120,t:"j",r:"Conseiller clientèle en boutique",n:"Orange Tunisie",v:"Sousse, Sousse",s:"Télécommunications",x:"1–2 ans",sal:[1100,1400],ct:["CDD","Temps plein"],md:"Sur site",d:"Accueillir les clients en boutique, les conseiller et vendre nos offres mobiles et internet.",dt:"2026-09-04"},
{id:121,t:"j",r:"Technicien réseau mobile",n:"Orange Tunisie",v:"Sfax, Sfax",s:"Télécommunications",x:"2–5 ans",sal:[1500,2000],ct:["CDI","Temps plein"],md:"Sur site",d:"Installer, mesurer et maintenir les équipements du réseau mobile dans la région de Sfax.",dt:"2026-08-29"},
{id:122,t:"j",r:"Community Manager",n:"Media Plus",v:"Tunis, Tunis",s:"Marketing and Advertising",x:"1–2 ans",sal:null,ct:["CDD","Temps partiel"],md:"Télétravail",d:"Animer les réseaux sociaux de plusieurs marques, rédiger les publications et suivre les statistiques.",dt:"2026-08-22"},
{id:123,t:"j",r:"Responsable de boutique",n:"Orange Tunisie",v:"Tunis, Tunis",s:"Télécommunications",x:"5–7 ans",sal:[2200,2800],ct:["CDI","Temps plein"],md:"Sur site",d:"Diriger une boutique de 8 conseillers, atteindre les objectifs de vente et garantir la qualité de l’accueil client.",dt:"2026-08-20"},
{id:124,t:"j",r:"Ingénieur cloud",n:"Orange Tunisie",v:"Tunis, Tunis",s:"Information Technology",x:"5–7 ans",sal:[3000,3800],ct:["CDI","Temps plein"],md:"Hybride",d:"Concevoir et exploiter nos plateformes cloud, automatiser les déploiements et assurer la sécurité des services.",dt:"2026-08-14"},
{id:125,t:"j",r:"Chargé de communication interne",n:"Orange Tunisie",v:"Tunis, Tunis",s:"Marketing and Advertising",x:"2–5 ans",sal:[1800,2300],ct:["CDD","Temps plein"],md:"Hybride",d:"Animer la communication interne : newsletters, événements et intranet, pour informer et fédérer les équipes.",dt:"2026-08-09"}
];
const svgu=x=>"data:image/svg+xml,"+encodeURIComponent(x);
const LOGO={
101:svgu('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="#fff"/><ellipse cx="44" cy="36" rx="34" ry="17" fill="#14141a" stroke="#f2c10f" stroke-width="3"/><text x="44" y="40" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">Deep Innov</text><text x="44" y="72" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="#14141a" text-anchor="middle">Deep Innov</text></svg>'),
102:svgu('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="#e8edff"/><rect x="29" y="14" width="30" height="30" rx="6" fill="none" stroke="#2b4bd8" stroke-width="4"/><rect x="38" y="23" width="12" height="12" rx="2" fill="#2b4bd8"/><path d="M36 8v6M44 8v6M52 8v6M36 44v6M44 44v6M52 44v6" stroke="#2b4bd8" stroke-width="3"/><text x="44" y="70" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2b4bd8" text-anchor="middle">Smart Tech</text></svg>'),
103:svgu('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="#ffe3ea"/><circle cx="44" cy="34" r="19" fill="#e0245e"/><path d="M38 25l16 9-16 9z" fill="#fff"/><text x="44" y="72" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#e0245e" text-anchor="middle">Media Plus</text></svg>'),
104:svgu('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="#ff6a00"/><text x="44" y="50" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">Orange</text></svg>')};
const LC={};J.slice(0,4).forEach(j=>{LC[j.n]=LOGO[j.id]});J.forEach(j=>{j.logo=LC[j.n]||""});
IC.cash=ic('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v.01M18 14v.01"/>');
const COMP='<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 2L8 6L4 6L4 48L15 48L15 39L19 39L19 48L30 48L30 6L26 6L26 2 Z M 10 10L12 10L12 12L10 12 Z M 14 10L16 10L16 12L14 12 Z M 18 10L20 10L20 12L18 12 Z M 22 10L24 10L24 12L22 12 Z M 32 14L32 18L34 18L34 20L32 20L32 22L34 22L34 24L32 24L32 26L34 26L34 28L32 28L32 30L34 30L34 32L32 32L32 34L34 34L34 36L32 36L32 38L34 38L34 40L32 40L32 42L34 42L34 44L32 44L32 48L46 48L46 14 Z M 10 15L12 15L12 19L10 19 Z M 14 15L16 15L16 19L14 19 Z M 18 15L20 15L20 19L18 19 Z M 22 15L24 15L24 19L22 19 Z M 36 18L38 18L38 20L36 20 Z M 40 18L42 18L42 20L40 20 Z M 10 21L12 21L12 25L10 25 Z M 14 21L16 21L16 25L14 25 Z M 18 21L20 21L20 25L18 25 Z M 22 21L24 21L24 25L22 25 Z M 36 22L38 22L38 24L36 24 Z M 40 22L42 22L42 24L40 24 Z M 36 26L38 26L38 28L36 28 Z M 40 26L42 26L42 28L40 28 Z M 10 27L12 27L12 31L10 31 Z M 14 27L16 27L16 31L14 31 Z M 18 27L20 27L20 31L18 31 Z M 22 27L24 27L24 31L22 31 Z M 36 30L38 30L38 32L36 32 Z M 40 30L42 30L42 32L40 32 Z M 10 33L12 33L12 37L10 37 Z M 14 33L16 33L16 37L14 37 Z M 18 33L20 33L20 37L18 37 Z M 22 33L24 33L24 37L22 37 Z M 36 34L38 34L38 36L36 36 Z M 40 34L42 34L42 36L40 36 Z M 36 38L38 38L38 40L36 40 Z M 40 38L42 38L42 40L40 40 Z M 10 39L12 39L12 44L10 44 Z M 22 39L24 39L24 44L22 44 Z M 36 42L38 42L38 44L36 44 Z M 40 42L42 42L42 44L40 44Z"/></svg>';

/* DEMO logos (formats large / carré / haut) : à retirer en prod, le backend fournira p.logo */
J[0].logo="assets/logos-entreprises-demo/offre-1-logo-large.jpg";J[1].logo="assets/logos-entreprises-demo/offre-2-logo-carre.png";J[2].logo="assets/logos-entreprises-demo/offre-3-logo-haut.png";
const jobCard=p=>`<article class="jc">${lgt(p)}
 <div class="jm"><h2>${p.r}</h2><div class="co">${p.n}</div>
 <div class="jl"><span>${IC.pin}${p.v}</span><span>${IC.cash}${fmtSal(p.sal)}</span></div>
 <p class="jd">${p.d}</p><ul class="jts">${[...p.ct,p.md].map(t=>`<li>${t}</li>`).join("")}</ul></div>
 <div class="jr"><time datetime="${p.dt}">Publié le ${dfr(p.dt)}</time><button class="cta" data-job="${p.id}">Voir plus <span aria-hidden="true">→</span></button></div></article>`;
const lgt=p=>p.logo?`<img class="lg2 lgi" src="${p.logo}" alt="Logo ${p.n}">`:`<div class="lg2 nolg" aria-hidden="true">${COMP}</div>`;
IC.web=ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>');
const CP={
"Deep Innov":{ab:"Deep Innov conçoit des solutions logicielles innovantes pour les banques et les assurances. Ses 80 ingénieurs travaillent en méthodes agiles depuis Ariana City.",sz:"50–200 employés",hq:"Ariana City, Ariana",yr:2015,web:"https://deepinnov.exemple.tn",mail:"recrutement@deepinnov.exemple.tn",av:["Télétravail 2 jours par semaine","Budget annuel de formation","Assurance santé de groupe"]},
"Smart Technologies":{ab:"Smart Technologies développe des plateformes web et mobiles pour des clients en Tunisie et en Europe. L’entreprise mise sur la qualité du code et la montée en compétence.",sz:"50–200 employés",hq:"Tunis, Tunis",yr:2012,web:"https://smart-tech.exemple.tn",mail:"jobs@smart-tech.exemple.tn",av:["Horaires flexibles","Prime annuelle sur objectifs","Journées de formation payées"]},
"Media Plus":{ab:"Media Plus est une agence de communication qui accompagne des marques tunisiennes sur le digital, la vidéo et les réseaux sociaux.",sz:"10–50 employés",hq:"Sousse, Sousse",yr:2018,web:"https://mediaplus.exemple.tn",mail:"contact@mediaplus.exemple.tn",av:["Missions variées et créatives","Travail à distance possible","Primes sur résultats"]},
"Orange Tunisie":{ab:"Orange Tunisie est un opérateur de télécommunications qui propose des services mobiles, internet et fibre aux particuliers et aux entreprises dans tout le pays.",sz:"Plus de 1 000 employés",hq:"Tunis, Tunis",yr:2010,web:"https://orange.exemple.tn",mail:"recrutement@orange.exemple.tn",av:["Assurance santé et prévoyance","Prime de performance","Offres mobiles pour le personnel"]},
"Cabinet Karray":{ab:"Cabinet d’expertise comptable qui accompagne une trentaine de PME de la région de Sfax en comptabilité, fiscalité et conseil de gestion.",sz:"10–50 employés",hq:"Sfax, Sfax",yr:2005,web:"",mail:"recrutement@karray.exemple.tn",av:["Formation continue","Horaires réguliers","Bonne ambiance d’équipe"]},
"Clinique El Amen":{ab:"Clinique privée de 120 lits qui propose des soins de médecine, de chirurgie et d’urgences, avec plus de 300 professionnels de santé.",sz:"200–1 000 employés",hq:"Monastir, Monastir",yr:1998,web:"https://clinique-elamen.exemple.tn",mail:"rh@clinique-elamen.exemple.tn",av:["Prime de garde","Assurance santé","Formations médicales"]},
"Tunisie Câble":{ab:"Entreprise de déploiement de réseaux de télécommunications et de fibre optique pour les opérateurs et les collectivités du Cap Bon.",sz:"50–200 employés",hq:"Nabeul, Nabeul",yr:2009,web:"",mail:"emploi@tunisie-cable.exemple.tn",av:["Équipements de sécurité fournis","Prime de déplacement","Formation sur les nouvelles technologies"]},
"Studio Créa":{ab:"Studio de création graphique et audiovisuelle pour l’hôtellerie, le commerce et l’événementiel.",sz:"1–10 employés",hq:"Sousse, Sousse",yr:2019,web:"https://studiocrea.exemple.tn",mail:"hello@studiocrea.exemple.tn",av:["Projets créatifs variés","Travail à distance possible","Matériel professionnel fourni"]},
"Cap Bon Express":{ab:"Société de livraison express de colis et de marchandises entre le Cap Bon et le Grand Tunis, avec une flotte de 40 véhicules.",sz:"10–50 employés",hq:"Nabeul, Nabeul",yr:2014,web:"",mail:"recrutement@capbon-express.exemple.tn",av:["Véhicule d’entreprise","Prime de ponctualité","Assurance du personnel"]},
"Groupe Atlas":{ab:"Groupe industriel de 200 collaborateurs actif dans l’agroalimentaire et la distribution, avec des sites à Tunis et à Bizerte.",sz:"200–1 000 employés",hq:"Tunis, Tunis",yr:1995,web:"https://groupe-atlas.exemple.tn",mail:"rh@groupe-atlas.exemple.tn",av:["Prime de fin d’année","Assurance santé de groupe","Télétravail 1 jour par semaine"]},
"Collège Les Pionniers":{ab:"Établissement scolaire privé qui accueille 600 élèves, avec une pédagogie centrée sur le suivi individuel.",sz:"10–50 employés",hq:"Le Kef, Kef",yr:2007,web:"",mail:"direction@pionniers.exemple.tn",av:["Calendrier scolaire","Formation pédagogique","Équipe soudée"]},
"Production Lumière":{ab:"Maison de production audiovisuelle spécialisée dans les films publicitaires, les reportages et les contenus pour les réseaux sociaux.",sz:"1–10 employés",hq:"Ariana, Ariana",yr:2017,web:"https://productionlumiere.exemple.tn",mail:"production@lumiere.exemple.tn",av:["Matériel de tournage professionnel","Projets pour de grandes marques","Horaires adaptés aux tournages"]},
"Digital Tunis":{ab:"Agence digitale qui crée des sites, des applications et des boutiques en ligne pour des startups et des PME.",sz:"10–50 employés",hq:"Tunis, Tunis",yr:2016,web:"https://digitaltunis.exemple.tn",mail:"jobs@digitaltunis.exemple.tn",av:["Mentor dédié","Matériel fourni","Possibilité d’embauche après le stage"]},
"Hôtel Mirage":{ab:"Hôtel 4 étoiles de bord de mer de 220 chambres à Hammamet, avec une forte saison d’été.",sz:"200–1 000 employés",hq:"Hammamet, Nabeul",yr:2003,web:"https://hotel-mirage.exemple.tn",mail:"emploi@hotel-mirage.exemple.tn",av:["Repas fournis","Pourboires partagés","Logement possible"]},
"Cap Gestion":{ab:"Cabinet de conseil en gestion et en organisation pour les PME, installé à Ariana depuis plus de dix ans.",sz:"10–50 employés",hq:"Ariana, Ariana",yr:2013,web:"",mail:"rh@capgestion.exemple.tn",av:["Tuteur dédié","Formation en entreprise","Horaires réguliers"]},
"Centre Médical Ennour":{ab:"Centre médical pluridisciplinaire qui réunit une vingtaine de médecins spécialistes et un laboratoire d’analyses.",sz:"10–50 employés",hq:"Sousse, Sousse",yr:2011,web:"",mail:"recrutement@ennour.exemple.tn",av:["Horaires réguliers","Formation à l’accueil des patients","Ambiance conviviale"]}};
const JD={
101:["Bac + 5 (ingénieur)",1,"2026-11-15",["Encadrer une équipe de 6 développeurs","Concevoir l’architecture des solutions","Animer les revues de code et la montée en compétence"],["5 ans d’expérience dont 2 en encadrement","Maîtrise de Java ou Node.js et des API REST","Sens de la communication et du leadership"]],
102:["Bac + 3 minimum",2,"2026-11-10",["Développer de nouvelles fonctionnalités web","Maintenir et améliorer les plateformes existantes","Écrire des tests et participer aux revues de code"],["Expérience en React et Node.js","Connaissance de PostgreSQL et de Git","Autonomie et goût du travail en équipe"]],
103:["Bac + 3",1,"2026-11-05",["Définir et suivre le plan de communication digitale","Gérer les campagnes sur les réseaux sociaux","Mesurer les résultats et proposer des améliorations"],["Expérience en marketing digital","Maîtrise de Meta Ads et de Google Analytics","Excellente expression écrite en français"]],
104:["Bac",3,"2026-10-30",["Traiter les demandes clients par téléphone et par écrit","Résoudre les incidents ou les transmettre au bon service","Suivre la satisfaction et signaler les problèmes récurrents"],["Aisance à l’oral en arabe et en français","Sens du service et patience","Maîtrise des outils bureautiques"]],
105:["Licence",1,"2026-11-12",["Tenir la comptabilité de plusieurs clients","Préparer les clôtures mensuelles et les déclarations fiscales","Établir les bilans annuels avec l’expert-comptable"],["Licence en comptabilité","Bonne connaissance de Sage et d’Excel","Rigueur et respect des délais"]],
106:["Licence en soins infirmiers",2,"2026-11-20",["Accueillir et prendre en charge les patients","Surveiller les constantes et administrer les soins","Travailler en équipe de garde"],["Diplôme d’infirmier reconnu","Première expérience aux urgences appréciée","Calme et réactivité en situation de stress"]],
107:["Bac + 2",2,"2026-11-08",["Installer et raccorder les câbles fibre optique","Réaliser les soudures et les mesures OTDR","Dépanner les installations chez les clients"],["Formation en télécommunications","Expérience FTTH souhaitée","Permis B et sens de la sécurité"]],
108:["Bac + 3",1,"2026-11-03",["Créer des logos et des chartes graphiques","Produire des animations courtes pour les réseaux sociaux","Préparer les fichiers pour l’impression"],["Maîtrise d’Illustrator, Photoshop et After Effects","Portfolio à jour","Respect des délais et écoute des retours"]],
109:["Bac",3,"2026-10-28",["Livrer les colis dans le Grand Tunis et le Cap Bon","Organiser sa tournée et suivre les bons de livraison","Veiller au bon état du véhicule"],["Permis B en cours de validité","Bonne connaissance des routes","Ponctualité et sens du contact"]],
110:["Bac + 5",1,"2026-11-18",["Piloter le recrutement et l’intégration","Superviser la paie et l’administration du personnel","Construire le plan de formation"],["5 ans d’expérience en RH","Très bonne connaissance du droit du travail tunisien","Leadership et sens de la confidentialité"]],
111:["Licence",2,"2026-10-31",["Enseigner le français aux classes de collège","Préparer les cours et corriger les devoirs","Suivre les progrès des élèves et informer les parents"],["Licence en lettres françaises","Expérience d’enseignement souhaitée","Pédagogie et patience"]],
112:["Bac + 3",1,"2026-11-02",["Monter des films publicitaires et des reportages","Réaliser l’étalonnage et le mixage","Adapter les vidéos aux réseaux sociaux"],["Maîtrise de Premiere Pro et de DaVinci Resolve","Sens du rythme et du détail","Disponibilité pour des tournages ponctuels"]],
113:["Bac + 2 à Bac + 3",2,"2026-10-25",["Développer de nouvelles pages web","Corriger des bugs avec l’aide d’un mentor","Participer aux réunions d’équipe"],["Étudiant en informatique","Bases en HTML, CSS et JavaScript","Curiosité et envie d’apprendre"]],
114:["Aucun diplôme exigé",6,"2026-11-30",["Accueillir les clients et prendre les commandes","Assurer le service en salle et en terrasse","Veiller à la propreté des espaces"],["Première expérience en restauration appréciée","Bon contact et présentation soignée","Disponible de juin à septembre"]],
115:["Bac + 2",1,"2026-11-06",["Gérer les dossiers clients","Établir les factures et suivre les paiements","Accueillir les visiteurs et répondre au téléphone"],["Diplômé depuis moins de 3 ans","Éligible au contrat CIVP","Maîtrise de Word et d’Excel"]],
116:["Bac",1,"2026-11-14",["Accueillir et orienter les patients","Gérer les rendez-vous et le standard","Tenir à jour les dossiers administratifs"],["Éligible au programme Al Karama","Bon contact et discrétion","Aisance en arabe et en français"]],
117:["Bac + 5",1,"2026-11-22",["Automatiser les déploiements et l’infrastructure","Surveiller les plateformes et gérer les incidents","Améliorer la sécurité des environnements"],["5 ans d’expérience DevOps","Maîtrise de Docker, Kubernetes et CI/CD","Bonne connaissance d’un cloud public"]],
118:["Bac + 5",1,"2026-11-16",["Construire et maintenir les pipelines de données","Modéliser les entrepôts de données","Garantir la qualité des données"],["Expérience en Python et SQL","Connaissance d’Airflow ou équivalent","Esprit d’analyse"]],
119:["Bac + 3",1,"2026-11-09",["Développer des applications mobiles avec Flutter","Intégrer les API et les services de paiement","Publier et suivre les applications sur les stores"],["2 ans d’expérience en Flutter ou React Native","Bonne connaissance de Git","Sens du détail dans l’interface"]],
120:["Bac",2,"2026-10-29",["Accueillir les clients en boutique","Conseiller et vendre les offres mobiles et internet","Suivre les ventes et les objectifs"],["Sens de la vente et du service","Aisance relationnelle","Présentation soignée"]],
121:["Bac + 3",2,"2026-11-11",["Installer et maintenir les équipements radio","Réaliser les mesures et les optimisations","Intervenir sur les pannes du réseau"],["Formation en télécommunications","Expérience en réseaux mobiles","Permis B et disponibilité pour des déplacements"]],
122:["Bac + 3",1,"2026-10-27",["Animer les réseaux sociaux de plusieurs marques","Rédiger les publications et répondre aux messages","Suivre les statistiques chaque semaine"],["Excellente écriture en français et en arabe","Bonne connaissance des réseaux sociaux","Créativité et réactivité"]],
123:["Bac + 3",1,"2026-11-17",["Diriger une équipe de 8 conseillers","Suivre les ventes et les objectifs mensuels","Garantir la qualité de l’accueil en boutique"],["5 ans d’expérience en vente ou en retail","Expérience en management d’équipe","Sens du service client et leadership"]],
124:["Bac + 5",1,"2026-11-24",["Concevoir et faire évoluer l’architecture cloud","Automatiser les déploiements et la supervision","Assurer la sécurité et la disponibilité des services"],["5 ans d’expérience en cloud","Maîtrise d’AWS ou d’Azure et de Terraform","Bonne connaissance de la sécurité"]],
125:["Bac + 3",1,"2026-11-04",["Rédiger les newsletters et les articles de l’intranet","Organiser les événements internes","Mesurer l’impact des actions de communication"],["Expérience en communication d’entreprise","Excellente écriture en français","Organisation et créativité"]]};
const pl=(n,w)=>n+" "+w+(n>1?"s":"");
IC.doc=ic('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>');
IC.mon=ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>');
IC.cap=ic('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>');
IC.up=ic('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>');
IC.bag=ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>');
IC.ext=ic('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>');
const TG={"Deep Innov":"Innovation digitale pour un avenir meilleur.","Smart Technologies":"Des plateformes web et mobiles qui fonctionnent.","Media Plus":"La communication qui fait parler de vous.","Orange Tunisie":"Le numérique au service de tous.","Cabinet Karray":"Comptabilité et conseil pour les PME de Sfax.","Clinique El Amen":"Des soins de qualité, près de chez vous.","Tunisie Câble":"Le réseau qui relie le Cap Bon.","Studio Créa":"Créer des images qui marquent.","Cap Bon Express":"Livraison rapide entre le Cap Bon et Tunis.","Groupe Atlas":"Un groupe industriel tourné vers l’avenir.","Collège Les Pionniers":"Chaque élève compte.","Production Lumière":"Des histoires en images.","Digital Tunis":"Le digital pour les startups et les PME.","Hôtel Mirage":"L’accueil au bord de la mer.","Cap Gestion":"Organiser pour mieux grandir.","Centre Médical Ennour":"La santé avec des spécialistes réunis."};
Object.entries(TG).forEach(([k,v])=>{CP[k].tg=v});
const clean=h=>h.replace(/<(?!\/?(p|br|strong|b|em|i|ul|ol|li)\b)[^>]*>/gi,"").replace(/<(\/?)(p|br|strong|b|em|i|ul|ol|li)\b[^>]*>/gi,"<$1$2>");
const FMT={101:["ul","olb"],102:["txt","ulb"],103:["ul","txt"],104:["txt","txt"],105:["ol","ul"],106:["ul","ol"],107:["txt","dash"],108:["ul","ulb"],109:["txt","dash"],110:["ul","ol"],111:["txt","ul"],112:["ul","txt"],117:["ol","ulb"],118:["ul","ol"],121:["txt","dash"]};
const mkList=(a,k)=>{const t=k.startsWith("ol")?"ol":"ul",b=k.endsWith("b");return "<"+t+">"+a.map((x,i)=>"<li>"+(b&&i===0?"<strong>"+x+"</strong>":x)+"</li>").join("")+"</"+t+">"};
const mkDesc=(d,mi,k)=>k==="txt"?"<p>"+d+"</p><p>Au quotidien : "+mi.map(t=>t.charAt(0).toLowerCase()+t.slice(1)).join(" ; ")+".</p>":"<p>"+d+"</p><p><strong>Vos missions</strong></p>"+mkList(mi,k);
const mkReq=(a,k)=>k==="txt"?"<p>"+a.join(". ")+".</p>":k==="dash"?"<p>"+a.map(x=>"- "+x).join("<br>")+"</p>":mkList(a,k);
function renderJob(){
 const p=J.find(x=>x.id===S.jid),c=CP[p.n],[ne,po,lm,mi,pf]=JD[p.id],oth=J.filter(j=>j.n===p.n&&j.id!==p.id);
 const sim=J.filter(j=>j.n!==p.n).map(j=>[j,(j.s===p.s?3:0)+(j.ct.some(t=>p.ct.includes(t))?1:0)+(j.v===p.v?1:0)]).sort((a,b)=>b[1]-a[1]||b[0].dt.localeCompare(a[0].dt)).slice(0,4).map(a=>a[0]);
 const sr=j=>`<button class="sim" data-job="${j.id}">${lgt(j)}<span class="simt"><b>${j.r}</b><em>${j.n}</em><span class="siml">${j.v} · ${fmtSal(j.sal)}</span><small>Publié le ${dfr(j.dt)}</small></span></button>`;
 const oc=j=>`<button class="oc" data-job="${j.id}"><b>${j.r}</b><span class="ol">${j.v} · ${fmtSal(j.sal)}</span><div class="opl">${j.ct.map(t=>`<i>${t}</i>`).join("")}<i class="g">${j.md}</i></div><span class="od">Publié le ${dfr(j.dt)}</span><span class="chv">${IC.chv}</span></button>`;
 const fm=FMT[p.id]||["txt","ul"];
 const LV=["Bac","Bac + 2","Bac + 3","Bac + 5"];
 const nlv=t=>{t=t.replace(/ \(.*\)/,"");if(/ à /.test(t))return t.split(" à ");if(/minimum/.test(t)){const b=t.replace(" minimum",""),i=LV.indexOf(b);return [b,LV[Math.min(i+1,3)]].filter((v,j,a)=>a.indexOf(v)===j)}return [t.replace("Licence en soins infirmiers","Licence")]};
 const pls=a=>`<ul class="jts">${a.map(t=>`<li>${t}</li>`).join("")}</ul>`;
 const nl=nlv(ne);
 const bd=a=>a.map(t=>`<span class="bdg">${t}</span>`).join("");
 const kr=(l,v,c,d)=>`<div class="jk${c?" "+c:""}"><dt>${l}</dt><dd${d?` class="${d}"`:""}>${v}</dd></div>`;
 const sub="mailto:"+c.mail+"?subject="+encodeURIComponent("Candidature – "+p.r);
 const lc=t=>t.charAt(0).toLowerCase()+t.slice(1);
 const pages=Math.ceil(oth.length/3),pg=Math.min(S.cpg,Math.max(pages-1,0)),list=oth.slice(pg*3,pg*3+3);
 const car=pages>1?`<div class="cr2"><button class="cnav" data-cpg="${pg-1}" aria-label="Précédentes"${pg?"":" disabled"}>‹</button><div class="dots">${Array.from({length:pages},(_,i)=>`<button class="dt${i===pg?" on":""}" data-cpg="${i}" aria-label="Page ${i+1}"></button>`).join("")}</div><span class="cpg">${pg+1} / ${pages}</span><button class="cnav" data-cpg="${pg+1}" aria-label="Suivantes"${pg<pages-1?"":" disabled"}>›</button></div>`:"";
 $("#job").innerHTML=`<div class="jp">
 <nav class="bcr" aria-label="Fil d’Ariane"><button data-nv="c">Accueil</button><span>›</span><button data-jback="1">Offres d’emploi</button><span>›</span><span>${p.r}</span></nav>
 <div class="jbody"><div class="jmain">
 <section class="pc jh j1"><div class="jcov${c.cover?"":" dflt"}"${c.cover?` style="background-image:url('${c.cover}')"`:""}></div>
 <div class="jhb"><div class="jlg">${lgt(p)}</div><div class="jhm"><small class="jlab">À propos de l’entreprise</small><h2>${p.n}</h2><div class="jtg">${c.tg}</div>
 <div class="jmeta"><span>${IC.pin}${c.hq}</span><span>${IC.bld}${p.s}</span>${c.web?`<a href="${c.web}" target="_blank" rel="noopener noreferrer nofollow">Site web</a>`:""}</div></div></div>
 <div class="jci"><p class="jcd">${c.ab}</p></div></section>
 <section class="pc jb1 j2"><div class="jeye"><i></i>Publié le ${dfr(p.dt)}</div><h1>${p.r}</h1>
 <h3>Description du poste</h3><div class="rt">${clean(mkDesc(p.d,mi,fm[0]))}</div>
 <h3>Exigences</h3><div class="rt">${clean(mkReq(pf,fm[1]))}</div></section>
 ${oth.length?`<section class="pc j5" id="jautres"><div class="hrow"><h3>Offres de ${p.n}</h3><span class="cpg">${pl(oth.length,"autre")} ${oth.length>1?"offres":"offre"}</span></div><div class="ogrid">${list.map(oc).join("")}</div>${car}</section>`:""}
 </div>
 <aside class="jaside">
 <section class="pc pct j3"><h3>Contacter l’entreprise</h3><p class="cn">Intéressé par cette offre ? Envoyez votre candidature avec votre CV par e-mail.</p><div class="cbar"></div><a class="cl" href="${sub}"><span class="cic">${IC.mail}</span><span class="ctx"><small>E-mail</small><b>${c.mail}</b></span><span class="chv">${IC.chv}</span></a></section>
 <section class="pc jkc j4"><h3>Informations clés</h3><dl class="jkl">${kr("Lieu",p.v,"lc")}${kr("Type de contrat",bd(p.ct),"ct")}${kr("Mode de travail",bd([p.md]),"md")}${kr("Niveau d’études",bd(nl),"ed")}${kr("Expérience",p.x.replace("+ 10 ans","Plus de 10 ans"),"xp")}${kr("Salaire",p.sal?fmtSal(p.sal)+" / mois":"Confidentiel","sal",p.sal?"":"mut")}</dl></section>
 <section class="pc jsm j6"><h3>Offres similaires</h3>${sim.map(sr).join("")}</section></aside>
 </div></div>`;
 fitMail()}
$("#sorts").onchange=e=>{S.js=e.target.value;render()};
const NOW="2026-10";
const ymf=v=>{const [y,m]=v.split("-");return MS[+m-1]+" "+y};
const mdiff=(a,b)=>{const [y1,m1]=a.split("-"),[y2,m2]=b.split("-");return (y2-y1)*12+(m2-m1)};
const dur=n=>{n=Math.max(n,1);const y=Math.floor(n/12),m=n%12;return y?y+(y>1?" ans":" an")+(m?" "+m+" mois":""):n+" mois"};
const moreTxt=n=>n>1?"Voir les "+n+" autres":"Voir 1 autre";
const RAW={
14:{ab:"Technicien fibre optique avec plus de 5 ans d’expérience dans l’installation, le raccordement et la maintenance des réseaux FTTH. Rigoureux et ponctuel, je travaille dans le respect des normes de sécurité et des délais. Je maîtrise la soudure, les mesures OTDR et le dépannage chez le client, et je souhaite mettre mes compétences au service d’une entreprise dynamique.",
ex:[["Technicien de déploiement FTTH","Orange Tunisie · Tunisie","2025-11",null,"Déploiement des réseaux fibre optique, pose des câbles, installation des boîtiers de raccordement, soudure des fibres, tests de continuité et intervention sur les pannes."],["Technicien installation et dépannage fibre optique","Tunisie Télécom · Tunisie","2024-01","2025-10","Installation et raccordement des câbles, tirage, soudure, tests et mesures, maintenance des réseaux et dépannage chez les clients."],["Technicien réseaux","Tunisie Câble · Nabeul","2022-03","2023-12","Tirage de câbles, raccordement des abonnés et maintenance préventive des armoires de distribution."],["Aide-technicien télécoms","Sous-traitant télécoms · Nabeul","2021-07","2022-02","Assistance aux équipes d’installation, préparation du matériel et relevés sur chantier."]],
fo:[["Technicien spécialisé en télécommunications","Centre de formation professionnelle · Nabeul","2019-09","2021-06"],["Formation complémentaire en fibre optique FTTH","Centre de formation télécoms · Tunis","2021-09","2021-12"],["Baccalauréat technique","Lycée de Menzel Temime","2015-09","2019-06"]],
ce:[["Soudure de fibre optique","Institut de formation télécoms","2023-05"],["Utilisation de l’OTDR","Orange Tunisie Academy","2024-02"],["Sécurité en hauteur","Centre de formation sécurité · Nabeul","2022-01"]]},
1:{ab:"Enseignant passionné, je construis des cours clairs et je suis les progrès de chaque élève. J’utilise des méthodes actives et des outils numériques pour garder la classe engagée. Je souhaite aussi partager mon expérience en soutien scolaire et en formation.",
ex:[["Enseignant","Collège public · Le Kef","2018-09",null,"Cours de français, suivi des élèves en difficulté et préparation aux examens nationaux."],["Enseignant contractuel","École préparatoire · Le Kef","2014-09","2018-06","Remplacements et cours à plusieurs niveaux, création de supports pédagogiques."],["Animateur de soutien scolaire","Association éducative · Le Kef","2011-09","2014-06","Aide aux devoirs et ateliers de lecture pour des élèves du primaire."]],
fo:[["Diplôme en pédagogie et enseignement","Institut supérieur des sciences de l’éducation · Le Kef","2008-09","2010-06"],["Formation continue en pédagogie active","Centre régional de formation · Le Kef","2019-09","2020-06"],["Baccalauréat lettres","Lycée du Kef","2004-09","2008-06"]],
ce:[["Microsoft Office Specialist","Microsoft","2020-03"],["Enseignement numérique","Ministère de l’Éducation","2021-06"],["Secourisme en milieu scolaire","Croissant-Rouge tunisien","2022-10"]]},
2:{ab:"Je transforme des données brutes en tableaux de bord utiles pour décider vite. Je travaille en SQL, Python et Power BI avec des équipes métier. J’aime expliquer simplement les chiffres et proposer des actions concrètes.",
ex:[["Analyste de données","Biat · Tunis","2023-02",null,"Création de tableaux de bord Power BI et suivi des indicateurs commerciaux pour la direction."],["Analyste junior","Ooredoo Tunisie · Tunis","2021-10","2023-01","Extraction et nettoyage de données SQL, rapports hebdomadaires et automatisation en Python."],["Stagiaire data analyst","Startup fintech · Tunis","2021-02","2021-07","Analyse des parcours clients et premiers modèles de segmentation."]],
fo:[["Master en data science","Université de Tunis El Manar","2019-09","2021-06"],["Licence en informatique de gestion","Université de Tunis","2016-09","2019-06"]],
ce:[["Google Data Analytics","Google","2022-03"],["Microsoft Power BI Data Analyst (PL-300)","Microsoft","2023-09"],["SQL avancé","DataCamp","2021-05"]]},
3:{ab:"Comptable rigoureux, j’assure la comptabilité générale, les clôtures mensuelles et les déclarations fiscales. Je travaille avec Sage et Excel et je respecte les délais. Je souhaite rejoindre une PME qui a besoin d’un suivi fiable.",
ex:[["Comptable","Cabinet Karray & Associés · Sfax","2020-09","2025-06","Tenue de la comptabilité de 30 clients, clôtures mensuelles, déclarations de TVA et bilans annuels."],["Aide-comptable","SARL Sfax Plastiques · Sfax","2018-03","2020-08","Saisie des écritures, rapprochements bancaires et suivi des fournisseurs."],["Stagiaire comptable","Cabinet comptable · Sfax","2017-09","2018-02","Classement des pièces, saisie et premières déclarations fiscales."]],
fo:[["Licence en sciences comptables","Institut supérieur de gestion · Sfax","2014-09","2017-06"],["Formation en fiscalité des entreprises","Centre de formation comptable · Sfax","2018-09","2019-06"],["Baccalauréat économie et gestion","Lycée de Sfax","2010-09","2014-06"]],
ce:[["Sage Comptabilité 100 – niveau avancé","Sage","2019-11"],["Fiscalité tunisienne","Ordre des experts comptables","2021-04"],["Excel avancé","Centre de formation · Sfax","2018-05"]]},
4:{ab:"Responsable marketing, je construis la stratégie de marque, les campagnes digitales et le suivi des résultats. J’ai piloté des budgets média et des équipes créatives. Je cherche toujours le lien entre le message, le canal et la performance.",
ex:[["Responsable marketing","Hôtels Sahel Group · Sousse","2021-05",null,"Stratégie de marque, campagnes digitales, pilotage du budget média et reporting mensuel à la direction."],["Chargée de marketing digital","Agence Pixel · Sousse","2018-01","2021-04","Gestion de campagnes Google Ads et réseaux sociaux pour une quinzaine de clients."],["Assistante marketing","Industrie agroalimentaire · Sousse","2016-09","2017-12","Support aux lancements de produits, études de marché et événements."]],
fo:[["Master en marketing et communication","Université de Sousse","2014-09","2016-06"],["Licence en gestion","Université de Sousse","2011-09","2014-06"]],
ce:[["Google Ads – Search","Google","2020-06"],["Meta Certified Digital Marketing Associate","Meta","2022-02"],["Content Marketing","HubSpot Academy","2021-09"]]},
5:{ab:"Infirmier diplômé, j’assure des soins généraux et le suivi des patients dans un service d’urgences. Je travaille en équipe, avec calme et rigueur, et je respecte les règles d’hygiène. Je parle arabe, français et un peu d’anglais pour accueillir tous les patients.",
ex:[["Infirmier aux urgences","CHU Fattouma Bourguiba · Monastir","2022-03",null,"Accueil et soins des patients, surveillance des constantes et travail en équipe de garde."],["Infirmier en médecine générale","Clinique privée · Monastir","2020-02","2022-02","Soins quotidiens, administration des traitements et suivi des dossiers patients."],["Stagiaire infirmier","Hôpital régional · Monastir","2019-09","2020-01","Stage de fin d’études en service de chirurgie."]],
fo:[["Licence en sciences infirmières","Institut supérieur des sciences infirmières · Monastir","2016-09","2019-06"],["Baccalauréat sciences expérimentales","Lycée de Monastir","2012-09","2016-06"]],
ce:[["Réanimation de base (BLS)","Croissant-Rouge tunisien","2023-01"],["Hygiène hospitalière","CHU de Monastir","2022-06"],["Prise en charge des urgences","Société tunisienne de médecine d’urgence","2023-10"]]},
6:{ab:"Assistante administrative, je gère les agendas, la facturation et la relation client avec soin. Je suis organisée, discrète et à l’aise avec Word et Excel. Je veux mettre cette rigueur au service d’une équipe dynamique.",
ex:[["Assistante administrative","Cap Gestion · Ariana","2026-04",null,"Gestion des agendas, facturation, accueil téléphonique et classement des dossiers clients."],["Stagiaire administrative","Agence immobilière · Ariana","2025-09","2026-03","Saisie des contrats, relances clients et suivi des visites."],["Hôtesse d’accueil saisonnière","Centre commercial · Tunis","2024-07","2024-09","Accueil et orientation des visiteurs, gestion des réclamations."]],
fo:[["BTS en secrétariat de direction","Institut supérieur des études technologiques · Ariana","2023-09","2025-06"],["Baccalauréat économie et gestion","Lycée d’Ariana","2019-09","2023-06"]],
ce:[["Word et Excel – niveau intermédiaire","Centre de formation bureautique","2024-02"],["Accueil et relation client","Centre de formation · Tunis","2024-06"]]},
7:{ab:"Chauffeur livreur avec plus de 10 ans d’expérience, je connais très bien le Grand Tunis et le Cap Bon. Ponctuel et prudent, je livre dans les délais et je prends soin des marchandises. Permis B et conduite défensive.",
ex:[["Chauffeur livreur","Cap Bon Express · Nabeul","2019-03",null,"Livraisons urgentes de colis et de marchandises, organisation des tournées et suivi des bons de livraison."],["Chauffeur livreur","Société de distribution alimentaire · Nabeul","2014-06","2019-02","Livraison quotidienne chez des commerces et des restaurants."],["Livreur","Pharmacie centrale · Tunis","2010-09","2014-05","Livraison de médicaments dans le Grand Tunis."]],
fo:[["Baccalauréat","Lycée de Nabeul","1997-09","2001-06"],["Formation à la conduite défensive","Centre de formation routière · Nabeul","2016-03","2016-04"]],
ce:[["Permis B","Ministère du Transport","2002-05"],["Conduite défensive","Centre de formation routière · Nabeul","2016-04"],["Transport de marchandises","Centre de formation routière · Nabeul","2019-02"]]},
8:{ab:"Développeuse full stack freelance, je conçois des applications web complètes : interface React, API Node.js et base PostgreSQL. Je livre des produits propres, testés et faciles à maintenir. Je travaille avec des startups et des PME, en autonomie ou en équipe.",
ex:[["Développeuse full stack freelance","Indépendante · Tunis","2021-06",null,"Conception et développement d’applications web pour des clients en Tunisie et en Europe."],["Développeuse full stack","Startup e-commerce · Tunis","2018-09","2021-05","Développement de la plateforme de vente en ligne et de l’API de paiement."],["Développeuse web junior","Agence digitale · Tunis","2016-09","2018-08","Intégration d’interfaces et de sites sur mesure."]],
fo:[["Diplôme d’ingénieur en informatique","École nationale d’ingénieurs de Tunis","2011-09","2016-06"],["Classes préparatoires aux études d’ingénieur","IPEIT · Tunis","2009-09","2011-06"]],
ce:[["AWS Certified Developer","Amazon Web Services","2022-04"],["Meta Front-End Developer","Coursera","2021-02"],["Professional Scrum Developer","Scrum.org","2023-06"]]},
9:{ab:"Graphiste freelance, je crée des logos, des identités visuelles et des supports de communication qui racontent la marque. Je travaille avec Illustrator et Photoshop, et j’ajoute du motion design pour animer les visuels. Je livre vite et j’écoute les retours.",
ex:[["Graphiste freelance","Indépendant · Sousse","2022-01",null,"Logos, chartes graphiques, affiches et visuels pour les réseaux sociaux."],["Graphiste","Agence Créa Sahel · Sousse","2020-02","2021-12","Création de supports print et digitaux pour des clients de l’hôtellerie."],["Stagiaire graphiste","Imprimerie moderne · Sousse","2019-06","2020-01","Préparation de fichiers d’impression et maquettes de brochures."]],
fo:[["Licence en design graphique","Institut supérieur des arts et métiers · Sousse","2016-09","2019-06"],["Formation en motion design","Centre de formation créative · Tunis","2021-03","2021-06"]],
ce:[["Adobe Certified Professional – Illustrator","Adobe","2021-11"],["Adobe Certified Professional – Photoshop","Adobe","2022-05"]]},
10:{ab:"Rédactrice web freelance, j’écris des articles et des pages optimisés pour le référencement, en français et en arabe. Je traduis aussi des contenus et je gère des sites WordPress. Mon but : des textes clairs qui attirent et convainquent.",
ex:[["Rédactrice web freelance","Indépendante · Sfax","2022-09",null,"Articles de blog, pages de site et fiches produits pour des PME et des agences."],["Rédactrice","Agence de contenu Plume · Sfax","2020-10","2022-08","Rédaction optimisée SEO et relecture pour une vingtaine de clients."],["Traductrice stagiaire","Cabinet de traduction · Sfax","2020-02","2020-09","Traduction français-arabe de documents juridiques et commerciaux."]],
fo:[["Master en traduction","Université de Sfax","2018-09","2020-06"],["Licence en langue et littérature françaises","Faculté des lettres de Sfax","2015-09","2018-06"]],
ce:[["SEO Fundamentals","Semrush Academy","2021-03"],["Rédaction web et référencement","OpenClassrooms","2020-11"],["Google Analytics","Google","2022-02"]]},
11:{ab:"Électricien avec plus de 10 ans d’expérience en installation et dépannage, pour les particuliers et les petits locaux professionnels. Je réalise les tableaux électriques, les mises aux normes et les interventions urgentes. Je travaille proprement et je respecte la sécurité.",
ex:[["Électricien indépendant","Indépendant · Bizerte","2016-05",null,"Installations, mises aux normes et dépannages chez des particuliers et des commerces."],["Électricien installateur","Entreprise de bâtiment Nord · Bizerte","2011-03","2016-04","Câblage de logements neufs et pose de tableaux électriques."],["Aide-électricien","Chantier naval · Bizerte","2007-09","2011-02","Assistance aux équipes, tirage de câbles et maintenance."]],
fo:[["Certificat d’aptitude professionnelle en électricité","Centre de formation professionnelle · Bizerte","2005-09","2007-06"],["Formation aux normes d’installation électrique","Centre de formation · Tunis","2014-09","2014-12"]],
ce:[["Habilitation électrique","Centre de formation · Bizerte","2019-05"],["Travail en hauteur","Centre de formation sécurité · Bizerte","2021-03"],["Dépannage et domotique","Schneider Electric Training","2022-10"]]},
12:{ab:"Consultante RH freelance, j’accompagne les PME dans le recrutement, la paie et la formation. Je connais le droit du travail tunisien et je mets en place des process simples et efficaces. J’interviens à la mission, sur site ou à distance.",
ex:[["Consultante RH freelance","Indépendante · Tunis","2020-09",null,"Recrutement, gestion de la paie et mise en place de procédures RH pour des PME."],["Responsable recrutement","Groupe industriel Atlas · Tunis","2017-02","2020-08","Recrutement de 80 collaborateurs par an et gestion des entretiens annuels."],["Chargée de paie et d’administration RH","Cabinet comptable · Tunis","2014-09","2017-01","Paie mensuelle de 15 sociétés et suivi des déclarations sociales."]],
fo:[["Master en gestion des ressources humaines","ISG Tunis","2012-09","2014-06"],["Licence en management","ISG Tunis","2009-09","2012-06"]],
ce:[["Droit du travail tunisien","Institut de formation juridique","2018-04"],["Gestion de la paie","Centre de formation RH · Tunis","2015-06"],["Recrutement et entretien structuré","Cegos","2019-10"]]},
13:{ab:"Monteur vidéo freelance, je monte des films promotionnels, des reportages et des contenus pour les réseaux sociaux. Je maîtrise Premiere Pro, After Effects et DaVinci pour le montage, les effets et l’étalonnage. Je respecte les délais et je soigne le rythme.",
ex:[["Monteur vidéo freelance","Indépendant · Ariana","2022-10",null,"Films promotionnels, reportages et vidéos courtes pour des marques et des hôtels."],["Monteur vidéo","Studio Lumière · Tunis","2020-09","2022-09","Montage et étalonnage de publicités et de clips."],["Assistant monteur","Production audiovisuelle · Ariana","2019-09","2020-08","Organisation des rushs, synchronisation et premiers montages."]],
fo:[["Licence en cinéma et audiovisuel","Institut supérieur des arts multimédia · La Manouba","2016-09","2019-06"],["Formation en étalonnage DaVinci Resolve","Centre de formation audiovisuel · Tunis","2021-09","2021-12"]],
ce:[["Adobe Certified Professional – Premiere Pro","Adobe","2021-06"],["DaVinci Resolve – étalonnage","Blackmagic Design","2022-02"]]}
};
const RICH=Object.fromEntries(Object.entries(RAW).map(([id,o])=>[id,{ab:o.ab,ex:o.ex.map(([t,c,s,e,x])=>({t,c,d:ymf(s)+" – "+(e?ymf(e):"aujourd’hui"),u:dur(mdiff(s,e||NOW)),x})),fo:o.fo.map(([t,u,s,e])=>({t,u,y:ymf(s)+" – "+ymf(e)})),ce:o.ce.map(([t,o2,d],i)=>({t,o:o2,d:ymf(d),l:t==="Permis B"?"":"https://exemple.tn/certificats/"+id+"-"+(i+1)}))}]));
const RH=(id,k)=>(RICH[id]||{})[k];
function dat(p){const d=DET[p.id]||{},e=p.e||EDU[p.id]||"Licence",n=Math.min(AV[p.id]||0,6),o=P.filter(q=>q.id!==p.id&&q.t==="c");
 return{ab:RH(p.id,"ab")||d.ab||p.a||ABT[p.id]||"",
 ex:RH(p.id,"ex")||d.ex||[{d:"janv. 2023 – oct. 2026",u:"",t:p.r,c:"Entreprise exemple · Tunisie",x:"Missions principales du poste de "+p.r.toLowerCase()+", en équipe et en autonomie."},{d:"sept. 2020 – déc. 2022",u:"",t:"Poste précédent en "+p.s,c:"Société exemple · Tunisie",x:"Premières responsabilités et montée en compétences."}],
 fo:RH(p.id,"fo")||d.fo||[{t:e+" en "+p.s,u:"Université de Tunis",y:"sept. 2015 – juin 2018"}],ce:RH(p.id,"ce")||d.ce||[],
 rv:MI(p).concat(d.rv||[...mix(o.map(q=>[q.n,q.r]),CO),...EXN].slice(0,(AV[p.id]||0)-MI(p).length).map((q,i)=>({n:q[0],r:q[1],co:q[2],d:dt(i),t:RV[i%3]}))),
 tel:d.tel||"+216 2"+(p.id%10)+" 123 4"+String(p.id).padStart(2,"0"),mail:d.mail||slug(p.n)+"@exemple.tn",wa:d.wa}}

/* ===== Artisans : données, galerie, contact, avis, inscription ===== */
const GAL={},gcol=["#2f5d8a","#8a4a2f","#3a7a5d","#4a4a8a","#7a5d2f","#2f7a7a"];
const ART=[
{id:201,img:"https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",pos:[33.8886,10.0975],n:"Mohamed Ben Salah",r:"Plombier",v:"Gabès, Gabès",age:41,y:15,tel:"+216 98 123 456",a:"Plombier depuis 15 ans, je répare les fuites, installe salles de bain et chauffe-eau. Intervention rapide dans tout le gouvernorat de Gabès.",k:["Fuite d’eau","Chauffe-eau","Sanitaire","Débouchage","Robinetterie"],c:"#2f5d8a",g:["Salle de bain","Chauffe-eau","Tuyauterie"],rv:[["Sana K.",5,"Venu le jour même, travail propre."],["Walid T.",5,"Fuite réglée en une heure, prix correct."],["Imen R.",4,"Sérieux, un peu en retard."]]},
{id:202,img:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",pos:[36.8190,10.1658],n:"Fathi Jlassi",r:"Électricien bâtiment",v:"Tunis, Tunis",age:35,y:10,tel:"+216 22 765 432",a:"Installation et mise aux normes électriques pour villas et appartements. Dépannage urgent.",k:["Tableau électrique","Installation neuve","Dépannage","Éclairage","Climatisation"],c:"#7a5d2f",g:["Tableau","Éclairage"],rv:[["Ahmed L.",5,"Tableau refait proprement."],["Rim B.",4,"Très compétent."]]},
{id:203,pos:[34.7398,10.7600],n:"Hédi Mansouri",r:"Maçon",v:"Sfax, Sfax",age:52,y:25,tel:"+216 55 321 098",a:"Maçon et carreleur, 25 ans de chantiers : extensions, rénovations, façades.",k:["Carrelage","Enduit","Dalle béton","Extension","Rénovation"],c:"#8a4a2f",g:["Façade","Carrelage","Extension","Dalle"],rv:[["Fatma S.",5,"Excellente finition du carrelage."]]},
{id:204,img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",pos:[35.8288,10.6405],n:"Nadia Gharbi",r:"Pâtissier",v:"Sousse, Sousse",age:29,y:6,tel:"+216 29 456 789",a:"Pâtisserie maison et traiteur pour mariages, fêtes et anniversaires. Commande 3 jours à l’avance.",k:["Gâteau de mariage","Makroud","Pâtisserie orientale","Traiteur","Anniversaire"],c:"#8a3a5d",g:["Mariage","Makroud","Anniversaire"],rv:[["Nour H.",5,"Gâteau magnifique et délicieux."],["Salma M.",5,"Parfait pour le mariage."]]},
{id:205,n:"Slim Dridi",r:"Menuisier",v:"Nabeul, Nabeul",age:46,y:20,tel:"+216 50 888 111",a:"Menuiserie bois sur mesure : portes, cuisines, placards.",k:["Porte sur mesure","Cuisine","Placard","Charpente bois","Parquet"],c:"#3a7a5d",g:[],rv:[]},
{id:206,pos:[36.7948,10.1923],n:"Yassine Trabelsi",r:"Jardinier",v:"Tunis, Tunis",age:33,y:8,tel:"+216 24 100 200",a:"Création et entretien de jardins, taille de haies et arrosage automatique.",k:["Taille de haies","Pelouse","Arrosage automatique","Palmiers"],c:"#2f7a7a",g:["Jardin","Haies"],rv:[["Hela D.",4,"Jardin transformé."]]},
{id:207,pos:[36.8782,10.3247],n:"Ali Mejri",r:"Plombier",v:"Tunis, Tunis",age:38,y:12,tel:"+216 21 555 010",a:"Plomberie et sanitaire à La Marsa et au Grand Tunis : installation, réparation, recherche de fuites.",k:["Fuite d’eau","Sanitaire","Chauffe-eau","Recherche de fuite"],c:"#4a4a8a",g:["Cuisine","Salle d’eau"],rv:[["Mourad B.",5,"Rapide et propre."],["Asma T.",4,"Bon travail."]]},
{id:208,img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",pos:[35.8420,10.5900],n:"Sonia Ben Amor",r:"Peintre en bâtiment",v:"Sousse, Sousse",pays:"Tunisie",age:36,y:9,tel:"+216 27 330 220",a:"Peinture intérieure et extérieure, enduits décoratifs et ravalement de façade.",k:["Peinture intérieure","Enduit décoratif","Façade","Papier peint"],c:"#8a3a5d",g:["Salon","Façade"],rv:[["Karim D.",5,"Finition parfaite."]]},
{id:209,img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",pos:[30.0444,31.2357],n:"Ahmed Hassan",r:"Plombier",v:"Le Caire, Égypte",pays:"Égypte",age:39,y:14,tel:"+20 10 1234 5678",a:"Plombier sanitaire qualifié au Caire : dépannage urgent, tuyauterie, chauffe-eau et installation salle de bain.",k:["Fuite d’eau","Chauffe-eau","Sanitaire","Installation neuve"],c:"#2f5d8a",g:["Salle de bain","Tuyauterie"],rv:[["Karim S.",5,"Très ponctuel et travail soigné."]]},
{id:210,pos:[31.2001,29.9187],n:"Mahmoud El-Sayed",r:"Électricien bâtiment",v:"Alexandrie, Égypte",pays:"Égypte",age:34,y:9,tel:"+20 12 9876 5432",a:"Électricien professionnel à Alexandrie : tableaux électriques, éclairage LED moderne et climatisation.",k:["Tableau électrique","Éclairage LED","Dépannage","Climatisation"],c:"#7a5d2f",g:["Éclairage","Tableau"],rv:[["Omar T.",5,"Intervention rapide et prix juste."]]},
{id:211,img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",pos:[24.7136,46.6753],n:"Tariq Al-Otaibi",r:"Climaticien",v:"Riyad, Arabie saoudite",pays:"Arabie saoudite",age:37,y:11,tel:"+966 50 123 4567",a:"Spécialiste climatisation centrale et split à Riyad : installation, recharge fréon et maintenance rapide.",k:["Climatisation Split","Entretien climatiseur","Gainable","Dépannage urgent"],c:"#2f7a7a",g:["Climatisation","Installation"],rv:[["Fahad M.",5,"Dépannage en moins de 2h en plein été, parfait."]]},
{id:212,pos:[21.4858,39.1925],n:"Khalid Al-Ghamdi",r:"Menuisier",v:"Djeddah, Arabie saoudite",pays:"Arabie saoudite",age:44,y:18,tel:"+966 55 987 6543",a:"Menuiserie bois et cuisines sur mesure à Djeddah : portes sculptées, placards et agencement de villas.",k:["Porte sur mesure","Cuisine","Placard","Bois noble"],c:"#8a4a2f",g:["Cuisine","Portes"],rv:[["Sultan A.",5,"Finitions parfaites pour notre villa."]]},
{id:213,img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",pos:[25.2048,55.2708],n:"Rashid Al-Nuaimi",r:"Peintre en bâtiment",v:"Dubaï, Émirats arabes unis",pays:"Émirats arabes unis",age:33,y:8,tel:"+971 50 333 4455",a:"Peintre décorateur à Dubaï : peintures intérieures modernes, stuc, stucco vénitien et façades extérieures.",k:["Peinture intérieure","Stucco","Façade","Enduit décoratif"],c:"#8a3a5d",g:["Salon","Villa"],rv:[["Zayed H.",5,"Travail impeccable et délais respectés."]]},
{id:214,pos:[24.4539,54.3773],n:"Mansoor Al-Blooshi",r:"Électricien bâtiment",v:"Abou Dabi, Émirats arabes unis",pays:"Émirats arabes unis",age:40,y:15,tel:"+971 52 777 8899",a:"Installations électriques et domotique pour résidences et commerces à Abou Dabi.",k:["Domotique","Tableau électrique","Mise aux normes","Éclairage extérieur"],c:"#7a5d2f",g:["Domotique","Éclairage"],rv:[["Salem K.",5,"Très professionnel et méticuleux."]]},
{id:215,img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",pos:[25.2854,51.5310],n:"Jassim Al-Kuwari",r:"Plombier",v:"Doha, Qatar",pays:"Qatar",age:36,y:12,tel:"+974 33 12 34 56",a:"Plombier sanitaire à Doha : réparation urgente fuite d'eau, pompes et robinetterie de luxe.",k:["Fuite d’eau","Sanitaire","Pompe à eau","Chauffe-eau"],c:"#4a4a8a",g:["Salle de bain","Pompes"],rv:[["Hamad Q.",5,"Intervention rapide à West Bay."]]},
{id:216,pos:[33.5138,36.2765],n:"Bassam Al-Homsi",r:"Carreleur",v:"Damas, Syrie",pays:"Syrie",age:45,y:22,tel:"+963 94 412 3456",a:"Maître carreleur à Damas : mosaïque traditionnelle, faïence, marbre et carrelage grand format.",k:["Carrelage grand format","Mosaïque","Marbre","Rénovation"],c:"#8a4a2f",g:["Mosaïque","Carrelage"],rv:[["Nizar B.",5,"Un vrai maître artisan, superbe travail."]]},
,
{id:218,img:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",pos:[36.8785,10.3245],n:"Kais Trabelsi",r:"Plombier",v:"La Marsa, Tunis",pays:"Tunisie",age:36,y:11,tel:"+216 23 111 222",a:"Plomberie sanitaire, recherche de fuite et pose chauffe-eau à La Marsa et Gammarth. Intervention d'urgence soignée.",k:["Fuite d’eau","Sanitaire","Chauffe-eau","Robinetterie","Recherche de fuite"],c:"#2f5d8a",g:["Salle de bain","Tuyauterie"],rv:[["Mouna B.",5,"Très ponctuel et travail très propre à La Marsa."],["Karim G.",5,"Dépannage rapide en soirée."]]},
{id:219,pos:[36.8625,10.1956],n:"Bilel Riahi",r:"Électricien bâtiment",v:"Ariana, Ariana",pays:"Tunisie",age:42,y:16,tel:"+216 98 444 555",a:"Électricien qualifié pour villas et résidences : installation générale, tableaux électriques et mise aux normes.",k:["Tableau électrique","Dépannage 24/7","Éclairage LED","Mise aux normes"],c:"#7a5d2f",g:["Tableau","Éclairage"],rv:[["Sami M.",5,"Tableau refait à neuf, très sérieux."]]},
{id:220,img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",pos:[36.8610,10.1580],n:"Monia Khemiri",r:"Peintre en bâtiment",v:"Ennasr, Ariana",pays:"Tunisie",age:33,y:7,tel:"+216 29 333 444",a:"Peinture décorative intérieure et extérieure, stuc, papier peint et rénovation complète d'appartements.",k:["Peinture intérieure","Papier peint","Enduit décoratif","Rénovation"],c:"#8a3a5d",g:["Salon","Déco"],rv:[["Amel T.",5,"Finition impeccable, salon magnifique."]]},
{id:221,pos:[36.7531,10.2189],n:"Adel Hammami",r:"Menuisier",v:"Ben Arous, Ben Arous",pays:"Tunisie",age:50,y:24,tel:"+216 55 666 777",a:"Menuiserie bois massif et agencement sur mesure : portes, cuisines, placards et dressings haut de gamme.",k:["Porte sur mesure","Cuisine moderne","Placard mural","Bois massif"],c:"#8a4a2f",g:["Cuisine","Dressing"],rv:[["Tarek L.",5,"Un grand artisan de confiance."]]},
{id:222,img:"https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",pos:[36.8065,10.1815],n:"Sofiene Ayari",r:"Climaticien",v:"Tunis, Tunis",pays:"Tunisie",age:35,y:10,tel:"+216 21 888 999",a:"Installation, recharge gaz fréon et réparation tous types de climatiseurs split et gainables sur le Grand Tunis.",k:["Installation climatiseur","Recharge gaz","Dépannage","Nettoyage filtre"],c:"#2f7a7a",g:["Climatisation","Installation"],rv:[["Hichem R.",5,"Intervention rapide en plein mois de juillet."]]},
{id:223,pos:[35.0382,9.4849],n:"Lassaad Bouazizi",r:"Maçon",v:"Sidi Bouzid, Sidi Bouzid",pays:"Tunisie",age:47,y:22,tel:"+216 97 120 340",a:"Maçonnerie gros œuvre et second œuvre : fondations, surélévation, clôtures et chapes béton.",k:["Béton armé","Extension villa","Mur de clôture","Enduit façade"],c:"#3a7a5d",g:["Chantier","Façade"],rv:[["Khaled B.",5,"Travail costaud et conforme aux plans."]]},
{id:224,img:"https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",pos:[37.2744,9.8739],n:"Marwa Zoghlami",r:"Pâtissier",v:"Bizerte, Bizerte",pays:"Tunisie",age:28,y:5,tel:"+216 52 441 552",a:"Pâtisserie artisanale et gâteaux sur commande pour mariages, réceptions et fêtes à Bizerte.",k:["Gâteaux orientaux","Pâtisserie fine","Buffet mariage","Baklawa"],c:"#8a3a5d",g:["Gâteaux","Buffet"],rv:[["Rym S.",5,"Délicieux gâteaux pour nos fiançailles."]]},
{id:225,img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",pos:[35.8256,10.6084],n:"Walid Sassi",r:"Carreleur",v:"Sousse, Sousse",pays:"Tunisie",age:39,y:14,tel:"+216 24 555 666",a:"Pose de carrelage grand format, faïence murale et marbre pour villas et commerces au Sahel.",k:["Carrelage 60x120","Faïence cuisine","Pose marbre","Chape"],c:"#7a5d2f",g:["Sol carrelé","Salle de bain"],rv:[["Zied K.",5,"Alignement parfait des carreaux."]]},
{id:226,pos:[36.4000,10.6167],n:"Houssem Belhaj",r:"Jardinier",v:"Hammamet, Nabeul",pays:"Tunisie",age:31,y:8,tel:"+216 95 777 888",a:"Entretien de jardins de villas, pose de gazon en rouleau, taille de palmiers et systèmes d'arrosage automatique.",k:["Gazon naturel","Taille oliviers","Arrosage goutte à goutte","Aménagement extérieur"],c:"#2f7a7a",g:["Jardin villa","Gazon"],rv:[["Sophie D.",5,"Notre villa à Hammamet est méconnaissable, bravo."]]},
{id:227,img:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",pos:[34.7406,10.7603],n:"Nabil Chahed",r:"Plombier",v:"Sfax, Sfax",pays:"Tunisie",age:45,y:20,tel:"+216 26 999 111",a:"Dépannage plomberie d'urgence, débouchage canalisation, installation chauffe-eau solaire et rénovation sanitaire à Sfax.",k:["Chauffe-eau solaire","Débouchage haute pression","Canalisation","Sanitaire"],c:"#2f5d8a",g:["Installation sanitaire","Chauffe-eau"],rv:[["Mourad F.",5,"Très expérimenté, problème réglé en un clin d’œil."]]},
{id:228,pos:[35.7643,10.8113],n:"Farouk Mathlouthi",r:"Électricien bâtiment",v:"Monastir, Monastir",pays:"Tunisie",age:37,y:12,tel:"+216 54 321 654",a:"Installation électrique complète pour maisons neuves, interphonie et éclairage de jardin à Monastir et Skanes.",k:["Installation villa","Interphone","Tableau divisionnaire","Éclairage jardin"],c:"#7a5d2f",g:["Villa éclairée","Tableau"],rv:[["Ali N.",5,"Ponctuel et tarif très honnête."]]},
{id:229,img:"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",pos:[35.6781,10.0963],n:"Habib Cherif",r:"Soudeur",v:"Kairouan, Kairouan",pays:"Tunisie",age:43,y:18,tel:"+216 99 654 321",a:"Ferronnerie d'art et soudure métallique : portes blindées, fenêtres forgées, rampes et hangars à Kairouan.",k:["Portail fer forgé","Grilles de sécurité","Rampe d'escalier","Structure métallique"],c:"#8a4a2f",g:["Portail forgé","Grilles"],rv:[["Béchir M.",5,"Forge artisanale de très grande qualité."]]},
{id:230,pos:[36.4513,10.7357],n:"Anis Guediche",r:"Menuisier",v:"Nabeul, Nabeul",pays:"Tunisie",age:38,y:13,tel:"+216 28 888 444",a:"Menuiserie aluminium et PVC : fenêtres double vitrage, volets roulants motorisés et vérandas dans tout le Cap Bon.",k:["Menuiserie aluminium","Volets roulants","Moustiquaires","Véranda"],c:"#3a7a5d",g:["Fenêtre alu","Véranda"],rv:[["Inès J.",5,"Aluminium de première qualité et finitions soignées."]]},
{id:231,img:"https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",pos:[33.8076,10.8451],n:"Riadh Ben Mahmoud",r:"Peintre en bâtiment",v:"Djerba, Médenine",pays:"Tunisie",age:34,y:9,tel:"+216 93 222 333",a:"Peintre artisan à Djerba : chaux traditionnelle djerbienne, rénovation de menzels et peintures modernes extérieures.",k:["Chaux traditionnelle","Façade houch","Peinture étanche","Décoration"],c:"#8a3a5d",g:["Menzel peint","Façade blanche"],rv:[["Mohamed L.",5,"Spécialiste des maisons traditionnelles djerbiennes."]]},
{id:232,pos:[36.7256,9.1817],n:"Chaker Oueslati",r:"Mécanicien",v:"Béja, Béja",pays:"Tunisie",age:41,y:17,tel:"+216 27 110 099",a:"Mécanicien auto à domicile : diagnostic valise, remplacement plaquettes, vidange et dépannage sur route à Béja.",k:["Diagnostic moteur","Freinage","Vidange à domicile","Dépannage panne"],c:"#2f5d8a",g:["Moteur","Diagnostic"],rv:[["Nader H.",5,"Venu dépanner ma voiture sur place, chapeau."]]},
{id:233,img:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",pos:[37.2800,9.8650],n:"Lotfi Dhaouadi",r:"Plombier",v:"Bizerte, Bizerte",pays:"Tunisie",age:48,y:23,tel:"+216 98 777 666",a:"Plombier chauffagiste expérimenté à Bizerte : dépannage fuite, radiateurs, chaudières murales et conduites d'eau.",k:["Fuite d'eau urgente","Chauffe-eau","Installation gaz","Robinetterie"],c:"#7a5d2f",g:["Chauffage","Salle d'eau"],rv:[["Salem B.",5,"Travail rapide et sérieux."]]},
{id:234,img:"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",pos:[35.5047,11.0622],n:"Samia Guellouz",r:"Couturier",v:"Mahdia, Mahdia",pays:"Tunisie",age:36,y:15,tel:"+216 22 999 888",a:"Couture traditionnelle et moderne à Mahdia : broderie au fil d'or, caftans, robes de mariée et retouches.",k:["Robe traditionnelle","Broderie soie","Retouche urgente","Rideaux"],c:"#8a3a5d",g:["Broderie","Robe"],rv:[["Dorra B.",5,"Costume de mariage traditionnel somptueux."]]},
{id:235,pos:[34.7350,10.7550],n:"Tahar Snoussi",r:"Climaticien",v:"Sfax, Sfax",pays:"Tunisie",age:33,y:8,tel:"+216 50 111 333",a:"Installation et maintenance de climatisation et chambres froides commerciales pour professionnels et particuliers à Sfax.",k:["Installation split","Chambre froide","Entretien régulier","Régulation"],c:"#2f7a7a",g:["Froid","Climatiseur"],rv:[["Bassem K.",5,"Très bon technicien et respect des horaires."]]},
{id:236,img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",pos:[33.8815,10.0982],n:"Foued Mabrouk",r:"Électricien bâtiment",v:"Gabès, Gabès",pays:"Tunisie",age:30,y:6,tel:"+216 25 444 333",a:"Électricien à Gabès : installation domestique neuve, raccordement panneaux solaires et sécurité électrique.",k:["Câblage maison","Prises et interrupteurs","Énergie solaire","Mise à la terre"],c:"#7a5d2f",g:["Panneaux solaires","Tableau"],rv:[["Ridha S.",5,"Jeune artisan dynamique et très compétent."]]},
{id:237,img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",pos:[36.8120,10.1750],n:"Khadija Ben Salem",r:"Traiteur",v:"Tunis, Tunis",pays:"Tunisie",age:41,y:12,tel:"+216 29 111 000",a:"Traiteur gastronomique tunisien : couscous d'antan, tajines, salés de fête et buffets complets pour cérémonies.",k:["Couscous tunisien","Buffet dînatoire","Salés prestige","Événements"],c:"#8a3a5d",g:["Buffet dînatoire","Plat traditionnel"],rv:[["Leila C.",5,"Buffet copieux et raffiné pour 80 personnes."]]},
{id:238,pos:[36.4029,10.1429],n:"Zouhair Ammar",r:"Maçon",v:"Zaghouan, Zaghouan",pays:"Tunisie",age:49,y:26,tel:"+216 96 333 222",a:"Maçon traditionnel spécialiste de la pierre de taille à Zaghouan : voûtes, arcades et bâtisses en pierre naturelle.",k:["Construction pierre","Restauration","Dalle béton","Carrelage extérieur"],c:"#8a4a2f",g:["Maison en pierre","Arcade"],rv:[["Hamadi Z.",5,"Connaît la pierre de Zaghouan comme personne."]]},
{id:239,img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",pos:[36.5011,8.7800],n:"Mourad Zaibi",r:"Charpentier",v:"Jendouba, Jendouba",pays:"Tunisie",age:44,y:19,tel:"+216 58 777 999",a:"Charpente en bois, auvents, pergolas et abris de jardin construits avec des bois traités haute résistance.",k:["Charpente bois","Pergola jardin","Toiture tuiles","Isolation bois"],c:"#3a7a5d",g:["Pergola bois","Toiture"],rv:[["Moncef G.",5,"Pergola magnifique, bois traité impeccable."]]},
{id:240,pos:[36.7700,10.2350],n:"Hedi Jelassi",r:"Plombier",v:"Mégrine, Ben Arous",pays:"Tunisie",age:37,y:11,tel:"+216 23 888 777",a:"Dépannage plomberie express à Mégrine et Radès : fuite d'eau, sanibroyeur, robinet et débouchage évier.",k:["Fuite d'eau","Raccordement","Sanitaire","Chauffe-eau électrique"],c:"#2f5d8a",g:["Dépannage","Tuyau"],rv:[["Sihem T.",5,"Intervenu en 30 minutes, un grand merci."]]},
{id:241,pos:[36.1675,8.7049],n:"Sabri Ferchichi",r:"Peintre en bâtiment",v:"Kef, Kef",pays:"Tunisie",age:35,y:10,tel:"+216 94 888 222",a:"Peinture intérieure et façade au Kef : préparation des murs, enduit lissé et peintures anti-humidité durables.",k:["Peinture mate/satinée","Façade","Enduit fin","Ravalement"],c:"#8a3a5d",g:["Façade","Salon"],rv:[["Chokri N.",5,"Travail rapide et très propre au Kef."]]},
{id:242,img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",pos:[35.8350,10.6300],n:"Anouar Ben Hassine",r:"Électricien bâtiment",v:"Sousse, Sousse",pays:"Tunisie",age:32,y:8,tel:"+216 27 666 555",a:"Électricien à Sousse et Kantaoui : dépannage urgent, installation domotique, caméras IP et alarme sans fil.",k:["Électricité générale","Caméras surveillance","Alarme","Domotique"],c:"#7a5d2f",g:["Caméras","Tableau connecté"],rv:[["Faouzi B.",5,"Installation caméras au top."]]},
{id:243,img:"https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",pos:[36.8850,10.3300],n:"Belhassen Gharbi",r:"Jardinier",v:"La Marsa, Tunis",pays:"Tunisie",age:39,y:14,tel:"+216 53 111 444",a:"Paysagiste et entretien de parcs et jardins privés sur La Marsa, Gammarth et Carthage. Devis gratuit.",k:["Création jardin","Gazon en rouleau","Élagage palmiers","Système arrosage"],c:"#2f7a7a",g:["Jardin paysager","Arrosage"],rv:[["Noura E.",5,"Équipe très professionnelle et ponctuelle."]]},
{id:244,pos:[35.7700,10.8250],n:"Moez Driss",r:"Menuisier",v:"Monastir, Monastir",pays:"Tunisie",age:46,y:21,tel:"+216 92 444 111",a:"Atelier de menuiserie bois à Monastir : fabrication sur commande de chambres à coucher, salons et boiseries.",k:["Chambre à coucher","Dressing sur mesure","Meuble salle de bain","Portes"],c:"#8a4a2f",g:["Chambre à coucher","Meuble"],rv:[["Henda S.",5,"Dressing sur mesure livré dans les temps."]]},
{id:245,img:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",pos:[33.8050,10.9900],n:"Tarek Jerbi",r:"Carreleur",v:"Midoun, Djerba",pays:"Tunisie",age:40,y:16,tel:"+216 21 000 777",a:"Carreleur mosaïste à Djerba : dallage terrasse, contour piscine, faïence hammam et salles de bain artisanales.",k:["Carrelage piscine","Terrasse extérieure","Faïence","Mosaïque"],c:"#3a7a5d",g:["Piscine carrelée","Hammam"],rv:[["Jean-Pierre M.",5,"Piscine carrelée avec une précision rare."]]}];

const getArtCountry=p=>{
 if(p.pays)return p.pays;
 const v=p.v||"";
 if(v.includes("Égypte")||v.includes("Caire")||v.includes("Alexandrie")||v.includes("Gizeh")||v.includes("Louxor"))return "Égypte";
 if(v.includes("Arabie")||v.includes("Riyad")||v.includes("Djeddah")||v.includes("Mecque")||v.includes("Dammam")||v.includes("Khobar"))return "Arabie saoudite";
 if(v.includes("Émirats")||v.includes("Dubaï")||v.includes("Abou Dabi")||v.includes("Charjah")||v.includes("Ajman"))return "Émirats arabes unis";
 if(v.includes("Qatar")||v.includes("Doha")||v.includes("Rayyan")||v.includes("Wakrah")||v.includes("Khor"))return "Qatar";
 if(v.includes("Syrie")||v.includes("Damas")||v.includes("Alep")||v.includes("Homs")||v.includes("Lattaquié"))return "Syrie";
 return "Tunisie";
};

ART.forEach(o=>{P.push({id:o.id,t:"a",n:o.n,r:o.r,s:"Construction",v:o.v,pays:o.pays||getArtCountry(o),img:o.img||"",e:"",x:"",a:o.a,k:o.k,c:o.c,pos:o.pos?{lat:o.pos[0],lng:o.pos[1]}:null});AGE[o.id]=o.age;XP[o.id]=XT(o.y);AV[o.id]=o.rv.length;GAL[o.id]=o.g.map(l=>({l}));DET[o.id]={tel:o.tel,wa:o.id!==201,rv:o.rv.map((q,i)=>({n:q[0],r:"Client",d:dt(i),t:q[2],s:q[1]}))};RT[o.id]=o.rv.length?o.rv.reduce((a,q)=>a+q[1],0)/o.rv.length:0});
const avgS=p=>{const r=dat(p).rv.filter(x=>x.s);return r.length?r.reduce((a,x)=>a+x.s,0)/r.length:0};
IC.wa=ic('<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.9A8 8 0 1 1 21 12z"/>');
const ctA=(p,d,tel,own)=>{const t=(tel||"").replace(/[^+\d]/g,""),hid=HID.has(p.id);return `<section class="pc pct"><h3>Contacter cet artisan</h3><p class="cn">${tel?"Appelez-moi directement pour discuter de votre besoin ou demander un devis.":"Numéro non communiqué."}</p><div class="cbar"></div>${tel?`<a class="cl" href="tel:${t}"><span class="cic">${IC.tel}</span><span class="ctx"><small>Téléphone</small><b dir="ltr">${tel}</b></span><span class="chv">${IC.chv}</span></a>${d&&d.wa===true?`<a class="cl" href="https://wa.me/${t.replace("+","")}" target="_blank" rel="noopener noreferrer"><span class="cic">${IC.wa}</span><span class="ctx"><small>WhatsApp</small><b>Écrire sur WhatsApp</b></span><span class="chv">${IC.chv}</span></a>`:""}`:`<div class="cl off"><span class="cic">${IC.tel}</span><span class="ctx"><small>Téléphone</small><b>Non communiqué</b></span></div>`}${p.pos?`<a class="cl" href="#" data-mapat="${p.id}"><span class="cic">${IC.pin}</span><span class="ctx"><small>Domicile</small><b>Voir sur la carte</b></span><span class="chv">${IC.chv}</span></a>`:""}</section>`};
const galA=(p,own)=>{const g=GAL[p.id]||[];return `<section class="pc"><div class="rh"><h3>Galerie de réalisations</h3>${own?'<button class="cta padd" data-galadd="1">+ Ajouter une photo</button>':""}</div>${g.length?`<div class="gal">${g.map((x,i)=>x.u?`<img src="${x.u}" alt="Réalisation de ${esc(p.n)}">`:`<div style="background:${gcol[i%6]}">${esc(x.l)}</div>`).join("")}</div>`:`<p>Aucune photo pour le moment.${own?" Ajoutez vos réalisations pour convaincre vos futurs clients.":""}</p>`}</section>`};
$("#galf").addEventListener("change",e=>{const f=e.target.files[0],o=OWN();if(!f||!o)return;const r=new FileReader();r.onload=()=>{(GAL[o]=GAL[o]||[]).push({l:"Photo",u:r.result});toast("Photo ajoutée");render()};r.readAsDataURL(f);e.target.value=""});
function starPick(p,m){let w=$("#rsw");if(!w){w=document.createElement("div");w.id="rsw";w.className="rsw";$("#rtx").before(w);w.addEventListener("click",e=>{const b=e.target.closest("[data-rs]");if(!b)return;S.rs=+b.dataset.rs;drawRs()})}w.hidden=p.t!=="a";S.rs=m&&m.s?m.s:5;drawRs()}
function drawRs(){$("#rsw").innerHTML='<span class="rsl">Votre note</span>'+[1,2,3,4,5].map(i=>`<button type="button" class="rsb${i<=S.rs?" on":""}" data-rs="${i}" aria-label="${i} étoile${i>1?"s":""}">★</button>`).join("")}
/* recherche par savoir-faire */
const QS=["fuite d’eau","tableau électrique","carrelage","taille de haies","gâteau de mariage","porte sur mesure"];
$("#aqc").innerHTML=QS.map(q=>`<button type="button" class="qb" data-q="${q}">${q}</button>`).join("");
$("#aqi").addEventListener("input",e=>{S.qr=e.target.value;S.q=nm(S.qr.trim());render()});
document.addEventListener("click",e=>{const g=s=>e.target.closest(s);let x;
 if(x=g("[data-q]")){const on=nm(x.dataset.q)===S.q;S.qr=on?"":x.dataset.q;S.q=nm(S.qr);$("#aqi").value=S.qr;render()}
 else if(g("[data-reg]")){S.rg=1;S.pid=null;S.jid=null;S.lg=false;S.t="a";RW={};render();scrollTo(0,0)}
 else if(g("[data-me]")){const o=OWN();if(o){S.t="a";S.pid=o;S.rg=0;render();scrollTo(0,0)}}
 else if(g("[data-galadd]"))$("#galf").click()});
/* ===== Carte : artisans à proximité (MapLibre GL JS + OpenFreeMap) ===== */
const CXY={"Ariana":[36.8625,10.1956],"Béja":[36.7256,9.1817],"Ben Arous":[36.7531,10.2189],"Bizerte":[37.2744,9.8739],"Gabès":[33.8815,10.0982],"Gafsa":[34.425,8.7842],"Jendouba":[36.5011,8.78],"Kairouan":[35.6781,10.0963],"Kasserine":[35.1676,8.8365],"Kébili":[33.7044,8.969],"Kef":[36.1675,8.7049],"Mahdia":[35.5047,11.0622],"Manouba":[36.8081,10.0972],"Médenine":[33.3549,10.5055],"Monastir":[35.7643,10.8113],"Nabeul":[36.4513,10.7357],"Sfax":[34.7406,10.7603],"Sidi Bouzid":[35.0382,9.4849],"Siliana":[36.0849,9.3708],"Sousse":[35.8256,10.6084],"Tataouine":[32.9297,10.4518],"Tozeur":[33.9197,8.1335],"Tunis":[36.8065,10.1815],"Zaghouan":[36.4029,10.1429],"Hammamet":[36.4,10.6167],"La Marsa":[36.8782,10.3247],"Djerba":[33.8076,10.8451],"Damas":[33.5138,36.2765],"Alep":[36.2021,37.1343],"Homs":[34.7324,36.7137],"Lattaquié":[35.5317,35.7921],"Hama":[35.1318,36.7578],"Tartous":[34.8890,35.8866],"Le Caire":[30.0444,31.2357],"Alexandrie":[31.2001,29.9187],"Gizeh":[30.0131,31.2089],"Louxor":[25.6872,32.6396],"Assouan":[24.0889,32.8998],"Port-Saïd":[31.2653,32.3019],"Mansourah":[31.0409,31.3785],"Tanta":[30.7865,31.0004],"Charm el-Cheikh":[27.9158,34.3299],"Hurghada":[27.2579,33.8116],"Riyad":[24.7136,46.6753],"Djeddah":[21.4858,39.1925],"La Mecque":[21.3891,39.8579],"Médine":[24.5247,39.5692],"Dammam":[26.4207,50.0888],"Khobar":[26.2172,50.1971],"Tabouk":[28.3835,36.5662],"Abha":[18.2164,42.5053],"Dubaï":[25.2048,55.2708],"Abou Dabi":[24.4539,54.3773],"Charjah":[25.3463,55.4209],"Ajman":[25.4052,55.5136],"Ras el-Khaïmah":[25.7895,55.9432],"Fujairah":[25.1288,56.3265],"Al Ain":[24.2075,55.7447],"Doha":[25.2854,51.531],"Al Rayyan":[25.2919,51.4244],"Al Wakrah":[25.1715,51.6034],"Al Khor":[25.6839,51.4969],"Umm Salal":[25.4190,51.4080]};
const COUNTRY_BOUNDS={
 Tunisia:{bounds:[[7.2,30.0],[12.0,37.8]],center:[9.6,34.0],minZoom:5.6,maxZoom:18,nameFr:"Tunisie",flag:"🇹🇳"},
 Egypt:{bounds:[[24.0,21.5],[37.2,32.0]],center:[30.8,26.8],minZoom:4.8,maxZoom:18,nameFr:"Égypte",flag:"🇪🇬"},
 "Saudi Arabia":{bounds:[[34.0,16.0],[56.0,32.5]],center:[45.0,24.0],minZoom:4.6,maxZoom:18,nameFr:"Arabie saoudite",flag:"🇸🇦"},
 "United Arab Emirates":{bounds:[[51.2,22.3],[56.8,26.4]],center:[54.5,24.2],minZoom:6.5,maxZoom:18,nameFr:"Émirats arabes unis",flag:"🇦🇪"},
 Qatar:{bounds:[[50.5,24.4],[51.8,26.4]],center:[51.2,25.3],minZoom:8.2,maxZoom:18,nameFr:"Qatar",flag:"🇶🇦"},
 Syria:{bounds:[[35.3,32.1],[42.6,37.5]],center:[38.5,35.0],minZoom:6.0,maxZoom:18,nameFr:"Syrie",flag:"🇸🇾"}
};

function applyCountryLock(cName){
 const key=cName||S.country||"Tunisia";
 const cfg=COUNTRY_BOUNDS[key]||COUNTRY_BOUNDS.Tunisia;
 const payFr=cfg.nameFr;
 MP.pays=payFr;
 if($("#mppay"))$("#mppay").value=payFr;
 const m=MP.map;
 if(!m)return;
 try{
  m.setMaxBounds(null);
  m.setMinZoom(cfg.minZoom);
  m.setMaxBounds(cfg.bounds);
 }catch(e){}
}
const CC0={Tunisia:[34,9.6,6],Syria:[35,38,6],Egypt:[27,30.5,6],"Saudi Arabia":[24,44,5],"United Arab Emirates":[24.4,54.4,7],Qatar:[25.3,51.2,9]};
const CCD={Tunisia:"tn",Syria:"sy",Egypt:"eg","Saudi Arabia":"sa","United Arab Emirates":"ae",Qatar:"qa"};
const OFM_STYLE="https://tiles.openfreemap.org/styles/bright";
function initRTL(){
 try{
  if(window.maplibregl && maplibregl.getRTLTextPluginStatus && maplibregl.getRTLTextPluginStatus()==="unavailable"){
   maplibregl.setRTLTextPlugin(
    "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.4.0/dist/mapbox-gl-rtl-text.js",
    null,
    true
   );
  }
 }catch(e){}
}
let LP=null;
const loadL=()=>LP||(LP=new Promise((res,rej)=>{
 if(window.maplibregl){initRTL();return res()}
 const c=document.createElement("link");c.rel="stylesheet";c.href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css";document.head.appendChild(c);
 const j=document.createElement("script");j.src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";
 j.onload=()=>{initRTL();res()};
 j.onerror=()=>{LP=null;rej()};
 document.head.appendChild(j)
}));
const hav=(a,b)=>{const r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lng-a.lng),h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const fmtKm=k=>k<1?Math.round(k*1000)+" m":(k<10?k.toFixed(1):Math.round(k))+" km";
const PIN='<svg viewBox="0 0 24 32" width="26" height="34" aria-hidden="true"><path d="M12 0C5.4 0 0 5.2 0 11.6 0 20 12 32 12 32s12-12 12-20.4C24 5.2 18.6 0 12 0z" fill="#e53935"/><circle cx="12" cy="11.5" r="4.5" fill="#fff"/></svg>';

const MAPHTML=`<div class="mapm" id="mapm" hidden role="dialog" aria-modal="true" aria-label="Artisans à proximité"><div id="mapc"></div>
<div class="mpan" id="mpan"><div class="mph"><b>Artisans à proximité</b><button type="button" class="mpt" id="mpt" aria-label="Replier les filtres" aria-expanded="true">⌃</button></div>
<div class="mps"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="mpq" type="search" placeholder="Rechercher une zone : ville, quartier…" autocomplete="off" aria-label="Rechercher une zone"></div><div class="mpr" id="mpr" hidden></div>
<div class="mpf"><label>Pays<select id="mppay"><option value="">Tous (6 pays)</option><option value="Tunisie">🇹🇳 Tunisie</option><option value="Égypte">🇪🇬 Égypte</option><option value="Arabie saoudite">🇸🇦 Arabie saoudite</option><option value="Émirats arabes unis">🇦🇪 Émirats arabes unis</option><option value="Qatar">🇶🇦 Qatar</option><option value="Syrie">🇸🇾 Syrie</option></select></label><label>Métier<select id="mpm"></select></label><label>Rayon<select id="mprad" disabled><option value="0">Tous</option><option value="5">5 km</option><option value="10">10 km</option><option value="25">25 km</option><option value="50">50 km</option></select></label></div>
<div class="mpst" id="mpst" role="status" hidden></div><div class="mpcnt" id="mpcnt"></div></div>
<div class="mproute" id="mproute" hidden><div class="mprc"><div class="mpri-ic">🚗</div><div class="mpri-t"><div class="mpri-main"><b id="mprMin">-- min</b> en voiture <span id="mprKm">(-- km)</span></div><div class="mpri-sub">Itinéraire vers <b id="mprName">Artisan</b> (<span id="mprRole">Métier</span>)</div></div><button type="button" class="mpri-x" id="mprClear" title="Effacer l’itinéraire" aria-label="Effacer l’itinéraire">×</button></div></div><button type="button" class="mpx" id="mpx" aria-label="Fermer la carte">×</button><button type="button" class="mpl" id="mpl" aria-label="Ma position" title="Ma position"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg></button></div>`;
document.body.insertAdjacentHTML("beforeend",MAPHTML);

const MP={map:null,markers:[],me:null,mt:"",pays:"",rad:0,dot:null};
const mkHtml=p=>{
 const km=MP.me&&p.pos?fmtKm(hav(MP.me,p.pos)):"";
 const rtScore=AV[p.id]?RT[p.id].toFixed(1):"";
 const rtHtml=AV[p.id]?`<span class="mk-c-star">★</span><b>${rtScore}</b><span class="mk-c-rev">(${AV[p.id]} avis)</span>`:`<span class="mk-c-star" style="color:#cbd5e1">★</span><b>Nouveau</b><span class="mk-c-rev">(0 avis)</span>`;
 const avContent=p.img?`<img src="${p.img}" alt="${esc(p.n)}">`:(ini(p.n)||'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7" r="4.5"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>');
 const ageVal=AGE[p.id]?AGE[p.id]+" ans":"Artisan";
 const distVal=km?km:(p.v?v2Loc(p).c:(CFR[S.country]||"Tunisie"));
 return `<div class="mk" data-aid="${p.id}">
  <div class="mk-brief" title="Cliquer pour afficher la carte de profil">
   <b class="mk-b-name">${esc(p.n)}</b>
   <span class="mk-b-sep">·</span>
   <span class="mk-b-job">${esc(p.r)}</span>
  </div>
  <div class="mk-card">
   <button type="button" class="mk-c-close" data-close="1" aria-label="Fermer" title="Fermer">×</button>
   <div class="mk-c-top">
    <div class="mk-c-av-wrap"><div class="mk-c-av" style="background:${p.c}">${avContent}</div></div>
    <div class="mk-c-info">
     <div class="mk-c-rating">${rtHtml}</div>
     <h4 class="mk-c-name">${esc(p.n)}</h4>
     <div class="mk-c-meta">
      <span class="mk-c-job">${esc(p.r)}</span>
      <span class="mk-c-sep">|</span>
      <span class="mk-c-age"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>${ageVal}</span>
     </div>
     <div class="mk-c-dist">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>
      <span>${distVal}</span>
     </div>
    </div>
   </div>
   <div class="mk-c-rule"></div>
   <div class="mk-c-actions">
    <button type="button" class="mk-c-btn primary" data-route="${p.id}" title="Calculer l’itinéraire en voiture">
     <svg class="car-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M12.2 34.5 16.8 19c1.1-3.8 4.5-6.4 8.4-6.4h13.6c3.9 0 7.3 2.6 8.4 6.4l4.6 15.5c3.2 1.3 5.2 4.4 5.2 7.8v9.1c0 2.1-1.7 3.8-3.8 3.8h-3.4c-2.1 0-3.8-1.7-3.8-3.8v-2.1H17.9v2.1c0 2.1-1.7 3.8-3.8 3.8h-3.4c-2.1 0-3.8-1.7-3.8-3.8v-9.1c0-3.4 2-6.5 5.3-7.8ZM21 20.8l-3.4 11.5h28.8L43 20.8c-.6-2-2.3-3.3-4.3-3.3H25.3c-2 0-3.7 1.3-4.3 3.3ZM17.5 40.1a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Zm29 0a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Z"/></svg>
     <span>Itinéraire</span>
     <span class="mk-c-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></span>
    </button>
    <button type="button" class="mk-c-btn secondary" data-prof="${p.id}" title="Voir le profil de ${esc(p.n)}">
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2z"/></svg>
     <span>Voir profil</span>
     <span class="mk-c-chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></span>
    </button>
   </div>
  </div>
  <div class="mk-pin" title="Cliquer pour afficher la carte de profil"><div class="mk-avatar" style="background:${p.c}">${avContent}</div></div>
 </div>`;
};
const mpList=()=>{const curCountryFr=CFR[S.country]||"Tunisie";return P.filter(p=>p.t==="a"&&p.pos&&getArtCountry(p)===curCountryFr&&(!MP.mt||p.r===MP.mt)&&(!MP.rad||!MP.me||hav(MP.me,p.pos)<=MP.rad)&&(!window.v2MapOk||window.v2MapOk(p)));};

function clearMapMarkers(){
 if(MP.markers){MP.markers.forEach(m=>m.remove());MP.markers=[]}
}

function mkDraw(){
 const m=MP.map;if(!m)return;
 clearMapMarkers();
 const L0=mpList();
 $("#mpcnt").textContent=L0.length?L0.length+" artisan"+(L0.length>1?"s":"")+" sur la carte":"Aucun artisan dans cette zone. Changez de métier ou élargissez le rayon.";
 const R0=m.getZoom()>=15?0:90,cl=[];
 L0.forEach(p=>{
  const pt=m.project([p.pos.lng,p.pos.lat]);
  const c=R0&&cl.find(c=>Math.abs(c.x-pt.x)<140&&Math.abs(c.y-pt.y)<135);
  if(c){c.items.push(p);const n=c.items.length;c.x=(c.x*(n-1)+pt.x)/n;c.y=(c.y*(n-1)+pt.y)/n}
  else cl.push({x:pt.x,y:pt.y,items:[p]})
 });
 cl.forEach(c=>{
  if(c.items.length===1){
   const p=c.items[0];
   const el=document.createElement("div");el.className="mkw";el.innerHTML=mkHtml(p);
   el.addEventListener("click",e=>{
    const rbtn=e.target.closest("[data-route]");
    if(rbtn){e.stopPropagation();calcAndDrawRoute(p);return}
    const pbtn=e.target.closest("[data-prof]");
    if(pbtn){e.stopPropagation();mapProfile(p.id);return}
    const xbtn=e.target.closest("[data-close]");
    if(xbtn){
      e.stopPropagation();
      const mk=el.querySelector(".mk");
      if(mk)mk.classList.remove("is-active");
      el.style.zIndex="";
      return;
    }
    // Clic sur l'icône/marqueur : ouvrir la carte flottante Yassine
    e.stopPropagation();
    const mk=el.querySelector(".mk");
    if(!mk)return;
    const wasActive=mk.classList.contains("is-active");
    document.querySelectorAll(".mk.is-active").forEach(m=>{
      m.classList.remove("is-active");
      const p=m.closest(".mkw");
      if(p)p.style.zIndex="";
    });
    if(!wasActive){
      mk.classList.add("is-active");
      el.style.zIndex="6000";
    }
   });
   const marker=new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat([p.pos.lng,p.pos.lat]).addTo(m);
   MP.markers.push(marker);
  }else{
   const la=c.items.reduce((a,p)=>a+p.pos.lat,0)/c.items.length;
   const ln=c.items.reduce((a,p)=>a+p.pos.lng,0)/c.items.length;
   const el=document.createElement("div");el.className="mkw";el.innerHTML=`<div class="mkc">${c.items.length}</div>`;
   el.addEventListener("click",()=>{
    const b=new maplibregl.LngLatBounds();
    c.items.forEach(p=>b.extend([p.pos.lng,p.pos.lat]));
    m.fitBounds(b,{padding:90,maxZoom:16});
   });
   const marker=new maplibregl.Marker({element:el,anchor:"center"}).setLngLat([ln,la]).addTo(m);
   MP.markers.push(marker);
  }
 });
}

function mapProfile(id){mapClose();S.t="a";S.pid=id;S.rg=0;S.jid=null;S.lg=false;S.rpg=0;render();scrollTo(0,0)}
function mapClose(){$("#mapm").hidden=true;clearRoute();document.body.style.overflow=""}

async function calcAndDrawRoute(p){
 if(!p||!p.pos)return;
 if(!MP.me){
  mapLocate(ok=>{
   if(ok&&MP.me)calcAndDrawRoute(p);
   else mapSay("Veuillez autoriser l’accès à votre position pour calculer l’itinéraire.",1);
  },true);
  return;
 }
 const url="https://router.project-osrm.org/route/v1/driving/"+MP.me.lng+","+MP.me.lat+";"+p.pos.lng+","+p.pos.lat+"?overview=full&geometries=geojson";
 try{
  const res=await fetch(url);
  const data=await res.json();
  if(data.code!=="Ok"||!data.routes||!data.routes.length){
   mapSay("Impossible de trouver un itinéraire routier vers cet artisan.",1);
   return;
  }
  const r=data.routes[0];
  const distKm=(r.distance/1000<10?(r.distance/1000).toFixed(1):Math.round(r.distance/1000));
  const durMin=Math.round(r.duration/60);
  const durText=durMin>=60?`${Math.floor(durMin/60)}h ${durMin%60} min`:(durMin<1?"1 min":`${durMin} min`);
  
  const m=MP.map;
  const geojson={type:"Feature",properties:{},geometry:r.geometry};
  
  if(m.getSource("osrm-route-src")){
   m.getSource("osrm-route-src").setData(geojson);
  }else if(m.isStyleLoaded()){
   m.addSource("osrm-route-src",{type:"geojson",data:geojson});
   m.addLayer({
    id:"osrm-route-casing",
    type:"line",
    source:"osrm-route-src",
    layout:{"line-join":"round","line-cap":"round"},
    paint:{"line-color":"#0d47a1","line-width":8,"line-opacity":0.4}
   });
   m.addLayer({
    id:"osrm-route-line",
    type:"line",
    source:"osrm-route-src",
    layout:{"line-join":"round","line-cap":"round"},
    paint:{"line-color":"#1a73e8","line-width":5,"line-opacity":0.95}
   });
  }
  
  $("#mprMin").textContent=durText;
  $("#mprKm").textContent=`(${distKm} km)`;
  $("#mprName").textContent=p.n;
  $("#mprRole").textContent=p.r;
  $("#mproute").hidden=false;
  
  const b=new maplibregl.LngLatBounds();
  r.geometry.coordinates.forEach(pt=>b.extend(pt));
  m.fitBounds(b,{padding:{top:100,bottom:130,left:60,right:60},maxZoom:15});
  mapSay("");
 }catch(err){
  mapSay("Erreur de connexion au service d’itinéraire.",1);
 }
}

function clearRoute(){
 $("#mproute").hidden=true;
 const m=MP.map;
 if(!m)return;
 const empty={type:"FeatureCollection",features:[]};
 if(m.getSource("osrm-route-src")){
  m.getSource("osrm-route-src").setData(empty);
 }
}

function mapFit(){
 const cfg=COUNTRY_BOUNDS[S.country]||COUNTRY_BOUNDS.Tunisia;
 const L0=mpList();
 if(L0.length&&MP.map){
  const b=new maplibregl.LngLatBounds();
  L0.forEach(p=>b.extend([p.pos.lng,p.pos.lat]));
  MP.map.fitBounds(b,{padding:90,maxZoom:12});
 }else if(MP.map){
  MP.map.fitBounds(cfg.bounds,{padding:30});
 }
}

function circleCoords(lng,lat,radiusKm,points=64){
 const coords=[];const dByR=radiusKm/6371;const radLat=lat*Math.PI/180;const radLng=lng*Math.PI/180;
 for(let i=0;i<=points;i++){
  const b=(i*360/points)*Math.PI/180;
  const pLat=Math.asin(Math.sin(radLat)*Math.cos(dByR)+Math.cos(radLat)*Math.sin(dByR)*Math.cos(b));
  const pLng=radLng+Math.atan2(Math.sin(b)*Math.sin(dByR)*Math.cos(radLat),Math.cos(dByR)-Math.sin(radLat)*Math.sin(pLat));
  coords.push([pLng*180/Math.PI,pLat*180/Math.PI]);
 }
 return coords;
}

function drawUserCircle(){
 const m=MP.map;if(!m)return;
 const geojson=(MP.me&&MP.rad)?{type:"Feature",geometry:{type:"Polygon",coordinates:[circleCoords(MP.me.lng,MP.me.lat,MP.rad)]}}:{type:"FeatureCollection",features:[]};
 if(m.getSource("user-rad-src")){m.getSource("user-rad-src").setData(geojson)}
 else if(m.isStyleLoaded()){
  m.addSource("user-rad-src",{type:"geojson",data:geojson});
  m.addLayer({id:"user-rad-fill",type:"fill",source:"user-rad-src",paint:{"fill-color":"#1a73e8","fill-opacity":0.08}});
  m.addLayer({id:"user-rad-line",type:"line",source:"user-rad-src",paint:{"line-color":"#1a73e8","line-width":1.5,"line-dasharray":[2,2]}});
 }
}

function mapInit(){
 const cfg=COUNTRY_BOUNDS[S.country]||COUNTRY_BOUNDS.Tunisia;
 MP.map=new maplibregl.Map({container:"mapc",style:OFM_STYLE,center:cfg.center,zoom:cfg.minZoom+0.5,minZoom:cfg.minZoom,maxBounds:cfg.bounds,attributionControl:true});
 MP.map.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
 MP.map.on("moveend",()=>{mkDraw();drawUserCircle()});
 MP.map.on("zoomend",()=>{mkDraw();drawUserCircle()});
 MP.map.on("load",()=>{applyCountryLock(S.country);mkDraw();drawUserCircle()});
 MP.map.on("click",e=>{
  if(!e.originalEvent||!e.originalEvent.target||!e.originalEvent.target.closest(".mkw")){
   document.querySelectorAll(".mk.is-active").forEach(m=>{
    m.classList.remove("is-active");
    const p=m.closest(".mkw");if(p)p.style.zIndex="";
   });
  }
 });
 const sel=$("#mpm");sel.innerHTML='<option value="">Tous les métiers</option>'+MET.filter(m=>m!=="Autre").map(m=>`<option>${m}</option>`).join("")
}

function mapSay(m,err){const e=$("#mpst");e.textContent=m||"";e.hidden=!m;e.classList.toggle("err",!!err)}

function mapMe(){
 if(MP.dot){MP.dot.remove();MP.dot=null}
 if(!MP.me){
  const radSel=$("#mprad");if(radSel)radSel.disabled=true;
  drawUserCircle();
  return;
 }
 const d=document.createElement("div");
 d.style.cssText="width:16px;height:16px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 10px rgba(26,115,232,0.8);";
 MP.dot=new maplibregl.Marker({element:d,anchor:"center"}).setLngLat([MP.me.lng,MP.me.lat]).addTo(MP.map);
 const radSel=$("#mprad");if(radSel)radSel.disabled=false;
 drawUserCircle();
}

function mapLocate(cb,isUserAction){
 if(!navigator.geolocation){
  if(isUserAction)mapSay("La géolocalisation n’est pas supportée par votre navigateur.",1);
  if(typeof cb==="function")cb(false);
  return;
 }
 navigator.geolocation.getCurrentPosition(g=>{
  MP.me={lat:g.coords.latitude,lng:g.coords.longitude};
  mapMe();
  if(MP.map)MP.map.flyTo({center:[MP.me.lng,MP.me.lat],zoom:13});
  mkDraw();
  mapSay("");
  if(typeof cb==="function")cb(true);
 },e=>{
  MP.me=null;
  mapMe();
  mkDraw();
  if(isUserAction)mapSay("Position non disponible (accès GPS refusé ou désactivé).",1);
  if(typeof cb==="function")cb(false);
 },{enableHighAccuracy:false,timeout:6000,maximumAge:300000});
}

function mapOpen(o){
 o=o||{};$("#mapm").hidden=false;document.body.style.overflow="hidden";mapSay("");$("#mpr").hidden=true;
 if(innerWidth<640)$("#mpan").classList.add("col");
 loadL().then(()=>{
  if(!MP.map){
   mapInit();
   MP.map.once("load",()=>{
    applyCountryLock(S.country);
    const a=o.at&&P.find(x=>x.id===o.at);
    if(a&&a.pos)MP.map.flyTo({center:[a.pos.lng,a.pos.lat],zoom:15});
    else if(!MP.me)mapFit();
    if(o.locate)mapLocate();
   });
  }else{
   setTimeout(()=>{
    MP.map.resize();
    applyCountryLock(S.country);
    const a=o.at&&P.find(x=>x.id===o.at);
    if(a&&a.pos)MP.map.flyTo({center:[a.pos.lng,a.pos.lat],zoom:15});
    else if(!MP.me)mapFit();
    mkDraw();
    if(o.locate)mapLocate();
   },50);
  }
 }).catch(()=>mapSay("La carte n’a pas pu être chargée. Vérifiez votre connexion internet puis réessayez.",1))
}

const locPl=q=>{const curCountryFr=CFR[S.country]||"Tunisie";const targetCities=CTY[curCountryFr]||[];return Object.keys(CXY).filter(k=>targetCities.includes(k)&&nm(k).includes(nm(q))).slice(0,5).map(k=>({n:k,lat:CXY[k][0],lng:CXY[k][1]}));};

const SIX_ISO="tn,eg,sa,ae,qa,sy";
const PAYS_ISO={"Tunisie":"tn","Égypte":"eg","Arabie saoudite":"sa","Émirats arabes unis":"ae","Qatar":"qa","Syrie":"sy"};
async function geoQ(q){
 try{
  const pay=$("#mppay")?$("#mppay").value:"";
  const cc=pay?(PAYS_ISO[pay]||SIX_ISO):(CCD[S.country]||SIX_ISO);
  const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=fr&q="+encodeURIComponent(q)+"&countrycodes="+cc);
  return(await r.json()).map(x=>({n:x.display_name.split(", ").slice(0,3).join(", "),lat:+x.lat,lng:+x.lon,bb:x.boundingbox}))
 }catch(e){return[]}
}

const plBtn=x=>`<button type="button" class="mpri" data-lat="${x.lat}" data-lng="${x.lng}"${x.bb?` data-bb="${x.bb.join(",")}"`:""}>${IC.pin}<span>${esc(x.n)}</span></button>`;
function plShow(a,q){const b=$("#mpr");b.hidden=false;b.innerHTML=a.length?a.map(plBtn).join(""):`<div class="mpri none">Aucun résultat pour « ${esc(q)} »</div>`}
async function plSearch(q){q=q.trim();if(!q)return;plShow(locPl(q),q);const r=await geoQ(q),l=locPl(q);plShow(l.concat(r.filter(x=>!l.some(y=>y.n===x.n))),q)}

function plGo(b){
 const bb=b.dataset.bb;$("#mpr").hidden=true;
 if(bb){
  const [s,n,w,e]=bb.split(",").map(Number);
  MP.map.fitBounds([[w,s],[e,n]],{maxZoom:15,padding:40});
 }else MP.map.flyTo({center:[+b.dataset.lng,+b.dataset.lat],zoom:13});
}

document.addEventListener("click",e=>{
 const g=x=>e.target.closest(x);
 if(g("[data-near]"))mapOpen({locate:true});
 else if(g("[data-mapat]")){e.preventDefault();mapOpen({at:+g("[data-mapat]").dataset.mapat})}
 else if(g("#mpx"))mapClose();
 else if(g("#mprClear"))clearRoute();
 else if(x=g("[data-route]")){
  e.preventDefault();
  e.stopPropagation();
  const aid=+x.dataset.route;
  const p=P.find(a=>a.id===aid);
  if(p){
   if($("#mapm").hidden){
    mapOpen({at:p.id});
    setTimeout(()=>calcAndDrawRoute(p),350);
   }else{
    calcAndDrawRoute(p);
   }
  }
 }
 else if(g("#mpl")){if(MP.map)mapLocate(null,true)}
 else if(g("#mpt")){const c=$("#mpan").classList.toggle("col");$("#mpt").setAttribute("aria-expanded",!c)}
 else if(g(".mpri[data-lat]"))plGo(g(".mpri[data-lat]"))
});

document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#mapm").hidden)mapClose()});
$("#mpq").addEventListener("input",e=>{const q=e.target.value;if(q.trim())plShow(locPl(q),q);else $("#mpr").hidden=true});
$("#mpq").addEventListener("keydown",e=>{if(e.key==="Enter")plSearch(e.target.value)});

const PAYS_NAME_EN={"Tunisie":"Tunisia","Égypte":"Egypt","Arabie saoudite":"Saudi Arabia","Émirats arabes unis":"United Arab Emirates","Qatar":"Qatar","Syrie":"Syria"};
$("#mppay").addEventListener("change",e=>{
 const payFr=e.target.value;
 if(payFr){
  const en=Object.keys(CFR).find(k=>CFR[k]===payFr)||"Tunisia";
  window.setCountry(en);
 }
});
$("#mpm").addEventListener("change",e=>{
 MP.mt=e.target.value;mkDraw();
 const L0=mpList();
 if(L0.length){
  const b=new maplibregl.LngLatBounds();
  L0.forEach(p=>b.extend([p.pos.lng,p.pos.lat]));
  MP.map.fitBounds(b,{padding:120,maxZoom:13});
 }
});

$("#mprad").addEventListener("change",e=>{
 MP.rad=+e.target.value;mapMe();
 if(MP.rad&&MP.me){
  const coords=circleCoords(MP.me.lng,MP.me.lat,MP.rad);
  const b=new maplibregl.LngLatBounds();
  coords.forEach(pt=>b.extend(pt));
  MP.map.fitBounds(b,{padding:40});
 }
 mkDraw();
});

/* position du domicile à l'inscription */
let RMP=null,RMK=null;
const locBlock=()=>`<div class="locb"><label>Position de votre domicile <em class="opt">facultatif</em></label><p class="lhint">Elle s’affiche sur la carte « Artisans à proximité » pour que les clients voient où vous habitez. Si vous ne la partagez pas, vous n’apparaissez pas sur la carte.</p><div class="locbtns"><button type="button" class="ghost" id="rgGps">${IC.pin} Utiliser ma position</button><button type="button" class="ghost" id="rgPick">${IC.pin} Placer sur la carte</button></div><div class="rgmap" id="rgMap" hidden></div><div class="locst" id="rgLoc" role="status"></div></div>`;

function rgDestroy(){if(RMP){RMP.remove();RMP=null;RMK=null}}

function locSt(){
 const e=$("#rgLoc");if(!e)return;
 e.innerHTML=RW.pos?'<span class="lok">✓ Position enregistrée</span> <button type="button" class="lnk" id="rgRm">Retirer</button>':"Position non partagée : vous n’apparaîtrez pas sur la carte.";
 const b=$("#rgRm");if(b)b.onclick=()=>{RW.pos=null;if(RMK){RMK.remove();RMK=null}locSt()}
}

function setPin(lat,lng,fly){
 RW.pos={lat,lng};
 if(RMP){
  if(!RMK){
   RMK=new maplibregl.Marker({draggable:true,color:"#e53935"}).setLngLat([lng,lat]).addTo(RMP);
   RMK.on("dragend",()=>{const q=RMK.getLngLat();RW.pos={lat:q.lat,lng:q.lng};locSt()});
  }else{
   RMK.setLngLat([lng,lat]);
  }
  if(fly)RMP.flyTo({center:[lng,lat],zoom:15});
 }
 locSt();
}

function openPick(){
 const m=$("#rgMap");m.hidden=false;
 return loadL().then(()=>{
  if(RMP){setTimeout(()=>RMP.resize(),50);return}
  const c=CXY[$("#rgV").value]||CXY[RW.ville]||(CC0[S.country]||CC0.Tunisia);
  RMP=new maplibregl.Map({container:"rgMap",style:OFM_STYLE,center:[c[1],c[0]],zoom:RW.pos?14:11,attributionControl:true});
  RMP.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
  RMP.on("click",e=>setPin(e.lngLat.lat,e.lngLat.lng));
  RMP.on("load",()=>{if(RW.pos)setPin(RW.pos.lat,RW.pos.lng)});
 }).catch(()=>{m.hidden=true;toast("La carte n’a pas pu être chargée. Vérifiez votre connexion.")})
}

function locInit(){
 locSt();
 $("#rgPick").onclick=()=>{openPick()};
 $("#rgGps").onclick=()=>{
  if(!navigator.geolocation){toast("Localisation non disponible sur cet appareil");return}
  navigator.geolocation.getCurrentPosition(g=>{
   RW.pos={lat:g.coords.latitude,lng:g.coords.longitude};
   locSt();
   openPick().then(()=>setPin(RW.pos.lat,RW.pos.lng,true));
  },e=>toast(e.code===1?"Localisation refusée. Placez le repère sur la carte, ou ne partagez pas votre position.":"Position indisponible pour le moment"),{enableHighAccuracy:true,timeout:10000})
 };
 $("#rgV").addEventListener("change",()=>{
  const c=CXY[$("#rgV").value];
  if(RMP&&!RW.pos&&c)RMP.flyTo({center:[c[1],c[0]],zoom:12});
 });
 if(RW.pos)openPick();
}

/* inscription artisan */
const TN=F0.find(f=>f.k==="gs").o.map(o=>o[0]);
const CTY={"Tunisie":TN,"Égypte":["Le Caire","Alexandrie","Gizeh","Louxor","Assouan","Port-Saïd","Mansourah","Tanta","Charm el-Cheikh","Hurghada"],"Arabie saoudite":["Riyad","Djeddah","La Mecque","Médine","Dammam","Khobar","Tabouk","Abha"],"Émirats arabes unis":["Dubaï","Abou Dabi","Charjah","Ajman","Ras el-Khaïmah","Fujairah","Al Ain"],"Qatar":["Doha","Al Rayyan","Al Wakrah","Al Khor","Umm Salal"],"Syrie":["Damas","Alep","Homs","Lattaquié","Hama","Tartous"]};
const CFR={Tunisia:"Tunisie",Syria:"Syrie",Egypt:"Égypte","Saudi Arabia":"Arabie saoudite","United Arab Emirates":"Émirats arabes unis",Qatar:"Qatar"};
const SIX_COUNTRIES=["Tunisie","Égypte","Arabie saoudite","Émirats arabes unis","Qatar","Syrie"];
function updateCountryBadge(){
 const cfg=COUNTRY_BOUNDS[S.country]||COUNTRY_BOUNDS.Tunisia;
 const b=$("#cbadge");
 if(b)b.innerHTML=`<span>${cfg.flag}</span> <b>${cfg.nameFr}</b> <small>▾</small>`;
}
window.setCountry=c=>{
 if(!COUNTRY_BOUNDS[c])c="Tunisia";
 S.country=c;
 const payFr=CFR[c]||"Tunisie";
 S.ps.clear();
 S.ps.add(payFr);
 if(MP.map){
  applyCountryLock(c);
  mapFit();
  mkDraw();
 }
 updateCountryBadge();
 render();
};
let RW={},NID=300;
/* ---- Champ téléphone : indicatif + drapeau (liste déroulante) puis numéro ----
   Utilisé à l'étape 3 de l'inscription artisan. Le visiteur choisit le pays (drapeau + indicatif),
   puis tape son numéro SANS l'indicatif. Coller « +216 98 123 456 » ou « 00216… » change le pays tout seul.
   Pour ajouter un pays : une ligne dans PCC + son drapeau dans la fenêtre « #cty » (data-country = c).
   Le numéro est enregistré sous la forme « +216 98 123 456 » (RW.tel). */
const PCC=[
 {cc:"+216",c:"Tunisia",n:"Tunisie",len:8},
 {cc:"+20",c:"Egypt",n:"Égypte",len:10},
 {cc:"+966",c:"Saudi Arabia",n:"Arabie saoudite",len:9},
 {cc:"+971",c:"United Arab Emirates",n:"Émirats arabes unis",len:9},
 {cc:"+974",c:"Qatar",n:"Qatar",len:8},
 {cc:"+963",c:"Syria",n:"Syrie",len:9}];
/* 8 chiffres → 2-3-3, 9 → 2-3-4, 10 → 2-4-4 */
const pcFmt=d=>{d=String(d).replace(/\D/g,"");const g=d.length<=8?[2,3,3]:d.length===9?[2,3,4]:[2,4,4],o=[];let i=0;for(const n of g){if(i>=d.length)break;o.push(d.slice(i,i+n));i+=n}if(i<d.length)o.push(d.slice(i));return o.join(" ")};
const pcBy=cc=>PCC.find(p=>p.cc===cc)||PCC[0];
/* « +216 98 123 456 » → {p:pays, d:"98123456"} ; sans indicatif reconnu : pays par défaut */
function pcSplit(tel,defC){
 const dg=String(tel||"").replace(/\D/g,"").replace(/^00/,"");
 const p=[...PCC].sort((a,b)=>b.cc.length-a.cc.length).find(x=>dg.startsWith(x.cc.slice(1)));
 return p&&/^\s*(\+|00)/.test(String(tel))?{p,d:dg.slice(p.cc.length-1)}:{p:defC,d:dg};
}
function pcDefault(){
 const en=(typeof PAYS_NAME_EN!=="undefined"&&PAYS_NAME_EN[RW.pays])||S.country||"Tunisia";
 return PCC.find(p=>p.c===en)||PCC[0];
}
function telField(tel,pref){
 const x=pcSplit(tel,pref?pcBy(pref):pcDefault()),p=x.p,d=x.d.replace(/^0+/,"").slice(0,p.len);
 const ex=pcFmt("98123456789".slice(0,p.len));
 const fl=c=>`<img data-f="${c}" alt="" width="26" height="18" draggable="false">`;
 return `<div class="pcw" id="rgTlW" dir="ltr" data-cc="${p.cc}"><div class="pcc"><button type="button" class="pcb" id="rgTlB" aria-haspopup="listbox" aria-expanded="false" aria-controls="rgTlList" aria-label="Indicatif du pays : ${p.n} ${p.cc}">${fl(p.c)}<b>${p.cc}</b><i aria-hidden="true">▾</i></button><ul class="pcl" id="rgTlList" role="listbox" tabindex="-1" aria-label="Choisir l’indicatif du pays" hidden>${PCC.map(o=>`<li role="option" id="rgTlO${o.cc.slice(1)}" data-cc="${o.cc}" aria-selected="${o.cc===p.cc}">${fl(o.c)}<span class="n">${o.n}</span><b>${o.cc}</b></li>`).join("")}</ul></div><input id="rgTl" type="tel" inputmode="numeric" autocomplete="tel-national" dir="ltr" placeholder="${ex}" aria-label="Numéro de téléphone, sans l’indicatif" value="${pcFmt(d)}"></div>`;
}
const pcRead=w=>{const p=pcBy(w.dataset.cc),d=w.querySelector("input").value.replace(/\D/g,"").replace(/^0+/,"");return{p,d,tel:d?p.cc+" "+pcFmt(d):""}};
let pcDoc=false;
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
const opt=(a,v,ph)=>(ph?`<option value="">${ph}</option>`:"")+a.map(x=>`<option${x===v?" selected":""}>${x}</option>`).join("");
/* ---- Date de naissance : molettes façon serrure de valise (jour / mois / année) ----
   Les jours s'adaptent au mois (28, 29, 30 ou 31). Années proposées : de 80 ans à 16 ans.
   Faire défiler (doigt, molette de souris, glisser, clic sur une valeur) ou utiliser les flèches ↑ ↓.
   Le site enregistre RW.dob = "AAAA-MM-JJ" et RW.age (calculé). */
const DOB_M=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],DOB_H=44;
const dobDays=(y,m)=>new Date(y,m,0).getDate();
const dobAge=(y,m,d)=>{const n=new Date();let a=n.getFullYear()-y;if(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d))a--;return a};
function dobField(iso){
 const Y=new Date().getFullYear(),p=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||""),t=p?1:0;
 const y=p?+p[1]:Y-35,m=p?+p[2]:1,d=p?+p[3]:1;
 return `<div class="dobh"><span class="dobl" id="rgDobL">Date de naissance</span><span class="dobage" id="rgDobA" aria-live="polite"></span></div><div class="dob" id="rgDob" role="group" aria-labelledby="rgDobL" dir="ltr" data-t="${t}" data-y="${y}" data-m="${m}" data-d="${d}"><i class="dobband" aria-hidden="true"></i><div class="wh" data-k="d" role="spinbutton" tabindex="0" aria-label="Jour"></div><div class="wh" data-k="m" role="spinbutton" tabindex="0" aria-label="Mois"></div><div class="wh" data-k="y" role="spinbutton" tabindex="0" aria-label="Année"></div></div><small class="v2-sm">Faites défiler chaque molette : jour, mois, année.</small>`;
}
const dobRead=r=>{const y=+r.dataset.y,m=+r.dataset.m,d=+r.dataset.d,p=n=>String(n).padStart(2,"0");return{t:+r.dataset.t,y,m,d,iso:y+"-"+p(m)+"-"+p(d),age:dobAge(y,m,d)}};
function dobInit(root){
 const Y=new Date().getFullYear(),W={},yrs=[];
 root.querySelectorAll(".wh").forEach(e=>W[e.dataset.k]=e);
 for(let y=Y-80;y<=Y-16;y++)yrs.push(y);
 const st=()=>({y:+root.dataset.y,m:+root.dataset.m,d:+root.dataset.d});
 const labels=k=>k==="d"?Array.from({length:dobDays(st().y,st().m)},(_,i)=>String(i+1)):k==="m"?DOB_M:yrs.map(String);
 const valAt=(k,i)=>k==="y"?yrs[i]:i+1;
 const idxOf=k=>k==="d"?st().d-1:k==="m"?st().m-1:Math.max(0,yrs.indexOf(st().y));
 const info=()=>{
  const s=st(),a=dobAge(s.y,s.m,s.d),A=document.getElementById("rgDobA"),on=root.dataset.t==="1";
  A.textContent=on?a+" ans":"";A.classList.toggle("bad",on&&(a<16||a>80));
 };
 const mark=k=>{
  const e=W[k],i=idxOf(k),n=e.children.length;
  [...e.children].forEach((x,j)=>x.classList.toggle("on",j===i));
  e.setAttribute("aria-valuemin",k==="y"?yrs[0]:1);e.setAttribute("aria-valuemax",k==="y"?yrs[yrs.length-1]:n);
  e.setAttribute("aria-valuenow",valAt(k,i));e.setAttribute("aria-valuetext",e.children[i]?e.children[i].textContent:"");
 };
 const build=k=>{const e=W[k];e.innerHTML=labels(k).map(x=>`<div class="wi" aria-hidden="true">${x}</div>`).join("");e.scrollTop=idxOf(k)*DOB_H;mark(k)};
 const fixDays=()=>{const n=dobDays(st().y,st().m);if(+root.dataset.d>n)root.dataset.d=n;if(W.d.children.length!==n)build("d")};
 ["m","y","d"].forEach(build);info();
 Object.keys(W).forEach(k=>{
  const e=W[k];
  e.addEventListener("scroll",()=>{
   const i=Math.max(0,Math.min(e.children.length-1,Math.round(e.scrollTop/DOB_H))),v=valAt(k,i);
   if(+root.dataset[k]!==v){root.dataset[k]=v;mark(k);if(k!=="d")fixDays();info()}
  },{passive:true});
  const touch=()=>{if(root.dataset.t!=="1"){root.dataset.t="1";info()}const er=document.getElementById("rgE");if(er)er.textContent=""};
  ["pointerdown","wheel","touchstart","keydown"].forEach(ev=>e.addEventListener(ev,touch,{passive:true}));
  const go=(i,smooth)=>{i=Math.max(0,Math.min(e.children.length-1,i));e.scrollTo({top:i*DOB_H,behavior:smooth?"smooth":"auto"})};
  e.addEventListener("keydown",ev=>{
   const m={ArrowUp:-1,ArrowDown:1,PageUp:-5,PageDown:5}[ev.key];
   if(m){ev.preventDefault();go(idxOf(k)+m)}
   else if(ev.key==="Home"){ev.preventDefault();go(0)}
   else if(ev.key==="End"){ev.preventDefault();go(e.children.length-1)}
  });
  /* souris : glisser pour faire tourner, simple clic sur une valeur pour la choisir */
  let drag=false,moved=false,sy=0,s0=0;
  e.addEventListener("pointerdown",ev=>{if(ev.pointerType!=="mouse"||ev.button)return;drag=true;moved=false;sy=ev.clientY;s0=e.scrollTop;e.style.scrollSnapType="none";e.setPointerCapture(ev.pointerId)});
  e.addEventListener("pointermove",ev=>{if(!drag)return;const dy=ev.clientY-sy;if(Math.abs(dy)>4)moved=true;e.scrollTop=s0-dy});
  const end=ev=>{
   if(!drag)return;drag=false;e.style.scrollSnapType="";
   if(moved){go(Math.round(e.scrollTop/DOB_H),true);return}
   const r=e.getBoundingClientRect();go(Math.floor((e.scrollTop+ev.clientY-r.top-DOB_H)/DOB_H),true);
  };
  e.addEventListener("pointerup",end);e.addEventListener("pointercancel",end);
  e.addEventListener("click",ev=>{if(ev.pointerType==="mouse")return;const it=ev.target.closest&&ev.target.closest(".wi");if(it)go([...e.children].indexOf(it),true)}); /* toucher une valeur */
 });
}
function renderReg(){rgDestroy();
 const st=S.rg,R=$("#reg"),E='<div class="rerr" id="rgE" role="alert"></div>';
 const bar=`<div class="rprog" aria-label="Étape ${st} sur 3">${[1,2,3].map(i=>`<i class="${i<=st?"on":""}"></i>`).join("")}</div>`;
 const sso=`<button type="button" class="sso-btn sso-google" data-sso="Google"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"/></svg><span>Continuer avec Google</span></button>`;
 let h="";
 if(st===1){
  if(!RW.stepPw){
   h=bar+`<h1>Créez votre profil artisan</h1><p>Gratuit. Vos futurs clients vous trouvent et vous appellent.</p>${sso}<div class="or">ou avec votre e-mail</div><label for="rgEm">Adresse e-mail</label><input id="rgEm" type="email" placeholder="vous@exemple.tn" autocomplete="email" value="${esc(RW.email||"")}">${E}<div class="acts"><span></span><button class="cta" id="rgN">Continuer</button></div>`;
  }else{
   h=bar+`<h1>Définissez votre mot de passe</h1><p>Pour sécuriser votre compte <b>${esc(RW.email)}</b>.</p><label for="rgPw">Mot de passe</label><input id="rgPw" type="password" placeholder="6 caractères minimum" autocomplete="new-password" value="${esc(RW.pw||"")}"><label for="rgPwc">Confirmer le mot de passe</label><input id="rgPwc" type="password" placeholder="Répétez le mot de passe" autocomplete="new-password" value="${esc(RW.pwc||"")}">${E}<div class="acts"><button class="ghost" id="rgB_em">← Modifier l’e-mail</button><button class="cta" id="rgN">Enregistrer</button></div>`;
  }
 }
 if(st===2){
  RW.pays=RW.pays||CFR[S.country]||"Tunisie";
  const notif=RW.notifActivation?`<div class="rnotif-activation" role="status"><span class="rnotif-ic">✉️</span><div><b>Activez votre compte depuis votre adresse e-mail</b><small>Un e-mail de confirmation a été envoyé à <b>${esc(RW.email)}</b>. Cliquez sur le lien reçu pour valider votre compte.</small></div></div>`:"";
  h=bar+notif+`<h1>Où travaillez-vous ?</h1><p>Les clients cherchent des artisans proches dans leur pays.</p><div class="rrow"><div><label for="rgP">Pays (6 pays couverts)</label><select id="rgP">${opt(SIX_COUNTRIES,RW.pays)}</select></div><div><label for="rgV">Ville / région</label><select id="rgV"></select></div></div>${locBlock()}${E}<div class="acts"><button class="ghost" id="rgB2">Retour</button><button class="cta" id="rgN">Continuer</button></div>`;
 }
 if(st===3)h=bar+`<h1>Parlez-nous de vous</h1><p>Dernière étape : votre carte de profil est créée juste après.</p><div class="rrow"><div><label for="rgPr">Prénom</label><input id="rgPr" autocomplete="given-name" value="${esc(RW.prenom||"")}"></div><div><label for="rgNm">Nom</label><input id="rgNm" autocomplete="family-name" value="${esc(RW.nom||"")}"></div></div>${dobField(RW.dob)}<label for="rgEx">Années d’expérience</label><input id="rgEx" type="number" min="0" max="60" inputmode="numeric" placeholder="ex. 12" value="${RW.exp||""}"><label for="rgMt">Votre métier</label><select id="rgMt">${opt(MET,RW.metier,"Choisir dans la liste")}</select><label for="rgTl">Numéro affiché aux clients</label>${telField(RW.tel)}<small class="v2-sm">Choisissez l’indicatif de votre pays, puis tapez votre numéro sans l’indicatif.</small>${E}<div class="acts"><button class="ghost" id="rgB2">Retour</button><button class="cta" id="rgN">Créer mon profil</button></div>`;
 let p=null;
 if(st===4){p=P.find(x=>x.id===S.meA);const pc=40+(p.k.length?25:0)+(p.a?20:0)+(p.img?15:0);h=`<div class="okc">✓</div><h1 style="text-align:center">Votre profil est en ligne</h1><p style="text-align:center">Les clients de ${esc(v2Loc(p).c)} peuvent déjà vous trouver.</p>${card(p)}<section class="pc"><h3>Complétez votre profil pour recevoir plus d’appels</h3><div class="meter"><i style="width:${pc}%"></i></div><label for="rgK">Ce que vous savez faire (séparez par des virgules)</label><input id="rgK" placeholder="ex. fuite d’eau, chauffe-eau, sanitaire" value="${esc(p.k.join(", "))}"><label for="rgD">Description</label><textarea id="rgD" rows="3" placeholder="Présentez votre travail en deux phrases">${esc(p.a||"")}</textarea><label for="rgF">Photo de profil</label><input id="rgF" type="file" accept="image/*"><div class="acts"><button class="ghost" id="rgS">Enregistrer</button><button class="cta" data-me="1">Voir mon profil</button></div></section>`}
 R.innerHTML=`<div class="rgp" style="${st===4?"max-width:680px":""}"><button class="pfb" id="rgB">← ${st===4?"Retour aux artisans":"Annuler"}</button><div class="lgc">${h}</div></div>`;
 const g=i=>R.querySelector(i),er=m=>{g("#rgE").textContent=m};
 g("#rgB").onclick=()=>{S.rg=0;RW={};render();scrollTo(0,0)};
 if(g("#rgB2"))g("#rgB2").onclick=()=>{if(S.rg===2&&RW.stepPw){S.rg=1;RW.stepPw=true;render()}else{S.rg--;render()}};
 R.querySelectorAll("[data-sso]").forEach(b=>b.onclick=()=>{RW.email=b.dataset.sso;RW.stepPw=false;RW.notifActivation=false;S.rg=2;render()});
 if(st===1){
  if(!RW.stepPw){
   const goPw=()=>{
    const em=g("#rgEm").value.trim();
    if(!/^\S+@\S+\.\S+$/.test(em))return er("Saisissez une adresse e-mail valide.");
    RW.email=em;RW.stepPw=true;render();
   };
   g("#rgN").onclick=goPw;
   const emInp=g("#rgEm");if(emInp)emInp.addEventListener("keydown",e=>{if(e.key==="Enter")goPw()});
  }else{
   const savePw=()=>{
    const pw=g("#rgPw").value;
    const pwc=g("#rgPwc").value;
    if(!pw)return er("Saisissez un mot de passe.");
    if(pw.length<6)return er("Le mot de passe doit comporter au moins 6 caractères.");
    if(!pwc)return er("Confirmez votre mot de passe.");
    if(pw!==pwc)return er("Les deux mots de passe ne correspondent pas.");
    RW.pw=pw;RW.pwc=pwc;RW.notifActivation=true;
    toast("E-mail d’activation envoyé à "+RW.email);
    S.rg=2;render();
   };
   g("#rgN").onclick=savePw;
   if(g("#rgB_em"))g("#rgB_em").onclick=()=>{RW.stepPw=false;render()};
   [g("#rgPw"),g("#rgPwc")].forEach(inp=>{if(inp)inp.addEventListener("keydown",e=>{if(e.key==="Enter")savePw()})});
  }
 }
 if(st===2){const f=()=>{g("#rgV").innerHTML=opt(CTY[g("#rgP").value],RW.ville,"Choisir")};f();locInit();g("#rgP").onchange=()=>{
  RW.pays=g("#rgP").value;RW.ville="";f();
  if(RMP){
   const en=PAYS_NAME_EN[RW.pays]||RW.pays;
   const c=CC0[en];
   if(c)RMP.flyTo({center:[c[1],c[0]],zoom:c[2]});
  }
 };
  g("#rgN").onclick=()=>{if(!g("#rgV").value)return er("Choisissez votre ville.");RW.pays=g("#rgP").value;RW.ville=g("#rgV").value;S.rg=3;render()}}
 if(st===3){pcInit(g("#rgTlW"));dobInit(g("#rgDob"))}
 if(st===3)g("#rgN").onclick=()=>{const pcI=pcRead(g("#rgTlW")),dob=dobRead(g("#rgDob"));Object.assign(RW,{nom:g("#rgNm").value.trim(),prenom:g("#rgPr").value.trim(),age:dob.t?dob.age:"",dob:dob.t?dob.iso:"",exp:g("#rgEx").value.trim(),metier:g("#rgMt").value,tel:pcI.tel});
  if(!RW.prenom||!RW.nom)return er("Saisissez votre prénom et votre nom.");if(!dob.t)return er("Choisissez votre date de naissance.");if(!(RW.age>=16&&RW.age<=80))return er("Vous devez avoir entre 16 et 80 ans pour créer un profil.");if(RW.exp===""||+RW.exp<0||+RW.exp>60)return er("Saisissez vos années d’expérience.");if(!RW.metier)return er("Choisissez votre métier.");if(pcI.d.length!==pcI.p.len){er(`Saisissez un numéro à ${pcI.p.len} chiffres pour ${pcI.p.n} (${pcI.p.cc}), sans l’indicatif.`);g("#rgTl").focus();return}
  const id=++NID,i=P.findIndex(x=>x.t==="a");P.splice(i<0?P.length:i,0,{id,t:"a",n:RW.prenom+" "+RW.nom,r:RW.metier==="Autre"?"Artisan":RW.metier,s:"Construction",v:RW.ville+", "+(RW.pays==="Tunisie"?RW.ville:RW.pays),e:"",x:"",a:"",k:[],c:gcol[id%6],pos:RW.pos||null});
  AGE[id]=+RW.age;XP[id]=XT(+RW.exp);AV[id]=0;GAL[id]=[];DET[id]={tel:RW.tel,rv:[]};S.meA=id;S.user=4;$("#sUser").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.v==="4"));S.t="a";S.rg=0;S.pid=id;S.jid=null;S.lg=false;S.rpg=0;RW={};if(window.ArtEd)ArtEd.welcome(id);render();scrollTo(0,0)};
 if(st===4)g("#rgS").onclick=()=>{p.k=g("#rgK").value.split(",").map(x=>x.trim()).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1));p.a=g("#rgD").value.trim();const f=g("#rgF").files[0],fin=()=>{toast("Profil mis à jour");render()};if(f){const r=new FileReader();r.onload=()=>{p.img=r.result;fin()};r.readAsDataURL(f)}else fin()}
}
const MX=200,MN=20,PER=5;
const OWN=()=>S.user===1?1:S.user===3?8:S.user===4?(S.meA||201):0;
const PORT={8:[{t:"Plateforme e-commerce Souk",ta:"منصة التجارة الإلكترونية سوق",r:"Développeuse full stack",ra:"مطورة ويب متكاملة",d:"Boutique en ligne avec paiement sécurisé et gestion des commandes. Application React et API Node.js.",da:"متجر إلكتروني مع دفع آمن وإدارة الطلبات.",l:"https://exemple.tn/souk"},{t:"Tableau de bord RH",ta:"لوحة تحكم الموارد البشرية",r:"Développeuse front-end",ra:"مطورة واجهات أمامية",d:"Interface de suivi des congés et des présences pour une PME de 120 employés.",da:"واجهة لمتابعة الإجازات والحضور لشركة صغيرة.",l:"https://exemple.tn/rh"}],
9:[{t:"Identité visuelle Café Médina",ta:"هوية بصرية لمقهى المدينة",r:"Graphiste",ra:"مصمم جرافيك",d:"Logo, charte graphique et menus pour un café de Sousse.",da:"شعار وهوية بصرية وقوائم لمقهى في سوسة.",l:"https://exemple.tn/medina"},{t:"Affiches Festival du film",ta:"ملصقات مهرجان الفيلم",r:"Graphiste",ra:"مصمم جرافيك",d:"Série d’affiches pour un festival de cinéma local.",da:"سلسلة ملصقات لمهرجان سينمائي محلي.",l:"https://exemple.tn/festival"}],
10:[{t:"Blog voyage Tunisie Authentique",ta:"مدونة سفر تونس الأصيلة",r:"Rédactrice",ra:"كاتبة محتوى",d:"Rédaction de 40 articles optimisés SEO en français et en arabe. Trafic multiplié par 3 en 8 mois.",da:"كتابة 40 مقالا محسنا لمحركات البحث بالفرنسية والعربية.",l:"https://exemple.tn/blog-voyage"},{t:"Site Maison Artisana",ta:"موقع دار الحرف",r:"Rédactrice et traductrice",ra:"كاتبة ومترجمة",d:"Rédaction et traduction français-arabe des pages et des fiches produits.",da:"كتابة وترجمة صفحات الموقع وبطاقات المنتجات.",l:"https://exemple.tn/artisana"}],
11:[{t:"Rénovation électrique d’une villa à Bizerte",ta:"تجديد كهرباء فيلا في بنزرت",r:"Électricien",ra:"كهربائي",d:"Mise aux normes complète, nouveau tableau électrique et éclairage extérieur.",da:"مطابقة كاملة للمعايير ولوحة كهربائية جديدة.",l:"https://exemple.tn/villa-bizerte"},{t:"Installation domotique d’un appartement",ta:"تركيب منزل ذكي",r:"Électricien",ra:"كهربائي",d:"Éclairage, volets et prises connectés, pilotés depuis un téléphone.",da:"إضاءة ومصاريع وقوابس متصلة يتم التحكم فيها بالهاتف.",l:"https://exemple.tn/domotique"}],
12:[{t:"Mise en place d’un processus de recrutement",ta:"إعداد مسار توظيف",r:"Consultante RH",ra:"مستشارة موارد بشرية",d:"Refonte du recrutement d’une PME de 60 salariés : délais réduits de 40 %.",da:"إعادة تنظيم التوظيف في شركة من 60 موظفا.",l:"https://exemple.tn/recrutement"},{t:"Guide de paie et de congés",ta:"دليل الأجور والعطل",r:"Consultante RH",ra:"مستشارة موارد بشرية",d:"Guide interne clair sur la paie, les congés et les absences pour une PME.",da:"دليل داخلي واضح حول الأجور والعطل والغيابات.",l:"https://exemple.tn/guide-paie"}],
13:[{t:"Film promotionnel Hôtel Mirage",ta:"فيلم ترويجي لفندق",r:"Monteur vidéo",ra:"مونتير",d:"Montage et étalonnage d’un film de 2 minutes diffusé sur les réseaux sociaux.",da:"مونتاج وتصحيح ألوان لفيلم مدته دقيقتان.",l:"https://exemple.tn/mirage"}]};
let pjEdit=-1;
const rmx=(e,d)=>`<div class="rm"><button ${e} title="Modifier" aria-label="Modifier le projet">${IC.pen}</button><button ${d} title="Supprimer" aria-label="Supprimer le projet">${IC.trash}</button></div>`;
const okUrl=u=>{try{const x=new URL(u);return x.protocol==="https:"||x.protocol==="http:"}catch(_){return false}};
const pjv=()=>({t:$("#pjt").value.trim(),ta:$("#pjta").value.trim(),r:$("#pjr").value.trim(),ra:$("#pjra").value.trim(),d:$("#pjd").value.trim(),da:$("#pjda").value.trim(),l:$("#pjl").value.trim()});
function pjChk(){const v=pjv();$("#pjdc").textContent="("+$("#pjd").value.length+"/300)";$("#pjdac").textContent="("+$("#pjda").value.length+"/300)";$("#pjer").hidden=!(v.l&&!okUrl(v.l));$("#pjok").disabled=!(v.t&&v.ta&&v.d&&v.da&&okUrl(v.l))}
function openPj(i){if(!OWN())return;pjEdit=i;const o=i>=0?PORT[OWN()][i]:{};
 [["t","pjt"],["ta","pjta"],["r","pjr"],["ra","pjra"],["d","pjd"],["da","pjda"],["l","pjl"]].forEach(([k,id])=>$("#"+id).value=o[k]||"");
 $("#pjh").textContent=i>=0?"Modifier le projet":"Ajouter un projet";$("#pjbt").textContent=i>=0?"Enregistrer":"Ajouter un projet";
 pjChk();$("#pmodal").classList.add("on");$("#pjt").focus()}
const closePj=()=>$("#pmodal").classList.remove("on");
function savePj(){const v=pjv(),id=OWN();if(!id||!(v.t&&v.ta&&v.d&&v.da&&okUrl(v.l)))return;PORT[id]=PORT[id]||[];if(pjEdit>=0)PORT[id][pjEdit]=v;else PORT[id].push(v);closePj();toast(pjEdit>=0?"Projet modifié":"Projet ajouté");render()}
function delPj(i){const id=OWN();if(!id||!PORT[id])return;PORT[id].splice(i,1);toast("Projet supprimé");render()}
$("#pmodal").addEventListener("input",pjChk);$("#pjno").onclick=closePj;$("#pjx").onclick=closePj;$("#pjok").onclick=savePj;
$("#pmodal").addEventListener("click",e=>{if(e.target.id==="pmodal")closePj()});
IC.chv=ic('<path d="m9 6 6 6-6 6"/>');
IC.pen=ic('<path d="M4 20l1-4L16 5l3 3L8 19z"/>');
IC.trash=ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>');
const RM=`<div class="rm"><button data-redit="1" title="Modifier" aria-label="Modifier ma recommandation">${IC.pen}</button><button data-recdel="1" title="Supprimer" aria-label="Supprimer ma recommandation">${IC.trash}</button></div>`;
IC.bld=ic('<path d="M4 21V5l8-2v18M12 9l8 2v10M3 21h18M8 9h1M8 13h1M8 17h1M16 14h1M16 17h1"/>');
IC.usr=ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');
$("#rmic").innerHTML=IC.usr;
const esc=t=>t.replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
const recCnt=()=>{const v=$("#rtx").value;$("#rct").textContent=v.length+" / "+MX+" caractères";$("#rok").disabled=v.trim().length<MN};
const closeRec=()=>$("#rmodal").classList.remove("on");
function openRec(){
 const p=P.find(x=>x.id===S.pid);if(!p)return;
 if(!S.user){S.after=p.id;S.lg=true;render();scrollTo(0,0);return}
 if(OWN()===p.id){toast("Vous ne pouvez pas recommander votre propre profil");return}
 const m=S.mine[S.user+":"+p.id],t=$("#rtx");
 $("#rt").textContent=m?"Modifier ma recommandation":"Ajouter une recommandation";
 $("#rfor").textContent=p.n;t.value=m?m.raw:"";
 t.placeholder="Vous avez travaillé avec "+p.n.split(" ")[0]+" ? Racontez votre collaboration : ses points forts, sa fiabilité, la qualité de son travail…";
 recCnt();starPick(p,m);$("#rmodal").classList.add("on");t.focus()}
function pubRec(){
 const p=P.find(x=>x.id===S.pid),k=S.user+":"+p.id,w=S.user===2?{n:"Atlas Télécom",r:"Entreprise",co:1}:S.user===3?{n:"Ines Chaabane",r:"Développeuse Full Stack"}:S.user===4?{n:(P.find(x=>x.id===OWN())||{}).n||"Artisan",r:"Artisan"}:{n:"Slim Bensaad",r:"Enseignant"},raw=$("#rtx").value.trim();
 if(raw.length<MN)return;
 if(!S.mine[k])AV[p.id]=(AV[p.id]||0)+1;
 S.mine[k]={n:w.n,r:w.r,co:w.co,d:"21 oct. 2026",t:raw,raw,s:p.t==="a"?S.rs:0};S.rpg=0;if(p.t==="a")RT[p.id]=avgS(p);closeRec();toast(p.t==="a"?"Avis publié":"Recommandation publiée");render()}
function delRec(){const p=P.find(x=>x.id===S.pid),k=S.user+":"+p.id;if(!S.mine[k])return;delete S.mine[k];AV[p.id]--;S.rpg=0;if(p.t==="a")RT[p.id]=avgS(p);toast(p.t==="a"?"Avis supprimé":"Recommandation supprimée");render()}
$("#rtx").oninput=recCnt;$("#rno").onclick=closeRec;$("#rx").onclick=closeRec;$("#rok").onclick=pubRec;
$("#rmodal").addEventListener("click",e=>{if(e.target.id==="rmodal")closeRec()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeRec();closePj()}});
function fitMail(){document.querySelectorAll("#prof .cl b,#job .cl b,#job .em b").forEach(b=>{b.style.fontSize="";b.title=b.textContent;let z=parseFloat(getComputedStyle(b).fontSize)||18;while(b.scrollWidth>b.clientWidth&&z>12){z-=.5;b.style.fontSize=z+"px"}})}
window.addEventListener("resize",fitMail);if(document.fonts)document.fonts.ready.then(fitMail);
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

(function(){var m=document.getElementById("cty");if(!m)return;document.body.style.overflow="hidden";
var f=[].slice.call(m.querySelectorAll(".ctyo"));m.setAttribute("tabindex","-1");m.focus({preventScroll:true});
m.addEventListener("click",function(e){var b=e.target.closest(".ctyo");if(!b)return;b.classList.add("sel");var chosen=b.getAttribute("data-country");m.hidden=true;m.classList.remove("out");b.classList.remove("sel");document.body.style.overflow="";if(window.setCountry)window.setCountry(chosen);});
document.addEventListener("click",function(e){if(e.target.closest("#cbadge")){m.hidden=false;m.classList.remove("out");document.body.style.overflow="hidden"}});
m.addEventListener("keydown",function(e){if(e.key!=="Tab")return;e.preventDefault();var i=f.indexOf(document.activeElement),n=i<0?(e.shiftKey?f.length-1:0):(i+(e.shiftKey?-1:1)+f.length)%f.length;f[n].focus()});
})();

(function(){var r=document.getElementById("fflags");if(!r)return;
[].forEach.call(document.querySelectorAll("#cty .ctyo"),function(b){var i=document.createElement("img");i.src=b.querySelector("img").getAttribute("src");i.alt="";i.width=30;i.height=20;i.draggable=false;i.setAttribute("aria-hidden","true");r.appendChild(i)});
})();

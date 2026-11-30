// ===== 03-sources/js/03-v2-langues.js, ligne 1584 =====
function telWrap(){
 const q=TELQ;TELQ=[];
 q.forEach(n=>{const p=n.parentNode,m=LANG==="AR"&&p&&TEL_RE.exec(n.data);if(!m)return;
  const s=document.createElement("span");s.className="v2-tla";s.dir="ltr";s.__o=m[2]+m[3];
  s.textContent=m[2]+m[3];p.replaceChild(s,n);if(m[1])s.before(m[1]);if(m[4])s.after(m[4])});
}

// ===== 03-sources/js/03-v2-langues.js, ligne 1652 =====
/* ---------------------------------------------------------------------
   4. BASCULE DE LANGUE + SENS RTL
   --------------------------------------------------------------------- */
function setL(c){
 c=String(c||"FR").toUpperCase();if(c!=="EN"&&c!=="AR")c="FR";
 if(c===LANG&&document.documentElement.dir===(c==="AR"?"rtl":"ltr"))return;
 if(mo)mo.takeRecords();
 revertAll();telUnwrap();LANG=c;
 const h=document.documentElement;
 h.lang=c.toLowerCase();h.dir=c==="AR"?"rtl":"ltr";h.setAttribute("data-lang",c);
 if(c!=="FR"){doTree(document.body)}
 if(mo)mo.takeRecords();
 try{window.dispatchEvent(new CustomEvent("v2lang",{detail:c}))}catch(e){}
}

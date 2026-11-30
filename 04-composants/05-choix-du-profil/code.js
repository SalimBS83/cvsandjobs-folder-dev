// ===== 03-sources/js/02-v2-artisans.js : carte « Je suis artisan » (extrait) =====
// Entrée de l’artisan dans la liste des cartes (n:1 = carte mise en avant : étiquette NEW + reflet)
const WHO_ARTISAN={k:"a",t:"Je suis artisan",d:"Inscrivez-vous par téléphone et recevez des demandes de clients.",b:"Continuer en tant qu’artisan",n:1};
// Icône clé + marteau croisés (le remplissage jaune .ac est permanent sur la carte artisan)
const WL_I_ARTISAN='<g transform="rotate(45 24 24)"><rect class="ac" x="21.5" y="17" width="5" height="25" rx="2.5"/><path class="ac" d="M17.5 5h4.5v6a2 2 0 0 0 4 0V5h4.5v7a6.5 6.5 0 0 1-13 0z"/></g><g transform="rotate(-45 24 24)"><rect class="ac" x="21.5" y="14" width="5" height="28" rx="2.5"/><rect class="ac" x="14" y="7" width="20" height="9" rx="2"/></g>';
const wlIco=k=>`<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${WL_I[k]}</svg>`;
// Gabarit d’une carte (même gabarit pour chaque type de profil)
const card=w=>`<article class="wl-c${w.n?" wl-new":""}">${w.n?`<span class="wl-tag">NEW</span><i class="wl-shine" aria-hidden="true"></i>`:""}<div class="wl-ic">${wlIco(w.k)}</div><h2>${w.t}</h2><p>${w.d}</p><button type="button" class="wl-b" data-who="${w.k}">${w.b}</button></article>`;
// Clic sur « Continuer en tant qu’artisan » (data-who="a") : ouvre l’inscription artisan, étape 1 (composant 06)

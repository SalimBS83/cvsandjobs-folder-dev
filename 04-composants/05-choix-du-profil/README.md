# S’inscrire : les cartes des types de profil et la carte « Je suis artisan »

Un clic sur S’inscrire affiche toujours la page des cartes des types de profil. L’artisan y choisit la carte « Je suis artisan », seule décrite ici.

## Captures

![20-inscription-choix-profil-desktop.png](../../06-captures/20-inscription-choix-profil-desktop.png)
*20-inscription-choix-profil-desktop.png*

![20-choix-profil-carte-artisan-desktop.png](../../06-captures/20-choix-profil-carte-artisan-desktop.png)
*20-choix-profil-carte-artisan-desktop.png*

![20-choix-profil-carte-artisan-mobile.png](../../06-captures/20-choix-profil-carte-artisan-mobile.png)
*20-choix-profil-carte-artisan-mobile.png*

![20-choix-profil-carte-artisan-arabe.png](../../06-captures/20-choix-profil-carte-artisan-arabe.png)
*20-choix-profil-carte-artisan-arabe.png*

## Structure HTML (maquette)

```html
<section class="wl"><h1 class="wl-h">Bienvenue sur CVs and Jobs</h1><p class="wl-sub">…</p>
  <div class="wl-g">cartes des types de profil, dont : <article class="wl-c [wl-new]"><span class="wl-tag">NEW</span><i class="wl-shine"></i>
     <div class="wl-ic">icône</div><h2>Je suis artisan</h2><p>…</p><button class="wl-b" data-who="a">Continuer en tant qu’artisan</button></article></div>
  <p class="wl-foot">Déjà inscrit ? <button data-m="login">Se connecter</button></p><button class="wl-later">Peut-être plus tard</button></section>
```

## Règles, états et messages

- Ordinateur : cartes sur une ligne ; mobile : une carte par ligne (icône à gauche). Toute la carte est cliquable (`.wl-b::after`).
- Carte « Je suis artisan » : icône clé et marteau (05-assets/icones/site/profil-artisan-outils.svg), titre « Je suis artisan », phrase « Inscrivez-vous par téléphone et recevez des demandes de clients. », bouton « Continuer en tant qu’artisan ». Étiquette jaune NEW (animation `wl-tag`) et reflet qui la traverse (`wl-shine`).
- « Continuer en tant qu’artisan » ouvre l’inscription artisan en 3 étapes (composants 06 à 08).
- En bas de page : « Déjà inscrit ? Se connecter » et « Peut-être plus tard ».

## Animations

Keyframes : `wl-tag`, `wl-shine`, `wl-tag-soft` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` (const WHO, WL_I, wlIco : entrée de l’artisan) (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.wl\b|\.wl-`).

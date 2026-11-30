# Carte « Artisans à proximité » (MapLibre)

Carte plein écran des artisans : recherche de lieux, filtres, épingles 3D, regroupements, fiche de l’artisan, itinéraire.

## Captures

![60-carte-desktop.png](../../06-captures/60-carte-desktop.png)
*60-carte-desktop.png*

![60-carte-mobile.png](../../06-captures/60-carte-mobile.png)
*60-carte-mobile.png*

![62-carte-fiche-artisan-desktop.png](../../06-captures/62-carte-fiche-artisan-desktop.png)
*62-carte-fiche-artisan-desktop.png*

![62-carte-fiche-artisan-mobile.png](../../06-captures/62-carte-fiche-artisan-mobile.png)
*62-carte-fiche-artisan-mobile.png*

![63-carte-recherche-lieu-desktop.png](../../06-captures/63-carte-recherche-lieu-desktop.png)
*63-carte-recherche-lieu-desktop.png*

![64-carte-gouvernorat-desktop.png](../../06-captures/64-carte-gouvernorat-desktop.png)
*64-carte-gouvernorat-desktop.png*

![65-carte-metier-desktop.png](../../06-captures/65-carte-metier-desktop.png)
*65-carte-metier-desktop.png*

![66-carte-arabe-desktop.png](../../06-captures/66-carte-arabe-desktop.png)
*66-carte-arabe-desktop.png*

![69-infobulle-epingle.png](../../06-captures/69-infobulle-epingle.png)
*69-infobulle-epingle.png*

![67-bouton-appeler-zoom.png](../../06-captures/67-bouton-appeler-zoom.png)
*67-bouton-appeler-zoom.png*

## Structure HTML (maquette)

```html
<div id="mapm"> carte MapLibre
  <div class="v2-mpbar"> champ #mpq « Rue, quartier, ville ou délégation… » + puces .v2-mpc Métier / Rayon + ⌃ ; 2e ligne Gouvernorat / Délégation </div>
  <div class="mpcnt">35 artisans sur la carte</div>
  épingles .v2-mkw > button.v2-mk (photo/initiales) ; bulles .v2-mkc ; point Ma position
  <div class="v2-mpcard" id="v2mpcard"> fiche : photo, nom, métier, note, ville, distance, Appeler / Itinéraire / Profil </div>
</div>
```

## Règles, états et messages

- Bibliothèque maplibre-gl 4.7.1 (npm) + mapbox-gl-rtl-text 0.4.0 pour l’arabe ; fond OpenFreeMap « Bright » (gratuit, sans clé), prévoir un plan B (MapTiler ou auto-hébergement).
- Ouverture : « Autour de moi », « Voir sur la carte » d’une fiche, ou lien de la page Artisans. Depuis une fiche ou « Autour de moi » : puces Gouvernorat / Délégation masquées et remises à zéro (`.v2-noloc`).
- Barre (une ligne en haut à droite) : recherche, puce Métier (mallette), puce Rayon (Tous, 5, 10, 25, 50 km ; grisée sans position), ⌃ pour replier. Chaque puce ouvre une petite liste (clavier : flèches, Entrée, Échap) ; une puce active devient jaune.
- Recherche de LIEUX uniquement (rues, adresses, quartiers, villes, délégations, gouvernorats ; FR ou AR ; pas de commerces), dès 3 lettres, 350 ms après la frappe, limitée au pays. Choix : centrage + repère rouge avec étiquette noire (`.v2-geomk`).
- Épingle 3D jaune 48 × 60 (dégradé #ffe27a → #f2c418 → #b98a00, reflet, ombre), photo ou initiales dans le cercle (centre 24,23, rayon 15,5). Sélectionnée : noire, soulevée de 6 px, 118 %. Survol : infobulle nom + métier.
- Regroupement côté client (rayon 60 px, aucun à partir du zoom 15) : bulle jaune 42 / 50 / 58 px selon le nombre, halo qui pulse ; clic = zoom.
- Fiche : en bas à gauche (340 px) sur ordinateur, feuille du bas sur mobile. Boutons Appeler (tel:, animé, masqué si numéro privé), Itinéraire (Google Maps, nouvel onglet), Profil.
- Pastille « N artisans sur la carte » ; sur mobile, visible 3 s quand le nombre change.
- Erreurs : fond non chargé après 12 s ou WebGL absent → « Le fond de carte ne s’affiche pas… » ; aucun résultat → « Aucun artisan dans cette zone. Changez de métier ou élargissez le rayon. ».

## Animations

Keyframes : `v2MkIn`, `v2Halo`, `v2CardIn`, `v2SheetIn`, `v2RtUp`, `v2CallRing`, `v2CallHalo`, `v2CallRingSoft` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Appels serveur

- `GET /api/artisans/carte?pays=&lat=&lng=&rayon=&metier=&gouvernorat=&delegation=`
- `GET /api/geocode?q=&pays=&lang= (proxy serveur avec cache vers Photon auto-hébergé ou service avec clé)`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 793 ; `03-sources/js/02-v2-artisans.js` ligne 882 ; `03-sources/js/02-v2-artisans.js` ligne 923 ; `03-sources/js/02-v2-artisans.js` ligne 987 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-mp|#mpq|\.v2-mk|\.mpcnt|#mapm|\.mapm|\.v2-geomk|\.v2-noloc|\.v2-cardon|\.v2-pin`).

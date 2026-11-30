# Inscription artisan, étape 2 « Où travaillez-vous ? »

Lieu de travail de l’artisan : pays, gouvernorat et délégation (ou ville et quartier), position facultative sur la carte.

## Captures

![34-artisan-etape2-desktop.png](../../06-captures/34-artisan-etape2-desktop.png)
*34-artisan-etape2-desktop.png*

![34-artisan-etape2-remplie-desktop.png](../../06-captures/34-artisan-etape2-remplie-desktop.png)
*34-artisan-etape2-remplie-desktop.png*

![34-artisan-etape2-mobile.png](../../06-captures/34-artisan-etape2-mobile.png)
*34-artisan-etape2-mobile.png*

![34-artisan-etape2-remplie-arabe.png](../../06-captures/34-artisan-etape2-remplie-arabe.png)
*34-artisan-etape2-remplie-arabe.png*

## Structure HTML (maquette)

```html
<select id="rgP">Pays</select>
<div class="rrow"><select id="rgV">Gouvernorat | Ville</select><select id="rgDl">Délégation | Quartier</select></div>
<div class="locb"> Position de votre lieu de travail (facultatif) : Utiliser ma position / Placer sur la carte </div>
```

## Règles, états et messages

- Pays sur toute la largeur (« Pays (6 pays couverts) »), pré-choisi.
- Tunisie : Gouvernorat | Délégation ; autres pays : Ville | Quartier. La deuxième liste dépend de la première et reste grisée tant que la première est vide. Les deux sont obligatoires.
- « Utiliser ma position » : géolocalisation du navigateur (HTTPS). « Placer sur la carte » : mini-carte, toucher pour poser le repère rouge, repère déplaçable. Confirmation « Position enregistrée ✓ ».
- Le lieu affiché sur la fiche est « Délégation, Gouvernorat » ou « Quartier, Ville ».
- Données : 07-donnees-demo/gouvernorats-delegations-tunisie.json (24 gouvernorats) et villes-quartiers-autres-pays.json.

## Appels serveur

- `GET /api/geo/gouvernorats?pays=TN`
- `GET /api/geo/delegations?gouvernorat=`
- `GET /api/geo/villes?pays=`
- `GET /api/geo/quartiers?ville=`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 284 ; `03-sources/js/01-v1-site.js` ligne 972 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.locb|\.locbtns|#rgDl|\.v2py|\.rrow`).

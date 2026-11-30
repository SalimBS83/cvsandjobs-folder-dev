# Filtres Gouvernorat, Délégation, Métier

Filtres de la page Artisans avec compteurs.

## Captures

![03-filtre-gouvernorat-desktop.png](../../06-captures/03-filtre-gouvernorat-desktop.png)
*03-filtre-gouvernorat-desktop.png*

## Structure HTML (maquette)

```html
Liste déroulante à cases : Gouvernorat (compteur par ligne) ; Délégation (grisée sauf si un seul gouvernorat) ; Métier (seulement les métiers présents)
```

## Règles, états et messages

- Chaque ligne se termine par le nombre d’artisans (`span.v2-nb`, 11 px, gris clair ; à gauche en arabe, chiffres latins).
- Délégation : grisée (`.v2-off`, bouton désactivé) tant qu’il n’y a pas exactement un gouvernorat coché.
- Métier : ne liste que les métiers présents dans les gouvernorats / délégations cochés ; un métier coché reste visible.
- Pas de filtre Pays : le pays est choisi une seule fois à l’arrivée.
- Le badge « Filtres » compte les filtres actifs ; « Réinitialiser » vide tout.

## Appels serveur

- `GET /api/artisans/compte?pays=&gouvernorat[]= → {gouvernorats:{…}, delegations:{…}, metiers:{…}}`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 1190 ; `03-sources/js/02-v2-artisans.js` ligne 1195 ; `03-sources/js/02-v2-artisans.js` ligne 1203 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-nb|\.v2-off|\.filt|\.chips|#fdd`).

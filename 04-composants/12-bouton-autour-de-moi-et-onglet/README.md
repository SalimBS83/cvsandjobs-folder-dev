# Bouton « Autour de moi » et onglet Artisans

Accès rapide à la carte centrée sur la position du visiteur ; mise en avant de l’onglet Artisans dans la barre.

## Captures

![02-artisans-desktop.png](../../06-captures/02-artisans-desktop.png)
*02-artisans-desktop.png*

![61-carte-autour-de-moi-desktop.png](../../06-captures/61-carte-autour-de-moi-desktop.png)
*61-carte-autour-de-moi-desktop.png*

## Structure HTML (maquette)

```html
<button class="near v2-near"><svg repère/><span class="v2-near-t">Autour de moi</span></button>
```

## Règles, états et messages

- Pilule jaune vif #ffc400, icône noire, texte noir gras, à droite du titre « Artisans ». Libellés : Autour de moi / Near me / بالقرب منّي.
- Volontairement sans animation (choix du client) : les anciennes animations v2Pin / v2Ring restent neutralisées.
- Clic : demande la position (HTTPS obligatoire) et ouvre la carte centrée dessus, point bleu « Ma position ». Refus : carte sur le pays et message conseillé « Activez la localisation pour voir les artisans autour de vous. ».
- Onglet « Artisans » de la barre : reflet doré qui traverse le mot (`v2Shine`) et étiquette « NEW » qui apparaît puis disparaît (`v2Tag`).

## Animations

Keyframes : `v2Shine`, `v2Tag` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 769 ; `03-sources/js/02-v2-artisans.js` ligne 770 ; `03-sources/js/02-v2-artisans.js` ligne 762 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-near|\.near\b|\.v2-tag|\.v2-new`).

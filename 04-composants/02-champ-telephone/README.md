# Champ téléphone (indicatif + drapeau)

Saisie d’un numéro dans les 6 pays couverts. Utilisé à l’inscription artisan, à la connexion par téléphone, au mot de passe oublié, à l’étape 3 et dans « Modifier mon numéro ».

## Captures

![31-artisan-telephone-desktop.png](../../06-captures/31-artisan-telephone-desktop.png)
*31-artisan-telephone-desktop.png*

![33-artisan-numero-verifie-desktop.png](../../06-captures/33-artisan-numero-verifie-desktop.png)
*33-artisan-numero-verifie-desktop.png*

![31-artisan-telephone-arabe.png](../../06-captures/31-artisan-telephone-arabe.png)
*31-artisan-telephone-arabe.png*

## Structure HTML (maquette)

```html
<div class="pcw" id="rgTlW" data-cc="+216">
  <button class="pcb" aria-haspopup="listbox"><img drapeau SVG> +216 ▾</button>
  <ul class="pcl" role="listbox"> 6 pays </ul>
  <input id="rgTl" type="tel" inputmode="numeric" dir="ltr" placeholder="98 123 456">
</div>
```

## Règles, états et messages

- Pays par défaut : celui choisi à l’arrivée sur le site (en production : déduit de l’adresse IP, modifiable).
- Longueur du numéro sans indicatif : Tunisie et Qatar 8 chiffres, Arabie saoudite, Émirats et Syrie 9, Égypte 10. Message : « Le numéro doit contenir 8 chiffres. » (selon le pays).
- Chiffres uniquement, espaces ajoutés pendant la saisie (`98 123 456`).
- Drapeaux en SVG (dossier 05-assets/drapeaux), jamais en émoji : les émojis drapeaux sont invisibles sous Windows.
- Le champ reste de gauche à droite en arabe ; le numéro affiché dans un texte arabe garde l’ordre français.
- Numéro vérifié : badge vert « Vérifié » dans le champ, champ grisé et en lecture seule (`.v2tok`, `.v2vb`).
- Format envoyé au serveur : E.164 sans espaces, par exemple `+21698123456`.

## Code de la maquette

- JavaScript : `03-sources/js/01-v1-site.js` ligne 1040 ; `03-sources/js/01-v1-site.js` ligne 1046 ; `03-sources/js/01-v1-site.js` ligne 1048 ; `03-sources/js/02-v2-artisans.js` ligne 31 ; `03-sources/js/02-v2-artisans.js` ligne 231 ; `03-sources/js/02-v2-artisans.js` ligne 234 ; `03-sources/js/02-v2-artisans.js` ligne 368 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.pcw|\.pcb|\.pcl|\.pcc|\.pca|\.v2vb|\.v2tok`).

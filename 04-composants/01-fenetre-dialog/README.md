# Fenêtre (dialog)

Conteneur de toutes les fenêtres du parcours : connexion par téléphone, mot de passe oublié, nouveau mot de passe, modifications de l’espace artisan.

## Captures

![11-connexion-telephone-desktop.png](../../06-captures/11-connexion-telephone-desktop.png)
*11-connexion-telephone-desktop.png*

![82-modale-numero-desktop.png](../../06-captures/82-modale-numero-desktop.png)
*82-modale-numero-desktop.png*

## Structure HTML (maquette)

```html
<dialog id="…" class="v2-dlg [v2tl]" aria-labelledby="…-t">
  <div class="v2-dh"><h2 id="…-t">Titre</h2><button class="v2-x" data-v2close aria-label="Fermer">×</button></div>
  <div class="v2-db"> contenu (formulaire) </div>
  <div class="v2-df"> boutons : Annuler (ghost) + action principale (jaune) </div>
</dialog>
```

## Règles, états et messages

- `<dialog>` natif ouvert avec `showModal()` : le fond est bloqué, Échap ferme.
- Clic sur le fond ou sur un élément `[data-v2close]` : fermeture.
- Variante `.v2tl` (fenêtres téléphone) : 400 px de large au maximum, `overflow: visible` pour que la liste des pays du champ téléphone dépasse sans être coupée.
- Mobile : pleine largeur moins 24 px, hauteur limitée à l’écran avec défilement interne.
- Arabe : la croix passe à gauche (propriétés logiques `inset-inline-end`).
- Le focus va au premier champ à l’ouverture et revient au bouton d’origine à la fermeture.

## Animations

Keyframes : `axshk` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 148 ; `03-sources/js/02-v2-artisans.js` ligne 161 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-dlg|\.v2-dh|\.v2-db|\.v2-df|\.v2-x\b|\.v2tl`).

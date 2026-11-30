# Galerie et visionneuse photo

Dossiers de réalisations et diaporama plein écran.

## Captures

![71-fiche-galerie-desktop.png](../../06-captures/71-fiche-galerie-desktop.png)
*71-fiche-galerie-desktop.png*

![70-fiche-dossier-diaporama-desktop.png](../../06-captures/70-fiche-dossier-diaporama-desktop.png)
*70-fiche-dossier-diaporama-desktop.png*

![70-fiche-dossier-diaporama-mobile.png](../../06-captures/70-fiche-dossier-diaporama-mobile.png)
*70-fiche-dossier-diaporama-mobile.png*

## Structure HTML (maquette)

```html
<dialog id="axv"> fond noir ; en haut : « 1 / 3 » + nom du dossier + × cerclé de jaune ; photo (object-fit: contain) ; flèches ‹ › ; miniatures </dialog>
```

## Règles, états et messages

- Vignette de dossier : première photo, pastille du nombre de photos, nom, « 3 photos ». Le visiteur qui touche un dossier ouvre directement la visionneuse.
- Navigation : flèches, glisser au doigt, clavier ← → Début Fin Échap ; photos voisines préchargées.
- Transition : glissement de 40 px avec fondu, 0,28 s (`axvr` / `axvl`) ; coupée si « Réduire les animations ».
- Production : vignette 400 px et grande image 1600 px en WebP, générées par le serveur ; métadonnées EXIF (GPS) retirées.

## Animations

Keyframes : `axvl`, `axvr` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 1395 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `#axv|\.axv`).

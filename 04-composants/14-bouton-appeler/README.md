# Bouton « Appeler » animé

Bouton principal de la fiche de l’artisan sur la carte : invite à appeler sans gêner.

## Captures

![67-bouton-appeler-zoom.png](../../06-captures/67-bouton-appeler-zoom.png)
*67-bouton-appeler-zoom.png*

![68-appeler-animation-1-repos.png](../../06-captures/68-appeler-animation-1-repos.png)
*68-appeler-animation-1-repos.png*

![68-appeler-animation-2-sonnerie-halo.png](../../06-captures/68-appeler-animation-2-sonnerie-halo.png)
*68-appeler-animation-2-sonnerie-halo.png*

## Structure HTML (maquette)

```html
<a class="v2-mpc-b v2-pri" href="tel:+21697120340"><svg combiné/> Appeler <small>+216 97 120 340</small></a>
```

## Règles, états et messages

- L’icône sonne (rotation amortie sur les 16 premiers % du cycle) et un halo jaune s’étend autour du bouton ; cycle de 4,5 s, après 1,2 s, en boucle.
- Pause au survol et au focus clavier.
- Réduire les animations : version douce (v2CallRingSoft) sur 6 s.
- Masqué si l’artisan a décoché « Afficher mon numéro au public » ; « Itinéraire » devient alors le bouton principal.

## Animations

Keyframes : `v2CallRing`, `v2CallHalo`, `v2CallRingSoft` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Code de la maquette

- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-mpc-act|\.v2-mpc-b|\.v2-pri`).

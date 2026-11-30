# Carte de profil dans la liste des artisans

Résumé d’un artisan dans la page Artisans.

## Captures

![02-artisans-desktop.png](../../06-captures/02-artisans-desktop.png)
*02-artisans-desktop.png*

![02-artisans-mobile.png](../../06-captures/02-artisans-mobile.png)
*02-artisans-mobile.png*

![02-artisans-arabe-desktop.png](../../06-captures/02-artisans-arabe-desktop.png)
*02-artisans-arabe-desktop.png*

## Structure HTML (maquette)

```html
<article class="card art"> photo carrée ou initiales | nom, métier, âge, lieu « Délégation, Gouvernorat », badge d’expérience, badges, savoir-faire (+1) | note ★, nombre d’avis, bouton jaune « Voir plus » </article>
```

## Règles, états et messages

- Photo carrée recadrée au centre (`object-fit: cover`) ; sans photo : initiales blanches sur une couleur fixe par profil.
- Savoir-faire : 3 puces au maximum puis « +1 », « +2 »…
- Note en étoiles jaunes avec le nombre d’avis ; nouvel artisan sans avis : « Nouveau ».
- « Voir plus » ouvre la fiche publique (composant 15).

## Appels serveur

- `GET /api/artisans?pays=&gouvernorat[]=&delegation[]=&metier[]=&page=`

## Code de la maquette

- JavaScript : `03-sources/js/01-v1-site.js` ligne 31 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.card\.art|\.art\b|\.bdw|\.stars`).

# Espace artisan : « Modifier mon profil »

L’artisan connecté voit sa fiche comme un visiteur, puis la modifie section par section.

## Captures

![80-espace-artisan-desktop.png](../../06-captures/80-espace-artisan-desktop.png)
*80-espace-artisan-desktop.png*

![81-espace-artisan-edition-desktop.png](../../06-captures/81-espace-artisan-edition-desktop.png)
*81-espace-artisan-edition-desktop.png*

![82-modale-numero-desktop.png](../../06-captures/82-modale-numero-desktop.png)
*82-modale-numero-desktop.png*

![83-modale-localisation-desktop.png](../../06-captures/83-modale-localisation-desktop.png)
*83-modale-localisation-desktop.png*

![84-modale-a-propos-desktop.png](../../06-captures/84-modale-a-propos-desktop.png)
*84-modale-a-propos-desktop.png*

![85-espace-artisan-mobile.png](../../06-captures/85-espace-artisan-mobile.png)
*85-espace-artisan-mobile.png*

## Structure HTML (maquette)

```html
Bandeau « Votre profil » + bouton « Modifier mon profil » ; en modification : encart d’aide, crayon par section, barre du bas Annuler / Enregistrer
Fenêtres : #axph Photo, #axlc Ma localisation, #axtl Modifier mon numéro, À propos (FR + AR), Ce que je sais faire, Expériences, Badges, #axfd Dossier photo
```

## Règles, états et messages

- Photo de profil : JPG ou PNG, recadrage carré, supprimer.
- Ma localisation : mêmes listes que l’étape 2 + Utiliser ma position + Placer sur la carte (mini-carte, repère rouge déplaçable).
- Modifier mon numéro : 400 px, numéro actuel encadré, « Nouveau numéro », case WhatsApp ; « Envoyer le code » puis fenêtre du code ; si seul WhatsApp change : « Enregistrer » sans SMS.
- À propos : 500 caractères avec compteur, champ arabe facultatif. Savoir-faire : 12 au maximum. Expériences : 10 au maximum (dates non futures, fin après début, « J’y travaille actuellement »). Badges : 6 au maximum dans une liste fixe. Galerie : 4 dossiers, 8 photos par dossier, nom FR + AR unique.
- Annuler : tout revient comme avant. Enregistrer : retour à l’aperçu visiteur, message bref.

## Appels serveur

- `PUT /api/artisan/profil`
- `POST /api/artisan/photo (multipart)`
- `POST /api/artisan/telephone/code ; POST /api/artisan/telephone/verifier`
- `GET|POST|PUT|DELETE /api/artisan/experiences`
- `GET|POST|PUT|DELETE /api/artisan/dossiers et /api/artisan/dossiers/{id}/photos`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 1238 ; `03-sources/js/02-v2-artisans.js` ligne 1290 ; `03-sources/js/02-v2-artisans.js` ligne 1298 ; `03-sources/js/02-v2-artisans.js` ligne 1332 ; `03-sources/js/02-v2-artisans.js` ligne 1337 ; `03-sources/js/02-v2-artisans.js` ligne 1343 ; `03-sources/js/02-v2-artisans.js` ligne 1430 ; `03-sources/js/02-v2-artisans.js` ligne 1371 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.ax[a-z0-9]|#ax(?!v)|\.aed|\.obar|\.obi`).

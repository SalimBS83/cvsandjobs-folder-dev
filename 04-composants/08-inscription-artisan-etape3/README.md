# Inscription artisan, étape 3 « Parlez-nous de vous »

Identité et métier de l’artisan, numéro affiché aux clients.

## Captures

![35-artisan-etape3-desktop.png](../../06-captures/35-artisan-etape3-desktop.png)
*35-artisan-etape3-desktop.png*

![35-artisan-etape3-email-desktop.png](../../06-captures/35-artisan-etape3-email-desktop.png)
*35-artisan-etape3-email-desktop.png*

![35-artisan-etape3-numero-verifie-desktop.png](../../06-captures/35-artisan-etape3-numero-verifie-desktop.png)
*35-artisan-etape3-numero-verifie-desktop.png*

![38-artisan-erreur-validation-desktop.png](../../06-captures/38-artisan-erreur-validation-desktop.png)
*38-artisan-erreur-validation-desktop.png*

![38-artisan-erreur-champ-arabe-desktop.png](../../06-captures/38-artisan-erreur-champ-arabe-desktop.png)
*38-artisan-erreur-champ-arabe-desktop.png*

![39-artisan-profil-en-ligne-desktop.png](../../06-captures/39-artisan-profil-en-ligne-desktop.png)
*39-artisan-profil-en-ligne-desktop.png*

## Structure HTML (maquette)

```html
Prénom | الإسم ; Nom | اللقب ; Date de naissance (3 roulettes) ; Années d’expérience ; Votre métier ; Numéro affiché aux clients (+ case WhatsApp) ; Retour / Créer mon profil
```

## Règles, états et messages

- Prénom et Nom en lettres latines, plus الإسم et اللقب en lettres arabes : tous obligatoires (« Saisissez votre prénom et votre nom en arabe. », « Prénom et nom en arabe : lettres arabes uniquement. »).
- Date de naissance : 3 roulettes jour / mois / année (`dobField`) ; l’âge s’affiche sur la fiche.
- Années d’expérience : 0 à 60. Métier : liste de la table des métiers (clé enregistrée, libellé dans la langue du site).
- Numéro affiché aux clients : doit être vérifié par SMS. Compte créé par téléphone : pré-rempli, grisé, badge Vérifié. Sinon : bouton « Recevoir le code par SMS ». Case « Ce numéro est aussi mon WhatsApp ».
- Autres erreurs : « Saisissez votre prénom et votre nom. », « Choisissez votre date de naissance. », « Vous devez avoir entre 16 et 80 ans pour créer un profil. », « Saisissez vos années d’expérience. », « Choisissez votre métier. », « Vérifiez votre numéro : cliquez sur « Recevoir le code par SMS ». ».
- « Créer mon profil » : le profil de l’artisan s’ouvre en mode modification avec le bandeau « Votre profil est en ligne », la jauge de complétude (20 %) et les puces + Photo, + Présentation, + 3 savoir-faire, + Une expérience, + Photos de réalisations.

## Appels serveur

- `POST /api/comptes/artisan {prenom, nom, prenomAr, nomAr, naissance, experience, metier, pays, gouvernorat, delegation | ville, quartier, pos, tel, whatsapp}`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 307 ; `03-sources/js/02-v2-artisans.js` ligne 315 ; `03-sources/js/02-v2-artisans.js` ligne 344 ; `03-sources/js/01-v1-site.js` ligne 1101 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.dob|\.wh\b|\.wi\b|\.axar|\.axreq`).

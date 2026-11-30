# Inscription artisan, étape 1 (Google, téléphone, e-mail)

Choix de la méthode de création du compte artisan, puis vérification du numéro et choix du mot de passe.

## Captures

![30-artisan-etape1-desktop.png](../../06-captures/30-artisan-etape1-desktop.png)
*30-artisan-etape1-desktop.png*

![31-artisan-telephone-desktop.png](../../06-captures/31-artisan-telephone-desktop.png)
*31-artisan-telephone-desktop.png*

![33-artisan-numero-verifie-desktop.png](../../06-captures/33-artisan-numero-verifie-desktop.png)
*33-artisan-numero-verifie-desktop.png*

![36-artisan-mot-de-passe-telephone-desktop.png](../../06-captures/36-artisan-mot-de-passe-telephone-desktop.png)
*36-artisan-mot-de-passe-telephone-desktop.png*

![36-artisan-mot-de-passe-telephone-arabe.png](../../06-captures/36-artisan-mot-de-passe-telephone-arabe.png)
*36-artisan-mot-de-passe-telephone-arabe.png*

![37-artisan-email-mot-de-passe-desktop.png](../../06-captures/37-artisan-email-mot-de-passe-desktop.png)
*37-artisan-email-mot-de-passe-desktop.png*

## Structure HTML (maquette)

```html
<div id="reg"><div class="rgp"><button class="pfb">← Annuler</button><div class="lgc">
  <div class="rprog" aria-label="Étape 1 sur 3"><i class="on"></i><i></i><i></i></div>
  <h1>Créez votre profil artisan</h1> … sso-btn Google / sso-btn sso-tel « Continuer avec le téléphone » / or / e-mail
</div></div></div>
```

## Règles, états et messages

- Écran 1 : « Créez votre profil artisan », « Gratuit. Vos futurs clients vous trouvent et vous appellent. », Continuer avec Google, Continuer avec le téléphone, « ou avec votre e-mail », Adresse e-mail, Continuer.
- Téléphone, écran « Votre numéro de téléphone » : « Nous vous envoyons un code par SMS pour vérifier votre numéro. », champ téléphone (composant 02), boutons « ← Autre méthode » et « Recevoir le code ».
- Code SMS (composant 03). Code juste : badge « Vérifié », lien « Modifier le numéro », le bouton devient « Continuer » ; on n’avance qu’au clic.
- NOUVEAU (30/11) : « Continuer » ouvre l’écran « Définissez votre mot de passe » : « Vous vous connecterez avec votre numéro +216 98 123 456 et ce mot de passe. », Mot de passe + Confirmer (composant 04), boutons « ← Modifier le numéro » et « Enregistrer ». Enregistrer crée le compte (téléphone + mot de passe) et passe à l’étape 2. Le bouton Retour de l’étape 2 ramène sur cet écran.
- E-mail : « Définissez votre mot de passe » puis étape 2 ; compte Non activé jusqu’au clic sur le lien reçu.
- Google : passe directement à l’étape 2, compte Active.

## Appels serveur

- `POST /api/auth/sms/envoyer {tel}`
- `POST /api/auth/sms/verifier {tel, code} → jeton « numéro vérifié »`
- `POST /api/auth/inscription-tel {tel, motDePasse, jeton} → compte artisan + session`
- `GET /api/auth/google?role=art`
- `POST /api/comptes {role:"art", email, motDePasse}`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 247 ; `03-sources/js/02-v2-artisans.js` ligne 250 ; `03-sources/js/02-v2-artisans.js` ligne 372 ; `03-sources/js/02-v2-artisans.js` ligne 411 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.rgp|\.lgc|\.rprog|\.sso-btn|\.v2tv|\.pfb|\.acts|\.rerr|#reg\b`).

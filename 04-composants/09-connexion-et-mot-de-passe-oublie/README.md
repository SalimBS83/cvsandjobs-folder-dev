# Connexion par téléphone et mot de passe oublié

L’artisan inscrit par téléphone se connecte avec son numéro et son mot de passe ; s’il l’a oublié, il le réinitialise par code SMS.

## Captures

![10-connexion-page-desktop.png](../../06-captures/10-connexion-page-desktop.png)
*10-connexion-page-desktop.png*

![11-connexion-telephone-desktop.png](../../06-captures/11-connexion-telephone-desktop.png)
*11-connexion-telephone-desktop.png*

![12-oubli-numero-desktop.png](../../06-captures/12-oubli-numero-desktop.png)
*12-oubli-numero-desktop.png*

![13-oubli-code-sms-desktop.png](../../06-captures/13-oubli-code-sms-desktop.png)
*13-oubli-code-sms-desktop.png*

![14-oubli-nouveau-mot-de-passe-desktop.png](../../06-captures/14-oubli-nouveau-mot-de-passe-desktop.png)
*14-oubli-nouveau-mot-de-passe-desktop.png*

![11-connexion-telephone-arabe.png](../../06-captures/11-connexion-telephone-arabe.png)
*11-connexion-telephone-arabe.png*

## Structure HTML (maquette)

```html
Connexion par téléphone : Numéro de téléphone + Mot de passe (œil) + lien « Mot de passe oublié ? » + Annuler / Se connecter
Mot de passe oublié : texte + Numéro de téléphone + Retour / Recevoir le code → fenêtre du code → Nouveau mot de passe
```

## Règles, états et messages

- Page Connexion V1 : bouton « Continuer avec le téléphone » (`data-v2="smslogin"`) qui ouvre la fenêtre « Connexion par téléphone ».
- Connexion : numéro (composant 02) + mot de passe. Erreurs : « Le numéro doit contenir 8 chiffres. », « Saisissez votre mot de passe. ». Serveur : message unique « Numéro ou mot de passe incorrect. » (conseillé), limite d’essais.
- « Mot de passe oublié ? » ouvre la fenêtre « Mot de passe oublié » : « Saisissez votre numéro : vous recevrez un code par SMS pour choisir un nouveau mot de passe. », numéro (pré-rempli s’il était saisi), Retour / Recevoir le code.
- Code SMS (composant 03), « Modifier » revient à « Mot de passe oublié ».
- Code juste : fenêtre « Nouveau mot de passe » avec « Numéro : +216 98 123 456 », Mot de passe + Confirmer (composant 04), Annuler / Enregistrer. Enregistrer : message « Mot de passe enregistré », l’artisan est connecté.
- Réponse du serveur identique que le numéro existe ou non (ne pas révéler les comptes).

## Appels serveur

- `POST /api/auth/connexion-tel {tel, motDePasse} → session`
- `POST /api/auth/sms/envoyer {tel, motif:"reinit"}`
- `POST /api/auth/mot-de-passe/reinitialiser {tel, code, motDePasse} → session`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 179 ; `03-sources/js/02-v2-artisans.js` ligne 198 ; `03-sources/js/02-v2-artisans.js` ligne 213 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `#v2sms|#v2smf|#v2smr|\.lgx|\.sso-tel`).

# Fenêtre du code SMS (OTP)

Vérifie un numéro avec un code à 4 chiffres. Utilisée à l’inscription artisan par téléphone, au mot de passe oublié, à l’étape 3 et dans « Modifier mon numéro ».

## Captures

![32-artisan-code-sms-desktop.png](../../06-captures/32-artisan-code-sms-desktop.png)
*32-artisan-code-sms-desktop.png*

![32-artisan-code-sms-mobile.png](../../06-captures/32-artisan-code-sms-mobile.png)
*32-artisan-code-sms-mobile.png*

![13-oubli-code-sms-arabe.png](../../06-captures/13-oubli-code-sms-arabe.png)
*13-oubli-code-sms-arabe.png*

## Structure HTML (maquette)

```html
<dialog id="v2otp" class="v2-dlg">
  <h2>Entrez le code reçu</h2>
  <p class="otpd">Code à 4 chiffres envoyé par SMS au <b dir="ltr">+216 98 123 456</b>. <button>Modifier</button></p>
  <div class="otpb">4 × <input class="otpi" inputmode="numeric" autocomplete="one-time-code"></div>
  <div class="otpe" role="alert"></div>
  <p class="otpr">Renvoyer le code dans 0:30</p>
</dialog>
```

## Règles, états et messages

- Saut automatique à la case suivante ; Retour arrière revient à la précédente ; collage ou remplissage automatique du SMS (`one-time-code`) réparti dans les 4 cases.
- Validation automatique au 4e chiffre.
- Compte à rebours de 30 s puis lien « Renvoyer le code ».
- « Modifier » ferme la fenêtre et rouvre l’écran précédent avec le numéro déjà saisi (fonction `onBack`).
- Erreurs : « Saisissez les 4 chiffres reçus par SMS. », « Code incorrect. Vérifiez le SMS reçu. » ; les cases deviennent rouges et tremblent (animation `axshk` 0,3 s).
- Serveur conseillé : code valable 10 minutes, 5 essais maximum, 1 envoi toutes les 30 s par numéro, limites par adresse IP, code stocké haché.
- Maquette : code de démo 1234 et ligne « Démo : le code est 1234 » à retirer en production.

## Animations

Keyframes : `axshk` (code dans `styles.css`, détail dans la spécification, section 10). Toutes respectent `prefers-reduced-motion`.

## Appels serveur

- `POST /api/auth/sms/envoyer {tel}`
- `POST /api/auth/sms/verifier {tel, code}`

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 444 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `#v2otp|\.v2-otp`).

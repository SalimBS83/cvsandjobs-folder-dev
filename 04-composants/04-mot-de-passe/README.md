# Mot de passe + confirmation

Écran ou fenêtre « Définissez votre mot de passe » / « Nouveau mot de passe ». Utilisé par l’artisan : inscription par téléphone (après le code SMS), inscription par e-mail, et mot de passe oublié.

## Captures

![36-artisan-mot-de-passe-telephone-desktop.png](../../06-captures/36-artisan-mot-de-passe-telephone-desktop.png)
*36-artisan-mot-de-passe-telephone-desktop.png*

![36-artisan-mot-de-passe-erreur-desktop.png](../../06-captures/36-artisan-mot-de-passe-erreur-desktop.png)
*36-artisan-mot-de-passe-erreur-desktop.png*

![37-artisan-email-mot-de-passe-desktop.png](../../06-captures/37-artisan-email-mot-de-passe-desktop.png)
*37-artisan-email-mot-de-passe-desktop.png*

## Structure HTML (maquette)

```html
<label for="rgPw">Mot de passe</label>
<span class="v2-pw"><input id="rgPw" type="password" autocomplete="new-password" placeholder="6 caractères minimum">
  <button class="v2-pwb v2-eye" aria-label="Afficher le mot de passe" aria-pressed="false">(œil)</button></span>
<div class="meter"><i id="rgPwm"></i></div><small id="rgPwt">Plus il est long et varié, plus il est sûr.</small>
<label for="rgPwc">Confirmer le mot de passe</label> (même champ avec œil)
```

## Règles, états et messages

- 6 caractères minimum, 64 au maximum.
- Jauge de robustesse en 4 niveaux : Très faible / Faible (rouge #c0392b), Moyen (#e0a800), Bon (#3a9a5d), Excellent (#14603a). Calcul `pwScore` : 8 caractères ou plus, lettres + chiffres, majuscules + minuscules, caractère spécial ou 12 caractères.
- Bouton œil : bascule `type=password/text`, icône œil / œil barré, `aria-pressed` et libellé « Afficher / Masquer le mot de passe ».
- Ordre des erreurs : « Saisissez un mot de passe. », « Le mot de passe doit comporter au moins 6 caractères. », « Confirmez votre mot de passe. », « Les deux mots de passe ne correspondent pas. ».
- Entrée dans un champ = Enregistrer.
- Serveur : mot de passe haché (bcrypt ou argon2), mêmes vérifications, réponse 422 {champ, message}.

## Code de la maquette

- JavaScript : `03-sources/js/02-v2-artisans.js` ligne 612 ; `03-sources/js/02-v2-artisans.js` ligne 619 ; `03-sources/js/02-v2-artisans.js` ligne 411 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `\.v2-pw\b|\.v2-pwb|\.v2-eye|\.meter|#rgPwm`).

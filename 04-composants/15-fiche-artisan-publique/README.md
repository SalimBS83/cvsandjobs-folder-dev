# Fiche publique de l’artisan

Page de profil vue par les visiteurs.

## Captures

![40-fiche-artisan-desktop.png](../../06-captures/40-fiche-artisan-desktop.png)
*40-fiche-artisan-desktop.png*

![40-fiche-artisan-mobile.png](../../06-captures/40-fiche-artisan-mobile.png)
*40-fiche-artisan-mobile.png*

![71-fiche-galerie-desktop.png](../../06-captures/71-fiche-galerie-desktop.png)
*71-fiche-galerie-desktop.png*

## Structure HTML (maquette)

```html
En-tête : photo, nom, métier, lieu, âge, « Voir sur la carte », badges, note + « Voir les avis »
Blocs : À propos de moi ; Ce que je sais faire ; Expériences ; Galerie de réalisations ; Avis clients ; Contacter cet artisan (Appeler, WhatsApp, numéro)
```

## Règles, états et messages

- Textes libres en FR et AR : en arabe, on affiche la version arabe si elle existe, sinon le français.
- Contact : Appeler (tel:), WhatsApp (wa.me) si la case est cochée, numéro affiché sauf si l’artisan l’a masqué.
- « Voir sur la carte » ouvre la carte centrée sur l’artisan, sans les puces Gouvernorat / Délégation.

## Appels serveur

- `GET /api/artisans/{id}`

## Code de la maquette

- JavaScript : `03-sources/js/01-v1-site.js` ligne 1275 ; `03-sources/js/02-v2-artisans.js` ligne 1453 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `#prof|\.v2-seemap|\.axh|\.axg\b|\.fold`).

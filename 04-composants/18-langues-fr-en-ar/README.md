# Langues français, anglais, arabe

Tous les écrans du dossier existent en FR, EN et AR (de droite à gauche).

## Captures

![02-artisans-anglais-desktop.png](../../06-captures/02-artisans-anglais-desktop.png)
*02-artisans-anglais-desktop.png*

![30-artisan-etape1-arabe.png](../../06-captures/30-artisan-etape1-arabe.png)
*30-artisan-etape1-arabe.png*

![14-oubli-nouveau-mot-de-passe-arabe.png](../../06-captures/14-oubli-nouveau-mot-de-passe-arabe.png)
*14-oubli-nouveau-mot-de-passe-arabe.png*

## Structure HTML (maquette)

```html
<html lang="ar" dir="rtl" data-lang="AR"> ; numéros : <span class="v2-tla" dir="ltr">+216 98 123 456</span>
```

## Règles, états et messages

- En arabe : `dir="rtl"`, police Noto Sans Arabic, flèches inversées, croix des fenêtres à gauche.
- Numéros de téléphone : jamais inversés (« +216 98 123 456 »), placés à droite comme le libellé. Les champs de saisie restent de gauche à droite.
- Termes d’usage : Gouvernorat = المدينة, Délégation = المنطقة, Artisans = Tradespeople / الحرفيون, Clients = الحرفاء, mois tunisiens (جانفي، فيفري…).
- Métiers : clé enregistrée, libellé de la langue (07-donnees-demo/metiers-fr-en-ar.json).
- Production : clés i18n dans les composants. Le moteur de la maquette remplace les textes après affichage : pratique pour la démo, à ne pas reprendre. Textes : 07-donnees-demo/traductions-fr-en-ar.json.

## Code de la maquette

- JavaScript : `03-sources/js/03-v2-langues.js` ligne 1584 ; `03-sources/js/03-v2-langues.js` ligne 1652 (copie dans `code.js`).
- CSS : `styles.css` (règles dont le sélecteur correspond à `html\[dir="rtl"\]|html\[data-lang="AR"\]|\.v2-tla`).

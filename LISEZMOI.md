# CVs and Jobs V2 : dossier développeur « Artisans »

Version finale du 30 novembre 2026. Ce dossier ne couvre que **l’artisan** : le bouton S’inscrire qui affiche les cartes des types de profil, la carte « Je suis artisan », la création du compte artisan écran par écran (Google, téléphone avec code SMS puis mot de passe, e-mail), la connexion (téléphone + mot de passe, mot de passe oublié par SMS), la page Artisans, la carte « Artisans à proximité », la fiche publique, l’espace artisan et la galerie. Toutes les données de démonstration (personnes, numéros) sont fictives.

## Par où commencer

1. Lire la spécification : `01-specification/CVs-and-Jobs-V2-Artisans-Specification.pdf` (ou `.docx`).
2. Ouvrir la maquette `02-maquette/cvs-and-jobs-v2.html` dans Chrome : elle marche sans serveur. Code SMS de démo : **1234**.
3. Intégrer composant par composant avec `04-composants/` (un dossier par composant : README, code.js, styles.css).

## Contenu

| Dossier | Contenu |
|---|---|
| `01-specification/` | Spécification en Word et PDF (52 pages) : S’inscrire et carte « Je suis artisan », création du compte artisan en 3 étapes (avec l’étape mot de passe, tous les messages et le profil en ligne), connexion, page Artisans, filtres, carte, fiche, espace artisan, galerie, langues, animations, modèle de données, API, intégration, validation, responsive, recette. Avec captures. |
| `02-maquette/` | La maquette en un seul fichier HTML (référence visuelle). |
| `03-sources/` | La maquette découpée en fichiers lisibles : `index.html`, `css/`, `js/`, `assets/`. S’ouvre aussi sans serveur. |
| `04-composants/` | 18 composants : fenêtre, champ téléphone, code SMS, mot de passe, S’inscrire et carte artisan, inscription artisan (3 étapes), connexion et mot de passe oublié, carte de profil, filtres, « Autour de moi », carte, bouton Appeler, fiche, espace artisan, galerie, langues. |
| `05-assets/` | Icônes SVG (site, carte), logo, drapeaux, photos des artisans de démo, galerie de démo. Voir `INDEX-ASSETS.md` et `apercu-icones.png`. |
| `06-captures/` | 90 captures (ordinateur 1366 px, mobile 390 px, arabe), nommées par écran. |
| `07-donnees-demo/` | JSON : gouvernorats et délégations de Tunisie, villes et quartiers des autres pays, métiers FR/EN/AR, traductions, artisans de démo. |

## Nouveautés du 30/11

- Inscription artisan par téléphone : après le code SMS, écran « Définissez votre mot de passe » (mot de passe + confirmation) avant l’étape 2.
- Connexion par téléphone : numéro + mot de passe.
- Mot de passe oublié (téléphone) : numéro → code SMS → nouveau mot de passe + confirmation.

## Notes

- Chercher `API:` dans `03-sources/js/02-v2-artisans.js` : chaque occurrence marque un appel serveur à créer.
- La carte, la recherche de lieux et les polices ont besoin d’internet (MapLibre, OpenFreeMap, Photon, Google Fonts).
- Aucun serveur, aucune base de données, aucun envoi réel de SMS ou d’e-mail dans la maquette.

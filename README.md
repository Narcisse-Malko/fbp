# fbp : fiches de bonnes pratiques

Fiches de bonnes pratiques des opérations immobilières de magasins, avec une cartographie interactive par fiche.

## Consulter

Ouvrir `index.html` (dans un navigateur, ou via GitHub Pages une fois activé). La page d'accueil liste les 17 fiches, regroupées par procédure. Chaque fiche a sa propre page de cartographie, et chaque page permet de passer directement aux autres fiches.

Adresse directe d'une cartographie : `cartographies/<fiche>.html`, par exemple `cartographies/abri-caddies.html`.

## Arborescence

```
index.html                 accueil : liste des fiches (généré)
cartographies/             une page HTML par fiche (générées)
fiches/                    les fiches Word, même nom que la page de cartographie
assets/css/                styles communs (cartographie.css, accueil.css)
assets/js/fiches-data.js   données des cartographies (nœuds, liens, détails, documents)
assets/js/cartographie.js  affichage D3 commun à toutes les pages
outils/generer_pages.py    régénère index.html et cartographies/
outils/gabarit-cartographie.html  modèle d'une page de cartographie
verification/              tableau des corrections réglementaires du 9 décembre 2026
```

À noter : `fiches/agrandissement.docx` est la compilation des 17 fiches. La fiche agrandissement n'existe que dans ce document.

## Modifier une fiche

1. Corriger le document Word dans `fiches/`.
2. Reporter la correction dans `assets/js/fiches-data.js` : les cartographies ne lisent pas les .docx, leurs textes sont recopiés dans ce fichier.

Aucune régénération n'est nécessaire pour une simple correction de contenu.

## Ajouter une fiche

1. Ajouter ses données dans `assets/js/fiches-data.js` (nouvelle clé de l'objet `processes`).
2. Déposer le .docx dans `fiches/`.
3. Compléter la liste `FICHES` dans `outils/generer_pages.py`, puis lancer `python3 outils/generer_pages.py` depuis la racine.

## Publier avec GitHub Pages

Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`. Le fichier `.nojekyll` évite tout retraitement par Jekyll.

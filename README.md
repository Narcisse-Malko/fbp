# fbp : fiches de bonnes pratiques

Fiches de bonnes pratiques des opérations immobilières de magasins, avec une cartographie interactive par fiche.

## Consulter

Ouvrir `index.html` (dans un navigateur, ou via GitHub Pages une fois activé). La page d'accueil liste les 17 fiches, regroupées par procédure. Chaque fiche a sa propre page de cartographie, et chaque page permet de passer directement aux autres fiches.

Dans une cartographie, un clic sur un élément affiche les passages de la fiche Word qui s'y rapportent, mot pour mot. « Voir la fiche » affiche la fiche Word elle-même, avec sa mise en page, et « voir dans la fiche » l'ouvre directement au passage cité. « Télécharger la fiche Word » récupère le .docx qui a servi à construire la cartographie.

L'affichage Word nécessite que le site soit servi par un serveur web (GitHub Pages, ou `python3 -m http.server` à la racine du dépôt). Ouvert directement depuis le disque, le navigateur bloque la lecture du .docx : la page affiche alors le texte de la fiche.

Adresse directe d'une cartographie : `cartographies/<fiche>.html`, par exemple `cartographies/abri-caddies.html`.

## Arborescence

```
index.html                 accueil : liste des fiches (généré)
cartographies/             une page HTML par fiche (générées)
fiches/                    les fiches Word, même nom que la page de cartographie
                           (compilation-des-fiches.docx : les 17 fiches en un document)
assets/css/                styles communs (cartographie.css, accueil.css)
assets/js/fiches-data.js   graphe de chaque cartographie (nœuds et liens)
assets/js/fiches-docx.js   texte exact des fiches Word (généré, ne pas modifier)
assets/js/liens-fiche.js   règles qui relient chaque nœud aux passages de sa fiche
assets/js/cartographie.js  affichage D3 commun à toutes les pages
assets/vendor/             docx-preview et JSZip (affichage des .docx dans le navigateur, licences jointes)
outils/generer_pages.py    régénère index.html, cartographies/ et fiches-docx.js
outils/gabarit-cartographie.html  modèle d'une page de cartographie
verification/              tableau des corrections réglementaires du 9 décembre 2026
```

## Modifier une fiche

1. Corriger le document Word dans `fiches/`.
2. Lancer `python3 outils/generer_pages.py` depuis la racine (nécessite `pip install python-docx`).

Les cartographies affichent alors le nouveau texte. Seuls les libellés des nœuds du graphe sont saisis à la main dans `assets/js/fiches-data.js` : à vérifier si la correction touche un délai ou un numéro de Cerfa qui y figure.

Si `compilation-des-fiches.docx` doit rester à jour, la corriger aussi.

## Ajouter une fiche

1. Ajouter ses données dans `assets/js/fiches-data.js` (nouvelle clé de l'objet `processes`).
2. Déposer le .docx dans `fiches/`.
3. Compléter la liste `FICHES` dans `outils/generer_pages.py`, puis lancer `python3 outils/generer_pages.py` depuis la racine.

## Publier avec GitHub Pages

Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`. Le fichier `.nojekyll` évite tout retraitement par Jekyll.

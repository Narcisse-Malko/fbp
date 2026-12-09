"""Génère index.html et une page de cartographie par fiche.

Usage, depuis la racine du dépôt :  python3 outils/generer_pages.py

Pour ajouter une fiche : ajouter ses données dans assets/js/fiches-data.js
(clé de l'objet `processes`), déposer le .docx dans fiches/, puis compléter
FICHES ci-dessous et relancer le script.
"""
import html
import pathlib

RACINE = pathlib.Path(__file__).resolve().parent.parent

# (clé dans fiches-data.js, nom court, fichier Word dans fiches/, famille de procédure)
FICHES = [
    ("agrandissement", "Agrandissement", "agrandissement.docx", "Permis de construire ou déclaration préalable"),
    ("transfert_agrandissement", "Transfert agrandissement", "transfert-agrandissement.docx", "Permis de construire ou déclaration préalable"),
    ("travaux_sinistre", "Travaux suite au sinistre", "travaux-suite-au-sinistre.docx", "Permis de construire ou déclaration préalable"),
    ("creation", "Création", "creation.docx", "Permis de construire"),
    ("restructuration", "Restructuration site", "restructuration-site.docx", "PC, DP ou autorisation de travaux"),
    ("saisonniere", "Installation saisonnière", "installation-saisonniere.docx", "PC, DP ou autorisation de travaux"),
    ("abri_caddies", "Abri caddies", "abri-caddies.docx", "Déclaration préalable"),
    ("dab_exterieur", "DAB en extérieur", "dab-exterieur.docx", "Déclaration préalable"),
    ("kiosque_pizza", "Kiosque à pizza", "kiosque-a-pizza.docx", "Déclaration préalable"),
    ("laverie", "Laverie automatique", "laverie-automatique.docx", "Déclaration préalable"),
    ("lockers_ext", "Lockers en extérieur", "lockers-exterieur.docx", "Déclaration préalable"),
    ("station_lavage", "Station de lavage", "station-de-lavage.docx", "Déclaration préalable"),
    ("station_gpl", "Station GPL", "station-gpl.docx", "Déclaration préalable"),
    ("modif_facade", "Modification façade", "modification-facade.docx", "Déclaration préalable"),
    ("dab_interieur", "DAB en intérieur", "dab-interieur.docx", "Autorisation de travaux (ERP)"),
    ("lockers_int", "Lockers en intérieur", "lockers-interieur.docx", "Autorisation de travaux (ERP)"),
    ("enseigne", "Création ou changement d'enseigne", "enseigne.docx", "Autorisation préalable d'enseigne"),
]


def slug(docx):
    """La page porte le même nom que la fiche Word : fiches/x.docx -> cartographies/x.html."""
    return docx.removesuffix(".docx")


def generer_cartographies():
    gabarit = (RACINE / "outils" / "gabarit-cartographie.html").read_text(encoding="utf-8")
    dossier = RACINE / "cartographies"
    dossier.mkdir(exist_ok=True)
    for cle, nom, docx, _ in FICHES:
        onglets = "\n".join(
            f'                <a class="tab-btn{" active" if c == cle else ""}" href="{slug(d)}.html"'
            f'{" aria-current=\"page\"" if c == cle else ""}>{html.escape(n)}</a>'
            for c, n, d, _ in FICHES
        )
        page = (gabarit.replace("{{CLE}}", cle)
                .replace("{{DOCX}}", docx)
                .replace("{{TITRE_ONGLET}}", html.escape(nom))
                .replace("{{TITRE}}", html.escape(nom))
                .replace("{{ONGLETS}}", onglets))
        (dossier / f"{slug(docx)}.html").write_text(page, encoding="utf-8")


def generer_index():
    familles = {}
    for fiche in FICHES:
        familles.setdefault(fiche[3], []).append(fiche)
    blocs = []
    for famille, fiches in familles.items():
        cartes = "\n".join(
            f'''            <li class="carte">
                <span class="carte-nom">{html.escape(nom)}</span>
                <span class="carte-liens">
                    <a class="tab-btn" href="cartographies/{slug(docx)}.html">Cartographie</a>
                    <a class="lien-word" href="fiches/{docx}">Fiche Word</a>
                </span>
            </li>''' for cle, nom, docx, _ in fiches)
        blocs.append(f'''        <section class="famille">
            <h2>{html.escape(famille)} <span class="compte">{len(fiches)} fiche{"s" if len(fiches) > 1 else ""}</span></h2>
            <ul class="cartes">
{cartes}
            </ul>
        </section>''')
    page = f'''<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cartographie KM | Fiches de bonnes pratiques</title>
    <link rel="stylesheet" href="assets/css/cartographie.css" />
    <link rel="stylesheet" href="assets/css/accueil.css" />
</head>
<body>
    <div class="page">
        <header class="header">
            <h1 class="title">Cartographie KM</h1>
            <p class="subtitle">Fiches de bonnes pratiques des opérations immobilières. Choisissez une fiche pour ouvrir sa cartographie interactive ou télécharger le document Word.</p>
        </header>
{chr(10).join(blocs)}
        <p class="pied">Page générée par outils/generer_pages.py. Ne pas modifier à la main.</p>
    </div>
</body>
</html>
'''
    (RACINE / "index.html").write_text(page, encoding="utf-8")


if __name__ == "__main__":
    generer_cartographies()
    generer_index()
    print(f"{len(FICHES)} cartographies et index.html générés.")

"""Génère index.html et une page de cartographie par fiche.

Usage, depuis la racine du dépôt :  python3 outils/generer_pages.py

Le texte des fiches affiché dans les cartographies (détail des nœuds, fiche
complète, documents à récupérer) est extrait des .docx de fiches/ : après
toute correction d'une fiche Word, relancer ce script.

Pour ajouter une fiche : ajouter son graphe dans assets/js/fiches-data.js
(clé de l'objet `processes`), déposer le .docx dans fiches/, puis compléter
FICHES ci-dessous et relancer le script.

Dépendance : python-docx (pip install python-docx).
"""
import html
import json
import pathlib
import re

import docx  # python-docx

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


TITRE_SECTION = re.compile(
    r"^(Documents à récupérer|[EÉ]tapes|Pièces constitutives|Pièces complémentaires|Sanctions)", re.I)


def est_liste(paragraphe):
    ppr = paragraphe._p.pPr
    return ppr is not None and ppr.numPr is not None


def extraire_fiche(chemin):
    """Lit un .docx et renvoie son titre et ses sections, paragraphe par paragraphe."""
    document = docx.Document(chemin)
    titre = None
    sections = [{"titre": "Présentation", "blocs": []}]
    for i, paragraphe in enumerate(document.paragraphs):
        texte = " ".join(paragraphe.text.split())
        if not texte:
            continue
        if titre is None:
            titre = texte
            continue
        liste = est_liste(paragraphe)
        if not liste and len(texte) < 90 and TITRE_SECTION.match(texte):
            sections.append({"titre": texte.rstrip(" :"), "blocs": []})
            continue
        sections[-1]["blocs"].append({"id": f"p{i}", "texte": texte, "liste": liste})
    sections = [s for s in sections if s["blocs"]]
    return {"titre": titre, "sections": sections}


def generer_donnees_fiches():
    """Écrit assets/js/fiches-docx.js : le texte exact de chaque fiche Word."""
    donnees = {}
    for cle, _, docx_nom, _ in FICHES:
        fiche = extraire_fiche(RACINE / "fiches" / docx_nom)
        fiche["docx"] = docx_nom
        donnees[cle] = fiche
    contenu = ("// Généré par outils/generer_pages.py à partir des fiches Word de fiches/.\n"
               "// Ne pas modifier à la main : corriger le .docx puis relancer le script.\n"
               "const fichesDocx = " + json.dumps(donnees, ensure_ascii=False, indent=1) + ";\n")
    (RACINE / "assets" / "js" / "fiches-docx.js").write_text(contenu, encoding="utf-8")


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
    """Page d'accueil, construite avec les mêmes blocs que les pages de cartographie
    (en-tête, onglets, cartes blanches, colonne de droite)."""
    familles = {}
    for fiche in FICHES:
        familles.setdefault(fiche[3], []).append(fiche)
    onglets = "\n".join(
        f'                <a class="tab-btn" href="cartographies/{slug(d)}.html">{html.escape(n)}</a>'
        for _, n, d, _ in FICHES)
    blocs = []
    for famille, fiches in familles.items():
        lignes = "\n".join(
            f'''                    <li class="document-item fiche-ligne">
                        <span class="document-swatch" style="background: var(--c-step);"></span>
                        <span class="fiche-nom">{html.escape(nom)}</span>
                        <span class="fiche-actions">
                            <a class="btn btn-primary" href="cartographies/{slug(docx)}.html">Cartographie</a>
                            <a class="btn" href="fiches/{docx}" download>Fiche Word</a>
                        </span>
                    </li>''' for _, nom, docx, _ in fiches)
        nombre = f'{len(fiches)} fiche{"s" if len(fiches) > 1 else ""}'
        blocs.append(f'''            <section class="document-card">
                <h3>{html.escape(famille)} <span class="compte">{nombre}</span></h3>
                <ul class="document-list">
{lignes}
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
        <div class="header">
            <h1 class="title">Cartographie KM</h1>
            <p class="subtitle">Fiches de bonnes pratiques des opérations immobilières. Choisissez une fiche pour ouvrir sa cartographie interactive ou télécharger le document Word.</p>

            <nav class="tabs" id="menu-tabs" aria-label="Fiches">
{onglets}
            </nav>
        </div>

        <div class="layout">
            <main>
{chr(10).join(blocs)}
            </main>

            <aside>
                <div class="legend-card">
                    <h3>Mode d'emploi</h3>
                    <ul class="legend-list">
                        <li class="legend-item"><span class="legend-swatch" style="background: var(--c-step);"></span> Cartographie : le parcours de l'opération, étape par étape</li>
                        <li class="legend-item"><span class="legend-swatch" style="background: var(--c-rule);"></span> Un clic sur un élément affiche le passage de la fiche qui s'y rapporte</li>
                        <li class="legend-item"><span class="legend-swatch" style="background: var(--c-document);"></span> Fiche Word : le document de référence, à télécharger</li>
                    </ul>
                </div>

                <div class="document-card">
                    <h3>Toutes les fiches</h3>
                    <p class="note-carte">Les {len(FICHES)} fiches réunies dans un seul document Word.</p>
                    <a class="btn" href="fiches/compilation-des-fiches.docx" download>Compilation des fiches</a>
                </div>
            </aside>
        </div>

        <p class="pied">Narcisse M. N'OUEMOU.</p>
    </div>
</body>
</html>
'''
    (RACINE / "index.html").write_text(page, encoding="utf-8")


if __name__ == "__main__":
    generer_donnees_fiches()
    generer_cartographies()
    generer_index()
    print(f"{len(FICHES)} cartographies et index.html générés.")

// Relie chaque nœud d'une cartographie aux passages de sa fiche Word.
// Le texte affiché vient de fiches-docx.js (extrait des .docx) : aucune reformulation.
//
// Chaque règle associe des nœuds (noeud) à des paragraphes de la fiche (texte)
// et/ou à des sections entières (section). Un nœud peut relever de plusieurs règles.
const REGLES_LIENS = [
    { noeud: /Dépôt|Constitution/i, texte: /^Dépôt dossier|^Dépôt de la demande|^Dossier de demande|Cerfa n°\s?(13409|16702|13824|16308)/i, section: /^Pièces/i },
    { noeud: /Choix de procédure|^DP\b|^PC\b|^AT\b/, section: /^Présentation/ },
    { noeud: /Instruction/i, texte: /instruction/i },
    { noeud: /CDAC/i, texte: /CDAC|exploitation commerciale/i },
    { noeud: /Affichage/i, texte: /affichage/i },
    { noeud: /Commissaire|Huissier/i, texte: /commissaire de justice|huissier/i },
    { noeud: /Chantier|\bDOC\b|Début/i, texte: /Ouverture de Chantier|\bDOC\b|commencer les travaux|début des travaux/i },
    { noeud: /DAACT|Achèvement/i, texte: /^Dépôt DAACT|tranche/i },
    { noeud: /Conformit|ANCC/i, texte: /ANCC|contestation de la conformité|récolement/i },
    { noeud: /PCM|DPM|modificati/i, texte: /modificati/i },
    { noeud: /Sanction/i, section: /^Sanctions/i },
    { noeud: /PLU|Parking|Stationnement|Assainissement/i, texte: /PLU|stationnement|assainissement|eaux usées/i },
    { noeud: /RLP|Enseigne|Publicit/i, texte: /RLP|publicité|enseigne/i },
    { noeud: /ICPE|Environnement/i, texte: /ICPE|séparateur|boues|débourb|hydrocarbure/i, section: /^Pièces complémentaires/i },
    { noeud: /ERP/, texte: /\bERP\b|accessibilité|commission de sécurité/i },
    { noeud: /Date|Validit/i, texte: /\bdates?\b|cinq ans|5 ans/i },
    { noeud: /Recours|Purge/i, texte: /recours/i },
    { noeud: /Démoli/i, texte: /démoli/i },
    { noeud: /^Dépôt AT|^Autorisation de travaux/, texte: /\bAT\b|13824|autorisation de travaux/i, section: /- AT$/ }
];

function echapper(texte) {
    return texte.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Renvoie [{ titre, blocs: [...] }] : les passages de la fiche liés au nœud, dans l'ordre du document.
function passagesPourNoeud(fiche, idNoeud) {
    const regles = REGLES_LIENS.filter(r => r.noeud.test(idNoeud));
    if (!fiche || !regles.length) return [];
    return fiche.sections.map(section => {
        const sectionEntiere = regles.some(r => r.section && r.section.test(section.titre));
        const blocs = section.blocs.filter(b => sectionEntiere || regles.some(r => r.texte && r.texte.test(b.texte)));
        return { titre: section.titre, blocs };
    }).filter(s => s.blocs.length);
}

function htmlBlocs(blocs, avecLien) {
    let html = "", listeOuverte = false;
    blocs.forEach(b => {
        const lien = avecLien ? ` <a href="#" class="voir-fiche" data-bloc="${b.id}">voir dans la fiche</a>` : "";
        if (b.liste && !listeOuverte) { html += "<ul>"; listeOuverte = true; }
        if (!b.liste && listeOuverte) { html += "</ul>"; listeOuverte = false; }
        html += b.liste
            ? `<li id="${avecLien ? "" : "bloc-" + b.id}">${echapper(b.texte)}${lien}</li>`
            : `<p id="${avecLien ? "" : "bloc-" + b.id}">${echapper(b.texte)}${lien}</p>`;
    });
    if (listeOuverte) html += "</ul>";
    return html.replace(/ id=""/g, "");
}

// Contenu du panneau de détail d'un nœud.
function htmlDetailNoeud(fiche, noeud, noteCartographie) {
    const passages = passagesPourNoeud(fiche, noeud.id);
    if (passages.length) {
        return `<p class="source-fiche">Extrait de la fiche Word</p>` + passages.map(s =>
            `<p class="extrait-section">${echapper(s.titre)}</p>${htmlBlocs(s.blocs, true)}`).join("");
    }
    const note = noteCartographie ? `<p class="source-fiche">Note de la cartographie</p>${noteCartographie}` : "";
    return `<p><em>Aucun passage de la fiche ne correspond directement à cet élément.</em></p>${note}`;
}

// Fiche complète, telle que rédigée dans le .docx.
function htmlFicheComplete(fiche) {
    return fiche.sections.map(s =>
        `<section class="sheet-section"><h3>${echapper(s.titre)}</h3>${htmlBlocs(s.blocs, false)}</section>`).join("");
}

// Liste « Documents à récupérer » de la colonne de droite.
function htmlDocumentsARecuperer(fiche) {
    const sections = fiche.sections.filter(s => /^Documents à récupérer/i.test(s.titre));
    return sections.map(s => {
        const sousTitre = sections.length > 1 ? `<li class="document-soustitre">${echapper(s.titre.includes(" - ") ? s.titre.split(" - ").pop() : s.titre)}</li>` : "";
        return sousTitre + s.blocs.map(b =>
            `<li class="document-item"><span class="document-swatch" style="background: var(--c-document);"></span> ${echapper(b.texte)}</li>`).join("");
    }).join("");
}

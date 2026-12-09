// Données des 17 fiches (nœuds, liens, détails, documents).
// Toute correction d'une fiche .docx doit être reportée ici.
const processes = {
agrandissement: {
    title: "PROJET D’AGRANDISSEMENT (Permis de construire / Déclaration Préalable)",
    nodes: [
        { id: "Constitution Dossier", group: 1, type: "Étape 1" },
        { id: "Instruction", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "DP (5 à 20 m²)", group: 2, type: "Condition" },
        { id: "PC (> 20 m²)", group: 2, type: "Condition" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "PCM / DPM", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" },
        { id: "ERP", group: 7, type: "Règle" },
        { id: "ANCC Tacite", group: 7, type: "Règle" },
        { id: "DAACT par tranche", group: 7, type: "Règle" }
    ],
    links: [
        { source: "Constitution Dossier", target: "DP (5 à 20 m²)" },
        { source: "Constitution Dossier", target: "PC (> 20 m²)" },
        { source: "DP (5 à 20 m²)", target: "Instruction" },
        { source: "PC (> 20 m²)", target: "Instruction" },
        { source: "Instruction", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "PCM / DPM" },
        { source: "PCM / DPM", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Constitution Dossier" },
        { source: "Conformité (ANCC)", target: "ERP" },
        { source: "Conformité (ANCC)", target: "ANCC Tacite" },
        { source: "Achèvement (DAACT)", target: "DAACT par tranche" }
    ],
    documents: [
        "Dossier de demande complet : Cerfa et pièces écrites/graphiques",
        "Arrêtés et avis des services consultés",
        "PV du commissaire de justice constatant l’affichage",
        "Attestation de non retrait, non recours, non déféré",
        "DAACT signée et tamponnée",
        "ANCC (mentionnant visite de récolement si applicable)"
    ],
    detailMap: {
        "Constitution Dossier": { 
            badgeColor: "var(--c-step)",
            html: `
            <div class="badge" style="background: rgba(255,191,0,0.16); border-color: rgba(255,191,0,0.30);">Point de Départ</div>
            <ul>
            <li>PC Cerfa n°13409*17 / DP Cerfa n°16702*03</li>
            <li>Plan de situation</li>
            <li>Plan de masse (réseaux, implantation, dessertes)</li>
            <li>Plans des façades et toitures (avant / après)</li>
            <li>Notice descriptive et volet paysager</li>
            <li>Montage photographique d’insertion</li>
            <li>Photographies de l’environnement proche / lointain</li>
            <li>Dossiers accessibilité et sécurité si ERP</li>
        </ul>` },

"Commissaire de justice": { 
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,255,157,0.16); border-color: rgba(0,255,157,0.30);">Acteur de contrôle</div>
            <p>L’affichage sur le terrain est un point sensible. Le constat par commissaire de justice permet de renforcer la preuve de l’affichage continu et de sécuriser la purge des recours des tiers.</p>
        <ul>
            <li>Constat initial</li>
            <li>Constat intermédiaire</li>
            <li>Constat final / de continuité</li>
        </ul>
    `
},
 "Instruction": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape d’instruction du dossier</div>
        <p>La phase d’instruction permet de vérifier la complétude, la recevabilité et la conformité du projet aux règles d’urbanisme, ainsi qu’aux contraintes particulières éventuelles.</p>
        <ul>
            <li>Le délai d'instruction d'un Permis de Construire est de 3 mois, porté à 5 mois pour un ERP ou avec avis CDAC</li>
            <li>Le délai d'instruction d'une Déclaration Préalable est de 1 mois, porté à 2 mois en secteur protégé ou si le projet relève aussi d’une AT ERP</li>
        </ul>
    `
},
 "Affichage": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de publicité</div>
        <p>L’affichage de l’autorisation sur le terrain permet l’information des tiers et contribue à faire courir les délais de recours selon le cadre applicable.</p>
    `
},

"PCM / DPM": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(255,191,0,0.16); border-color: rgba(255,191,0,0.30);">Alerte</div>
        <p>En cas de modification du projet en cours d'exécution, un <strong>PCM</strong> (ou une déclaration modificative selon le cas) doit être déposé <strong>avant</strong> la DAACT si la modification impacte l’autorisation initiale.</p>
        <p>Cela permet d’éviter un écart entre projet autorisé et projet réalisé.</p>
        <ul>
            <li>Cerfa n° 16700*03</li>
            <li>Dépôt avant DAACT</li>
        </ul>
    `    
},
 "Chantier (DOC)": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de réalisation</div>
        <p>La déclaration d’ouverture de chantier formalise le démarrage effectif des travaux et constitue un jalon administratif important du suivi d’opération.</p>
        <ul>
            <li>Cerfa n° 13407*11</li>
            <li>Dépôt dès l’ouverture réelle du chantier</li>
        </ul>
    `
},
        "Sanction": {
            badgeColor: "var(--c-step)",
            html: `
            <div class="badge" style="background: rgba(255,0,0,0.16); border-color: rgba(255,0,0,0.30);">Sanction</div>
            <p>Amende de 1 200 € à 300 000 € (jusqu’à 1 500 000 € pour une personne morale), amende administrative jusqu’à 30 000 €, astreinte, démolition, arrêt des travaux, 6 mois de prison en cas de récidive.</p><p>Absence de dépôt d’autorisation ou travaux réalisés sans cadre régulier : exposition à des sanctions administratives, financières et potentiellement pénales selon le contexte.</p>
        <ul>
            <li>Amende de 1 200 € à <strong>300 000 €</strong> (jusqu’à 1 500 000 € pour une personne morale)</li>
            <li>Interruption / arrêt du chantier</li>
            <li>Mise en conformité ou démolition des ouvrages irréguliers</li>
            <li><strong>Peine d’emprisonnement</strong> en cas de récidive</li>
        </ul>` },

"ERP": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(138,43,226,0.16); border-color: rgba(138,43,226,0.30);">Règle spécifique</div>
        <p>Pour un <strong>Établissement Recevant du Public (ERP)</strong>, des exigences complémentaires s’appliquent, notamment sur les volets sécurité et accessibilité.</p>
        <p>La visite de récolement est un point de contrôle structurant avant reconnaissance de la conformité.</p>
    `
},
 "ANCC Tacite": { 
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de validation</div>
        <p>En l’absence de contrôle ou de contestation dans les délais applicables, la non-contestation de conformité peut être réputée acquise de manière tacite selon le cadre réglementaire du dossier.</p>
        <p>En cas d’irrégularité constatée : régularisation des travaux, correction du dossier ou dépôt d’un modificatif si le projet reste recevable au regard du PLU.</p>
    `
},
 "DAACT par tranche": {
     badgeColor: "var(--c-step)",
    html: `
    <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de clôture travaux</div>
    <p>Lorsque le permis prévoit une réalisation <strong>par tranches</strong>, la DAACT doit être déposée à l’achèvement de chaque tranche concernée, et non uniquement à la toute fin de l’opération.</p>
    `},

 "Achèvement (DAACT)": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de clôture travaux</div>
        <p>La DAACT (Déclaration Attestant l’Achèvement et la Conformité des Travaux) signale l’achèvement des travaux et atteste leur conformité présumée avec l’autorisation délivrée, sous réserve de contrôle ou contestation.</p>
        <ul>
            <li>Cerfa n° 13408*14</li>
        </ul>
    `
},

"Conformité (ANCC)": {
    badgeColor: "var(--c-step)",
    html: `
        <div class="badge" style="background: rgba(0,229,255,0.16); border-color: rgba(0,229,255,0.30);">Étape de validation</div>
        <p>La conformité clôture administrativement le cycle principal du projet. Elle cristallise la cohérence entre autorisation, réalisation et contrôles éventuels.</p><p>Délai de contestation : 5 mois si le récolement est obligatoire (ERP notamment), 3 mois sinon. L’attestation de non-contestation est ensuite délivrée sur demande.</p>
    `
},

"DP (5 à 20 m²)": {
    badgeColor: "var(--c-condition)",
    html: `
        <div class="badge" style="background: rgba(124,58,237,0.16); border-color: rgba(124,58,237,0.30);">Condition de procédure</div>
        <p>Si la surface créée est comprise entre 5 et 20 m² d’emprise au sol ou de surface de plancher, ou si les travaux modifient l’aspect extérieur, le projet relève d’une déclaration préalable.</p>
    `
},

"PC (> 20 m²)": {
    badgeColor: "var(--c-condition)",
    html: `
        <div class="badge" style="background: rgba(124,58,237,0.16); border-color: rgba(124,58,237,0.30);">Condition de procédure</div>
        <p>Au-delà de 20 m² créés, le projet relève d’un permis de construire. Le seuil de 40 m² en zone U ne s’applique pas à un magasin.</p>
    `
}
    }
},

enseigne: {
    title: "CREATION OU CHANGEMENT D'ENSEIGNE (Demande d’Autorisation Préalable)",
    nodes: [
        { id: "Dépôt (Cerfa 16308*01)", group: 1, type: "Étape 1" },
        { id: "Instruction (2 mois)", group: 1, type: "Étape 2" },
        { id: "Conformité RLP", group: 2, type: "Condition" },
        { id: "Sanction Enseigne", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt (Cerfa 16308*01)", target: "Conformité RLP" },
        { source: "Conformité RLP", target: "Instruction (2 mois)" },
        { source: "Sanction Enseigne", target: "Dépôt (Cerfa 16308*01)" }
    ],
    documents: [
        "Dossier de demande complet : le Cerfa et toutes les pièces",
        "Arrêtés et les avis des services consultés"
    ],
    detailMap: {
        "Dépôt (Cerfa 16308*01)": { html: `<p>Pièces : Plan situation, plan de masse coté, représentation 3D, accord du propriétaire.</p>` },
        "Conformité RLP": { html: `<p>La demande doit être conforme au RLP et aux dispositions nationales.</p>` },
        "Sanction Enseigne": { html: `<p>7 500 € d’amende par dispositif (37 500 € pour une personne morale). Autorisation préalable requise sous RLP ou en secteur protégé.</p>` }
    }
},

creation: {
    title: "PROJET DE CREATION (Permis de construire)",
    nodes: [
        { id: "Dépôt PC (Cerfa 13409*17)", group: 1, type: "Étape 1" },
        { id: "Instruction (5 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "PCM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt PC (Cerfa 13409*17)", target: "Instruction (5 mois)" },
        { source: "Instruction (5 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "PCM si modification" },
        { source: "PCM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt PC (Cerfa 13409*17)" }
    ],
    documents: [
        "Dossier de demande complet : Cerfa et pièces",
        "Arrêtés et avis des services",
        "PV du commissaire de justice constatant l’affichage",
        "Attestation de non retrait/recours",
        "DAACT signée",
        "ANCC"
    ],
    detailMap: {
        "Dépôt PC (Cerfa 13409*17)": { html: `<p>Pièces : Plan situation, masse, façades, toitures, volet paysager, photos, accès/sécurité (ERP).</p><p>CDAC : si la surface de vente créée ou atteinte dépasse 1 000 m², le PC tient lieu d’autorisation d’exploitation commerciale après avis favorable (art. L752-1 C. com., L425-4 C. urb.). Délai porté à 5 mois.</p><p>Ouverture ERP : autorisation d’ouverture du maire après visite de la commission de sécurité, attestation d’accessibilité.</p>` },
        "Commissaire de justice": { html: `<p>Affichage continu obligatoire jusqu’à la fin du chantier ; le recours des tiers (2 mois) court dès le premier jour. Bonne pratique : 3 constats par un commissaire de justice.</p>` },
        "PCM si modification": { html: `<p>Permis modificatif (Cerfa 16700*03) si changement du projet avant DAACT.</p>` },
        "Sanction": { html: `<p>Amende de 1 200 € à 300 000 € (jusqu’à 1 500 000 € pour une personne morale), amende administrative jusqu’à 30 000 €, astreinte, démolition, arrêt des travaux, 6 mois de prison en cas de récidive.</p>` }
    }
},

abri_caddies: {
    title: "INSTALLATION ABRI CADDIES (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Vérification PLU / Parking", group: 2, type: "Condition" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérification PLU / Parking" },
        { source: "Vérification PLU / Parking", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet : Cerfa et pièces",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Dépôt DP (Cerfa 16702*03)": { html: `<p>Concerne les surfaces créées de 5 à 20 m², ou la modification de l’aspect extérieur.</p>` },
        "Vérification PLU / Parking": { html: `<p>Vérifier conformité PLU si suppression de places de stationnement.</p>` },
        "DPM si modification": { html: `<p>Cerfa 16700*03 avant dépôt DAACT.</p>` },
        "Sanction": { html: `<p>Amende de 1 200 € à 300 000 € (jusqu’à 1 500 000 € pour une personne morale), amende administrative jusqu’à 30 000 €, astreinte, démolition, arrêt des travaux, 6 mois de prison en cas de récidive.</p>` }
    }
},

dab_exterieur: {
    title: "INSTALLATION DAB EXTERIEUR (Déclaration Préalable - modif façade)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet : Cerfa et pièces",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Dépôt DP (Cerfa 16702*03)": { html: `<p>Déclaration pour modification de façade. Pièces classiques : plans, volet paysager, photos.</p>` },
        "Sanction": { html: `<p>Amende de 1 200 € à 300 000 € (jusqu’à 1 500 000 € pour une personne morale), amende administrative jusqu’à 30 000 €, astreinte, démolition, arrêt des travaux, 6 mois de prison en cas de récidive.</p>` }
    }
},

dab_interieur: {
    title: "INSTALLATION DAB INTERIEUR (Autorisation de Travaux)",
    nodes: [
        { id: "Dépôt AT (Cerfa 13824*04)", group: 1, type: "Étape 1" },
        { id: "Instruction (4 mois)", group: 1, type: "Étape 2" },
        { id: "Purge Recours (2 mois)", group: 1, type: "Étape 3" },
        { id: "Début Travaux", group: 1, type: "Étape 4" },
        { id: "Modification ERP (Code Habitation)", group: 2, type: "Condition" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt AT (Cerfa 13824*04)", target: "Modification ERP (Code Habitation)" },
        { source: "Modification ERP (Code Habitation)", target: "Instruction (4 mois)" },
        { source: "Instruction (4 mois)", target: "Purge Recours (2 mois)" },
        { source: "Purge Recours (2 mois)", target: "Début Travaux" },
        { source: "Sanction", target: "Dépôt AT (Cerfa 13824*04)" }
    ],
    documents: [
        "Dossier de demande AT complet",
        "Arrêtés et avis",
        "Attestation de non retrait/recours"
    ],
    detailMap: {
        "Dépôt AT (Cerfa 13824*04)": { html: `<p>Plan situation avec cheminements, plan en coupe, notice, dossiers ERP (accessibilité, sécurité), demande dérogation éventuelle.</p>` },
        "Modification ERP (Code Habitation)": { html: `<p>Accord sur les modalités de sécurité incendie et sur l’accessibilité.</p>` },
        "Sanction": { html: `<p>Amende de 45 000 € pour des travaux sur un ERP sans autorisation (art. L183-4 CCH), fermeture administrative possible.</p>` }
    }
},

kiosque_pizza: {
    title: "INSTALLATION KIOSQUE A PIZZA (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Vérif. PLU / Assainissement", group: 2, type: "Condition" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérif. PLU / Assainissement" },
        { source: "Vérif. PLU / Assainissement", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Vérif. PLU / Assainissement": { html: `<p>Vérifier conformité PLU (stationnement) et l'existence d'un système d'assainissement aux normes.</p>` },
        "Sanction": { html: `<p>Amende de 1 200 € à 300 000 € (jusqu’à 1 500 000 € pour une personne morale), amende administrative jusqu’à 30 000 €, astreinte, démolition, arrêt des travaux, 6 mois de prison en cas de récidive.</p>` }
    }
},

laverie: {
    title: "INSTALLATION LAVERIE AUTOMATIQUE (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Vérif. PLU / Assainissement", group: 2, type: "Condition" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérif. PLU / Assainissement" },
        { source: "Vérif. PLU / Assainissement", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Vérif. PLU / Assainissement": { html: `<p>Vérifier conformité PLU (stationnement) et système d'assainissement aux normes.</p><p>ICPE rubrique 2340 : déclaration au-delà de 500 kg de linge lavé par jour, enregistrement au-delà de 5 t/j (50 % de la capacité théorique retenus pour le libre-service).</p><p>Si l’installation modifie un ERP : AT (Cerfa 13824*04) en parallèle de la DP.</p>` }
    }
},

lockers_ext: {
    title: "INSTALLATION LOCKERS EN EXTERIEUR (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "Vérification PLU / Parking", group: 2, type: "Condition" },
        { id: "Commissaire de justice", group: 4, type: "Acteur" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérification PLU / Parking" },
        { source: "Vérification PLU / Parking", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Commissaire de justice" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Vérification PLU / Parking": { html: `<p>Vérifier la conformité aux disposition PLU sur en supprimant des places de stationnement (le cas échéant).</p>` }
    }
},

lockers_int: {
    title: "INSTALLATION LOCKER EN INTERIEUR (Autorisation de Travaux)",
    nodes: [
        { id: "Dépôt AT (Cerfa 13824*04)", group: 1, type: "Étape 1" },
        { id: "Instruction (4 mois)", group: 1, type: "Étape 2" },
        { id: "Purge Recours (2 mois)", group: 1, type: "Étape 3" },
        { id: "Début Travaux", group: 1, type: "Étape 4" },
        { id: "Modification ERP (Code Habitation)", group: 2, type: "Condition" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt AT (Cerfa 13824*04)", target: "Modification ERP (Code Habitation)" },
        { source: "Modification ERP (Code Habitation)", target: "Instruction (4 mois)" },
        { source: "Instruction (4 mois)", target: "Purge Recours (2 mois)" },
        { source: "Purge Recours (2 mois)", target: "Début Travaux" },
        { source: "Sanction", target: "Dépôt AT (Cerfa 13824*04)" }
    ],
    documents: [
        "Dossier complet",
        "Arrêtés et avis",
        "Attestation de non retrait/recours"
    ],
    detailMap: {
        "Sanction": { html: `<p>Amende de 45 000 € pour des travaux sur un ERP sans autorisation (art. L183-4 CCH), fermeture administrative possible.</p>` },
        "Dépôt AT (Cerfa 13824*04)": { html: `<p>Pièces AT : Plan situation avec cheminements, plan en coupe, notice, dossiers ERP.</p>` },
        "Modification ERP (Code Habitation)": { html: `<p>Accord sur les modalités de sécurité incendie et sur l’accessibilité.</p>` }
    }
},

saisonniere: {
    title: "INSTALLATION SAISONIERE (Barnum, stand, brocante)",
    nodes: [
        { id: "Dépôt PC / DP / AT", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 5 mois)", group: 1, type: "Étape 2" },
        { id: "Vérif. PLU / Assainissement", group: 2, type: "Condition" },
        { id: "Dates et validité (5 ans max.)", group: 7, type: "Règle spécifique" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt PC / DP / AT", target: "Vérif. PLU / Assainissement" },
        { source: "Vérif. PLU / Assainissement", target: "Dates et validité (5 ans max.)" },
        { source: "Dates et validité (5 ans max.)", target: "Instruction (1 à 5 mois)" },
        { source: "Sanction", target: "Dépôt PC / DP / AT" }
    ],
    documents: [
        "Dossier de demande complet (Cerfa et pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice (si PC/DP)",
        "Attestation non recours",
        "DAACT et ANCC (si PC/DP)"
    ],
    detailMap: {
        "Dates et validité (5 ans max.)": { html: `<p>Préciser/respecter les dates. Le permis fixe les périodes de démontage et la durée, 5 ans au plus. Moins de 3 mois : dispense (15 jours en secteur protégé). Pas de taxe d’urbanisme.</p>` },
        "Dépôt PC / DP / AT": { html: `<p>Processus hybride selon la surface et si ERP (PC au-delà de 20 m², DP de 5 à 20 m², AT pour ERP).</p>` }
    }
},

station_lavage: {
    title: "INSTALLATION STATION DE LAVAGE (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Vérif. PLU / Assainissement", group: 2, type: "Condition" },
        { id: "Pièces ICPE & Écologiques", group: 3, type: "Règle spécifique" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérif. PLU / Assainissement" },
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Pièces ICPE & Écologiques" },
        { source: "Vérif. PLU / Assainissement", target: "Instruction (1 à 2 mois)" },
        { source: "Pièces ICPE & Écologiques", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Pièces ICPE & Écologiques": { html: `<p>Pièces complémentaires : vérification du classement ICPE (pas de rubrique propre au lavage de véhicules), autorisation de déversement des eaux usées non domestiques (art. L1331-10 CSP), Évacuation eaux usées, Contrat entretien (boues/déchets), Séparateur hydrocarbures, Débourbage.</p>` },
        "Vérif. PLU / Assainissement": { html: `<p>Conformité PLU (stationnement) et assainissement aux normes.</p>` }
    }
},

station_gpl: {
    title: "INSTALLATION STATION GPL (Déclaration Préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Vérif. PLU / Assainissement", group: 2, type: "Condition" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Vérif. PLU / Assainissement" },
        { source: "Vérif. PLU / Assainissement", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Vérif. PLU / Assainissement": { html: `<p>Conformité PLU (stationnement) et assainissement aux normes.</p><p>ICPE rubrique 4718 : bouteilles de GPL en déclaration avec contrôle à partir de 6 t, autorisation à partir de 35 t. Vérifier la quantité stockée.</p>` }
    }
},

modif_facade: {
    title: "MODIFICATION FACADE (Déclaration préalable)",
    nodes: [
        { id: "Dépôt DP (Cerfa 16702*03)", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 2 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "DPM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt DP (Cerfa 16702*03)", target: "Instruction (1 à 2 mois)" },
        { source: "Instruction (1 à 2 mois)", target: "Affichage" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "DPM si modification" },
        { source: "DPM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt DP (Cerfa 16702*03)" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Dépôt DP (Cerfa 16702*03)": { html: `<p>DP pour modification de façade (modification de l’aspect extérieur).</p>` }
    }
},

restructuration: {
    title: "PROJET DE RESTRUCTURATION DU SITE (PC / DP / AT)",
    nodes: [
        { id: "Dépôt PC / DP / AT", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 5 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage (si PC/DP)", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC / AT)", group: 1, type: "Étape 4" },
        { id: "Achèvement / Conformité", group: 1, type: "Étape 5" },
        { id: "PCM / DPM", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt PC / DP / AT", target: "Instruction (1 à 5 mois)" },
        { source: "Instruction (1 à 5 mois)", target: "Affichage (si PC/DP)" },
        { source: "Affichage (si PC/DP)", target: "Chantier (DOC / AT)" },
        { source: "Chantier (DOC / AT)", target: "Achèvement / Conformité" },
        { source: "Chantier (DOC / AT)", target: "PCM / DPM" },
        { source: "PCM / DPM", target: "Achèvement / Conformité" },
        { source: "Sanction", target: "Dépôt PC / DP / AT" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice (PC/DP)",
        "Attestation non recours",
        "DAACT et ANCC (PC/DP)"
    ],
    detailMap: {
        "Dépôt PC / DP / AT": { html: `<p>DP (5 à 20 m²), PC (au-delà de 20 m²), ou AT (modification ERP).</p>` },
        "Chantier (DOC / AT)": { html: `<p>DOC (Cerfa 13407*11) pour PC/DP. Début des travaux après 2 mois de délai de recours pour AT.</p>` }
    }
},

transfert_agrandissement: {
    title: "PROJET DE TRANSFERT AGRANDISSEMENT (Permis de démolir / permis de construire)",
    nodes: [
        { id: "Dépôt PC (Cerfa 13409*17)", group: 1, type: "Étape 1" },
        { id: "Instruction (5 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "PCM si modification", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt PC (Cerfa 13409*17)", target: "Instruction (5 mois)" },
        { source: "Instruction (5 mois)", target: "Affichage" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "PCM si modification" },
        { source: "PCM si modification", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt PC (Cerfa 13409*17)" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Dépôt PC (Cerfa 13409*17)": { html: `<p>PC sur Cerfa 13409*17, démolition incluse dans la demande ou permis de démolir séparé (Cerfa 13405 ; 2 mois, 3 mois en secteur protégé) si la commune l’a institué ou en secteur protégé.</p><p>Délai d'instruction : 5 mois pour un ERP ou avec avis CDAC, 3 mois sinon.</p><p>CDAC : AEC si la surface de vente dépasse 1 000 m² ; certains transferts en sont dispensés depuis la loi n° 2026-403 du 26 mai 2026 (zone d’activité économique, ORT).</p><p>Ouverture ERP : autorisation d’ouverture du maire après visite de la commission de sécurité.</p>` }
    }
},

travaux_sinistre: {
    title: "TRAVAUX SUITE AU SINISTRE (Permis de construire / Déclaration Préalable)",
    nodes: [
        { id: "Dépôt PC ou DP", group: 1, type: "Étape 1" },
        { id: "Instruction (1 à 5 mois)", group: 1, type: "Étape 2" },
        { id: "Affichage", group: 1, type: "Étape 3" },
        { id: "Chantier (DOC)", group: 1, type: "Étape 4" },
        { id: "Achèvement (DAACT)", group: 1, type: "Étape 5" },
        { id: "Conformité (ANCC)", group: 1, type: "Étape 6" },
        { id: "PCM / DPM", group: 5, type: "Alerte" },
        { id: "Sanction", group: 6, type: "Sanction" }
    ],
    links: [
        { source: "Dépôt PC ou DP", target: "Instruction (1 à 5 mois)" },
        { source: "Instruction (1 à 5 mois)", target: "Affichage" },
        { source: "Affichage", target: "Chantier (DOC)" },
        { source: "Chantier (DOC)", target: "Achèvement (DAACT)" },
        { source: "Achèvement (DAACT)", target: "Conformité (ANCC)" },
        { source: "Chantier (DOC)", target: "PCM / DPM" },
        { source: "PCM / DPM", target: "Achèvement (DAACT)" },
        { source: "Sanction", target: "Dépôt PC ou DP" }
    ],
    documents: [
        "Dossier complet (Cerfa + pièces)",
        "Arrêtés et avis",
        "PV du commissaire de justice",
        "Attestation non recours",
        "DAACT",
        "ANCC"
    ],
    detailMap: {
        "Dépôt PC ou DP": { html: `<p>DP (5 à 20 m²) ou PC (au-delà de 20 m²) suite à un sinistre.</p>` }
    }
}
    };

    // Détails opérationnels issus des fiches processus. Ils complètent chaque noeud
    // afin que toutes les cartographies disposent d'une information lisible au clic.
    const processPreambles = {
enseigne: "La demande doit respecter le RLP applicable ainsi que les dispositions nationales relatives aux enseignes.",
creation: "Le projet relève d'un permis de construire et, le cas échéant, des exigences ERP.",
abri_caddies: "Vérifier l'impact du projet sur le stationnement au regard du PLU.",
dab_exterieur: "L'installation extérieure est traitée comme une déclaration préalable de modification de façade.",
dab_interieur: "La modification d'un ERP impose une autorisation de travaux, avec volets sécurité et accessibilité.",
kiosque_pizza: "Contrôler le PLU, le stationnement et la conformité du système d'assainissement.",
laverie: "Contrôler le PLU, le stationnement et la conformité du système d'assainissement.",
lockers_ext: "Contrôler l'impact éventuel sur les places de stationnement prévues par le PLU.",
lockers_int: "L'autorisation de travaux porte sur les exigences ERP de sécurité incendie et d'accessibilité.",
saisonniere: "Le choix entre PC, DP et AT dépend de la surface créée et de la présence d'un ERP.",
station_lavage: "Le projet requiert un contrôle renforcé du PLU, de l'assainissement et des exigences environnementales.",
station_gpl: "Contrôler le PLU, le stationnement et la conformité du système d'assainissement.",
modif_facade: "La déclaration préalable porte sur la modification de la façade et son insertion dans l'environnement.",
restructuration: "La procédure retenue dépend de la surface et des travaux réalisés dans un ERP.",
transfert_agrandissement: "Le transfert peut associer un permis de démolir et un permis de construire.",
travaux_sinistre: "La procédure retenue après sinistre dépend de la surface reconstruite ou modifiée."
    };

    const mixedProcedureFlow = (includeSeasonalRules = false) => ({
nodes: [
    { id: "Dépôt PC / DP / AT", group: 1, type: "Étape 1" },
    { id: "Choix de procédure", group: 2, type: "Condition" },
    { id: "Instruction (PC 3 à 5 mois / DP 1 à 2 mois / AT 4 mois)", group: 1, type: "Étape 2" },
    { id: "Affichage (PC / DP)", group: 1, type: "Étape 3" },
    { id: "Commissaire de justice", group: 4, type: "Acteur" },
    { id: "Purge recours AT (2 mois)", group: 1, type: "Étape 3 bis" },
    { id: "Chantier (DOC / AT)", group: 1, type: "Étape 4" },
    { id: "DAACT / ANCC (PC / DP)", group: 1, type: "Étape 5" },
    { id: "PCM / DPM", group: 5, type: "Alerte" },
    { id: "ERP", group: 7, type: "Règle" },
    { id: "Sanction", group: 6, type: "Sanction" }
].concat(includeSeasonalRules ? [
    { id: "Vérification PLU / Assainissement", group: 2, type: "Condition" },
    { id: "Dates et validité (5 ans max.)", group: 7, type: "Règle spécifique" }
] : []),
links: [
    { source: "Dépôt PC / DP / AT", target: "Choix de procédure" },
    { source: "Choix de procédure", target: "Instruction (PC 3 à 5 mois / DP 1 à 2 mois / AT 4 mois)" },
    { source: "Instruction (PC 3 à 5 mois / DP 1 à 2 mois / AT 4 mois)", target: "Affichage (PC / DP)" },
    { source: "Instruction (PC 3 à 5 mois / DP 1 à 2 mois / AT 4 mois)", target: "Purge recours AT (2 mois)" },
    { source: "Affichage (PC / DP)", target: "Commissaire de justice" },
    { source: "Affichage (PC / DP)", target: "Chantier (DOC / AT)" },
    { source: "Purge recours AT (2 mois)", target: "Chantier (DOC / AT)" },
    { source: "Chantier (DOC / AT)", target: "DAACT / ANCC (PC / DP)" },
    { source: "Chantier (DOC / AT)", target: "PCM / DPM" },
    { source: "PCM / DPM", target: "DAACT / ANCC (PC / DP)" },
    { source: "DAACT / ANCC (PC / DP)", target: "ERP" },
    { source: "Sanction", target: "Dépôt PC / DP / AT" }
].concat(includeSeasonalRules ? [
    { source: "Choix de procédure", target: "Vérification PLU / Assainissement" },
    { source: "Vérification PLU / Assainissement", target: "Dates et validité (5 ans max.)" },
    { source: "Dates et validité (5 ans max.)", target: "Instruction (PC 3 à 5 mois / DP 1 à 2 mois / AT 4 mois)" }
] : [])
    });

    Object.assign(processes.saisonniere, mixedProcedureFlow(true));
    Object.assign(processes.restructuration, mixedProcedureFlow(false));
    const mixedProcedureDocuments = [
"Dossier de demande complet : Cerfa et pièces écrites et graphiques",
"Arrêtés et avis des services consultés",
"PV du commissaire de justice constatant l'affichage (PC / DP)",
"Attestation de non-retrait, non-recours et non-déféré",
"DAACT signée et tamponnée (PC / DP)",
"ANCC, avec visite de récolement le cas échéant (PC / DP)",
"Dossiers ERP : accessibilité, sécurité et demande de dérogation si nécessaire (AT)"
    ];
    processes.saisonniere.documents = mixedProcedureDocuments;
    processes.restructuration.documents = mixedProcedureDocuments;

    function standardNodeDetail(node, processKey, data) {
const id = node.id;
const intro = processPreambles[processKey] ? `<p>${processPreambles[processKey]}</p>` : '';
const documents = data.documents.map(documentName => `<li>${documentName}</li>`).join('');

if (id.includes('Dépôt') || id.includes('DÃ©pÃ´t')) {
    if (id.includes('PC / DP / AT')) return `${intro}<p><strong>Qualifier d'abord la procédure.</strong></p><ul><li>DP : de 0 à 49 m² de surface de plancher développée</li><li>PC : au-delà de 49 m² de surface de plancher développée</li><li>AT : en cas de modification d'un ERP</li></ul><p>Le dossier comprend le Cerfa correspondant et les pièces écrites et graphiques requises.</p>`;
    if (processKey === 'enseigne') return `${intro}<p><strong>Dépôt de la demande d'autorisation préalable.</strong> Utiliser le Cerfa n°16308*01.</p><ul><li>Plan de situation</li><li>Plan de masse coté</li><li>Représentation graphique de l'enseigne cotée en trois dimensions</li><li>Accord du propriétaire pour les nouvelles installations</li></ul>`;
    if (id.includes('AT')) return `${intro}<p><strong>Constitution et dépôt de l'autorisation de travaux.</strong> Le dossier est déposé avec le Cerfa n°13824*04.</p><ul><li>Plan de situation avec cheminements, raccordements et circuits piétons/véhicules</li><li>Plan en coupe</li><li>Notice descriptive et insertion photographique</li><li>Dossiers ERP : accessibilité, sécurité et, si besoin, demande de dérogation</li></ul>`;
    if (id.includes('PC') || processKey === 'creation' || processKey === 'transfert_agrandissement') return `${intro}<p><strong>Dépôt du permis de construire.</strong> Utiliser le Cerfa n°13409*17 avec un dossier complet.</p><ul><li>Plan de situation et plan de masse (réseaux, implantation, dessertes)</li><li>Plans des façades et toitures projetés</li><li>Volet paysager, notice des matériaux et insertion photographique</li><li>Photos de l'environnement proche et lointain</li><li>Dossiers accessibilité et sécurité si ERP</li></ul>`;
    return `${intro}<p><strong>Dépôt de la déclaration préalable.</strong> Utiliser le Cerfa n°16702*03 avec les plans et pièces justificatives correspondant au projet.</p><ul><li>Plan de situation</li><li>Plan de masse coté et représentation du projet</li><li>Plans de façade, insertion ou photographies lorsque nécessaire</li><li>Pièces complémentaires exigées par la collectivité</li></ul>`;
}
if (id.includes('Choix de procédure')) return `<p><strong>Choisir la procédure appropriée au projet.</strong></p><ul><li>Déclaration préalable entre 0 et 49 m² de surface de plancher développée</li><li>Permis de construire au-delà de 49 m²</li><li>Autorisation de travaux pour une modification d'un ERP</li></ul>`;
if (id.includes('Instruction')) {
    const delay = id.match(/\(([^)]+)\)/)?.[1] || 'délai applicable';
    return `<p><strong>Instruction administrative : ${delay}.</strong> L'administration examine la complétude du dossier, sa recevabilité et la conformité du projet aux règles applicables.</p><ul><li>Répondre sans délai aux demandes de pièces complémentaires</li><li>Conserver l'arrêté et les avis des services consultés</li><li>Vérifier les prescriptions jointes à l'autorisation</li></ul>`;
}
if (id.includes('Affichage')) return `<p><strong>Affichage de l'autorisation sur le terrain.</strong> Il doit être visible et maintenu pendant toute la durée du chantier.</p><ul><li>Faire constater l'affichage à trois reprises par un commissaire de justice (bonne pratique)</li><li>Conserver les procès-verbaux pour sécuriser la purge des recours</li><li>Archiver l'attestation de non-retrait, non-recours et non-déféré</li></ul>`;
if (id.includes('Commissaire de justice')) return `<p><strong>Contrôle de l'affichage.</strong> Le constat d'un commissaire de justice apporte la preuve de l'affichage continu de l'autorisation.</p><ul><li>Constat initial</li><li>Constat intermédiaire</li><li>Constat final ou de continuité</li></ul>`;
if (id.includes('Chantier') || id.includes('Début Travaux') || id.includes('DÃ©but Travaux')) return `<p><strong>Démarrage et suivi des travaux.</strong> Pour les PC et DP, déposer la DOC (Cerfa n°13407*11) lors de l'ouverture effective du chantier. Pour une AT, attendre l'expiration du délai de recours de trois mois avant le début des travaux.</p><p>Conserver les autorisations et respecter leurs prescriptions pendant toute l'exécution.</p>`;
if (id.includes('DAACT') || id.includes('Achèvement') || id.includes('AchÃ¨vement')) return `<p><strong>Achèvement des travaux.</strong> Déposer la DAACT (Cerfa n°13408*14), signée et tamponnée par l'administration.</p><ul><li>La DAACT couvre la totalité des travaux achevés</li><li>En cas de permis réalisé par tranches, déposer une DAACT à l'achèvement de chaque tranche</li><li>Joindre les justificatifs de conformité demandés</li></ul>`;
if (id.includes('Conformit')) return `<p><strong>Contrôle de conformité et ANCC.</strong> L'administration peut effectuer une visite de récolement, obligatoire pour certains ERP. En l'absence de contestation dans le délai réglementaire, l'ANCC peut être acquise tacitement.</p><p>En cas de non-conformité, régulariser les travaux ou déposer un permis / une déclaration modificative lorsque le PLU le permet.</p>`;
if (id.includes('Recours')) return `<p><strong>Purge des recours.</strong> Attendre l'expiration du délai de recours de trois mois avant de commencer les travaux autorisés par une AT.</p>`;
if (id.includes('PLU') || id.includes('Parking') || id.includes('Assainissement')) return `<p><strong>Vérification préalable du site.</strong> Contrôler la conformité au PLU, notamment si le projet modifie ou supprime des places de stationnement. Vérifier également la capacité et la conformité du système d'assainissement lorsque le projet le justifie.</p>`;
if (id.includes('RLP')) return `<p><strong>Conformité de l'enseigne.</strong> La demande doit respecter le règlement local de publicité (RLP) et les dispositions nationales. Vérifier l'implantation, les dimensions, l'éclairage et la représentation graphique de l'enseigne.</p>`;
if (id.includes('ICPE')) return `<p><strong>Pièces environnementales complémentaires.</strong></p><ul><li>Déclaration ICPE ou dossier complet applicable</li><li>Système performant d'évacuation des eaux usées</li><li>Contrat d'entretien pour le traitement des boues et déchets</li><li>Séparateur à hydrocarbures et système de débourbage</li></ul>`;
if (id.includes('Date') || id.includes('Validit')) return `<p><strong>Cadre temporel de l'installation.</strong> Préciser et respecter les dates de l'installation. L'autorisation est délivrée pour cinq ans et n'entraîne pas de taxe d'urbanisme.</p>`;
if (id.includes('PCM') || id.includes('DPM')) return `<p><strong>Modification du projet.</strong> Avant la DAACT, déposer un permis de construire modificatif (PCM) ou une déclaration préalable modificative (DPM), Cerfa n°16700*03, lorsqu'une modification affecte l'autorisation initiale.</p><p>Cette régularisation évite l'écart entre le projet autorisé et le projet réalisé.</p>`;
if (id.includes('ERP')) return `<p><strong>Exigences ERP.</strong> Prendre en compte les exigences de sécurité incendie et d'accessibilité. Les dossiers dédiés doivent être joints et une visite de récolement peut être requise.</p>`;
if (id.includes('Sanction')) return `<p><strong>Travaux sans autorisation ou non conformes.</strong> Les sanctions peuvent aller jusqu'à 300 000 € d'amende, à l'arrêt des travaux, à la mise en conformité ou à la démolition. Une peine d'emprisonnement est possible en cas de récidive.</p>`;
return `<p><strong>${node.type}.</strong> Cet élément est à traiter dans le respect de l'autorisation et des prescriptions attachées au dossier.</p><ul>${documents}</ul>`;
    }

    Object.entries(processes).forEach(([processKey, data]) => {
data.detailMap = data.detailMap || {};
data.nodes.forEach(node => {
    const existingDetail = data.detailMap[node.id]?.html || '';
    // Pour le noeud "Constitution Dossier", on ne veut que le détail spécifique.
    const standardDetail = (processKey === 'agrandissement') 
        ? '' 
        : standardNodeDetail(node, processKey, data);
    data.detailMap[node.id] = { html: `${standardDetail}${existingDetail}` };
});
    });


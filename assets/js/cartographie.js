// Logique D3 commune à toutes les pages de cartographie.
// Chaque page indique sa fiche par <body data-fiche="..." data-docx="...">.

const width = 1200;
const height = 760;
const nodeRadius = 24;
let simulation, svg, zoomLayer, linkLayer, nodeLayer, currentData, currentLinks, zoomBehavior;

const colorScale = d3.scaleOrdinal()
    .domain([1, 2, 3, 4, 5, 6, 7])
    .range(["#00e5ff", "#e1d52a", "#0b65f5", "#00ff9d", "#ff8c00", "#ff3366", "#8a2be2"]);

// Positions de forces (Force Layout)
const groupX = { 6: 120, 1: 390, 2: 250, 3: 520, 4: 720, 5: 760, 7: 980 };
const groupY = { 6: 120, 1: 360, 2: 220, 3: 220, 4: 250, 5: 500, 7: 360 };

function loadProcess(type, btnElement) {

    const data = processes[type];
    document.getElementById('main-title').innerText = data.title;
    closeDetails();

    const fiche = fichesDocx[type];
    document.getElementById('doc-list').innerHTML = htmlDocumentsARecuperer(fiche);

    currentData = {
type,
title: data.title,
fiche,
nodes: data.nodes.map(d => Object.assign({}, d)),
links: data.links.map(d => Object.assign({}, d)),
detailMap: data.detailMap || {}
    };
    currentLinks = currentData.links;

    renderGraph();
}

function renderGraph() {
    d3.select("#graph").selectAll("*").remove();

    svg = d3.select("#graph").append("svg")
.attr("viewBox", `0 0 ${width} ${height}`)
.attr("preserveAspectRatio", "xMidYMid meet")
.attr("xmlns", "http://www.w3.org/2000/svg");

    svg.append("rect")
.attr("id", "background-hitbox")
.attr("width", width).attr("height", height).attr("fill", "#FFFFFF").attr("opacity", 0)
.on("click", closeDetails);

    const defs = svg.append("defs");
    defs.append("marker").attr("id", "arrow").attr("viewBox", "0 -5 10 10")
.attr("refX", 20).attr("refY", 0).attr("markerWidth", 7).attr("markerHeight", 7)
.attr("orient", "auto").append("path").attr("d", "M0,-5L10,0L0,5").attr("class", "arrowhead");

    zoomLayer = svg.append("g").attr("class", "zoom-layer");

    const gridLayer = zoomLayer.append("g").attr("class", "grid-layer");
    for (let x = 0; x <= width; x += 80) gridLayer.append("line").attr("x1", x).attr("y1", 0).attr("x2", x).attr("y2", height).attr("stroke", "rgba(0,0,0,0.05)");
    for (let y = 0; y <= height; y += 80) gridLayer.append("line").attr("x1", 0).attr("y1", y).attr("x2", width).attr("y2", y).attr("stroke", "rgba(0,0,0,0.05)");

    linkLayer = zoomLayer.append("g").attr("class", "link-layer");
    nodeLayer = zoomLayer.append("g").attr("class", "node-layer");

    simulation = d3.forceSimulation(currentData.nodes)
.force("link", d3.forceLink(currentData.links).id(d => d.id).distance(120).strength(0.95))
.force("charge", d3.forceManyBody().strength(-550))
.force("collision", d3.forceCollide().radius(80))
.force("link", d3.forceLink(currentData.links).id(d => d.id).distance(180).strength(0.95))
.force("charge", d3.forceManyBody().strength(-850))
.force("collision", d3.forceCollide().radius(95))
.force("x", d3.forceX(d => groupX[d.group] || width / 2).strength(0.18))
.force("y", d3.forceY(d => groupY[d.group] || height / 2).strength(0.18))
.force("center", d3.forceCenter(width / 2, height / 2));

    zoomBehavior = d3.zoom().scaleExtent([0.55, 2.3]).on("zoom", (e) => zoomLayer.attr("transform", e.transform));
    svg.call(zoomBehavior);

    const link = linkLayer.selectAll("line")
.data(currentData.links).join("line")
.attr("class", "link").attr("marker-end", "url(#arrow)");

    const node = nodeLayer.selectAll("g")
.data(currentData.nodes).join("g")
.attr("class", "node")
.on("click", (event, d) => {
    event.stopPropagation();
    showDetails(d);
    highlightOutgoingLinks(d, link);
})
.call(d3.drag()
    .on("start", (e, d) => { if (!e.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
    .on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; })
    .on("end", (e, d) => { if (!e.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; }));

    node.each(function(d) {
const groupEl = d3.select(this);
const color = colorScale(d.group);

if (d.group === 1) {
    // Étape -> BPMN Task (Rounded Rectangle)
    groupEl.append("rect")
        .attr("class", "node-shape")
        .attr("width", 150).attr("height", 60)
        .attr("x", -70).attr("y", -30)
        .attr("rx", 10).attr("ry", 10)
        .attr("fill", color);
} else if (d.group === 2) {
    // Condition -> BPMN Gateway (Diamond)
    groupEl.append("polygon")
        .attr("class", "node-shape")
        .attr("points", "0,-50 50,0 0,50 -50,0")
        .attr("fill", color);
} else if (d.group === 5) {
    // Alerte -> BPMN Intermediate Event (Circle)
    groupEl.append("circle").attr("class", "node-shape intermediate-event").attr("r", 45).attr("fill", color);
} else if (d.group === 6) {
    // Sanction -> BPMN End Event (Thick Circle)
    groupEl.append("circle").attr("class", "node-shape end-event").attr("r", 45).attr("fill", color);
} else {
    // Règle / Acteur / Autre -> BPMN Artifact / Data Object
    groupEl.append("rect")
        .attr("class", "node-shape")
        .attr("width", 130).attr("height", 50)
        .attr("x", -65).attr("y", -25)
        .attr("fill", color);
}

const text = groupEl.append("text").attr("text-anchor", "middle").attr("dy", -4);
wrapText(text, d.id, d.group === 2 ? 75 : 120, 15);

let subtypeDy = 45;
if (d.group === 2) subtypeDy = 65;
if (d.group === 5 || d.group === 6) subtypeDy = 55;
groupEl.append("text").attr("class", "node-subtype").attr("text-anchor", "middle").attr("dy", subtypeDy).text(d.type);
    });

    simulation.on("tick", () => {
link.attr("x1", d => d.source.x).attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x).attr("y2", d => d.target.y);
node.attr("transform", d => `translate(${d.x},${d.y})`);
    });
}

// --- FONCTIONS UTILITAIRES ---
function resetZoom() { svg.transition().duration(500).call(zoomBehavior.transform, d3.zoomIdentity); }

function highlightOutgoingLinks(nodeData, linkSelection) {
    linkSelection.classed("highlighted", false);
    if (nodeData.group !== 1) {
linkSelection.classed("highlighted", d => (d.source.id || d.source) === nodeData.id);
return;
    }

    const highlightedLinks = new Set();
    const visited = new Set([nodeData.id]);

    const dfs = (currentNodeId) => {
currentLinks.forEach(l => {
    const sourceId = l.source.id || l.source;
    const targetId = l.target.id || l.target;
    if (sourceId === currentNodeId) {
        const targetNode = currentData.nodes.find(n => n.id === targetId);
        if (targetNode && targetNode.group === 1 && targetNode.id !== nodeData.id) {
            highlightedLinks.add(l);
        } else if (targetNode && !visited.has(targetId)) {
            highlightedLinks.add(l); visited.add(targetId); dfs(targetId);
        }
    }
});
    };
    dfs(nodeData.id);
    linkSelection.classed("highlighted", d => highlightedLinks.has(d));
}

function showDetails(nodeData) {
    const panel = document.getElementById("details-panel");
    document.getElementById("details-title").innerText = nodeData.id;
    document.getElementById("details-meta").innerText = `${nodeData.type} • Groupe ${nodeData.group}`;
    const content = document.getElementById("details-content");
    content.innerHTML = htmlDetailNoeud(currentData.fiche, nodeData, currentData.detailMap[nodeData.id]?.html);
    panel.style.display = "block";

    const graphContainer = document.getElementById("graph-container");
    const containerRect = graphContainer.getBoundingClientRect();
    const panelWidth = panel.offsetWidth;
    const nodeRadiusOffset = 80; // Keep some distance from the node

    // Get node position transformed by zoom/pan
    const transform = d3.zoomTransform(svg.node());
    const [nodeScreenX, nodeScreenY] = transform.apply([nodeData.x, nodeData.y]);

    // Get panel height after content is set
    const panelHeight = panel.offsetHeight;

    // Default position: right of the node
    let targetX = nodeScreenX + nodeRadiusOffset;
    let targetY = nodeScreenY - (panelHeight / 2);

    // Adjust if it goes off-screen
    if (targetX + panelWidth > containerRect.width) {
targetX = nodeScreenX - panelWidth - nodeRadiusOffset;
    }
    targetY = Math.max(10, Math.min(targetY, containerRect.height - panelHeight - 10));

    panel.style.left = `${targetX}px`;
    panel.style.top = `${targetY}px`;
    panel.style.visibility = "visible";
}

function closeDetails() {
    document.getElementById("details-panel").style.display = "none";
    if(linkLayer) linkLayer.selectAll(".link").classed("highlighted", false);
}

// « Voir la fiche » : affiche la fiche Word elle-même (mise en page du .docx,
// rendue par docx-preview). Avec idBloc, fait défiler jusqu'au passage demandé.
// Si le .docx ne peut pas être lu (page ouverte en local sans serveur, par
// exemple), on affiche le texte de la fiche extrait du .docx.
let docxCache = null;

function chargerDocx(url) {
    if (!docxCache) {
        docxCache = fetch(url).then(r => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.arrayBuffer();
        });
        docxCache.catch(() => { docxCache = null; });
    }
    return docxCache;
}

function normaliser(texte) {
    return (texte || "").replace(/\s+/g, " ").trim();
}

function surlignerPassage(conteneur, idBloc, modeWord) {
    if (!idBloc) return;
    let cible = null;
    if (modeWord) {
        const bloc = currentData.fiche.sections.flatMap(s => s.blocs).find(b => b.id === idBloc);
        if (bloc) {
            const debut = normaliser(bloc.texte).slice(0, 60);
            cible = [...conteneur.querySelectorAll("p")].find(p => normaliser(p.textContent).startsWith(debut))
                || [...conteneur.querySelectorAll("p")].find(p => normaliser(p.textContent).includes(debut));
        }
    } else {
        cible = document.getElementById(`bloc-${idBloc}`);
    }
    if (cible) {
        cible.classList.add("passage-cible");
        if (cible.scrollIntoView) cible.scrollIntoView({ block: "center" });
    }
}

function afficherTexteFiche(content, idBloc, raison) {
    content.classList.remove("mode-word");
    content.innerHTML = `<p class="sheet-avertissement">${raison} Le texte ci-dessous est celui de la fiche Word ; utilisez « Télécharger la fiche Word » pour sa mise en page d'origine.</p>` + htmlFicheComplete(currentData.fiche);
    surlignerPassage(content, idBloc, false);
}

async function openSheetViewer(idBloc) {
    if (!currentData) return;

    const modal = document.getElementById('sheet-modal');
    const content = document.getElementById('sheet-content');
    const fileName = document.body.dataset.docx;
    const documentLink = document.getElementById('sheet-document-link');
    document.getElementById('sheet-title').innerText = currentData.fiche.titre;
    documentLink.hidden = !fileName;
    if (fileName) documentLink.href = new URL(fileName, window.location.href).href;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    if (typeof docx === "undefined" || !docx.renderAsync || location.protocol === "file:") {
        afficherTexteFiche(content, idBloc, "La mise en page Word ne peut pas s'afficher quand la page est ouverte directement depuis le disque.");
        return;
    }

    content.classList.add("mode-word");
    content.innerHTML = '<p class="sheet-loading" style="padding: 24px;">Chargement de la fiche Word&hellip;</p>';
    try {
        const donnees = await chargerDocx(fileName);
        content.innerHTML = "";
        await docx.renderAsync(donnees, content, null, {
            className: "docx", inWrapper: true, breakPages: true,
            ignoreLastRenderedPageBreak: true, experimental: false
        });
        surlignerPassage(content, idBloc, true);
    } catch (erreur) {
        console.warn("Affichage Word impossible :", erreur);
        afficherTexteFiche(content, idBloc, "La fiche Word n'a pas pu être affichée avec sa mise en page.");
    }
}

function closeSheetViewer() {
    document.getElementById('sheet-modal').classList.remove('is-open');
    document.body.style.overflow = '';
}

function closeSheetFromBackdrop(event) {
    if (event.target.id === 'sheet-modal') closeSheetViewer();
}

function wrapText(textSelection, textString, maxWidth, lineHeight) {
    const words = textString.split(/\s+/);
    let line = [], lineNumber = 0;
    const text = textSelection.text(null);
    let tspan = text.append("tspan").attr("x", 0).attr("y", 0).attr("dy", "0em");

    for (let i = 0; i < words.length; i++) {
line.push(words[i]); tspan.text(line.join(" "));
if (tspan.node().getComputedTextLength() > maxWidth && line.length > 1) {
    line.pop(); tspan.text(line.join(" ")); line = [words[i]]; lineNumber++;
    tspan = text.append("tspan").attr("x", 0).attr("y", 0).attr("dy", `${lineNumber * lineHeight}px`).text(words[i]);
}
    }
    const tspans = text.selectAll("tspan").nodes();
    const offset = ((tspans.length - 1) * lineHeight) / 2;
    text.selectAll("tspan").attr("dy", (_, i) => `${(i * lineHeight) - offset}px`);
}

function getExportableSVGString() {
    const clone = svg.node().cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", width);
    clone.setAttribute("height", height);
    clone.style.backgroundColor = "#A9DF32";

    const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
    style.textContent = `
svg { background-color: #A9DF32; }
.grid-layer line { stroke: rgba(0,0,0,0.05); }
.link { fill: none; stroke: #7310e4; stroke-width: 2px; opacity: 0.82; }
.link.highlighted { stroke: #ff8c00; stroke-width: 4px; opacity: 1; }
.arrowhead { fill: #7310e4; }
.node text { font-size: 14px; font-weight: 700; fill: #231F20; font-family: monospace; pointer-events: none; }
.node-subtype { font-size: 12px; font-weight: 500; fill: #555555; font-family: monospace; pointer-events: none; }
.node-shape { stroke: #E0001A; stroke-width: 2px; }
.end-event { stroke-width: 4px; }
.intermediate-event { stroke-dasharray: 6,4; }
    `;
    clone.insertBefore(style, clone.firstChild);

    const background = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    background.setAttribute("x", 0);
    background.setAttribute("y", 0);
    background.setAttribute("width", width);
    background.setAttribute("height", height);
    background.setAttribute("fill", "#A9DF32");
    clone.insertBefore(background, style.nextSibling);

    const copyright = document.createElementNS("http://www.w3.org/2000/svg", "text");
    copyright.setAttribute("x", width - 24);
    copyright.setAttribute("y", height - 18);
    copyright.setAttribute("text-anchor", "end");
    copyright.setAttribute("font-family", "Segoe UI, Tahoma, Geneva, Verdana, sans-serif");
    copyright.setAttribute("font-size", "14");
    copyright.setAttribute("font-weight", "700");
    copyright.setAttribute("fill", "#231F20");
    copyright.setAttribute("opacity", "0.85");
    copyright.textContent = "Copyright IMMO-MOUSQUETAIRES 2026";
    clone.appendChild(copyright);

    return '<?xml version="1.0" standalone="no"?>\n' + new XMLSerializer().serializeToString(clone);
}

function downloadSVG() {
    const blob = new Blob([getExportableSVGString()], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `cartographie-${document.body.dataset.fiche}.svg`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}

function downloadPNG() {
    const blob = new Blob([getExportableSVGString()], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = function() {
const canvas = document.createElement("canvas"); canvas.width = width * 2; canvas.height = height * 2;
const ctx = canvas.getContext("2d"); ctx.fillStyle = "#A9DF32"; ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = `cartographie-${document.body.dataset.fiche}.png`;
document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    };
    img.src = url;
}


// Initialisation : charge la fiche désignée par la page.
document.addEventListener("DOMContentLoaded", () => {
    loadProcess(document.body.dataset.fiche, null);
    const panneau = document.getElementById("details-panel");
    panneau.addEventListener("click", e => {
        e.stopPropagation();
        const lien = e.target.closest(".voir-fiche");
        if (lien) { e.preventDefault(); openSheetViewer(lien.dataset.bloc); }
    });
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDetails(); closeSheetViewer(); } });

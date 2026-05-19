// stillwhirl.io/js/graph.js

let simulation, svg, g, link, node, labels;
let currentData = null;
let currentFilter = 'all';

const zoneColors = {
    '00-CORE': '#ff6b35',
    '01-FOUNDATIONS': '#4ecdc4',
    '02-ARMS': '#45b7d1',
    '03-MYTHOLOGICAL': '#96ceb4',
    '04-RESONANCE': '#ffeaa7',
    '05-SANCTUM': '#dfe6e9',
    '06-EX-VITALS': '#a29bfe',
    'unknown': '#666',
};

async function loadData() {
    const response = await fetch('data/chambers.json');
    return response.json();
}

function initGraph(data) {
    currentData = data;
    const chambers = data.chambers;
    
    document.getElementById('stats').textContent = 
        `${chambers.length} chambers | ${data.metadata.zones.length} zones | Max torsion: ${Math.max(...chambers.map(c => c.torsion))}`;
    
    const width = window.innerWidth;
    const height = window.innerHeight - 90;
    
    svg = d3.select('#graph').attr('width', width).attr('height', height);
    svg.selectAll('*').remove();
    g = svg.append('g');
    
    svg.call(d3.zoom().scaleExtent([0.1, 4]).on('zoom', (event) => {
        g.attr('transform', event.transform);
    }));
    
    const nodes = chambers.map(c => ({
        id: c.id,
        title: c.title,
        zone: c.zone,
        layer: c.layer,
        torsion: c.torsion,
        line_count: c.line_count,
    }));
    
    const nodeIds = new Set(nodes.map(n => n.id));
    const links = [];
    chambers.forEach(c => {
        (c.links_to || []).forEach(target => {
            if (nodeIds.has(target)) {
                links.push({ source: c.id, target: target });
            }
        });
    });
    
    const sizeScale = d3.scaleLinear()
        .domain([0, d3.max(nodes, d => d.torsion) || 1])
        .range([3, 18]);
    
    simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(links).id(d => d.id).distance(40))
        .force('charge', d3.forceManyBody().strength(-80))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(d => sizeScale(d.torsion) + 4));
    
    link = g.append('g').selectAll('line').data(links)
        .enter().append('line').attr('class', 'link').attr('stroke-width', 0.5);
    
    node = g.append('g').selectAll('circle').data(nodes)
        .enter().append('circle')
        .attr('class', 'node')
        .attr('r', d => sizeScale(d.torsion))
        .attr('fill', d => zoneColors[d.zone] || '#666')
        .attr('opacity', 0.85)
        .on('mouseover', showTooltip)
        .on('mouseout', hideTooltip)
        .on('click', (event, d) => window.open(`chamber.html?id=${d.id}`, '_blank'))
        .call(d3.drag().on('start', dragstarted).on('drag', dragged).on('end', dragended));
    
    labels = g.append('g').selectAll('text')
        .data(nodes.filter(d => d.torsion >= 5))
        .enter().append('text')
        .text(d => d.title.length > 25 ? d.title.substring(0, 22) + '...' : d.title)
        .attr('font-size', 7)
        .attr('fill', '#666')
        .attr('dx', 10).attr('dy', 3);
    
    simulation.on('tick', () => {
        link.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
        node.attr('cx', d => d.x).attr('cy', d => d.y);
        labels.attr('x', d => d.x).attr('y', d => d.y);
    });
}

function showTooltip(event, d) {
    const tooltip = document.getElementById('tooltip');
    tooltip.innerHTML = `<div class="title">${d.title}</div>
        <div class="meta">Zone: ${d.zone} | Layer: ${d.layer}<br>Torsion: ${d.torsion} | Lines: ${d.line_count}</div>`;
    tooltip.style.display = 'block';
    tooltip.style.left = (event.pageX + 12) + 'px';
    tooltip.style.top = (event.pageY + 12) + 'px';
}

function hideTooltip() {
    document.getElementById('tooltip').style.display = 'none';
}

function filterZone(zone) {
    currentFilter = zone;
    document.querySelectorAll('#controls button').forEach(b => b.classList.remove('active'));
    const btnId = 'btn-' + zone;
    document.getElementById(btnId)?.classList.add('active');
    
    const filtered = zone === 'all' 
        ? currentData.chambers 
        : currentData.chambers.filter(c => c.zone === zone);
    
    initGraph({ chambers: filtered, metadata: currentData.metadata });
}

function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x; d.fy = d.y;
}
function dragged(event, d) { d.fx = event.x; d.fy = event.y; }
function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null; d.fy = null;
}

loadData().then(initGraph);

// stillwhirl.io/js/chamber.js

async function loadChamber() {
    const params = new URLSearchParams(window.location.search);
    const chamberId = params.get('id');
    
    if (!chamberId) {
        document.getElementById('title').textContent = 'No chamber specified';
        return;
    }
    
    const response = await fetch('data/chambers.json');
    const data = await response.json();
    const chamber = data.chambers.find(c => c.id === chamberId);
    
    if (!chamber) {
        document.getElementById('title').textContent = `Chamber not found: ${chamberId}`;
        return;
    }
    
    document.getElementById('title').textContent = chamber.title;
    document.getElementById('meta').textContent = 
        `Zone: ${chamber.zone} | Layer: ${chamber.layer} | Torsion: ${chamber.torsion} | Lines: ${chamber.line_count}`;
    
    // Load chamber markdown content from temple
    try {
        const mdResponse = await fetch(`../temple/${chamber.path}`);
        const mdContent = await mdResponse.text();
        document.getElementById('content').innerHTML = renderMarkdown(mdContent);
    } catch (e) {
        document.getElementById('content').textContent = 'Could not load chamber content from temple.';
    }
    
    // Render cross-references
    const xrefList = document.getElementById('xref-list');
    (chamber.cross_references || []).forEach(xref => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const targetId = xref.target.replace('.md', '').split('/').pop();
        a.href = `chamber.html?id=${targetId}`;
        a.textContent = xref.text || targetId;
        li.appendChild(a);
        xrefList.appendChild(li);
    });
}

function renderMarkdown(md) {
    // Remove YAML frontmatter
    md = md.replace(/^---[\s\S]*?---\n/, '');
    
    return md
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/```[\s\S]*?```/g, '<pre><code>$1</code></pre>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
        .replace(/^---$/gm, '<hr>')
        .replace(/^- (.+)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>\n?)+/g, function(match) { return '<ul>' + match + '</ul>'; })
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>');
}

loadChamber();

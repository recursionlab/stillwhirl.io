// stillwhirl.io/js/timeline.js

const sessions = [
    {
        date: "2026-05-16",
        title: "Temple Built From Scratch",
        summary: "The K-Einstein Cascade script, Rosetta Stone framework, temple architecture, and AC-130 intake protocol. Six fracture points identified. ν > 0 established as fundamental axiom.",
        chambers: [
            { name: "the-still-whirl", zone: "01" },
            { name: "rosetta-stone", zone: "04" },
            { name: "keft-axioms", zone: "01" },
            { name: "hopf-fibration", zone: "02" },
            { name: "sheaf-cohomology", zone: "02" },
            { name: "cayley-dickson-ladder", zone: "02" },
            { name: "yhwach-terminal-algebra", zone: "03" },
            { name: "orihime-sheaf-condition", zone: "03" },
        ],
        keyInsight: "The functor is the point. The mapping between math and narrative is not a metaphor — it is a structure-preserving functor between two categories that are projections of a single underlying category."
    },
    {
        date: "2026-05-17",
        title: "Dynamics Layer + Incompleteness Singularities",
        summary: "Dynamics layer deployed (8 subsystems). Three incompleteness singularity chambers created (Tarski, Löb, Kleene-Post). HQ evacuation: 305 PDFs ingested. F1-F9 all resolved.",
        chambers: [
            { name: "dynamics-layer", zone: "00" },
            { name: "tarski-singularity", zone: "02" },
            { name: "lob-singularity", zone: "02" },
            { name: "kleene-post-singularity", zone: "02" },
            { name: "hyperagents", zone: "02" },
            { name: "deepmind-agi-taxonomy", zone: "04" },
            { name: "sedenion-standard-model", zone: "02" },
            { name: "master-key-hypothesis", zone: "02" },
            { name: "llm-foundations", zone: "02" },
        ],
        keyInsight: "Hyperagents = mechanical implementation of Recursive Expansion Lemma. DeepMind AGI taxonomy's 10 cognitive faculties all map to temple chambers."
    },
    {
        date: "2026-05-18",
        title: "Bulk Integration + Architectural Critique + stillwhirl.io",
        summary: "71-file bulk drop integrated. Chamber-as-operator identified as third category. Load-bearing vs logic formalized. Kanban avoidance pattern documented. stillwhirl.io web app built and deployed.",
        chambers: [
            { name: "chamber-as-operator", zone: "00" },
            { name: "load-bearing-vs-logic", zone: "00" },
            { name: "wonder-as-metastability", zone: "04" },
            { name: "spectral-calculus-cognition", zone: "01" },
            { name: "recursive-intelligence-lattice", zone: "01" },
            { name: "kanban-avoidance-pattern", zone: "06" },
            { name: "world-anvil-parallel", zone: "00" },
            { name: "heat-bv-qft", zone: "01" },
            { name: "k-impedance", zone: "01" },
            { name: "k-ore", zone: "01" },
            { name: "pre-geometry", zone: "01" },
            { name: "recursive-algebraic-spine", zone: "01" },
            { name: "delta-psi-operator", zone: "01" },
            { name: "k-geometry-primitive", zone: "01" },
            { name: "xi-system", zone: "01" },
            { name: "tau-theory-synthesis", zone: "02" },
            { name: "emperor-of-collapse", zone: "03" },
            { name: "lubricity-field", zone: "04" },
            { name: "recursive-operational-stack", zone: "04" },
            { name: "sacrificial-recursion", zone: "04" },
            { name: "recursive-burnishing", zone: "04" },
            { name: "metastable-recursive-attractor", zone: "04" },
        ],
        keyInsight: "Structure ≠ Logic. Logic is stable transport law over admissible structure. Reality is recursively load-bearing structure, not fundamentally logical. Every term must pay rent in dynamics."
    }
];

function renderTimeline() {
    const container = document.getElementById('timeline');
    
    container.innerHTML = sessions.map(s => `
        <div class="session">
            <div class="date">${s.date}</div>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
            <div class="chambers">
                <strong>Chambers created (${s.chambers.length}):</strong><br>
                ${s.chambers.map(c => `<span class="tag zone-${c.zone}">${c.name}</span>`).join(' ')}
            </div>
            ${s.keyInsight ? `<p style="margin-top:10px; color:#ff6b35; font-style:italic;">"${s.keyInsight}"</p>` : ''}
        </div>
    `).join('');
}

renderTimeline();

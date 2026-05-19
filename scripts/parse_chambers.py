#!/usr/bin/env python3
"""Parse temple chambers into a JSON graph for the web app."""

import os
import re
import json
from pathlib import Path

TEMPLE_DIR = Path("/home/recursionlab/workspace/temple")
OUTPUT_FILE = Path("/home/recursionlab/workspace/stillwhirl.io/data/chambers.json")

def parse_chamber(filepath):
    """Parse a single chamber markdown file."""
    content = filepath.read_text()
    
    # Extract zone from path (e.g., 01-FOUNDATIONS)
    relative = filepath.relative_to(TEMPLE_DIR)
    zone = relative.parts[0] if len(relative.parts) > 1 else "unknown"
    
    # Extract title from first # heading
    title_match = re.search(r'^#\s+(.+)$', content, re.MULTILINE)
    title = title_match.group(1) if title_match else filepath.stem
    
    # Extract cross-references (multiple formats)
    xrefs = []
    in_xref_section = False
    for line in content.split('\n'):
        if 'Cross-Reference' in line:
            in_xref_section = True
            continue
        if in_xref_section:
            if line.startswith('## ') or (line.startswith('---') and in_xref_section):
                break
            # Format 1: markdown links [text](path.md)
            links = re.findall(r'\[([^\]]+)\]\(([^)]+)\)', line)
            for text, url in links:
                if url.endswith('.md'):
                    xrefs.append({"text": text, "target": url})
            # Format 2: inline code references `path/file.md`
            if not links:
                code_refs = re.findall(r'`([^`]+\.md)`', line)
                for ref in code_refs:
                    name = ref.replace('.md', '').split('/')[-1]
                    xrefs.append({"text": name, "target": ref})
    
    # Extract layer
    layer_match = re.search(r'\*\*Layer:\*\*\s*(.+)', content)
    layer = layer_match.group(1).strip() if layer_match else "unknown"
    
    # Extract source
    source_match = re.search(r'\*\*Source:\*\*\s*(.+)', content)
    source = source_match.group(1).strip() if source_match else "unknown"
    
    line_count = len(content.split('\n'))
    
    return {
        "id": filepath.stem,
        "title": title,
        "zone": zone,
        "layer": layer,
        "source": source,
        "path": str(relative),
        "line_count": line_count,
        "cross_references": xrefs,
    }

def build_graph():
    """Build the full chamber graph."""
    chambers = []
    skip_files = {"README.md", "chamber-states.md", "dynamics-layer.md", "session-handoff-protocol.md"}
    
    for md_file in TEMPLE_DIR.rglob("*.md"):
        if md_file.name in skip_files:
            continue
        try:
            chamber = parse_chamber(md_file)
            chambers.append(chamber)
        except Exception as e:
            print(f"Error parsing {md_file}: {e}")
    
    # Build adjacency
    chamber_ids = {c["id"] for c in chambers}
    for chamber in chambers:
        chamber["links_to"] = [
            x["target"].replace(".md", "").split("/")[-1]
            for x in chamber["cross_references"]
            if x["target"].replace(".md", "").split("/")[-1] in chamber_ids
        ]
        chamber["links_from"] = []
    
    for chamber in chambers:
        for target_id in chamber["links_to"]:
            for other in chambers:
                if other["id"] == target_id:
                    other["links_from"].append(chamber["id"])
    
    for chamber in chambers:
        chamber["torsion"] = len(chamber["links_to"]) + len(chamber["links_from"])
    
    return {
        "chambers": chambers,
        "metadata": {
            "total_chambers": len(chambers),
            "zones": sorted(list(set(c["zone"] for c in chambers))),
            "layers": sorted(list(set(c["layer"] for c in chambers))),
        }
    }

if __name__ == "__main__":
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    graph = build_graph()
    OUTPUT_FILE.write_text(json.dumps(graph, indent=2))
    print(f"Parsed {graph['metadata']['total_chambers']} chambers → {OUTPUT_FILE}")
    print(f"Zones: {graph['metadata']['zones']}")
    max_torsion = max(c["torsion"] for c in graph["chambers"])
    print(f"Max torsion: {max_torsion}")

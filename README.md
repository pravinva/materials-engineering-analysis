# Materials Engineering Analysis (Australia and world)

An interactive, static site on materials engineering: where Australia's materials sites are, the application sectors that use materials (semiconductors, space, automotive, high-tech, chemical, heavy engineering and marine), material families, company deep dives, global hubs, and careers with projects and free platforms.

Plain HTML, CSS and vanilla JavaScript. Leaflet for maps, Chart.js for charts, and inline SVG for exploded diagrams. No build step.

## Pages

| Page | What it covers |
|---|---|
| `index.html` | Map of 22 Australian materials sites, filtered by sector and state |
| `applications.html` | Six application sectors with materials, properties, failure modes, exploded product stacks, and Australia vs world |
| `materials.html` | Material families compared on density and a property profile, plus a materials-against-applications matrix |
| `companies.html` | Company deep dives: materials, technology, Australian footprint, inputs and global presence |
| `world.html` | Global materials hubs and schematic material flows from Australia |
| `careers.html` | Roles and demand, UOW pathway, free and student platforms, projects to build from home, where to apply |
| `sources.html` | Sources and method notes |

## Data

All data lives in `assets/js/data-materials.js`. Figures are approximate and for orientation. Demand ratings and property scores are qualitative analyst judgements, not published statistics. Verify before quoting.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Deployed on Vercel as a static site (`vercel.json` sets clean URLs).

// Page renderers for the materials engineering app. Each block runs only if its container exists on the page.

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function hexToRgb(h) {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function shade(hex, pct) {
  const [r, g, b] = hexToRgb(hex);
  const f = (c) => Math.max(0, Math.min(255, Math.round(pct >= 0 ? c + (255 - c) * pct / 100 : c * (1 + pct / 100))));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
function isLight(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

// Exploded stack: layers are drawn as 3D slabs pulled apart vertically, with a description to the right.
function explodedStack(layers) {
  const W = 800, lh = 50, gap = 26, dx = 44, dy = 16, x0 = 40, w = 330;
  const H = layers.length * (lh + gap) + 24;
  let g = "";
  layers.forEach(([name, sub, col], i) => {
    const y = 12 + i * (lh + gap);
    const txt = isLight(col) ? "#1b2a20" : "#fff";
    if (i < layers.length - 1) {
      g += `<line x1="${x0 + w / 2}" y1="${y + lh}" x2="${x0 + w / 2}" y2="${y + lh + gap}" stroke="#94a3b8" stroke-dasharray="3 4"/>`;
    }
    g += `<polygon points="${x0 + w},${y} ${x0 + w + dx},${y - dy} ${x0 + w + dx},${y + lh - dy} ${x0 + w},${y + lh}" fill="${shade(col, -22)}"/>`;
    g += `<polygon points="${x0},${y} ${x0 + dx},${y - dy} ${x0 + w + dx},${y - dy} ${x0 + w},${y}" fill="${shade(col, 20)}"/>`;
    g += `<rect x="${x0}" y="${y}" width="${w}" height="${lh}" rx="6" fill="${col}"/>`;
    g += `<text x="${x0 + 14}" y="${y + lh / 2 + 5}" fill="${txt}" font-weight="700" font-size="14" font-family="Inter, sans-serif">${i + 1}. ${esc(name)}</text>`;
    const ly = y + lh / 2 - dy / 2;
    g += `<line x1="${x0 + w + dx}" y1="${ly}" x2="${x0 + w + dx + 22}" y2="${ly}" stroke="#f5b700" stroke-width="1.6"/>`;
    g += `<circle cx="${x0 + w + dx + 22}" cy="${ly}" r="3.2" fill="#f5b700"/>`;
    g += `<text x="${x0 + w + dx + 32}" y="${ly + 4}" fill="#1b2a20" font-size="12.5" font-family="Inter, sans-serif">${esc(sub)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Exploded view of layers" style="max-width:${W}px">${g}</svg>`;
}

// ---------- Index: site map ----------
function renderIndex() {
  if (!$("#map")) return;
  const state = { sectors: new Set(Object.keys(SECTORS).filter((k) => SITES.some((s) => s.sector === k))), q: "", st: "" };
  const kpis = [
    [SITES.length, "Mapped sites"],
    [new Set(SITES.map((s) => s.state)).size, "States and territories"],
    [Object.keys(SECTORS).length, "Sector groups"],
    [COMPANIES.length, "Company deep dives"],
    [MATERIALS.length, "Material families"],
  ];
  $("#kpis").innerHTML = kpis.map(([v, l]) => `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`).join("");

  const map = makeMap("map", { center: AU_CENTER, zoom: 4, minZoom: 3 });
  const layer = L.layerGroup().addTo(map);
  const detail = $("#detail");

  const showDetail = (s) => {
    const site = SITES.indexOf(s);
    detail.innerHTML = `<div class="eyebrow">Selected site</div>
      <h3>${esc(s.name)}</h3>
      <div style="margin:6px 0 10px">${sectorTag(s.sector)}</div>
      <div class="row"><div class="k">Owner</div><div>${esc(s.owner)}</div></div>
      <div class="row"><div class="k">State</div><div>${s.state}</div></div>
      <div class="row"><div class="k">What happens</div><div>${esc(s.note)}</div></div>
      <div class="note">Site ${site + 1} of ${SITES.length}. Check the owner's current disclosures before relying on the status.</div>`;
  };

  const draw = () => {
    layer.clearLayers();
    const shown = SITES.filter((s) => state.sectors.has(s.sector) && (!state.st || s.state === state.st) && (!state.q || (s.name + " " + s.owner + " " + s.note).toLowerCase().includes(state.q)));
    shown.forEach((s) => {
      L.circleMarker([s.lat, s.lng], { radius: 7, color: "#1b2a20", weight: 1.5, fillColor: SECTORS[s.sector].color, fillOpacity: 0.92 })
        .bindPopup(`<b>${esc(s.name)}</b><br>${SECTORS[s.sector].label}<br><span class="muted">${esc(s.owner)}</span>`)
        .bindTooltip(s.name)
        .on("click", () => showDetail(s))
        .addTo(layer);
    });
    $("#count").textContent = `${shown.length} of ${SITES.length} sites shown`;
    $("#list").innerHTML = shown.map((s) => `<div class="mine-item" data-i="${SITES.indexOf(s)}"><span class="dot" style="background:${SECTORS[s.sector].color}"></span><div><div class="n">${esc(s.name)}</div><div class="s">${s.state} · ${SECTORS[s.sector].label}</div></div></div>`).join("") || `<p class="muted">No sites match these filters.</p>`;
    $$("#list .mine-item").forEach((el) => el.addEventListener("click", () => {
      const s = SITES[+el.dataset.i];
      map.flyTo([s.lat, s.lng], 7, { duration: 0.6 });
      showDetail(s);
    }));
  };

  $("#sectorChips").innerHTML = Object.keys(SECTORS).filter((k) => SITES.some((s) => s.sector === k)).map((k) =>
    `<span class="chip" data-k="${k}"><span class="dot" style="background:${SECTORS[k].color}"></span>${SECTORS[k].label}</span>`).join("");
  $$("#sectorChips .chip").forEach((c) => c.addEventListener("click", () => {
    const k = c.dataset.k;
    if (state.sectors.has(k)) state.sectors.delete(k); else state.sectors.add(k);
    c.classList.toggle("off", !state.sectors.has(k));
    draw();
  }));
  $("#allOn").addEventListener("click", () => { $$("#sectorChips .chip").forEach((c) => { state.sectors.add(c.dataset.k); c.classList.remove("off"); }); draw(); });
  $("#allOff").addEventListener("click", () => { state.sectors.clear(); $$("#sectorChips .chip").forEach((c) => c.classList.add("off")); draw(); });

  $("#state").innerHTML = `<option value="">All states</option>` + [...new Set(SITES.map((s) => s.state))].sort().map((s) => `<option>${s}</option>`).join("");
  $("#state").addEventListener("change", (e) => { state.st = e.target.value; draw(); });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); draw(); });

  draw();
  const bySector = Object.keys(SECTORS).map((k) => SITES.filter((s) => s.sector === k).length);
  new Chart($("#cSector"), { type: "doughnut", data: { labels: Object.values(SECTORS).map((s) => s.label), datasets: [{ data: bySector, backgroundColor: Object.values(SECTORS).map((s) => s.color), borderColor: "#fff", borderWidth: 2 }] }, options: { plugins: { legend: { position: "right" } }, maintainAspectRatio: false } });
  const states = [...new Set(SITES.map((s) => s.state))];
  new Chart($("#cState"), { type: "bar", data: { labels: states, datasets: [{ label: "Sites", data: states.map((st) => SITES.filter((s) => s.state === st).length), backgroundColor: "#00843d" }] }, options: { plugins: { legend: { display: false } }, maintainAspectRatio: false, scales: { y: { ticks: { precision: 0 } } } } });
}

// ---------- Applications ----------
function renderApplications() {
  if (!$("#appGrid")) return;
  const show = (id) => {
    const a = APPLICATIONS.find((x) => x.id === id);
    $$("#appGrid .card").forEach((c) => c.classList.toggle("sel", c.dataset.id === id));
    $("#appDetail").innerHTML = `
      <div class="eyebrow" style="color:${a.tone}">${a.icon} ${a.name}</div>
      <p class="lead" style="max-width:none">${a.summary}</p>
      <div class="grid g2" style="margin-top:14px">
        <div><h3>Materials that matter</h3><ul class="check">${a.materials.map((m) => `<li>${m}</li>`).join("")}</ul></div>
        <div><h3>Properties engineers control</h3><ul class="check">${a.properties.map((p) => `<li>${p}</li>`).join("")}</ul>
          <h3 style="margin-top:14px">Failure modes to manage</h3><ul class="cross">${a.risks.map((r) => `<li>${r}</li>`).join("")}</ul></div>
      </div>
      <div class="section-title" style="margin-top:20px"><h3 style="margin:0">Inside one product: exploded layers</h3></div>
      <p class="muted" style="margin:4px 0 10px">Each layer is a different material chosen for a different job. Pull the layers apart to see the stack.</p>
      <div class="explode-frame" style="overflow:auto">${explodedStack(a.stack)}</div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card flat"><div class="meter-label">Australia</div><p style="margin:6px 0 0">${a.au}</p></div>
        <div class="card flat"><div class="meter-label">Worldwide</div><p style="margin:6px 0 0">${a.world}</p></div>
      </div>`;
    $("#appDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $("#appGrid").innerHTML = APPLICATIONS.map((a) => `
    <div class="card pop" data-id="${a.id}" style="cursor:pointer;border-top:4px solid ${a.tone}">
      <div style="font-size:1.8rem">${a.icon}</div>
      <h3>${a.name}</h3>
      <p class="muted" style="font-size:.9rem;margin:0 0 8px">${a.summary}</p>
      <div>${sectorTag(a.sector)}</div>
    </div>`).join("");
  $$("#appGrid .card").forEach((c) => c.addEventListener("click", () => show(c.dataset.id)));
  show(APPLICATIONS[0].id);
}

// ---------- Materials ----------
function renderMaterials() {
  if (!$("#matTable")) return;
  const fams = [...new Set(MATERIALS.map((m) => m.family))];
  let fam = "";
  const drawTable = () => {
    const rows = MATERIALS.filter((m) => !fam || m.family === fam);
    $("#matTable").innerHTML = `<tr><th>Material</th><th>Family</th><th>Density (g/cm³)</th><th>Typical uses</th><th>Main failure mode</th></tr>` +
      rows.map((m) => `<tr><td><b>${esc(m.name)}</b></td><td><span class="badge">${m.family}</span></td><td>${m.density}</td><td class="muted">${esc(m.uses)}</td><td class="muted">${esc(m.failure)}</td></tr>`).join("");
    $$("#famChips .chip").forEach((c) => c.classList.toggle("off", !!fam && c.dataset.f !== fam));
  };
  $("#famChips").innerHTML = [`<span class="chip" data-f="">All families</span>`, ...fams.map((f) => `<span class="chip" data-f="${f}">${f}</span>`)].join("");
  $$("#famChips .chip").forEach((c) => c.addEventListener("click", () => { fam = c.dataset.f; drawTable(); }));
  drawTable();

  const sorted = [...MATERIALS].sort((a, b) => a.density - b.density);
  const famColour = { Metals: "#64748b", Composites: "#0891b2", Ceramics: "#b45309", Polymers: "#0d9488", Semiconductors: "#db2777" };
  new Chart($("#cDensity"), { type: "bar", data: { labels: sorted.map((m) => m.name), datasets: [{ label: "Density (g/cm³)", data: sorted.map((m) => m.density), backgroundColor: sorted.map((m) => famColour[m.family] || "#00843d") }] }, options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false } } } });

  // Radar: pick up to four materials
  const pickSet = new Set(["Carbon fibre composite (CFRP)", "Aluminium alloys", "Titanium alloys"]);
  const palette = ["#00843d", "#f5b700", "#2563eb", "#db2777"];
  let radar;
  const drawRadar = () => {
    const picks = MATERIALS.filter((m) => pickSet.has(m.name)).slice(0, 4);
    const labels = Object.keys(MATERIALS[0].score);
    const data = { labels, datasets: picks.map((m, i) => ({ label: m.name, data: labels.map((l) => m.score[l]), borderColor: palette[i], backgroundColor: palette[i] + "22", pointBackgroundColor: palette[i], borderWidth: 2 })) };
    if (radar) radar.destroy();
    radar = new Chart($("#cRadar"), { type: "radar", data, options: { maintainAspectRatio: false, scales: { r: { min: 0, max: 10, ticks: { display: false }, grid: { color: "#dde6dc" }, angleLines: { color: "#dde6dc" } } } } });
    $$("#radarPick .chip").forEach((c) => c.classList.toggle("off", !pickSet.has(c.dataset.n)));
  };
  $("#radarPick").innerHTML = MATERIALS.map((m) => `<span class="chip ${pickSet.has(m.name) ? "" : "off"}" data-n="${m.name}" style="font-size:.78rem">${m.name}</span>`).join("");
  $$("#radarPick .chip").forEach((c) => c.addEventListener("click", () => {
    const n = c.dataset.n;
    if (pickSet.has(n)) { if (pickSet.size > 1) pickSet.delete(n); }
    else if (pickSet.size < 4) pickSet.add(n);
    drawRadar();
  }));
  drawRadar();

  // Material vs application matrix
  const apps = APPLICATIONS;
  $("#matrix").innerHTML = `<tr><th>Material</th>${apps.map((a) => `<th style="text-align:center">${a.icon}<br><span style="text-transform:none;font-size:.72rem">${a.name.split(" &")[0]}</span></th>`).join("")}</tr>` +
    MATERIALS.map((m) => `<tr><td><b>${esc(m.name)}</b></td>${apps.map((a) => `<td style="text-align:center;color:${m.apps.includes(a.sector) || m.apps.includes(a.id) ? a.tone : "var(--line)"};font-size:1.1rem">${m.apps.includes(a.sector) || m.apps.includes(a.id) ? "●" : "·"}</td>`).join("")}</tr>`).join("");
}

// ---------- Companies ----------
function renderCompanies() {
  if (!$("#coGrid")) return;
  $("#coGrid").innerHTML = COMPANIES.map((c) => `
    <div class="card pop">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <h3 style="margin:0">${esc(c.name)}</h3>
        <span class="badge">${c.listing}</span>
      </div>
      <div class="muted" style="font-size:.84rem;margin:4px 0 8px">HQ: ${esc(c.hq)} · Headcount ${c.band}</div>
      <div style="margin-bottom:8px">${c.sectors.map((s) => sectorTag(s)).join(" ")}</div>
      <p style="margin:0 0 10px">${esc(c.focus)}</p>
      <div class="grid g2" style="gap:10px">
        <div><div class="meter-label">Materials</div><ul class="check" style="margin-top:4px">${c.materials.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></div>
        <div><div class="meter-label">Technology</div><ul class="check" style="margin-top:4px">${c.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div>
      <div class="note" style="margin-top:10px"><b>Australia:</b> ${esc(c.au)}</div>
      <div class="muted" style="font-size:.84rem;margin-top:8px"><b>Inputs:</b> ${esc(c.inputs)}</div>
      <div class="muted" style="font-size:.84rem"><b>Global presence:</b> ${esc(c.global)}</div>
    </div>`).join("");
}

// ---------- World ----------
function renderWorld() {
  if (!$("#worldMap")) return;
  const map = makeMap("worldMap", { center: [20, 20], zoom: 2, minZoom: 2 });
  HUBS.forEach((h) => L.circleMarker([h.lat, h.lng], { radius: 8, color: "#1b2a20", weight: 1.5, fillColor: SECTORS[h.sector].color, fillOpacity: 0.92 })
    .bindPopup(`<b>${esc(h.name)}</b><br>${SECTORS[h.sector].label}<br>${esc(h.note)}`).bindTooltip(h.name).addTo(map));
  FLOWS.forEach((f) => L.polyline([f.from, f.to], { color: SECTORS[f.sector].color, weight: 3, opacity: 0.8, dashArray: "6 6" }).bindTooltip(f.name, { sticky: true }).addTo(map));
  $("#worldLegend").innerHTML = Object.entries(SECTORS).filter(([k]) => HUBS.some((h) => h.sector === k)).map(([k, s]) => `<div><span class="dot" style="background:${s.color}"></span>${s.label}</div>`).join("") + `<div><span class="ln" style="background:#64748b"></span>Schematic material flow from Australia</div>`;
  $("#hubTable").innerHTML = `<tr><th>Hub</th><th>Sector</th><th>Why it matters</th></tr>` + HUBS.map((h) => `<tr><td><b>${esc(h.name)}</b></td><td>${sectorTag(h.sector)}</td><td class="muted">${esc(h.note)}</td></tr>`).join("");
  map.fitBounds([[-45, -130], [60, 160]]);
}

// ---------- Careers ----------
function renderCareers() {
  if (!$("#roleGrid")) return;
  const demandLabel = { 5: "Very strong", 4: "Strong", 3: "Steady", 2: "Limited", 1: "Niche" };
  $("#roleGrid").innerHTML = ROLES.map((r) => `
    <div class="card pop" style="border-top:4px solid var(--gold)">
      <h3>${r.t}</h3>
      <div class="meter-label">Demand outlook: ${demandLabel[r.demand]}</div>
      <div class="meter"><div style="width:${(r.demand / 5) * 100}%"></div></div>
      <p class="muted" style="font-size:.86rem;margin:6px 0">${esc(r.sectors)}</p>
      <p style="font-size:.88rem;margin:0 0 6px"><b>Skills:</b> ${esc(r.skills)}</p>
      <p class="muted" style="font-size:.86rem;margin:0"><b>Entry:</b> ${esc(r.entry)}</p>
    </div>`).join("");

  new Chart($("#cDrivers"), { type: "bar", data: { labels: DRIVERS.map((d) => d.label), datasets: [{ label: "Demand (1–5, analyst view)", data: DRIVERS.map((d) => d.value), backgroundColor: DRIVERS.map((d) => d.color) }] }, options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { min: 0, max: 5, ticks: { stepSize: 1 } } } } });

  const kind = { free: ["free", "Free"], student: ["student", "Student offer"], licence: ["lic", "Licence via uni"] };
  $("#platformGrid").innerHTML = PLATFORMS.map((p) => {
    const k = p.k === "licence" ? "licence" : p.k;
    const [cls, label] = kind[k] || ["lic", p.k];
    return `<div class="card" style="padding:14px"><span class="pill ${cls}">${label}</span><span class="badge">${p.pillar}</span><h3 style="margin:8px 0 4px;font-size:1rem">${esc(p.n)}</h3><p class="muted" style="margin:0;font-size:.86rem">${esc(p.use)}</p></div>`;
  }).join("");

  $("#projectGrid").innerHTML = PROJECTS.map((p) => `
    <div class="card pop">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="num-badge" style="background:var(--gold);color:var(--green-dark);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800">${p.n}</span><span class="badge">${esc(p.free)}</span></div>
      <h3 style="margin-top:10px">${esc(p.t)}</h3>
      <p class="muted" style="font-size:.88rem;margin:0 0 8px">${esc(p.d)}</p>
      <div style="font-size:.84rem"><b>Data:</b> ${esc(p.data)}</div>
      <div style="font-size:.84rem"><b>Tools:</b> ${esc(p.tools)}</div>
    </div>`).join("");
}

// ---------- Sources ----------
function renderSources() {
  if (!$("#sourceGrid")) return;
  $("#sourceGrid").innerHTML = SOURCES.map((s) => `<div class="card"><div class="meter-label">${s.k}</div><h3 style="margin:6px 0 4px">${s.t}</h3><p class="muted" style="margin:0;font-size:.88rem">${s.d}</p></div>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderIndex();
  renderApplications();
  renderMaterials();
  renderCompanies();
  renderWorld();
  renderCareers();
  renderSources();
});

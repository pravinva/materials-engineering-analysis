const NAV = [
  ["index.html", "Map"],
  ["applications.html", "Applications"],
  ["materials.html", "Materials"],
  ["companies.html", "Companies"],
  ["world.html", "Global"],
  ["careers.html", "Careers & Workforce"],
  ["sources.html", "Sources"],
];

function currentPage() {
  const p = location.pathname.split("/").pop() || "index.html";
  return p.endsWith(".html") ? p : (p === "" ? "index.html" : p + ".html");
}

function renderShell() {
  const page = currentPage();
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="inner">
      <a class="brand" href="index.html"><div class="logo">ME</div><div>Materials Engineering <span class="sub">· Australia &amp; world</span></div></a>
      <nav class="nav">${NAV.map(([href, label]) => `<a href="${href}" class="${href === page ? "active" : ""}">${label}</a>`).join("")}</nav>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="inner">
      <div>Compiled from public sources: company annual reports, ASX announcements, CSIRO, ABS, Jobs and Skills Australia, Materials Project and NIST. Figures are approximate. See <a href="sources.html">Sources</a>.</div>
      <div>Basemap © Esri · OpenStreetMap contributors</div>
    </div>`;
  document.body.append(footer);
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function sectorTag(key) {
  const s = SECTORS[key];
  return s ? `<span class="chip" style="cursor:default"><span class="dot" style="background:${s.color}"></span>${s.label}</span>` : "";
}

function makeMap(elId, opts = {}) {
  const map = L.map(elId, {
    zoomControl: true,
    worldCopyJump: true,
    scrollWheelZoom: opts.scrollWheelZoom ?? true,
    minZoom: opts.minZoom ?? 2,
  });
  const esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
  L.tileLayer(esri + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",
    maxZoom: 16,
  }).addTo(map);
  L.tileLayer(esri + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, opacity: 0.8 }).addTo(map);
  if (opts.center) map.setView(opts.center, opts.zoom ?? 4);
  return map;
}

const AU_CENTER = [-26.5, 134.5];

function chartDefaults() {
  if (!window.Chart) return;
  Chart.defaults.color = "#5b6b60";
  Chart.defaults.borderColor = "#dde6dc";
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  Chart.defaults.plugins.legend.labels.boxWidth = 12;
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  chartDefaults();
});

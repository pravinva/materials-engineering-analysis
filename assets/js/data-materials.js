// Materials engineering: Australia and worldwide.
// All figures are approximate and for orientation. Verify against company reports, ASX announcements,
// CSIRO, ABS, Jobs and Skills Australia and the source list before quoting.

const SECTORS = {
  metals: { label: "Primary metals", color: "#64748b" },
  processing: { label: "Chemicals & processing", color: "#0891b2" },
  research: { label: "Research & fabrication", color: "#7c3aed" },
  aero: { label: "Aerospace & space", color: "#2563eb" },
  semi: { label: "Semiconductors & quantum", color: "#db2777" },
  heavy: { label: "Heavy engineering & marine", color: "#b45309" },
  auto: { label: "Automotive & EV", color: "#0d9488" },
  high: { label: "High-tech & electronics", color: "#c026d3" },
};

// Australian sites: metals, chemicals, research labs, space, semiconductors, heavy engineering.
const SITES = [
  { name: "BlueScope Port Kembla steelworks", sector: "metals", state: "NSW", lat: -34.47, lng: 150.9, owner: "BlueScope", note: "Flat steel for construction, packaging and automotive; coated steel lines." },
  { name: "Alcoa Pinjarra alumina refinery", sector: "metals", state: "WA", lat: -32.63, lng: 115.87, owner: "Alcoa", note: "Bauxite to alumina, part of the Western Australian alumina cluster." },
  { name: "Alcoa Wagerup alumina refinery", sector: "metals", state: "WA", lat: -32.88, lng: 116.05, owner: "Alcoa", note: "Alumina refinery in the Peel region south of Perth." },
  { name: "Tomago aluminium smelter", sector: "metals", state: "NSW", lat: -32.82, lng: 151.73, owner: "Tomago Aluminium", note: "Primary aluminium smelting near Newcastle." },
  { name: "Boyne Island aluminium smelter", sector: "metals", state: "QLD", lat: -24.1, lng: 151.35, owner: "Boyne Smelters", note: "Primary aluminium smelting in Central Queensland." },
  { name: "Bell Bay aluminium smelter", sector: "metals", state: "TAS", lat: -41.12, lng: 146.85, owner: "Rio Tinto (Tasmania)", note: "Primary aluminium smelting in northern Tasmania." },
  { name: "Greenbushes lithium and tantalum", sector: "processing", state: "WA", lat: -33.85, lng: 116.06, owner: "Talison Lithium", note: "Spodumene concentrate and tantalum, a key feed for lithium-ion and electronics supply chains." },
  { name: "Kwinana lithium hydroxide refinery", sector: "processing", state: "WA", lat: -32.24, lng: 115.77, owner: "IGO / Tianqi JV", note: "Battery-grade lithium hydroxide from spodumene (verify current status)." },
  { name: "Kemerton lithium hydroxide plant", sector: "processing", state: "WA", lat: -33.0, lng: 115.9, owner: "Albemarle", note: "Lithium hydroxide and chemicals for battery supply chains." },
  { name: "Lynas Kalgoorlie cracking and leaching", sector: "processing", state: "WA", lat: -30.75, lng: 121.45, owner: "Lynas Rare Earths", note: "Upstream rare earths processing, feeding separation offshore." },
  { name: "Iluka Eneabba refinery", sector: "processing", state: "WA", lat: -29.8, lng: 115.27, owner: "Iluka Resources", note: "Rare earths refinery project in the Mid West (verify timing)." },
  { name: "Orica head office and chemicals", sector: "processing", state: "VIC", lat: -37.82, lng: 144.97, owner: "Orica", note: "Mining chemicals, explosives and industrial chemicals; global R&D network." },
  { name: "ANSTO Lucas Heights", sector: "research", state: "NSW", lat: -34.06, lng: 150.99, owner: "ANSTO", note: "Neutron beam facilities used to characterise materials and residual stresses." },
  { name: "UOW Australian Institute for Innovative Materials", sector: "research", state: "NSW", lat: -34.4, lng: 150.88, owner: "University of Wollongong", note: "Materials research and advanced manufacturing; close to Port Kembla steel." },
  { name: "CSIRO Clayton materials and manufacturing", sector: "research", state: "VIC", lat: -37.92, lng: 145.13, owner: "CSIRO", note: "Manufacturing and materials research with industry partners." },
  { name: "Monash Clayton materials and additive manufacturing", sector: "research", state: "VIC", lat: -37.91, lng: 145.13, owner: "Monash University", note: "Additive manufacturing, alloys and advanced materials research." },
  { name: "UNSW Kensington nanofabrication", sector: "semi", state: "NSW", lat: -33.92, lng: 151.23, owner: "UNSW (ANFF node)", note: "Cleanroom fabrication and quantum and semiconductor research." },
  { name: "ANU Canberra fabrication", sector: "semi", state: "ACT", lat: -35.28, lng: 149.12, owner: "ANU (ANFF node)", note: "Nanofabrication and materials characterisation." },
  { name: "Gilmour Space Technologies", sector: "aero", state: "QLD", lat: -28.0, lng: 153.42, owner: "Gilmour Space", note: "Launch vehicles and hybrid rocket engines; lightweight structural materials." },
  { name: "Bowen Orbital Spaceport", sector: "aero", state: "QLD", lat: -20.03, lng: 148.25, owner: "Bowen (Gilmour Space)", note: "Launch complex for small satellite launch vehicles." },
  { name: "Austal Henderson shipyard", sector: "heavy", state: "WA", lat: -32.12, lng: 115.78, owner: "Austal", note: "Aluminium-hull defence and commercial vessels." },
  { name: "Bradken Newcastle foundry", sector: "heavy", state: "NSW", lat: -32.92, lng: 151.77, owner: "Bradken (verify ownership)", note: "Steel castings and wear parts for mining and rail." },
];

// Materials families. Density in g/cm³. Scores 0–10 are qualitative comparisons, not test data.
const MATERIALS = [
  { name: "Carbon steel", family: "Metals", density: 7.85, uses: "Structures, pipelines, heavy machinery, rail, vehicles", apps: ["heavy", "auto", "processing"], score: { Strength: 7, "Light weight": 4, "Heat resistance": 6, Corrosion: 4, "Electrical": 6, "Low cost": 9 }, failure: "Corrosion, fatigue, brittle fracture at low temperature" },
  { name: "Aluminium alloys", family: "Metals", density: 2.7, uses: "Aircraft skins, car bodies, smelting, boat hulls, packaging", apps: ["aero", "auto", "heavy", "metals"], score: { Strength: 6, "Light weight": 9, "Heat resistance": 4, Corrosion: 7, "Electrical": 7, "Low cost": 7 }, failure: "Fatigue cracking, galvanic corrosion when joined to steel" },
  { name: "Titanium alloys", family: "Metals", density: 4.5, uses: "Jet engine parts, implants, seawater equipment, airframes", apps: ["aero", "semi", "heavy"], score: { Strength: 9, "Light weight": 7, "Heat resistance": 7, Corrosion: 9, "Electrical": 3, "Low cost": 3 }, failure: "Hydrogen embrittlement, fretting and galling" },
  { name: "Nickel superalloys", family: "Metals", density: 8.2, uses: "Turbine blades, combustors, chemical plant, nuclear components", apps: ["aero", "processing", "heavy"], score: { Strength: 9, "Light weight": 3, "Heat resistance": 10, Corrosion: 8, "Electrical": 2, "Low cost": 2 }, failure: "Creep, thermal fatigue, oxidation at high temperature" },
  { name: "Copper", family: "Metals", density: 8.96, uses: "Electrical wiring, interconnects in chips, heat exchangers", apps: ["semi", "high", "auto", "heavy"], score: { Strength: 3, "Light weight": 2, "Heat resistance": 5, Corrosion: 6, "Electrical": 10, "Low cost": 7 }, failure: "Electromigration in fine interconnects, creep" },
  { name: "Carbon fibre composite (CFRP)", family: "Composites", density: 1.6, uses: "Aircraft structures, satellites, racing and EV structures, wind blades", apps: ["aero", "auto", "heavy"], score: { Strength: 9, "Light weight": 10, "Heat resistance": 6, Corrosion: 8, "Electrical": 2, "Low cost": 2 }, failure: "Delamination, impact damage, moisture ingress" },
  { name: "Glass fibre composite (GFRP)", family: "Composites", density: 1.95, uses: "Boat hulls, wind blades, tanks, pipes, cladding", apps: ["heavy", "auto"], score: { Strength: 6, "Light weight": 7, "Heat resistance": 5, Corrosion: 8, "Electrical": 1, "Low cost": 6 }, failure: "Matrix cracking, UV degradation, fatigue" },
  { name: "Alumina ceramic", family: "Ceramics", density: 3.9, uses: "Electrical insulators, wear liners, substrates, spark plugs", apps: ["semi", "high", "processing"], score: { Strength: 5, "Light weight": 6, "Heat resistance": 9, Corrosion: 9, "Electrical": 0, "Low cost": 8 }, failure: "Brittle fracture, thermal shock" },
  { name: "Silicon carbide (SiC)", family: "Ceramics", density: 3.2, uses: "Power electronics, EV inverters, armour, high-temperature seals", apps: ["semi", "auto", "aero"], score: { Strength: 7, "Light weight": 7, "Heat resistance": 10, Corrosion: 9, "Electrical": 4, "Low cost": 4 }, failure: "Brittle fracture, substrate defects" },
  { name: "Polymers (PEEK, PTFE, epoxy)", family: "Polymers", density: 1.3, uses: "Seals, bearings, medical implants, insulation, adhesives, resins", apps: ["high", "processing", "aero", "auto"], score: { Strength: 5, "Light weight": 10, "Heat resistance": 6, Corrosion: 9, "Electrical": 0, "Low cost": 6 }, failure: "Creep, UV ageing, chemical attack" },
  { name: "Silicon (single crystal)", family: "Semiconductors", density: 2.33, uses: "Wafers for logic, memory, sensors and solar cells", apps: ["semi"], score: { Strength: 3, "Light weight": 7, "Heat resistance": 6, Corrosion: 6, "Electrical": 6, "Low cost": 6 }, failure: "Crystal defects, contamination, wafer breakage" },
  { name: "Gallium nitride (GaN)", family: "Semiconductors", density: 6.15, uses: "Fast chargers, RF amplifiers, radar, power switching", apps: ["semi", "aero", "high"], score: { Strength: 5, "Light weight": 5, "Heat resistance": 9, Corrosion: 8, "Electrical": 9, "Low cost": 2 }, failure: "Dislocations, trapping, thermal management" },
];

// Application sectors: what gets made, the materials that matter and the failure risks a materials engineer manages.
const APPLICATIONS = [
  {
    id: "semi", name: "Semiconductors", icon: "🔬", sector: "semi", tone: "#db2777",
    summary: "Chips are built from thin films, precise dopants and ultra-pure materials. Materials engineers control interfaces, defects and contamination at the atomic scale.",
    materials: ["Single-crystal silicon wafers", "High-k dielectrics (HfO₂)", "Copper and cobalt interconnects", "Photoresists and high-purity chemicals", "SiC and GaN for power devices"],
    properties: ["Purity and defect density", "Interface quality", "Thermal expansion matching", "Electromigration resistance"],
    risks: ["Electromigration", "Stress-induced voiding", "Contamination and particles", "Thermal runaway in power devices"],
    au: "Research and small-scale fabrication (UNSW, ANU, CSIRO). Australia has little volume fabrication, so the local roles are R&D, quantum and materials characterisation.",
    world: "TSMC, Samsung, Intel, GlobalFoundries, Infineon; wafers from Shin-Etsu, SUMCO and Siltronic; SiC from Wolfspeed.",
    stack: [["Packaging and encapsulant", "Epoxy moulding, underfill", "#94a3b8"], ["Interconnects", "Copper, low-k dielectric", "#b45309"], ["Gate stack", "HfO₂, metal gates", "#7c3aed"], ["Transistors", "Doped Si, SiC or GaN", "#db2777"], ["Wafer substrate", "Single-crystal Si", "#64748b"]],
  },
  {
    id: "space", name: "Space", icon: "🚀", sector: "aero", tone: "#2563eb",
    summary: "Launch and orbit demand light, strong materials that survive vacuum, radiation, thermal cycling and launch loads. Mass saved is money saved.",
    materials: ["Aluminium-lithium alloys", "Titanium alloys", "Carbon fibre composites", "Nickel superalloys in engines", "Ablative and ceramic thermal protection"],
    properties: ["Specific strength and stiffness", "Thermal cycling resistance", "Outgassing in vacuum", "Radiation tolerance"],
    risks: ["Fatigue from launch vibration", "Delamination in composites", "Creep in engine hot sections", "Additive-manufactured defects"],
    au: "Gilmour Space (Gold Coast) and the Bowen launch complex in Queensland. Materials roles are in launch vehicle structures and engines, and in defence and satellite supply chains.",
    world: "SpaceX, Rocket Lab, Airbus, Boeing, Hexcel (carbon fibre), ULA; Japanese and European launchers.",
    stack: [["Payload fairing", "CFRP shell, ablative layer", "#2563eb"], ["Upper stage", "Al-Li and CFRP tanks", "#0891b2"], ["Engine hot section", "Nickel superalloy, TBC", "#b45309"], ["Thrust structure", "Titanium and steel", "#64748b"], ["Interstage and adaptors", "AM titanium brackets", "#94a3b8"]],
  },
  {
    id: "auto", name: "Automotive", icon: "🚗", sector: "auto", tone: "#0d9488",
    summary: "Cars are becoming lighter and electric. Materials choices now cover advanced high-strength steels, aluminium castings, battery chemistry and crash performance.",
    materials: ["Advanced high-strength steel (AHSS)", "Aluminium sheet and castings", "Magnesium and CFRP for weight", "Graphite anodes, NMC and LFP cathodes", "Polymers and composites for trim"],
    properties: ["Crash energy absorption", "Formability and springback", "Weldability of mixed materials", "Battery thermal stability"],
    risks: ["Galvanic corrosion at joints", "Weld cracking in AHSS", "Battery thermal runaway", "Fatigue in suspension parts"],
    au: "Little vehicle manufacturing since 2017, so roles are in battery materials (WA lithium and graphite chains), steel supply (BlueScope) and research (Monash, Deakin).",
    world: "Toyota, Tesla, BYD, Volkswagen, Hyundai-Kia; aluminium from Novelis; steel from Nippon Steel, POSCO and ArcelorMittal.",
    stack: [["Body panels", "AHSS, aluminium, CFRP", "#0d9488"], ["Crash structure", "Hot-stamped steel, Mg", "#64748b"], ["Battery pack", "Al housing, polymer seals", "#0891b2"], ["Cells", "NMC or LFP cathode, graphite anode", "#7c3aed"], ["Harness", "Copper conductors", "#b45309"]],
  },
  {
    id: "high", name: "High-tech & electronics", icon: "📱", sector: "high", tone: "#c026d3",
    summary: "Phones, medical devices and consumer electronics depend on glass, ceramics, magnets and biocompatible metals, all tuned for weight, thinness and reliability.",
    materials: ["Chemically strengthened glass", "NdFeB permanent magnets", "Barium titanate ceramic capacitors", "Titanium and cobalt-chrome implants", "Printed-circuit laminates"],
    properties: ["Strength at thin gauge", "Magnetic performance", "Dielectric stability", "Biocompatibility"],
    risks: ["Drop and crack failure", "Magnet demagnetisation at heat", "Capacitor cracking", "Corrosion in body fluids"],
    au: "Rare earths for magnets are mined and partly processed in WA (Lynas, Iluka), but separation and magnet making are mostly offshore. Medical devices are a growing niche.",
    world: "Corning (glass), Shin-Etsu and Proterial (NdFeB magnets), Murata and TDK (ceramic capacitors), Apple's and Samsung's supply chains.",
    stack: [["Cover glass", "Chemically strengthened glass", "#0891b2"], ["Display stack", "OLED and polarisers", "#7c3aed"], ["Magnets", "NdFeB in speakers and haptics", "#b45309"], ["Logic board", "Laminate, copper, MLCCs", "#64748b"], ["Enclosure", "Al or Ti alloy, polymer", "#94a3b8"]],
  },
  {
    id: "chem", name: "Chemical & process", icon: "⚗️", sector: "processing", tone: "#0891b2",
    summary: "Reactors, pipelines and tanks hold aggressive chemicals at high pressure and temperature. Materials choice is mostly about corrosion and integrity.",
    materials: ["Austenitic and duplex stainless steels", "Nickel alloys (Hastelloy, Inconel)", "Titanium and zirconium", "PTFE, PVDF and rubber linings", "Ceramic catalysts and refractories"],
    properties: ["Corrosion resistance", "Creep at high temperature", "Pitting and crevice resistance", "Pressure rating"],
    risks: ["Stress corrosion cracking", "Chloride pitting", "Hydrogen attack", "Lining failure and leaks"],
    au: "Orica (mining chemicals and explosives), plus alumina and caustic soda plants in WA. Corrosion and integrity engineers are needed across the process industries.",
    world: "BASF (Ludwigshafen), Dow, Sumitomo Chemical, Shell and ExxonMobil (Houston), Sinopec.",
    stack: [["Shell and head", "Clad steel or Ni alloy", "#0891b2"], ["Internal lining", "PTFE or rubber", "#64748b"], ["Internals", "Duplex stainless", "#94a3b8"], ["Catalyst bed", "Ceramic support, metal", "#7c3aed"], ["Insulation", "Mineral wool, cladding", "#b45309"]],
  },
  {
    id: "heavy", name: "Heavy engineering & marine", icon: "🏗️", sector: "heavy", tone: "#b45309",
    summary: "Mining equipment, rail, ships, bridges and wind turbines are built from thick steels, castings and welds that must survive huge loads for decades.",
    materials: ["High-strength structural steels", "Wear-resistant steel castings", "Aluminium marine alloys", "Weld consumables and overlays", "Composite wind blades"],
    properties: ["Fracture toughness", "Wear resistance", "Weld integrity", "Fatigue life"],
    risks: ["Fatigue cracks at welds", "Abrasive wear", "Seawater corrosion", "Brittle fracture in cold climates"],
    au: "Mining equipment, castings and wear parts (Bradken), aluminium shipbuilding (Austal) and structural steel (BlueScope). Demand is closely tied to mining and defence.",
    world: "Caterpillar, Komatsu, Liebherr, Sandvik, Siemens Gamesa, Vestas, and Nippon Steel and ArcelorMittal plate.",
    stack: [["Structure", "High-strength plate, S690+", "#b45309"], ["Wear parts", "Cr-Mo steel castings", "#64748b"], ["Welds", "Overlays and consumables", "#94a3b8"], ["Hydraulics and drive", "Forged alloy steel", "#0891b2"], ["Coatings", "Epoxy and zinc systems", "#0d9488"]],
  },
];

// Companies: deep dives. Headcount is shown as a band, not a precise figure.
const COMPANIES = [
  { id: "bluescope", name: "BlueScope", hq: "Melbourne, Australia", listing: "ASX (BSL)", sectors: ["metals", "heavy", "auto"], focus: "Coated and painted steel for buildings, automotive and packaging; steel production at Port Kembla.", au: "Port Kembla steelworks (NSW) and other Australian coating and processing sites.", materials: ["Carbon steel", "Metallic and painted coatings", "Automotive-grade AHSS"], tech: ["Blast furnace and basic oxygen steelmaking", "Continuous coating lines", "Metallurgical process control"], inputs: "Iron ore, coal, zinc, paint", band: "10k+ worldwide", global: "Australia, New Zealand, North America and Asia-Pacific operations." },
  { id: "alcoa", name: "Alcoa", hq: "Pittsburgh, USA", listing: "NYSE (AA)", sectors: ["metals", "aero", "auto"], focus: "Bauxite, alumina and aluminium for aerospace, automotive and packaging.", au: "Pinjarra and Wagerup alumina refineries (WA); Portland smelter (VIC).", materials: ["Alumina", "Primary aluminium", "Aluminium-lithium for aerospace"], tech: ["Bayer process refining", "Smelting with inert anodes (in development)", "Bauxite residue management"], inputs: "Bauxite, caustic soda, power, carbon", band: "10k+ worldwide", global: "Operations in Australia, Brazil, Canada, Spain and Iceland." },
  { id: "lynas", name: "Lynas Rare Earths", hq: "Sydney, Australia", listing: "ASX (LYC)", sectors: ["processing", "high", "auto"], focus: "Rare earths separation for permanent magnets used in EVs, wind turbines and electronics.", au: "Mt Weld mine (WA), Kalgoorlie cracking and leaching; Eneabba refinery in development.", materials: ["NdFeB magnet feedstock", "Neodymium and praseodymium oxides"], tech: ["Solvent extraction separation", "Cracking and leaching", "Magnet supply chain development"], inputs: "Rare earth concentrate, reagents", band: "1k–10k worldwide", global: "Separation in Malaysia; Australian ore and processing." },
  { id: "iluka", name: "Iluka Resources", hq: "Perth, Australia", listing: "ASX (ILU)", sectors: ["processing", "high", "heavy"], focus: "Zircon and rare earths for ceramics, refractories and magnets.", au: "Eneabba mineral sands and the planned rare earths refinery (WA).", materials: ["Zircon for ceramics", "Rare earth oxides"], tech: ["Heavy mineral sands processing", "Rare earths refining (project stage)"], inputs: "Mineral sands ore, energy, reagents", band: "1k–10k worldwide", global: "Australian operations with export to Asia and Europe." },
  { id: "orica", name: "Orica", hq: "Melbourne, Australia", listing: "ASX (ORI)", sectors: ["processing", "heavy", "metals"], focus: "Mining chemicals, explosives and industrial chemicals for mine sites and infrastructure.", au: "Bulk explosives and chemicals plants near most major mine sites; Melbourne head office.", materials: ["Ammonium nitrate", "Explosives", "Sodium cyanide and mining chemicals"], tech: ["Bulk emulsion explosives", "Digital blasting", "Chemical process safety"], inputs: "Ammonia, nitric acid, fuels", band: "10k+ worldwide", global: "Operations across Asia-Pacific, Americas and Europe." },
  { id: "austal", name: "Austal", hq: "Henderson, Australia", listing: "ASX (ASB)", sectors: ["heavy"], focus: "Aluminium and steel ships for defence and commercial customers.", au: "Henderson shipyard (WA) and Austal USA (Alabama).", materials: ["Marine aluminium alloys", "Steel hulls", "Composite superstructures"], tech: ["Aluminium welding and fabrication", "Modular shipbuilding", "Advanced manufacturing"], inputs: "Aluminium plate, steel, composites", band: "1k–10k worldwide", global: "Australia and the USA." },
  { id: "intel", name: "Intel", hq: "Santa Clara, USA", listing: "NASDAQ (INTC)", sectors: ["semi", "high", "aero"], focus: "Logic and memory chips and foundry services; large materials and process engineering base.", au: "Australian R&D and design presence; no volume fabrication in Australia.", materials: ["High-purity silicon", "High-k dielectrics", "Copper interconnects", "EUV photoresists"], tech: ["Advanced CMOS process nodes", "Chemical vapour and atomic layer deposition", "Chemical mechanical polishing"], inputs: "Wafers, specialty gases, photoresists, metals", band: "100k+ worldwide", global: "Fabs in the USA, Ireland, Israel, Malaysia, and new sites under construction." },
  { id: "tsmc", name: "TSMC", hq: "Hsinchu, Taiwan", listing: "NYSE (TSM)", sectors: ["semi", "high", "auto"], focus: "Contract chip manufacturing for most leading-edge designers, including automotive.", au: "No fabrication in Australia.", materials: ["Silicon wafers", "High-k metal gates", "Copper and cobalt interconnects", "Photoresists"], tech: ["Leading-edge logic nodes", "Advanced packaging", "Materials and contamination control"], inputs: "Wafers, process gases, chemicals, equipment", band: "50k+ worldwide", global: "Fabs in Taiwan, with plants under construction in Arizona, Japan and Germany." },
  { id: "toyota", name: "Toyota", hq: "Toyota City, Japan", listing: "TSE (7203)", sectors: ["auto", "metals", "heavy"], focus: "Hybrid and electric vehicles built on advanced high-strength steel, aluminium and battery technology.", au: "Vehicle manufacturing ended in Australia in 2017; supply and engineering R&D continue.", materials: ["AHSS body steel", "Aluminium castings", "Battery materials", "Engine superalloys"], tech: ["Hot stamping", "Battery chemistry R&D", "Lightweight body engineering"], inputs: "Steel, aluminium, lithium, nickel, cobalt", band: "100k+ worldwide", global: "Plants across Asia, the Americas, Europe and Africa." },
  { id: "hexcel", name: "Hexcel", hq: "Stamford, USA", listing: "NYSE (HXL)", sectors: ["aero", "heavy", "auto"], focus: "Carbon fibre, prepregs and composite structures for aircraft, space and wind energy.", au: "Customer support and aerospace supply chain via global programs.", materials: ["Carbon fibre (PAN-based)", "Epoxy prepregs", "Honeycomb cores"], tech: ["Prepreg manufacturing", "Resin infusion", "Composite certification"], inputs: "Acrylonitrile, epoxy resins, energy", band: "1k–10k worldwide", global: "Plants in the USA, Europe and Asia." },
];

// World hubs for the global map. Lat/lng are approximate city centres.
const HUBS = [
  { name: "Hsinchu, Taiwan", lat: 24.8, lng: 120.97, sector: "semi", note: "Leading-edge foundry cluster (TSMC and peers)." },
  { name: "Pyeongtaek, South Korea", lat: 36.99, lng: 127.11, sector: "semi", note: "Memory and foundry fabs (Samsung)." },
  { name: "Tokyo, Japan", lat: 35.68, lng: 139.69, sector: "semi", note: "Wafers, photoresists and magnets (Shin-Etsu, JSR, Proterial)." },
  { name: "Shanghai, China", lat: 31.23, lng: 121.47, sector: "auto", note: "EV and battery supply chains, plus rare earth processing inland (Baotou, Ganzhou)." },
  { name: "Phoenix, USA", lat: 33.45, lng: -112.07, sector: "semi", note: "Leading-edge fabs under construction (TSMC, Intel)." },
  { name: "New Albany (Ohio), USA", lat: 40.08, lng: -82.81, sector: "semi", note: "Intel's large Ohio fab campus (under construction)." },
  { name: "Pittsburgh, USA", lat: 40.44, lng: -79.99, sector: "metals", note: "Metals and materials research, and Alcoa's head office." },
  { name: "Seattle and Everett, USA", lat: 47.92, lng: -122.28, sector: "aero", note: "Aerospace composites and structures (Boeing)." },
  { name: "Toulouse, France", lat: 43.6, lng: 1.44, sector: "aero", note: "Aerospace materials and composites (Airbus)." },
  { name: "Dresden, Germany", lat: 51.05, lng: 13.74, sector: "semi", note: "European semiconductor cluster (Infineon, GlobalFoundries, Bosch)." },
  { name: "Stuttgart, Germany", lat: 48.78, lng: 9.18, sector: "auto", note: "Automotive and engineering materials R&D (Mercedes-Benz, Bosch)." },
  { name: "Ludwigshafen, Germany", lat: 49.48, lng: 8.44, sector: "processing", note: "BASF's large integrated chemical site." },
  { name: "Houston, USA", lat: 29.76, lng: -95.37, sector: "processing", note: "Petrochemicals and polymers on the US Gulf Coast." },
  { name: "Singapore", lat: 1.35, lng: 103.82, sector: "semi", note: "Wafers, electronics and specialty chemicals hub." },
  { name: "Bengaluru, India", lat: 12.97, lng: 77.59, sector: "heavy", note: "Engineering services, materials simulation and R&D." },
  { name: "Wollongong, Australia", lat: -34.4, lng: 150.88, sector: "research", note: "UOW's materials research (AIIM), next to Port Kembla steel." },
];

// Schematic material flows from Australia (straight lines between cities).
const FLOWS = [
  { name: "Rare earths (Kalgoorlie) to Japan magnets", from: [-30.75, 121.45], to: [35.68, 139.69], sector: "processing" },
  { name: "Lithium hydroxide (Kwinana) to China", from: [-32.24, 115.77], to: [31.23, 121.47], sector: "auto" },
  { name: "Alumina (Pinjarra) to Asian smelters", from: [-32.63, 115.87], to: [1.35, 103.82], sector: "metals" },
];

// Careers: roles, demand (1–5, analyst judgement, not a published statistic), skills and entry paths.
const ROLES = [
  { t: "Materials engineer", demand: 4, sectors: "All sectors", skills: "Materials selection, failure analysis, specifications, standards (AS, ASTM, ISO)", entry: "Graduate program in heavy industry, defence or aerospace" },
  { t: "Process metallurgist", demand: 4, sectors: "Primary metals, minerals", skills: "Extractive metallurgy, thermodynamics, process control, data", entry: "Mining and minerals processing sites (WA, QLD, NSW)" },
  { t: "Corrosion and integrity engineer", demand: 4, sectors: "Chemical, oil and gas, heavy", skills: "Corrosion mechanisms, inspection, risk-based integrity", entry: "Process plants, pipelines, and asset integrity teams" },
  { t: "Welding and fabrication engineer", demand: 4, sectors: "Heavy, rail, marine, defence", skills: "Welding procedures, weld metallurgy, codes (AS/NZS 1554, ISO 3834)", entry: "Shipyards, rail and fabrication shops" },
  { t: "Non-destructive testing (NDT) specialist", demand: 4, sectors: "Aerospace, heavy, energy", skills: "Ultrasonic, radiographic and eddy-current testing, certification", entry: "Inspection service providers and OEMs" },
  { t: "Composites engineer", demand: 3, sectors: "Aerospace, space, wind, auto", skills: "Laminate design, cure processes, testing, FEA", entry: "Aerospace and defence supply chains" },
  { t: "Additive manufacturing specialist", demand: 4, sectors: "Aerospace, medical, defence", skills: "Powder metallurgy, process parameters, qualification", entry: "Universities, defence and medical device firms" },
  { t: "Battery materials scientist", demand: 4, sectors: "Auto, grid storage, minerals", skills: "Electrochemistry, cathode and anode chemistry, scale-up", entry: "WA lithium and graphite refineries, and battery R&D" },
  { t: "Semiconductor process engineer", demand: 3, sectors: "Semiconductors (mostly offshore)", skills: "Thin films, etch, cleanroom practice, yield analysis", entry: "Offshore fabs, with Australian R&D and quantum roles" },
  { t: "Materials R&D scientist", demand: 3, sectors: "Research, all sectors", skills: "Characterisation (SEM, XRD, TEM), research methods, Python", entry: "PhD pathway via universities and CSIRO" },
];

// Demand drivers, shown as a 1–5 analyst view by sector.
const DRIVERS = [
  { label: "Critical minerals downstream", value: 4, color: "#0891b2" },
  { label: "Defence and space", value: 4, color: "#2563eb" },
  { label: "Battery and EV materials", value: 4, color: "#0d9488" },
  { label: "Heavy and mining engineering", value: 4, color: "#b45309" },
  { label: "Semiconductors (Australia)", value: 2, color: "#db2777" },
  { label: "Hydrogen and green steel", value: 3, color: "#64748b" },
];

// Student-friendly platforms: free, student offers and licences. Popular in industry: a mix.
const PLATFORMS = [
  { n: "Materials Project", k: "free", use: "Open database of computed material properties (density, band gap, stability) with a free API.", pillar: "Materials data" },
  { n: "NIST Materials Data", k: "free", use: "Free reference datasets and databases for materials properties and standards.", pillar: "Materials data" },
  { n: "pymatgen and ASE", k: "free", use: "Open-source Python libraries for crystal structures, phase diagrams and simulations.", pillar: "Simulation" },
  { n: "LAMMPS", k: "free", use: "Free molecular dynamics simulation code used across research and industry.", pillar: "Simulation" },
  { n: "FreeCAD and CalculiX", k: "free", use: "Free CAD and finite element analysis for part-level stress and fatigue checks.", pillar: "FEA" },
  { n: "Fiji (ImageJ)", k: "free", use: "Free image analysis for micrographs, grain size and porosity.", pillar: "Characterisation" },
  { n: "Databricks Free Edition", k: "free", use: "Free lakehouse for test-data pipelines, dashboards and ML on lab data.", pillar: "Data" },
  { n: "Google Colab", k: "free", use: "Free Python notebooks with GPU for ML on materials datasets.", pillar: "Data" },
  { n: "Ansys Student", k: "student", use: "Free student edition of Ansys for FEA, thermal and fluid analysis.", pillar: "FEA" },
  { n: "Thermo-Calc", k: "licence", use: "Industry standard for phase diagrams and alloy design, often via university licence.", pillar: "Alloy design" },
  { n: "Abaqus (Dassault)", k: "licence", use: "Widely used for nonlinear FEA in heavy, auto and aerospace (student or university access).", pillar: "FEA" },
  { n: "MATLAB and Minitab", k: "licence", use: "Common in labs and quality teams; typically through university licences.", pillar: "Analysis" },
];

// Projects to build from home, each with a free alternative.
const PROJECTS = [
  { n: 1, t: "Alloy property explorer", d: "Pull density, bulk modulus and formation energy for 200 compounds from the Materials Project API and rank them for a chosen use.", data: "Materials Project API", tools: "pymatgen, Python, Colab", free: "Works free on Colab" },
  { n: 2, t: "Yield strength predictor", d: "Build a model that predicts tensile yield from composition and heat treatment, using public alloy datasets. Report the error honestly.", data: "NIST and public alloy datasets", tools: "scikit-learn, Databricks", free: "Databricks Free Edition" },
  { n: 3, t: "Corrosion monitor", d: "Simulate sensor readings from a pipeline (pH, chloride, potential) and flag anomalies that signal pitting before failure.", data: "Synthetic time series", tools: "Spark, dashboards", free: "Databricks Free Edition" },
  { n: 4, t: "XRD phase identifier", d: "Match X-ray diffraction peaks to known phases, then quantify the mix. A good first characterisation project.", data: "Open XRD and crystal databases", tools: "pymatgen, matplotlib", free: "Colab" },
  { n: 5, t: "Laminate calculator", d: "Implement classical laminate theory for a carbon fibre layup and compare stiffness and strength to a simple FEA model.", data: "Textbook ply properties", tools: "Python, FreeCAD", free: "FreeCAD and Python" },
  { n: 6, t: "Bracket fatigue check", d: "Model a loaded bracket in CalculiX, then check the fatigue life against S-N data and a safety factor.", data: "S-N curves from public handbooks", tools: "CalculiX, FreeCAD", free: "Fully free" },
  { n: 7, t: "Micrograph grain analysis", d: "Segment grains in a public micrograph, measure size distribution and relate it to hardness in a short report.", data: "Public SEM images", tools: "Fiji (ImageJ), Python", free: "Fully free" },
  { n: 8, t: "Green steel scenario model", d: "Model the energy and CO₂ of blast furnace versus hydrogen DRI for one plant, and report the sensitivity to power price.", data: "Public energy and steel data", tools: "Python, dashboards", free: "Colab or Databricks" },
];

// Public data sources.
const SOURCES = [
  { t: "CSIRO", k: "Research", d: "Materials and manufacturing research, national reports on critical minerals and hydrogen." },
  { t: "Jobs and Skills Australia", k: "Workforce", d: "Occupation projections and shortage lists for engineers and trades." },
  { t: "ABS", k: "Statistics", d: "Labour force, manufacturing output and trade statistics." },
  { t: "Office of the Chief Economist", k: "Resources", d: "Resources and Energy Quarterly for commodity exports and outlooks." },
  { t: "Materials Project", k: "Materials data", d: "Computed properties for tens of thousands of inorganic compounds, with an API." },
  { t: "NIST", k: "Standards and data", d: "Reference materials, thermodynamic data and measurement standards." },
  { t: "ASX announcements", k: "Companies", d: "Operations, capex and guidance for listed Australian producers and processors." },
  { t: "Company annual reports", k: "Companies", d: "Headcount, capacity and technology disclosures for the deep dives." },
];

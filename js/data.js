// ============================================================
// NEC Reference & Electrical Engineering Toolkit – Data Layer
// ============================================================

// --- NEC Articles -----------------------------------------------------------
export const DEFAULT_ARTICLES = [
  // CHAPTER 1 — GENERAL
  {
    id: '90', chapter: 1, articleNumber: '90', title: 'Introduction',
    summary: 'Establishes the NEC\'s purpose (practical safeguarding of persons and property from hazards arising from the use of electricity), scope, and arrangement. The NEC sets minimum safety requirements — it is NOT a design specification and compliance does not guarantee efficient, convenient, or adequate installations.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '100', chapter: 1, articleNumber: '100', title: 'Definitions',
    summary: 'Defines critical terms used throughout the NEC. Must-reference for interpreting code language. Key terms include: Ampacity, Authority Having Jurisdiction (AHJ), Branch Circuit, Feeder, Service, Service Entrance, Dwelling Unit, Qualified Person, Overcurrent, Ground Fault, Arc Fault, and Bonding.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '110', chapter: 1, articleNumber: '110', title: 'Requirements for Electrical Installations',
    summary: 'General installation requirements applicable to all electrical work. 110.26 is one of the most-cited sections — specifies working clearance in front of panels (min 3 ft depth, 30 in. width, 6.5 ft headroom), dedicated electrical space above, and required illumination. Also covers examination, identification, and use of equipment.',
    fullText: '', tags: [], notes: '', favorite: false
  },

  // CHAPTER 2 — WIRING AND PROTECTION
  {
    id: '200', chapter: 2, articleNumber: '200', title: 'Use and Identification of Grounded Conductors',
    summary: 'Establishes identification requirements for the grounded (neutral) conductor — white or gray insulation, or white marking at terminations for larger sizes. Covers polarity, connections to screw terminals (neutral to silver/white), and continuity requirements through multi-wire branch circuits.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '210', chapter: 2, articleNumber: '210', title: 'Branch Circuits',
    summary: 'Governs all branch circuits from the OCPD to the outlet. Covers standard ratings (15A, 20A, 30A, 40A, 50A), required receptacle configurations per circuit rating, GFCI requirements (210.8 — bathrooms, garages, outdoors, kitchens, unfinished basements, crawl spaces, boathouses, boat hoists, and anywhere near water), and AFCI requirements. Also covers small appliance branch circuits and bathroom branch circuits.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '215', chapter: 2, articleNumber: '215', title: 'Feeders',
    summary: 'Requirements for feeder conductors from service equipment or source of a separately derived system to the first overcurrent device downstream. Includes minimum conductor sizing (must have ampacity not less than the load served), grounding conductor requirements, and feeder overcurrent protection sizing.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '220', chapter: 2, articleNumber: '220', title: 'Branch-Circuit, Feeder, and Service Load Calculations',
    summary: 'The calculation methodology for determining required ampacity. Includes demand factors for residential (Art. 220 Part III) and commercial/industrial loads. Covers optional calculation methods, neutral conductor sizing, and motor load calculations. Article 220.87 allows measured demand for existing facilities. Essential reading before sizing feeders and services.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '225', chapter: 2, articleNumber: '225', title: 'Outside Branch Circuits and Feeders',
    summary: 'Requirements for outdoor overhead and underground wiring including clearances from buildings and finished grade, number of services, disconnecting means for buildings and structures, and wiring methods permitted outdoors. 225.18 and 225.19 cover clearance requirements from windows, roofs, and grade.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '230', chapter: 2, articleNumber: '230', title: 'Services',
    summary: 'Covers everything from the utility connection to the service equipment (main panel). Key provisions: 6-disconnect rule (230.71), 230.24 clearances for service drops (10 ft over sidewalks, 12 ft over residential driveways, 18 ft over public streets), service entrance conductor installation, service equipment ratings, and required disconnecting means. Understanding this article is critical for commercial service design.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '240', chapter: 2, articleNumber: '240', title: 'Overcurrent Protection',
    summary: 'Requirements for all overcurrent protective devices. 240.4 — conductors must be protected at their ampacity (with exceptions for the "next standard size up" rule). 240.6 lists standard OCPD ratings (15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000, 1200, 1600, 2000A). 240.21 covers critical tap rules: 10-ft tap, 25-ft tap, and transformer secondary tap rules.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '250', chapter: 2, articleNumber: '250', title: 'Grounding and Bonding',
    summary: 'One of the most complex and important articles. Covers: system grounding (why and when), grounding electrode systems (250.50–250.68), GEC sizing (Table 250.66), main bonding jumper (250.28), equipment grounding conductors (Table 250.122), bonding of metal water piping, structural steel, and gas piping. Separately derived systems (SDSs) such as transformers have their own grounding requirements (250.30). Critical for any commercial or industrial project.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '285', chapter: 2, articleNumber: '285', title: 'Surge-Protective Devices (SPDs)',
    summary: 'Requirements for Type 1 (utility side of main disconnect), Type 2 (load side of service disconnect), Type 3 (point of utilization), and Type 4 (component level) surge protective devices. 2020 NEC requires SPDs for dwelling units (285.25). Covers installation requirements, listing requirements, and coordination between SPD types.',
    fullText: '', tags: [], notes: '', favorite: false
  },

  // CHAPTER 3 — WIRING METHODS AND MATERIALS
  {
    id: '300', chapter: 3, articleNumber: '300', title: 'General Requirements for Wiring Methods and Materials',
    summary: 'Applies to all wiring methods unless specifically noted otherwise. Key provisions: 300.3 — all conductors of a circuit (including EGC) must be in the same raceway/cable/trench (prevents inductive heating of steel raceways); 300.5 — underground installation depth requirements; 300.11 — securing and supporting; 300.14 — at least 6 inches of free conductor at each outlet; 300.22 — wiring in ducts and plenums.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '310', chapter: 3, articleNumber: '310', title: 'Conductors for General Wiring',
    summary: 'Covers conductor types, temperature ratings, and ampacity. Table 310.16 is the primary ampacity table for conductors in raceways or cables (not more than 3 current-carrying). Temperature correction factors in Table 310.15(B)(1) apply when ambient exceeds 30°C. Bundling adjustment factors in 310.15(C) apply when more than 3 current-carrying conductors are in a raceway. 310.15(B)(2) limits ampacity of certain conductors connected to 60°C or 75°C terminations.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '312', chapter: 3, articleNumber: '312', title: 'Cabinets, Cutout Boxes, and Meter Socket Enclosures',
    summary: 'Requirements for electrical enclosures including panelboards, meter sockets, and junction box enclosures. 312.8 covers the wiring space (gutters) within cabinets — wire fill must not exceed 40% of the cross-sectional area of any available space. Covers conductor bending space, barriers in cabinets, and unused openings.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '314', chapter: 3, articleNumber: '314', title: 'Outlet, Device, Pull, and Junction Boxes; Conduit Bodies',
    summary: 'Requirements for wiring boxes. 314.16 — box fill calculations (each conductor counted based on its size; see Table 314.16(B)). 314.28 — pull box sizing for conductors 4 AWG and larger (straight pulls = 8× conduit diameter; angle pulls = 6× largest conduit plus sum of remaining). 314.17 covers box supports. 314.23 requires all boxes to be supported independently of the wiring method.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '344', chapter: 3, articleNumber: '344', title: 'Rigid Metal Conduit (RMC)',
    summary: 'The original and most robust conduit type (galvanized steel or aluminum). Approved for use in all occupancy types including hazardous locations, concrete encasement, direct burial, and corrosive environments (with appropriate material or coating). Requires threaded couplings and fittings. Support at max 10-ft intervals and within 3 ft of each box. Trade sizes 1/2" through 6".',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '352', chapter: 3, articleNumber: '352', title: 'Rigid Polyvinyl Chloride Conduit (RNC — PVC)',
    summary: 'Lightweight, corrosion-resistant plastic conduit. Cannot be used: in hazardous locations (Class I, Div. 1), where subject to physical damage, for support of luminaires, in ambient temps above 50°C. Requires expansion fittings for thermal movement (approx. 0.4 in./100 ft per 10°C change). Schedule 40 most common; Schedule 80 for extra protection. All conductors through must be rated 60°C minimum but actual ampacity limited per 310.15.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '358', chapter: 3, articleNumber: '358', title: 'Electrical Metallic Tubing (EMT)',
    summary: 'The most widely used conduit for commercial/industrial indoor wiring. Not threaded — uses setscrew or compression fittings. Not permitted: in concrete (unless listed for the purpose), where subject to severe physical damage, in hazardous locations. Support every 10 ft and within 3 ft of each box/fitting. Provides equipment grounding path when properly installed with listed fittings.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '392', chapter: 3, articleNumber: '392', title: 'Cable Trays',
    summary: 'Cable tray systems used to route and support wiring in industrial and commercial facilities. Types: ladder, ventilated trough, ventilated channel, solid bottom. 392.22 covers fill requirements — not the same as conduit fill; depends on tray type and conductor types. 392.10 lists permitted wiring methods in cable trays. Bonding required per 392.60.',
    fullText: '', tags: [], notes: '', favorite: false
  },

  // CHAPTER 4 — EQUIPMENT FOR GENERAL USE
  {
    id: '408', chapter: 4, articleNumber: '408', title: 'Switchboards, Switchgear, and Panelboards',
    summary: 'Requirements for distribution equipment. 408.3 — panelboard shall have an OCPD as a service disconnect when the feeder has more than 2 wires (with exceptions for 2-wire and 3-wire circuits). 408.36 — individual OCPD protection rating must not exceed the panelboard bus rating. 408.4 — requires field marking of circuit directories. Critical for any panelboard design.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '430', chapter: 4, articleNumber: '430', title: 'Motors, Motor Circuits, and Controllers',
    summary: 'Comprehensive motor protection and control requirements. Key sizing rules: branch circuit conductors = 125% of motor FLA (430.22); OCPD max sizes per Table 430.52 (inverse-time CB typically 250% FLA; time-delay fuse 175% FLA); motor overload protection = 115-125% of FLA depending on service factor (430.32). 430.109 covers disconnect requirements (must be within sight of controller). Understand the layered protection scheme: OCPD + overload + controller.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '445', chapter: 4, articleNumber: '445', title: 'Generators',
    summary: 'Requirements for generator installations. 445.11 — generators must be marked with kW or kVA rating, power factor, RPM, and volts/amps. 445.13 — conductor ampacity must be 115% of nameplate current. 445.18 — disconnecting means required accessible to operator. Portable generators require special bonding/grounding considerations. Standby system applications refer to Articles 700–702 for additional requirements.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '450', chapter: 4, articleNumber: '450', title: 'Transformers and Transformer Vaults',
    summary: 'Requirements for dry-type and liquid-filled transformers. 450.3 — overcurrent protection table specifies primary and secondary OCPD sizing (primary ≤ 9% Z: primary-only protection allowed; > 9%: need secondary protection). Dry-type transformers ≤ 112.5 kVA may be in buildings with certain clearances. 450.9 — ventilation must be adequate. Liquid-filled transformers typically require outdoor installation or vault.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '480', chapter: 4, articleNumber: '480', title: 'Storage Batteries',
    summary: 'Requirements for stationary battery systems including vented lead-acid (VLA), VRLA/AGM, and lithium-ion. 480.9 — racks and trays must support the weight and be corrosion-resistant. Charging equipment must be listed and rated. Working space requirements same as 110.26. Hydrogen venting required for vented cells. 480.10 — cell sizing, acid protection. See also Article 706 for energy storage systems (≥ 1 kWh).',
    fullText: '', tags: [], notes: '', favorite: false
  },

  // CHAPTER 7 — SPECIAL CONDITIONS
  {
    id: '700', chapter: 7, articleNumber: '700', title: 'Emergency Systems',
    summary: 'Life safety systems required by law for illumination or power when normal supply fails. Must automatically restore within 10 seconds (700.12). Requires transfer equipment (ATS), periodic testing (monthly operational, annual full load), and written maintenance records. Emergency branch circuits must have independent wiring from normal circuits (700.10). Examples: exit signs, egress lighting, fire alarm power, elevator recall lighting.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '701', chapter: 7, articleNumber: '701', title: 'Legally Required Standby Systems',
    summary: 'Systems required by governmental authority for safety but not classified as life-safety. Must transfer within 60 seconds. Required maintenance and testing programs. Examples: sewage lift pumps, heating for critical areas, communication systems, ventilation fans in certain occupancies. Less stringent than Article 700 but more stringent than Article 702.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '702', chapter: 7, articleNumber: '702', title: 'Optional Standby Systems',
    summary: 'Backup power for private business interests or personal convenience — not required by code. Transfer time negotiable. Includes residential generators, commercial backup power for non-critical loads, and UPS systems. 702.5 — capacity must be adequate for the load to be served. 702.11 — manual or automatic transfer equipment permitted.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '705', chapter: 7, articleNumber: '705', title: 'Interconnected Electric Power Production Sources',
    summary: 'Requirements for grid-tied generation including solar PV, wind, microturbines, and fuel cells. 705.12(B) — load-side connection: the 120% rule allows the sum of the utility breaker and the PV interconnection breaker to equal 120% of the busbar rating (applies only to end-fed panels). 705.30 — OCPD for output circuits. 705.40 — loss of primary source (anti-islanding). Critical article for solar/storage project design.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '706', chapter: 7, articleNumber: '706', title: 'Energy Storage Systems (ESS)',
    summary: 'Requirements for battery energy storage systems ≥ 1 kWh (BESS, flow batteries, flywheel, etc.). 706.20 — maximum voltage: 1000V DC for dwelling units, 1500V DC for non-dwelling. 706.30 — disconnecting means required; 706.31 — must disconnect both sources simultaneously. 706.50 — location (indoor/outdoor, clearances). 706.52 — signage requirements. 706.56 — monitoring required for systems > 20 kWh. Critical for all modern storage projects.',
    fullText: '', tags: [], notes: '', favorite: false
  },
  {
    id: '708', chapter: 7, articleNumber: '708', title: 'Critical Operations Power Systems (COPS)',
    summary: 'For facilities where failure would be catastrophic to security or public safety: data centers, 911/PSAP centers, emergency operations centers, water/wastewater facilities. More stringent than Article 700. Requires formal risk assessment, dedicated feeders and panelboards, redundant distribution paths, automatic transfer with maintained power, rigorous maintenance program, and documentation. COPS designation typically triggers AHJ review of system architecture.',
    fullText: '', tags: [], notes: '', favorite: false
  },
];

// --- Table 310.16 – Conductor Ampacity (Not More Than 3 CCCs) ----------------
// Columns: 60°C, 75°C, 90°C for Copper and Aluminum at 30°C ambient
export const CONDUCTOR_SIZES = [
  '14', '12', '10', '8', '6', '4', '3', '2', '1',
  '1/0', '2/0', '3/0', '4/0',
  '250', '300', '350', '400', '500', '600', '750', '1000'
];

export const TABLE_310_16 = {
  copper: {
    60:  [15,  20,  30,  40,  55,  70,  85,  95, 110, 125, 145, 165, 195, 215, 240, 260, 280, 320, 355, 400, 455],
    75:  [20,  25,  35,  50,  65,  85, 100, 115, 130, 150, 175, 200, 230, 255, 285, 310, 335, 380, 420, 475, 545],
    90:  [25,  30,  40,  55,  75,  95, 115, 130, 145, 170, 195, 225, 260, 290, 320, 350, 380, 430, 475, 535, 615],
  },
  aluminum: {
    60:  [null, 15, 25,  35,  40,  55,  65,  75,  85, 100, 115, 130, 150, 170, 190, 210, 225, 260, 285, 320, 375],
    75:  [null, 20, 30,  40,  50,  65,  75,  90, 100, 120, 135, 155, 180, 205, 230, 250, 270, 310, 340, 385, 445],
    90:  [null, 25, 35,  45,  60,  75,  85, 100, 115, 135, 150, 175, 205, 230, 255, 280, 305, 350, 385, 435, 500],
  },
};

// Temperature correction factors – Table 310.15(B)(1) at 75°C insulation rating
export const TEMP_CORRECTION_75 = [
  { min: 10, max: 15, factor: 1.20 },
  { min: 16, max: 20, factor: 1.14 },
  { min: 21, max: 25, factor: 1.08 },
  { min: 26, max: 30, factor: 1.00 },
  { min: 31, max: 35, factor: 0.94 },
  { min: 36, max: 40, factor: 0.88 },
  { min: 41, max: 45, factor: 0.82 },
  { min: 46, max: 50, factor: 0.75 },
  { min: 51, max: 55, factor: 0.67 },
  { min: 56, max: 60, factor: 0.58 },
  { min: 61, max: 65, factor: 0.47 },
  { min: 66, max: 70, factor: 0.33 },
];

// Bundling / adjustment factors – NEC 310.15(C)
export const BUNDLING_FACTORS = [
  { min: 1,  max: 3,  factor: 1.00 },
  { min: 4,  max: 6,  factor: 0.80 },
  { min: 7,  max: 9,  factor: 0.70 },
  { min: 10, max: 20, factor: 0.50 },
  { min: 21, max: 30, factor: 0.45 },
  { min: 31, max: 40, factor: 0.40 },
  { min: 41, max: 999, factor: 0.35 },
];

// --- Chapter 9 Table 4 – Conduit Dimensions ----------------------------------
// area: total interior cross-sectional area (sq in)
// fill40: 40% fill limit (sq in)  fill1: 53% for 1 conductor  fill2: 31% for 2 conductors
export const CONDUIT_DATA = {
  EMT: {
    label: 'EMT (Electrical Metallic Tubing)',
    sizes: {
      '1/2':  { id: 0.622,  area: 0.304, fill1: 0.161, fill2: 0.094, fill40: 0.122 },
      '3/4':  { id: 0.824,  area: 0.533, fill1: 0.283, fill2: 0.165, fill40: 0.213 },
      '1':    { id: 1.049,  area: 0.864, fill1: 0.458, fill2: 0.268, fill40: 0.346 },
      '1-1/4':{ id: 1.380,  area: 1.496, fill1: 0.793, fill2: 0.464, fill40: 0.598 },
      '1-1/2':{ id: 1.610,  area: 2.036, fill1: 1.079, fill2: 0.631, fill40: 0.814 },
      '2':    { id: 2.067,  area: 3.356, fill1: 1.778, fill2: 1.040, fill40: 1.342 },
      '2-1/2':{ id: 2.731,  area: 5.858, fill1: 3.105, fill2: 1.816, fill40: 2.343 },
      '3':    { id: 3.356,  area: 8.846, fill1: 4.688, fill2: 2.742, fill40: 3.538 },
      '3-1/2':{ id: 3.834,  area:11.545, fill1: 6.119, fill2: 3.579, fill40: 4.618 },
      '4':    { id: 4.334,  area:14.753, fill1: 7.819, fill2: 4.573, fill40: 5.901 },
    }
  },
  RMC: {
    label: 'RMC (Rigid Metal Conduit)',
    sizes: {
      '1/2':  { id: 0.632,  area: 0.314, fill1: 0.166, fill2: 0.097, fill40: 0.125 },
      '3/4':  { id: 0.836,  area: 0.549, fill1: 0.291, fill2: 0.170, fill40: 0.220 },
      '1':    { id: 1.063,  area: 0.887, fill1: 0.470, fill2: 0.275, fill40: 0.355 },
      '1-1/4':{ id: 1.394,  area: 1.526, fill1: 0.809, fill2: 0.473, fill40: 0.610 },
      '1-1/2':{ id: 1.624,  area: 2.071, fill1: 1.098, fill2: 0.642, fill40: 0.828 },
      '2':    { id: 2.083,  area: 3.408, fill1: 1.806, fill2: 1.056, fill40: 1.363 },
      '2-1/2':{ id: 2.489,  area: 4.866, fill1: 2.579, fill2: 1.508, fill40: 1.946 },
      '3':    { id: 3.090,  area: 7.499, fill1: 3.974, fill2: 2.325, fill40: 3.000 },
      '3-1/2':{ id: 3.570,  area:10.010, fill1: 5.305, fill2: 3.103, fill40: 4.004 },
      '4':    { id: 4.050,  area:12.882, fill1: 6.827, fill2: 3.993, fill40: 5.153 },
    }
  },
  IMC: {
    label: 'IMC (Intermediate Metal Conduit)',
    sizes: {
      '1/2':  { id: 0.660,  area: 0.342, fill1: 0.181, fill2: 0.106, fill40: 0.137 },
      '3/4':  { id: 0.864,  area: 0.586, fill1: 0.311, fill2: 0.182, fill40: 0.235 },
      '1':    { id: 1.105,  area: 0.959, fill1: 0.508, fill2: 0.297, fill40: 0.384 },
      '1-1/4':{ id: 1.448,  area: 1.647, fill1: 0.873, fill2: 0.510, fill40: 0.659 },
      '1-1/2':{ id: 1.683,  area: 2.225, fill1: 1.179, fill2: 0.690, fill40: 0.890 },
      '2':    { id: 2.150,  area: 3.630, fill1: 1.924, fill2: 1.125, fill40: 1.452 },
      '2-1/2':{ id: 2.557,  area: 5.135, fill1: 2.722, fill2: 1.592, fill40: 2.054 },
      '3':    { id: 3.176,  area: 7.922, fill1: 4.199, fill2: 2.456, fill40: 3.169 },
      '3-1/2':{ id: 3.671,  area:10.584, fill1: 5.610, fill2: 3.281, fill40: 4.234 },
      '4':    { id: 4.166,  area:13.631, fill1: 7.224, fill2: 4.226, fill40: 5.452 },
    }
  },
  'PVC-40': {
    label: 'PVC Schedule 40',
    sizes: {
      '1/2':  { id: 0.622,  area: 0.304, fill1: 0.161, fill2: 0.094, fill40: 0.122 },
      '3/4':  { id: 0.824,  area: 0.533, fill1: 0.283, fill2: 0.165, fill40: 0.213 },
      '1':    { id: 1.049,  area: 0.864, fill1: 0.458, fill2: 0.268, fill40: 0.346 },
      '1-1/4':{ id: 1.380,  area: 1.496, fill1: 0.793, fill2: 0.464, fill40: 0.598 },
      '1-1/2':{ id: 1.610,  area: 2.036, fill1: 1.079, fill2: 0.631, fill40: 0.814 },
      '2':    { id: 2.067,  area: 3.356, fill1: 1.778, fill2: 1.040, fill40: 1.342 },
      '2-1/2':{ id: 2.469,  area: 4.788, fill1: 2.538, fill2: 1.484, fill40: 1.915 },
      '3':    { id: 3.068,  area: 7.393, fill1: 3.918, fill2: 2.292, fill40: 2.957 },
      '3-1/2':{ id: 3.548,  area: 9.887, fill1: 5.240, fill2: 3.065, fill40: 3.955 },
      '4':    { id: 4.026,  area:12.722, fill1: 6.743, fill2: 3.944, fill40: 5.089 },
    }
  },
  'PVC-80': {
    label: 'PVC Schedule 80',
    sizes: {
      '1/2':  { id: 0.526,  area: 0.217, fill1: 0.115, fill2: 0.067, fill40: 0.087 },
      '3/4':  { id: 0.722,  area: 0.409, fill1: 0.217, fill2: 0.127, fill40: 0.164 },
      '1':    { id: 0.936,  area: 0.688, fill1: 0.365, fill2: 0.213, fill40: 0.275 },
      '1-1/4':{ id: 1.255,  area: 1.237, fill1: 0.656, fill2: 0.384, fill40: 0.495 },
      '1-1/2':{ id: 1.476,  area: 1.711, fill1: 0.907, fill2: 0.530, fill40: 0.685 },
      '2':    { id: 1.913,  area: 2.874, fill1: 1.523, fill2: 0.891, fill40: 1.150 },
      '2-1/2':{ id: 2.290,  area: 4.119, fill1: 2.183, fill2: 1.277, fill40: 1.648 },
      '3':    { id: 2.864,  area: 6.442, fill1: 3.414, fill2: 1.997, fill40: 2.577 },
      '3-1/2':{ id: 3.326,  area: 8.688, fill1: 4.605, fill2: 2.693, fill40: 3.475 },
      '4':    { id: 3.786,  area:11.258, fill1: 5.967, fill2: 3.490, fill40: 4.503 },
    }
  },
};

// --- Chapter 9 Table 5 – Conductor Cross-Sectional Areas (sq in) -------------
// THHN/THWN-2 (most common for power distribution)
export const CONDUCTOR_AREAS = {
  'THHN/THWN-2': {
    '14': 0.0097, '12': 0.0133, '10': 0.0211, '8':  0.0366, '6':  0.0507,
    '4':  0.0824, '3':  0.0973, '2':  0.1158, '1':  0.1562, '1/0': 0.1855,
    '2/0': 0.2223,'3/0': 0.2679,'4/0': 0.3237,'250': 0.3970,'300': 0.4608,
    '350': 0.5281,'400': 0.5958,'500': 0.7542,'600': 0.8659,'750': 1.0532,
    '1000': 1.3478,
  },
  'XHHW-2': {
    '14': 0.0097, '12': 0.0133, '10': 0.0211, '8':  0.0366, '6':  0.0507,
    '4':  0.0824, '3':  0.0973, '2':  0.1158, '1':  0.1562, '1/0': 0.1855,
    '2/0': 0.2223,'3/0': 0.2679,'4/0': 0.3237,'250': 0.3970,'300': 0.4608,
    '350': 0.5281,'400': 0.5958,'500': 0.7542,'600': 0.8659,'750': 1.0532,
    '1000': 1.3478,
  },
  'THW / THWN': {
    '14': 0.0139,'12': 0.0181,'10': 0.0243,'8': 0.0437,'6': 0.0726,
    '4': 0.1087,'3': 0.1263,'2': 0.1473,'1': 0.1901,'1/0': 0.2223,
    '2/0': 0.2624,'3/0': 0.3117,'4/0': 0.3718,'250': 0.4596,'300': 0.5281,
    '350': 0.6175,'400': 0.6969,'500': 0.8316,'600': 0.9887,'750': 1.1652,
    '1000': 1.5482,
  },
  'RHH / RHW-2': {
    '14': 0.0209,'12': 0.0260,'10': 0.0333,'8': 0.0556,'6': 0.0895,
    '4': 0.1263,'3': 0.1473,'2': 0.1726,'1': 0.2206,'1/0': 0.2547,
    '2/0': 0.2980,'3/0': 0.3505,'4/0': 0.4151,'250': 0.5026,'300': 0.5755,
    '350': 0.6683,'400': 0.7519,'500': 0.8956,'600': 1.0651,'750': 1.2272,
    '1000': 1.6364,
  },
};

// --- Box Fill – Volume Allowance per Conductor Size (Table 314.16(B)) --------
export const BOX_FILL_ALLOWANCES = {
  '18': 1.50, '16': 1.75, '14': 2.00, '12': 2.25, '10': 2.50,
  '8':  3.00, '6':  5.00,
};

// Common box types with cubic inch capacity
export const BOX_TYPES = [
  { id: 'sq-4-1.5',       name: '4" Square × 1-1/2" Deep (std)',        volume: 21.0 },
  { id: 'sq-4-2.125',     name: '4" Square × 2-1/8" Deep',              volume: 30.3 },
  { id: 'sq-4.6875-1.5',  name: '4-11/16" Square × 1-1/2" Deep',       volume: 29.5 },
  { id: 'sq-4.6875-2.125',name: '4-11/16" Square × 2-1/8" Deep',       volume: 42.0 },
  { id: 'oct-4-1.5',      name: '4" Octagon × 1-1/2" Deep',            volume: 15.5 },
  { id: 'oct-4-2.125',    name: '4" Octagon × 2-1/8" Deep',            volume: 21.5 },
  { id: 'dev-3x2-2.5',    name: '3" × 2" × 2-1/2" Device Box',        volume: 12.5 },
  { id: 'dev-3x2-3',      name: '3" × 2" × 3" Device Box',            volume: 14.0 },
  { id: 'dev-3x2-3.5',    name: '3" × 2" × 3-1/2" Device Box',        volume: 18.0 },
  { id: 'dev-4x2-1.875',  name: '4" × 2-1/8" × 1-7/8" Device Box',   volume: 10.3 },
  { id: 'dev-4x2-2.125',  name: '4" × 2-1/8" × 2-1/8" Device Box',   volume: 14.5 },
  { id: 'custom',         name: 'Custom (enter volume below)',          volume: null },
];

// --- Table 9 – Resistance of Conductors (Ω per 1,000 ft at 75°C) ------------
export const RESISTANCE_TABLE = {
  copper: {
    '14': 3.07,  '12': 1.93,  '10': 1.21,  '8': 0.764, '6': 0.491,
    '4': 0.308,  '3': 0.245,  '2': 0.194,  '1': 0.154, '1/0': 0.122,
    '2/0': 0.0967,'3/0': 0.0766,'4/0': 0.0608,
    '250': 0.0515,'300': 0.0429,'350': 0.0367,'400': 0.0321,
    '500': 0.0258,'600': 0.0214,'750': 0.0171,'1000': 0.0129,
  },
  aluminum: {
    '12': 3.18,  '10': 2.00,  '8': 1.26,  '6': 0.808,
    '4': 0.508,  '2': 0.319,  '1/0': 0.201,'2/0': 0.159,'3/0': 0.126,
    '4/0': 0.100,'250': 0.0847,'300': 0.0707,'350': 0.0606,
    '400': 0.0529,'500': 0.0424,'600': 0.0353,'750': 0.0282,'1000': 0.0212,
  },
};

// Circular mils per conductor size (for K-factor VD method)
export const CM_TABLE = {
  '14': 4110,   '12': 6530,   '10': 10380,  '8': 16510,  '6': 26240,
  '4': 41740,   '3': 52620,   '2': 66360,   '1': 83690,  '1/0': 105600,
  '2/0': 133100,'3/0': 167800,'4/0': 211600,
  '250': 250000,'300': 300000,'350': 350000,'400': 400000,
  '500': 500000,'600': 600000,'750': 750000,'1000': 1000000,
};

// NEC chapter labels
export const CHAPTER_LABELS = {
  1: 'Chapter 1 — General',
  2: 'Chapter 2 — Wiring & Protection',
  3: 'Chapter 3 — Wiring Methods',
  4: 'Chapter 4 — Equipment',
  5: 'Chapter 5 — Special Occupancies',
  6: 'Chapter 6 — Special Equipment',
  7: 'Chapter 7 — Special Conditions',
  8: 'Chapter 8 — Communications',
  9: 'Chapter 9 — Tables',
};

// Standard OCPD sizes (NEC 240.6)
export const STANDARD_OCPD_SIZES = [
  15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150,
  175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000,
  1200, 1600, 2000, 2500, 3000, 4000, 5000, 6000,
];

// Conductor color codes
export const COLOR_CODES = {
  '120/240V Single Phase': [
    { conductor: 'Hot (Line 1)',    color: 'Black',  hex: '#111' },
    { conductor: 'Hot (Line 2)',    color: 'Red',    hex: '#dc2626' },
    { conductor: 'Neutral',         color: 'White',  hex: '#f1f5f9' },
    { conductor: 'Ground (EGC)',    color: 'Green or bare', hex: '#16a34a' },
  ],
  '120/208V 3Ø Wye (Common)': [
    { conductor: 'Phase A',         color: 'Black',  hex: '#111' },
    { conductor: 'Phase B',         color: 'Red',    hex: '#dc2626' },
    { conductor: 'Phase C',         color: 'Blue',   hex: '#2563eb' },
    { conductor: 'Neutral',         color: 'White',  hex: '#f1f5f9' },
    { conductor: 'Ground (EGC)',    color: 'Green or bare', hex: '#16a34a' },
  ],
  '277/480V 3Ø Wye (NECA 230)': [
    { conductor: 'Phase A',         color: 'Brown',  hex: '#92400e' },
    { conductor: 'Phase B',         color: 'Orange', hex: '#ea580c' },
    { conductor: 'Phase C',         color: 'Yellow', hex: '#ca8a04' },
    { conductor: 'Neutral',         color: 'Gray',   hex: '#6b7280' },
    { conductor: 'Ground (EGC)',    color: 'Green or bare', hex: '#16a34a' },
  ],
  'DC (PV / Battery)': [
    { conductor: 'Positive (+)',    color: 'Red',    hex: '#dc2626' },
    { conductor: 'Negative (−)',    color: 'Black',  hex: '#111' },
    { conductor: 'Ground',          color: 'Green or bare', hex: '#16a34a' },
  ],
  'Control Wiring (NFPA 79)': [
    { conductor: 'Hot (L1)',        color: 'Black',  hex: '#111' },
    { conductor: 'Neutral (L2)',    color: 'White',  hex: '#f1f5f9' },
    { conductor: 'Control power hot', color: 'Red', hex: '#dc2626' },
    { conductor: 'Interlock (ext. source)', color: 'Yellow', hex: '#ca8a04' },
    { conductor: 'Ground',          color: 'Green',  hex: '#16a34a' },
  ],
};

// ============================================================
// NEC Calculation Utilities
// ============================================================
import {
  CONDUCTOR_SIZES, TABLE_310_16, TEMP_CORRECTION_75, BUNDLING_FACTORS,
  RESISTANCE_TABLE, CM_TABLE, STANDARD_OCPD_SIZES,
} from './data.js';

// ── Conductor Sizing (NEC 310) ────────────────────────────────────────────────
// Returns: { size, baseAmpacity, tempFactor, bundleFactor, adjustedAmpacity,
//            minAmpacity, nextStandardOCPD, warnings }
export function sizeConductor({ loadAmps, material, tempRating, ambientTemp, numCCC }) {
  const tempRatingKey = parseInt(tempRating, 10);   // 60 | 75 | 90
  const mat = material === 'aluminum' ? 'aluminum' : 'copper';

  // 1. Temperature correction factor
  const tcRow = TEMP_CORRECTION_75.find(r => ambientTemp >= r.min && ambientTemp <= r.max);
  const tempFactor = tcRow ? tcRow.factor : null;
  if (!tempFactor) return { error: `Ambient temperature ${ambientTemp}°C is out of table range (10–70°C).` };

  // 2. Bundling / fill adjustment factor
  const bRow = BUNDLING_FACTORS.find(r => numCCC >= r.min && numCCC <= r.max);
  const bundleFactor = bRow ? bRow.factor : 0.35;

  // 3. Find smallest conductor whose adjusted ampacity >= loadAmps
  const ampTable = TABLE_310_16[mat][tempRatingKey];
  let selectedIdx = -1;

  for (let i = 0; i < CONDUCTOR_SIZES.length; i++) {
    const base = ampTable[i];
    if (base === null || base === undefined) continue;
    const adjusted = base * tempFactor * bundleFactor;
    if (adjusted >= loadAmps) {
      selectedIdx = i;
      break;
    }
  }

  if (selectedIdx === -1) {
    return { error: 'Load exceeds the ampacity of 1000 kcmil. Parallel conductors required.' };
  }

  const size = CONDUCTOR_SIZES[selectedIdx];
  const baseAmpacity = ampTable[selectedIdx];
  const adjustedAmpacity = +(baseAmpacity * tempFactor * bundleFactor).toFixed(1);

  // 4. Next standard OCPD size (240.4 — next size up rule, applies if conductor is not part of motor branch)
  const nextOCPD = STANDARD_OCPD_SIZES.find(s => s >= loadAmps) || null;

  const warnings = [];
  if (tempFactor < 1) warnings.push(`Ambient temp ${ambientTemp}°C requires derating (×${tempFactor}).`);
  if (bundleFactor < 1) warnings.push(`${numCCC} CCCs requires bundling adjustment (×${bundleFactor}).`);
  if (mat === 'aluminum' && ['14', '12', '10'].includes(size)) {
    warnings.push('Aluminum conductors smaller than 8 AWG are rarely used in practice — verify with AHJ.');
  }

  return { size, baseAmpacity, tempFactor, bundleFactor, adjustedAmpacity, loadAmps, nextOCPD, warnings };
}

// ── Conduit Fill (NEC Chapter 9, Table 1) ────────────────────────────────────
// conductors = [{ type, size, qty }]
// Returns: { totalArea, maxArea, percentFill, passes, conductorDetail, ruleApplied }
export function calcConduitFill({ conduitType, conduitSize, conductors }, CONDUIT_DATA, CONDUCTOR_AREAS) {
  const conduit = CONDUIT_DATA[conduitType]?.sizes[conduitSize];
  if (!conduit) return { error: 'Invalid conduit type or size.' };

  let totalArea = 0;
  const detail = [];

  for (const c of conductors) {
    const area = CONDUCTOR_AREAS[c.type]?.[c.size];
    if (!area) {
      detail.push({ ...c, area: null, subtotal: null, error: true });
      continue;
    }
    const subtotal = +(area * c.qty).toFixed(4);
    totalArea += subtotal;
    detail.push({ ...c, area, subtotal });
  }

  totalArea = +totalArea.toFixed(4);

  const totalConductors = conductors.reduce((acc, c) => acc + c.qty, 0);
  let maxArea, ruleApplied;
  if (totalConductors === 1) {
    maxArea = conduit.fill1;
    ruleApplied = '53% (1 conductor)';
  } else if (totalConductors === 2) {
    maxArea = conduit.fill2;
    ruleApplied = '31% (2 conductors)';
  } else {
    maxArea = conduit.fill40;
    ruleApplied = '40% (3+ conductors)';
  }

  const percentFill = +((totalArea / conduit.area) * 100).toFixed(1);
  const passes = totalArea <= maxArea;

  return { totalArea, maxArea, totalIntArea: conduit.area, percentFill, passes, detail, ruleApplied, totalConductors };
}

// ── Box Fill (NEC 314.16) ─────────────────────────────────────────────────────
// conductors = [{ size, qty }]  (entering/exiting conductors, not pigtails)
// clamps: boolean (internal cable clamps present)
// devices = [{ size }]  (largest conductor connecting to each device)
// grounds = [{ size, qty }]  (all EGCs — one combined allowance for all)
export function calcBoxFill({ boxVolume, conductors, hasClamps, devices, grounds }, BOX_FILL_ALLOWANCES) {
  let total = 0;
  const breakdown = [];

  // Conductor fill
  let conductorTotal = 0;
  for (const c of conductors) {
    const allowance = BOX_FILL_ALLOWANCES[c.size];
    if (!allowance) continue;
    const subtotal = +(allowance * c.qty).toFixed(2);
    conductorTotal += subtotal;
    breakdown.push({ label: `${c.qty}× #${c.size} AWG conductor${c.qty > 1 ? 's' : ''}`, value: subtotal });
  }
  total += conductorTotal;

  // Clamp fill — one allowance = largest conductor
  if (hasClamps && conductors.length > 0) {
    const allSizes = conductors.map(c => c.size);
    const largest = getLargestConductorSize(allSizes, BOX_FILL_ALLOWANCES);
    const clampAllowance = BOX_FILL_ALLOWANCES[largest] || 0;
    total += clampAllowance;
    breakdown.push({ label: `Internal clamp(s) — largest conductor #${largest} AWG`, value: clampAllowance });
  }

  // Device fill — 2× largest conductor per device
  for (const d of devices) {
    const allowance = BOX_FILL_ALLOWANCES[d.size] || 0;
    const deviceFill = +(allowance * 2).toFixed(2);
    total += deviceFill;
    breakdown.push({ label: `Device/yoke (connected to #${d.size} AWG) ×2`, value: deviceFill });
  }

  // Ground fill — one combined allowance for all EGCs = largest EGC
  if (grounds.length > 0) {
    const groundSizes = grounds.flatMap(g => Array(g.qty).fill(g.size));
    const largest = getLargestConductorSize(groundSizes, BOX_FILL_ALLOWANCES);
    const groundAllowance = BOX_FILL_ALLOWANCES[largest] || 0;
    total += groundAllowance;
    breakdown.push({ label: `Equipment grounding conductors — largest #${largest} AWG`, value: groundAllowance });
  }

  total = +total.toFixed(2);
  const passes = total <= boxVolume;
  const margin = +(boxVolume - total).toFixed(2);

  return { total, boxVolume, passes, margin, breakdown };
}

function getLargestConductorSize(sizes, allowances) {
  const ORDER = ['6', '8', '10', '12', '14', '16', '18'];
  for (const s of ORDER) {
    if (sizes.includes(s)) return s;
  }
  return sizes[0] || '14';
}

// ── Voltage Drop (NEC Informational Note to 210.19 / 215.2) ──────────────────
// Uses K-factor method (simple, conservative)
// Returns: { vdVolts, vdPercent, passes3, passes5, formula, recommendation }
export function calcVoltageDrop({ conductorSize, lengthFt, loadAmps, systemVoltage, phase, material, powerFactor }) {
  const K = material === 'aluminum' ? 21.2 : 12.9;
  const CM = CM_TABLE[conductorSize];
  if (!CM) return { error: 'Invalid conductor size.' };

  const pf = parseFloat(powerFactor) || 1.0;
  const multiplier = phase === 'three' ? Math.sqrt(3) : 2;

  // Simplified VD formula: VD = (K × I × L × multiplier) / CM
  // This is conservative — ignores reactance. For exact: use resistance table + reactance.
  const vdVoltsSimple = (K * loadAmps * lengthFt * multiplier) / CM;

  // More accurate: use resistance table if available
  let vdVoltsAccurate = null;
  const r = RESISTANCE_TABLE[material]?.[conductorSize];
  if (r !== undefined) {
    // Assume X ≈ 0.050 Ω/1000ft (typical for conductors in conduit)
    const X = 0.050;
    const R_total = r * lengthFt / 1000;
    const X_total = X * lengthFt / 1000;
    const sinPF = Math.sqrt(1 - pf * pf);
    vdVoltsAccurate = +(loadAmps * (R_total * pf + X_total * sinPF) * multiplier).toFixed(2);
  }

  const vdVolts = vdVoltsAccurate !== null ? vdVoltsAccurate : +vdVoltsSimple.toFixed(2);
  const vdPercent = +((vdVolts / systemVoltage) * 100).toFixed(2);
  const endVoltage = +(systemVoltage - vdVolts).toFixed(1);

  const passes3 = vdPercent <= 3.0;
  const passes5 = vdPercent <= 5.0;

  let recommendation = '';
  if (passes3) {
    recommendation = 'Meets NEC informational note ≤3% for branch circuits.';
  } else if (passes5) {
    recommendation = 'Exceeds 3% branch circuit recommendation. Acceptable for combined feeder+branch ≤5%.';
  } else {
    // Find smallest conductor that passes 3%
    const sizes = Object.keys(CM_TABLE);
    const target = CONDUCTOR_SIZES;
    let upgradeTo = null;
    for (const s of target) {
      const cm2 = CM_TABLE[s];
      if (!cm2) continue;
      const r2 = RESISTANCE_TABLE[material]?.[s];
      let vd2;
      if (r2 !== undefined) {
        const sinPF = Math.sqrt(1 - pf * pf);
        vd2 = loadAmps * (r2 * lengthFt / 1000 * pf + 0.050 * lengthFt / 1000 * sinPF) * multiplier;
      } else {
        vd2 = (K * loadAmps * lengthFt * multiplier) / cm2;
      }
      const pct2 = (vd2 / systemVoltage) * 100;
      if (pct2 <= 3.0) { upgradeTo = s; break; }
    }
    recommendation = `Exceeds 5% — voltage drop is critical. Upsize conductor${upgradeTo ? ` (suggest ${upgradeTo} AWG/kcmil for ≤3%)` : ' significantly'}.`;
  }

  return {
    vdVolts,
    vdPercent,
    endVoltage,
    passes3,
    passes5,
    recommendation,
    method: vdVoltsAccurate !== null ? 'Resistance table (Table 9) + reactance' : 'K-factor approximation',
  };
}

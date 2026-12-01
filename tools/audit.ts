/**
 * Feature audit: which noses, ears, horns, tails… are buried in the body or too small to survive
 * the low-poly mesh? For every species and feature group it measures
 *
 *   protrude — how far the feature's own surface sticks out of everything else (m)
 *   area     — how much of the final mesh's surface the feature owns (m²)
 *   edge     — the final mesh's typical triangle edge (m): anything protruding less than about
 *              half an edge gets flattened away by decimation
 *
 * and, per eye, how far the eyeball's front sits behind the skin.
 *
 *   npx tsx tools/audit.ts            # every species, problems only
 *   npx tsx tools/audit.ts dog cat -v # these species, every feature
 */
import { generateAnimal } from '../src/core/animal';
import { add, len, scale, sub, V3 } from '../src/core/math';
import { surfacePoints } from '../src/core/features';
import { fieldAt, primDist, Prim, Region } from '../src/core/sdf';
import { ownerIndex } from '../src/core/skin';
import { presetRecipe, SPECIES } from '../src/core/species';

export const GROUPS: Record<string, Region[]> = {
  nose: ['nose'],
  ears: ['ear', 'earInner'],
  horns: ['horn'],
  tail: ['tail', 'tailTip'],
  beak: ['beak'],
  trunk: ['trunk'],
  crest: ['crest'],
  spines: ['spine'],
  muzzle: ['muzzle', 'jaw'],
};

export interface Finding {
  species: string;
  feature: string;
  protrude: number;
  area: number;
  edge: number;
  problem: string;
}

export function auditSpecies(key: string, tris?: number): { findings: Finding[]; all: Finding[] } {
  const rc = presetRecipe(key, 1);
  // a small texture: painted (not carved) nostrils, like the real thing, without the bake cost
  rc.mesh.texture = 256;
  if (tris) rc.mesh.tris = tris;
  const an = generateAnimal(rc, { clips: false });
  const prims = an.anatomy.prims;
  const pos = an.body.positions;
  const idx = an.body.indices;
  const own = ownerIndex(prims);
  // per-region area on the final mesh
  const areaBy: Record<string, number> = {};
  let total = 0;
  for (let t = 0; t < idx.length; t += 3) {
    const v = [idx[t], idx[t + 1], idx[t + 2]].map((i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]] as V3);
    const c = scale(add(add(v[0], v[1]), v[2]), 1 / 3);
    const cr = [
      (v[1][1] - v[0][1]) * (v[2][2] - v[0][2]) - (v[1][2] - v[0][2]) * (v[2][1] - v[0][1]),
      (v[1][2] - v[0][2]) * (v[2][0] - v[0][0]) - (v[1][0] - v[0][0]) * (v[2][2] - v[0][2]),
      (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]),
    ];
    const a = Math.hypot(cr[0], cr[1], cr[2]) / 2;
    total += a;
    const r = own(c).prim.region;
    areaBy[r] = (areaBy[r] ?? 0) + a;
  }
  const nTri = idx.length / 3;
  const edgeAvg = Math.sqrt((4 * total) / (Math.sqrt(3) * nTri));
  // local triangle size around a feature: mean edge of the triangles within reach of its prims
  const localEdge = (mine: Prim[]) => {
    let sum = 0;
    let n = 0;
    for (let t = 0; t < idx.length; t += 3) {
      const v = [idx[t], idx[t + 1], idx[t + 2]].map((i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]] as V3);
      const c = scale(add(add(v[0], v[1]), v[2]), 1 / 3);
      if (!mine.some((pr) => primDist(c, pr).d < Math.max(edgeAvg, pr.k))) continue;
      sum += len(sub(v[0], v[1])) + len(sub(v[1], v[2])) + len(sub(v[2], v[0]));
      n += 3;
    }
    return n ? sum / n : edgeAvg;
  };
  const all: Finding[] = [];
  const findings: Finding[] = [];
  for (const [feature, regs] of Object.entries(GROUPS)) {
    const mine = prims.filter((p) => !p.sub && regs.includes(p.region));
    if (!mine.length) continue;
    // features the recipe deliberately leaves out or keeps vestigial
    if (feature === 'muzzle' && rc.head.nose === 'beak') continue;
    if (feature === 'nose' && rc.head.trunk > 0) continue;
    if (feature === 'tail' && rc.tail.length < 0.1) continue;
    if (feature === 'ears' && rc.ears.length < 0.04) continue;
    const others = prims.filter((p) => !regs.includes(p.region));
    let protrude = 0;
    mine.forEach((pr, i) => {
      for (const p of surfacePoints(pr, 60, 17 + i)) protrude = Math.max(protrude, fieldAt(others, p));
    });
    const area = regs.reduce((s, r) => s + (areaBy[r] ?? 0), 0);
    const edge = localEdge(mine);
    const f: Finding = { species: key, feature, protrude, area, edge, problem: '' };
    // muzzles are part of the head by design; judge them by area only
    if (feature !== 'muzzle' && protrude < edge * 0.5) f.problem = `buried (sticks out ${(protrude / edge).toFixed(2)} edges)`;
    else if (area < edge * edge * 0.6) f.problem = `too small (${(area / (edge * edge)).toFixed(2)} triangles of surface)`;
    all.push(f);
    if (f.problem) findings.push(f);
  }
  // eyes: the front of the eyeball should reach the skin
  an.anatomy.eyes.forEach((e, i) => {
    if (rc.eyes.style === 'painted') return;
    const front = add(e.c, scale(e.look, e.r));
    const depth = -fieldAt(prims, front); // > 0: the eyeball's front is under the skin
    const f: Finding = { species: key, feature: `eye${i}`, protrude: -depth, area: e.r, edge: edgeAvg, problem: '' };
    if (depth > e.r * 0.45) f.problem = `eye sunk ${(depth / e.r).toFixed(2)} radii under the skin`;
    else if (e.r < edgeAvg * 0.12) f.problem = `eye tiny (${(e.r / edgeAvg).toFixed(2)} edges)`;
    all.push(f);
    if (f.problem) findings.push(f);
  });
  return { findings, all };
}

const isMain = process.argv[1]?.endsWith('audit.ts');
if (isMain) {
  const args = process.argv.slice(2);
  const verbose = args.includes('-v');
  const keys = args.filter((a) => !a.startsWith('-'));
  const list = keys.length ? keys : Object.keys(SPECIES);
  let bad = 0;
  for (const k of list) {
    const { findings, all } = auditSpecies(k);
    for (const f of verbose ? all : findings) {
      console.log(`${k.padEnd(16)} ${f.feature.padEnd(7)} protrude ${f.protrude.toFixed(4).padStart(8)}  area ${f.area.toExponential(2)}  edge ${f.edge.toFixed(4)}  ${f.problem}`);
    }
    if (findings.length) bad++;
  }
  console.log(`\n${bad} / ${list.length} species with problems`);
}

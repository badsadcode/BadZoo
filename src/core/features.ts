/**
 * Readability: a low-poly mesh flattens anything that sticks out less than about half a
 * triangle. Noses sunk into muzzles, ears hidden in manes and fangs shorter than one facet all
 * vanish — or survive as a smudge of paint. This pass measures how far each small feature
 * protrudes from the rest of the sculpt and, when it is too little for the triangle budget,
 * pushes it out and enlarges it until it reads.
 */
import { add, len, norm, scale, sub, V3 } from './math';
import { fieldAt, primBounds, primDist, Prim, Region } from './sdf';

/** points on a prim's own surface (random points in its box, projected onto the surface) */
export function surfacePoints(pr: Prim, n: number, seed: number): V3[] {
  const b = primBounds(pr);
  let s = seed;
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const out: V3[] = [];
  const e = 1e-4;
  for (let i = 0; i < n; i++) {
    let p: V3 = [0, 1, 2].map((k) => b.min[k] + (b.max[k] - b.min[k]) * rnd()) as V3;
    for (let it = 0; it < 4; it++) {
      const d = primDist(p, pr).d;
      const g = norm([
        primDist([p[0] + e, p[1], p[2]], pr).d - primDist([p[0] - e, p[1], p[2]], pr).d,
        primDist([p[0], p[1] + e, p[2]], pr).d - primDist([p[0], p[1] - e, p[2]], pr).d,
        primDist([p[0], p[1], p[2] + e], pr).d - primDist([p[0], p[1], p[2] - e], pr).d,
      ]);
      p = sub(p, scale(g, d));
    }
    if (Math.abs(primDist(p, pr).d) < 1e-3) out.push(p);
  }
  return out;
}

/**
 * How far a group of prims sticks out of everything else: the largest distance from the rest
 * of the sculpt to any point on the group's surface, and where that happens.
 */
export function protrusion(group: Prim[], others: Prim[], samples = 48): { d: number; at: V3 | null; by: Prim | null } {
  let d = 0;
  let at: V3 | null = null;
  let by: Prim | null = null;
  group.forEach((pr, i) => {
    for (const p of surfacePoints(pr, samples, 17 + i)) {
      const v = fieldAt(others, p);
      if (v > d) {
        d = v;
        at = p;
        by = pr;
      }
    }
  });
  return { d, at, by };
}

/** horn chains: cones joined end to end belong together (a horn, a tusk, one fang each) */
function chains(ps: Prim[]): Prim[][] {
  const parent = ps.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const ends = (p: Prim): V3[] => (p.kind === 'cone' ? [p.a, p.b] : p.kind === 'ell' ? [p.c] : []);
  for (let i = 0; i < ps.length; i++)
    for (let j = i + 1; j < ps.length; j++) {
      const tol = Math.min(...[ps[i], ps[j]].map((p) => (p.kind === 'cone' ? Math.max(p.ra, p.rb) : p.kind === 'ell' ? Math.max(...p.r) : 0))) * 0.5;
      if (ends(ps[i]).some((a) => ends(ps[j]).some((b) => len(sub(a, b)) < tol))) parent[find(i)] = find(j);
    }
  const by: Record<number, Prim[]> = {};
  ps.forEach((p, i) => (by[find(i)] ??= []).push(p));
  return Object.values(by);
}

/** outward direction of a field at p (numerical gradient) */
function gradient(prims: Prim[], p: V3): V3 {
  const e = 1e-3;
  return norm([
    fieldAt(prims, [p[0] + e, p[1], p[2]]) - fieldAt(prims, [p[0] - e, p[1], p[2]]),
    fieldAt(prims, [p[0], p[1] + e, p[2]]) - fieldAt(prims, [p[0], p[1] - e, p[2]]),
    fieldAt(prims, [p[0], p[1], p[2] + e]) - fieldAt(prims, [p[0], p[1], p[2] - e]),
  ]);
}

const centroid = (ps: Prim[]): V3 => {
  let c: V3 = [0, 0, 0];
  for (const p of ps) {
    const b = primBounds(p);
    c = add(c, scale(add(b.min, b.max), 0.5));
  }
  return scale(c, 1 / ps.length);
};

/** grow a prim by `amount` (m) in direction `dir`, keeping where it attaches */
function grow(pr: Prim, dir: V3, amount: number) {
  if (pr.kind === 'cone') {
    // the end farther along `dir` moves out; both radii fatten a little so the tip still shows
    const ta = pr.a[0] * dir[0] + pr.a[1] * dir[1] + pr.a[2] * dir[2];
    const tb = pr.b[0] * dir[0] + pr.b[1] * dir[1] + pr.b[2] * dir[2];
    const axis = norm(sub(pr.b, pr.a));
    const along = Math.abs(axis[0] * dir[0] + axis[1] * dir[1] + axis[2] * dir[2]);
    if (along > 0.5) {
      // pointing outwards: lengthen it
      if (tb >= ta) pr.b = add(pr.b, scale(axis, amount / along));
      else pr.a = sub(pr.a, scale(axis, amount / along));
    } else {
      // lying along the surface: lift the whole cone out
      pr.a = add(pr.a, scale(dir, amount * 0.7));
      pr.b = add(pr.b, scale(dir, amount * 0.7));
    }
    pr.ra *= 1.06;
    pr.rb *= 1.06;
  } else if (pr.kind === 'ell') {
    pr.c = add(pr.c, scale(dir, amount * 0.65));
    const rm = Math.max(pr.r[0], pr.r[1], pr.r[2]);
    const f = 1 + (amount * 0.5) / rm;
    pr.r = [pr.r[0] * f, pr.r[1] * f, pr.r[2] * f];
  }
}

export interface FeatureRule {
  regions: Region[];
  /** required protrusion, in estimated triangle edges */
  edges: number;
  /** don't enlarge beyond this factor of the feature's own size (keeps it in character) */
  maxGrow: number;
}

export const RULES: Record<string, FeatureRule> = {
  nose: { regions: ['nose'], edges: 0.45, maxGrow: 1.0 },
  ears: { regions: ['ear', 'earInner'], edges: 0.55, maxGrow: 1.2 },
  horns: { regions: ['horn'], edges: 0.5, maxGrow: 1.0 },
  crest: { regions: ['crest'], edges: 0.45, maxGrow: 1.0 },
  beak: { regions: ['beak'], edges: 0.45, maxGrow: 1.0 },
};

export interface ReadabilityReport {
  feature: string;
  side: string;
  before: number;
  after: number;
  need: number;
  /** stopped growing at the feature's size limit before reaching `need` */
  capped: boolean;
}

/**
 * Make small features survive the triangle budget. `edge` is the expected edge length of the
 * final mesh (same units as the prims). Features are handled per side (left / right / centre)
 * so a pair of ears is measured ear by ear. `skip` names features the recipe doesn't want (a
 * trunk animal's nose is the trunk tip).
 */
export function ensureReadable(prims: Prim[], edge: number, skip: string[] = []): ReadabilityReport[] {
  const out: ReadabilityReport[] = [];
  for (const [feature, rule] of Object.entries(RULES)) {
    if (skip.includes(feature)) continue;
    const all = prims.filter((p) => !p.sub && rule.regions.includes(p.region));
    if (!all.length) continue;
    // split into sides by centroid x
    const sideOf = (p: Prim) => {
      const b = primBounds(p);
      const x = (b.min[0] + b.max[0]) / 2;
      return x > edge * 0.3 ? 'L' : x < -edge * 0.3 ? 'R' : 'C';
    };
    const sides: Record<string, Prim[]> = {};
    for (const p of all) (sides[sideOf(p)] ??= []).push(p);
    // horns and teeth: measure each piece on its own (a long horn mustn't hide a short fang)
    const groups: [string, Prim[]][] = feature === 'horns' ? chains(all).map((c, i) => [`#${i}`, c]) : Object.entries(sides);
    // a horn grows from its tip; soft features (noses, ears with their inner lining) grow whole
    const tipOnly = feature === 'horns';
    const others = prims.filter((p) => !rule.regions.includes(p.region));
    const need = rule.edges * edge;
    for (const [side, group] of groups) {
      const size0 = Math.max(...group.map((p) => {
        const b = primBounds(p);
        return len(sub(b.max, b.min));
      }));
      let { d, at, by } = protrusion(group, others);
      const before = d;
      let grown = 0;
      for (let it = 0; it < 4 && d < need && grown < rule.maxGrow * size0; it++) {
        const probe = at ?? centroid(group);
        const dir = gradient(others, probe);
        const step = Math.min(need - d + edge * 0.05, rule.maxGrow * size0 - grown);
        const saved = group.map((p) => structuredClone(p));
        if (tipOnly) {
          // the segment that already sticks out furthest (or the chain's last one) carries on
          const tip = by ?? group[group.length - 1];
          grow(tip, tip.kind === 'cone' ? norm(sub(tip.b, tip.a)) : dir, step);
        } else for (const p of group) grow(p, dir, step);
        grown += step;
        const next = protrusion(group, others);
        if (next.d < d) {
          // that made it worse (no clear "outward" from deep inside): undo and stop
          group.forEach((p, i) => Object.assign(p, saved[i]));
          break;
        }
        ({ d, at, by } = next);
      }
      if (before < need) out.push({ feature, side, before, after: d, need, capped: d < need });
    }
  }
  return out;
}

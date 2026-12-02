// Timeline of the Big Ben short (serial "Yang Diremehkan, Ternyata…" #9): shots timed to audio/words.json
// (157 kinetic words, 63.52 s). Camera grammar from the Kentang v3 template: continuous slow push-ins;
// symmetric ease-in-out glides ~23 f; big reframes are cuts; impacts are 7-frame kicks that flip sign every
// frame; no hand-held float.
// Twist of the film: "Big Ben" is the Great Bell (13.7 t), NOT the tower — the tower is the Elizabeth Tower
// (renamed 2012); the bell cracked twice (1856/1857 test, 1859 after install) and stood silent ~4 years.
// Origin of the name (Hall vs Caunt) is NOT certain — the script says "mungkin", never a fact on screen.
// Places (world coords, ground y = D0 = 6): Westminster square around [0, D0, 44] (cobble quay + house fronts),
// the Elizabeth Tower at [24, D0, 54.3] (church/Abbey nave beside it, x 18.5-29.5, z 57-80), the Thames z -30..30
// with Westminster Bridge at x ~ 0, the embankment lawn/field east of town centred [180, D0, 70],
// gate + LONDON sign at [150, D0, 48].
// Scale note: the real tower is 96 m; ours is ~43 m to the spire tip so it fits a 1080x1920 frame from the
// square at fov 42-48. The clock faces sit at D0+21.5, the belfry (Great Bell + its crack) at D0+28.
export const FPS = 30;
export const TOTAL = 1906; // ceil(63.52 * 30)
export const D0 = 6.0; // ground height (m)
export const HALF = 27;
export const FILES = [-1.65, -0.55, 0.55, 1.65];
export const ROW_GAP = 1.3;
export const COUNT = 74;
export const PARK: V3 = [70, D0, -75];
export const FIELD: V3 = [180, D0, 70]; // embankment lawn east of town
export const GATE: V3 = [150, D0, 48]; // field gate + LONDON sign
export const SQUARE: V3 = [0, D0, 44]; // Westminster square
export const TOWER: V3 = [24, D0, 54.3]; // Elizabeth Tower (footprint centre)
export const CLOCK_PT: V3 = [24, D0 + 21.5, 54.3]; // clock faces
export const BELFRY: V3 = [24, D0 + 28, 54.3]; // Great Bell + its crack
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
const lin = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
};

// ---------------- story physics (kept from the bridge template; Big Ben uses no deck physics) ----------------
export const front = (tau: number) => 26 - 1.6 * (tau - 4.4);
export const marchPhase = (tau: number) => ((tau % 1) + 1) % 1;
export const SNAP = 44.2; // "retak lagi" — the second crack (1859); also the second impact kick time
export const DROP0 = 36.35, DROP1 = 36.95;
export const amp = (tau: number) =>
  lin([[14.85, 0], [17.8, 0.07], [21.4, 0.13], [27.4, 0.26], [33.0, 0.46], [SNAP, 0.55], [SNAP + 0.35, 0.0]], tau);
export const stomp = (tau: number) => lin([[21.4, 1.0], [27.4, 1.35], [33, 1.5]], tau);
export const shapeZ = (z: number) => (Math.abs(z) < HALF ? Math.cos((Math.PI * z) / (2 * HALF)) : 0);
export const dropW = (z: number) => smooth((20 - z) / 26);
export const dropU = (tau: number) => (tau < DROP0 ? 0 : Math.min(1, ((tau - DROP0) / (DROP1 - DROP0)) ** 2));
export const DROP_H = 6.6;

export type BridgeState = { bounce: number; drop: number; snap: number; collapsed: boolean };
export const deckY = (z: number, b: BridgeState) => D0 + b.bounce * shapeZ(z) - b.drop * DROP_H * dropW(z);

// ---------------- shots (frames from words.json sentence ends) ----------------
export type Light = "day" | "golden" | "night";
export type Crowd = "field" | "square" | "garden" | "nightfield" | "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 177, light: "golden", crowd: "square", tau: (t) => t }, // HOOK: golden tower wide over the Thames, tourists gaze up
  { id: 2, a: 177, b: 307, light: "day", crowd: "square", tau: (t) => t }, // KESALAHAN DUNIA: square crowd, puzzled
  { id: 3, a: 307, b: 590, light: "day", crowd: "square", tau: (t) => t }, // BUKAN MENARA: low-angle tower -> belfry CU (the bell, 14 ton) -> wide
  { id: 4, a: 590, b: 858, light: "day", crowd: "square", tau: (t) => t }, // ELIZABETH TOWER: crane wide -> clock push -> "2012" card
  { id: 5, a: 858, b: 951, light: "day", crowd: "square", tau: (t) => t }, // MENARA JAM: clock-face CU
  { id: 6, a: 951, b: 1182, light: "golden", crowd: "square", tau: (t) => t }, // RETAK #1: workers at the tower base -> belfry CU on "retak" (t 38.62)
  { id: 7, a: 1182, b: 1432, light: "night", crowd: "nightfield", tau: (t) => t }, // DIAM 4 TAHUN: the silent tower at night -> "diperbaiki" push
  { id: 8, a: 1432, b: 1669, light: "day", crowd: "square", tau: (t) => t }, // ASAL NAMA: the official + wondering crowd, "mungkin" CU (t 51.84)
  { id: 9, a: 1669, b: 1761, light: "day", crowd: "square", tau: (t) => t }, // BERFOTO: tourist photographs the tower (flash on "berfoto", t 56.94)
  { id: 10, a: 1761, b: TOTAL, light: "golden", crowd: "square", tau: (t) => t }, // TWIST: golden finale wide — Elizabeth Tower seen, Big Ben heard (rings on "suara", t 61.52)
];
/** crossfades (frames) at place/time changes; a white 4-frame flash at the start of shot 2 (the hook end) */
export const XFADE: Record<number, number> = { 2: 8, 3: 8, 4: 8, 6: 8, 7: 8, 8: 8, 10: 8 };
export const FLASH_AT = 177;

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** layers to draw at frame f: base shot, plus the next shot fading in during a crossfade */
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

/** the tower world is static: no deck bounce, no collapse, no snap */
export const bridgeState = (id: number, t: number): BridgeState => ({ bounce: 0, drop: 0, snap: 0, collapsed: false });

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
/** reference camera ease: symmetric smootherstep (attack = release, ~10 f each on a 23 f move) */
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const Fz = (id: number, f: number) => front(SHOTS[id - 1].tau(T(f)));
/** push-in factor since f0: the subject grows ~rate per frame; `punch` raises it (with 8 f soft edges) for the first n frames */
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
/** dolly push: camera slides toward the look point by factor k */
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
/** zoom push (camera stays put, for lenses next to walls/houses): tan(fov/2) shrinks by k */
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });
/** a roll-only move on top of an existing framing */
const rolled = (s: (f: number) => Shot, roll: number) => (f: number): Shot => ({ ...s(f), roll });

// near-left anchorage where the bolt lives (kept for world.ts; inert in the tower world)
export const ANCHOR: V3 = [-2.7, D0 + 0.62, -37];
export const snapEnd = (snap: number): V3 => {
  const u = easeOut(snap);
  return [ANCHOR[0] - 0.6 * u, ANCHOR[1] + 5.5 * u - 2.0 * u * u, ANCHOR[2] + 4.5 * u];
};

// ---- framings (f -> camera); each pushes in from the frame its key starts ----
// shot 1 (hook, golden): tower wide from the north bank across the Thames -> push toward the clock
const S1a = (f: number) => dolly([8, D0 + 3, 18], [24, D0 + 14, 54], pushK(f, 0, 0.002), { fov: 48 });
const S1b = (f: number) => dolly([14, D0 + 6, 30], [24, D0 + 20, 54], pushK(f, 90, 0.002), { fov: 44 });
// shot 2 (kesalahan dunia, square): crowd MS with the tower behind -> push toward the tower base
// FIX (full-run QA 2026-12-02): the first S2a aimed at [10,10,52] while the crowd stood at x -5..5.5 and the
// tower at x24 — both ~30 deg off the 9:16 lens axis, so f250 showed only the Abbey nave. The crowd now
// stands at the tower base (x 11.5..19.5, cast.ts) and both S2 keys shoot from the bridge corridor
// (x 0..4, the gap in the riverfront row) across the Thames, tower + crowd in one frame.
const S2a = (f: number) => dolly([0, D0 + 5, 20], [17, D0 + 8, 53], pushK(f, 177, 0.0016), { fov: 48 });
const S2b = (f: number) => dolly([4, D0 + 3, 32], [18, D0 + 6, 53], pushK(f, 240, 0.002), { fov: 44 });
// shot 3 (bukan menara): low-angle up the tower -> belfry CU (the bell) -> wide, tourists pointing
const S3a = (f: number) => dolly([16, D0 + 2, 44], [24, D0 + 24, 54], pushK(f, 307, 0.002), { fov: 44 });
// FIX (QA): the first S3b sat 13 m from the bell on the corner diagonal ([18,26,46]) — the shaft wall filled
// the lower 2/3 and the corner post hid the bell (f450: bell a dark sliver). Due south, 16 m out, the lens
// looks straight through the open south face: bell + crack centred, posts at the frame edges.
const S3b = (f: number) => dolly([24, D0 + 22, 38], [24, D0 + 28.4, 54.3], pushK(f, 450, 0.001), { fov: 40 });
const S3c = (f: number) => dolly([4, D0 + 3, 36], [20, D0 + 12, 54], pushK(f, 537, 0.002), { fov: 46 });
// shot 4 (Elizabeth Tower): high crane wide over square + tower -> clock push on "Elizabeth Tower" -> tighter on "2012"
const S4a = (f: number) => dolly([-6, D0 + 10, 30], [22, D0 + 10, 55], pushK(f, 590, 0.0016), { fov: 46 });
const S4b = (f: number) => dolly([2, D0 + 8, 38], [24, D0 + 18, 54], pushK(f, 674, 0.002), { fov: 42 });
const S4c = (f: number) => zoom([8, D0 + 12, 42], [24, D0 + 21.5, 54], 40, pushK(f, 741, 0.002));
// shot 5 (Menara Jam): clock-face CU
// FIX (QA): the first S5a aimed at the tower centre [24,27.5,54.3] from the south-west ([20,24,44]) — 4 m
// behind the face plane and off its axis, so f900 showed the 3.4 m face huge, cropped and off-centre.
// Due south, aimed at the south face quad itself (z 51.55), the face sits centred at ~40% frame height.
const S5a = (f: number) => dolly([24, D0 + 21.5, 38], [24, D0 + 21.5, 51.55], pushK(f, 858, 0.001), { fov: 40 });
// shot 6 (retak #1, golden): workers at the tower base -> belfry CU, cut on "retak" (t 38.62, f 1159)
// FIX (QA): the first S6a sat 14 m from the base aiming 6 m up the shaft — the 8 m shaft is wider than a
// 9:16 frame at that distance, so f951/f1000/f1050 were 100% wall and the workers only a head sliver.
// From the bridge corridor the workers (base, x 16..27) + shaft both fit; S6b is the due-south belfry CU.
const S6a = (f: number) => dolly([2, D0 + 2, 34], [20, D0 + 4, 52], pushK(f, 951, 0.0016), { fov: 48 });
const S6b = (f: number) => dolly([24, D0 + 22, 38], [24, D0 + 28.4, 54.3], pushK(f, 1145, 0.001), { fov: 40 });
// shot 7 (night, silent tower): night wide, slow push -> closer on "diperbaiki" (t 46.76, f 1403)
const S7a = (f: number) => dolly([0, D0 + 4, 34], [24, D0 + 16, 54], pushK(f, 1182, 0.0016), { fov: 46 });
const S7b = (f: number) => dolly([8, D0 + 8, 40], [24, D0 + 20, 54], pushK(f, 1403, 0.002), { fov: 42 });
// shot 8 (asal nama): the official in the square -> CU, cut on "mungkin" (t 51.84, f 1555)
const S8a = (f: number) => dolly([0, D0 + 2, 40], [6, D0 + 2, 50], pushK(f, 1432, 0.002), { fov: 40 });
const S8b = (f: number) => dolly([2, D0 + 1.9, 45], [4, D0 + 1.7, 49.5], pushK(f, 1555, 0.0025), { fov: 34 });
// shot 9 (berfoto): from behind the tourist toward the tower
// FIX (QA): the first S9a aimed at [20,18,54] while the photographers stood at x -1..5 — ~40 deg off-axis,
// so f1700/f1720 showed only the tower and the flash fired off-frame. The trio now stands on-axis in the
// foreground (cast.ts: kid [10,47] holds the camera, flash at his position) with the tower behind.
const S9a = (f: number) => dolly([2, D0 + 2, 38], [16, D0 + 8, 53], pushK(f, 1669, 0.002), { fov: 46 });
// shot 10 (twist, golden finale): high crane wide -> push toward the clock on "suara" (t 61.52, f 1846)
// FIX (QA): the first S10a ([-2,18,28] look [24,18,56]) cropped the spire and put the finale crowd below
// the frame bottom (f1800). From 52 m out over the river, look at mid-tower: spire + crowd + clock fit.
const S10a = (f: number) => dolly([-2, D0 + 14, 6], [24, D0 + 20, 56], pushK(f, 1761, 0.0016), { fov: 48 });
const S10b = (f: number) => dolly([4, D0 + 8, 34], [24, D0 + 18, 55], pushK(f, 1846, 0.002), { fov: 42 });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 90, dur: 30, s: S1b },
  ],
  2: [
    { f: 177, s: S2a },
    { f: 240, dur: 24, s: S2b },
  ],
  3: [
    { f: 307, s: S3a },
    { f: 450, cut: true, s: S3b }, // cut to the belfry: the bell, "lonceng raksasa"
    { f: 537, cut: true, s: S3c }, // cut wide: "yang tergantung di dalam menara itu"
  ],
  4: [
    { f: 590, s: S4a },
    { f: 674, dur: 24, s: S4b }, // "Elizabeth Tower"
    { f: 741, dur: 24, s: S4c }, // "2012"
  ],
  5: [{ f: 858, s: S5a }],
  6: [
    { f: 951, s: S6a },
    { f: 1145, cut: true, s: S6b }, // cut on "retak" (t 38.62)
  ],
  7: [
    { f: 1182, s: S7a },
    { f: 1403, dur: 24, s: S7b }, // "diperbaiki"
  ],
  8: [
    { f: 1432, s: S8a },
    { f: 1555, cut: true, s: S8b }, // cut on "mungkin"
  ],
  9: [{ f: 1669, s: S9a }],
  10: [
    { f: 1761, s: S10a },
    { f: 1846, dur: 24, s: S10b }, // "suara"
  ],
};

// impact kicks: the image offset flips sign every frame, decays to 0 in 7 f; they start on the first frame
// at/after the event. Two kicks: the bell cracks — first bell (t 38.62) and the replacement (t 44.2, "retak lagi").
const KICKS: [number, number][] = [[38.62, 1.0], [SNAP, 1.2]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
/** frame at which the current key's move has finished (for picking billboard views per key, not per frame) */
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: depth of field + foreground framing ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
const eyesAt = (x: number, z: number) => (f: number): V3 => [x, D0 + 1.6, z];
const clockAt = () => (f: number): V3 => [24, D0 + 21.5, 54.3];
const belfryAt = () => (f: number): V3 => [24, D0 + 28, 54.3];
export const DOF: Dof[] = [
  { f: 0, cInf: 0 }, // hook wide (establishing)
  { f: 90, dur: 30, cInf: 8, focus: clockAt() }, // push toward the clock
  { f: 177, cInf: 0 }, // square wide
  { f: 240, dur: 24, cInf: 10, focus: eyesAt(16, 50.5) }, // crowd MS (crowd moved to the tower base, QA fix)
  { f: 307, cInf: 0 }, // low-angle tower wide
  { f: 450, cInf: 12, focus: belfryAt() }, // belfry CU: the bell sharp
  { f: 537, cInf: 0 }, // wide again
  { f: 590, cInf: 0 }, // crane wide
  { f: 674, dur: 24, cInf: 10, focus: clockAt() }, // "Elizabeth Tower"
  { f: 741, dur: 24, cInf: 12, focus: clockAt() }, // "2012"
  { f: 858, cInf: 12, focus: clockAt() }, // clock-face CU
  { f: 951, cInf: 0 }, // workers at the tower base
  { f: 1145, cInf: 12, focus: belfryAt() }, // belfry CU on "retak"
  { f: 1182, cInf: 0 }, // night wide
  { f: 1403, dur: 24, cInf: 10, focus: clockAt() }, // "diperbaiki"
  { f: 1432, cInf: 0 }, // square wide
  { f: 1555, cInf: 14, focus: eyesAt(4, 49.5) }, // the official CU ("mungkin")
  { f: 1669, cInf: 0 }, // photo wide
  { f: 1761, cInf: 0 }, // finale wide
  { f: 1846, dur: 24, cInf: 8, focus: clockAt() }, // "suara"
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** what the lens focuses on (DOF): the DOF table's focus point, else the camera look point */
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

/** near framing objects: none in v1 (tower/square framings are kept clear of the lens) */
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];

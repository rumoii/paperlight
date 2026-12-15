// Ink-line algorithm: path + seed + progress -> filled outline path string.
// Port of inkStroke / inkFill / noise1 from specimen.html with no browser DOM.
// Same input, same output: safe for frame-by-frame rendering.

type Pt = [number, number];

export type InkOptions = {
  width: number;
  variation: number;
  wobble: number;
  taper: number;
  offset: number;
};

// integer hash -> [-1, 1]
const hash = (n: number): number => {
  n = (n << 13) ^ n;
  // Math.imul keeps 32-bit integer math; plain * overflows doubles and returns a constant.
  const t =
    (Math.imul(n, (Math.imul(Math.imul(n, n), 15731) + 789221) | 0) + 1376312589) &
    0x7fffffff;
  return 1 - t / 1073741824;
};

// smooth value noise, roughly [-1, 1]
export const noise1 = (seed: number, x: number): number => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash(i + seed * 1013) * (1 - u) + hash(i + 1 + seed * 1013) * u;
};

// absolute M / L / C / Z only
const flatten = (d: string): Pt[] => {
  // Match every letter so arcs and relative (lowercase) commands fail loudly instead of drawing wrong.
  const tokens = d.match(/[a-df-z]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  if (!tokens) throw new Error(`Cannot parse path: ${d}`);
  const out: Pt[] = [];
  let cur: Pt = [0, 0];
  let start: Pt = [0, 0];
  let cmd = "";
  let i = 0;
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/^[a-z]$/i.test(tokens[i])) {
      cmd = tokens[i++];
      if (cmd === "z") cmd = "Z";
      if (!/^[MLCZ]$/.test(cmd)) throw new Error(`Unsupported path command: ${cmd} (${d})`);
    }
    if (cmd === "M") {
      cur = [num(), num()];
      start = cur;
      out.push(cur);
      cmd = "L"; // extra coordinates after M are line-tos
    } else if (cmd === "L") {
      cur = [num(), num()];
      out.push(cur);
    } else if (cmd === "C") {
      const p0 = cur;
      const p1: Pt = [num(), num()];
      const p2: Pt = [num(), num()];
      const p3: Pt = [num(), num()];
      for (let s = 1; s <= 24; s++) {
        const t = s / 24;
        const a = (1 - t) ** 3;
        const b = 3 * (1 - t) ** 2 * t;
        const c = 3 * (1 - t) * t * t;
        const e = t ** 3;
        out.push([
          a * p0[0] + b * p1[0] + c * p2[0] + e * p3[0],
          a * p0[1] + b * p1[1] + c * p2[1] + e * p3[1],
        ]);
      }
      cur = p3;
    } else if (cmd === "Z") {
      cur = start;
      out.push(start);
      cmd = "";
    } else {
      throw new Error(`Unsupported path command: ${tokens[i]} (${d})`);
    }
  }
  return out;
};

type Sampled = { L: number; pts: Pt[] };
const cache = new Map<string, Sampled>();

// resample at equal arc length, about one point per 1.2 units
export const samplePath = (d: string): Sampled => {
  const hit = cache.get(d);
  if (hit) return hit;
  const raw = flatten(d);
  const cum = [0];
  for (let k = 1; k < raw.length; k++) {
    cum.push(cum[k - 1] + Math.hypot(raw[k][0] - raw[k - 1][0], raw[k][1] - raw[k - 1][1]));
  }
  const L = cum[cum.length - 1];
  const n = Math.max(6, Math.ceil(L / 1.2));
  const pts: Pt[] = [];
  let seg = 1;
  for (let k = 0; k <= n; k++) {
    const s = (L * k) / n;
    while (seg < raw.length - 1 && cum[seg] < s) seg++;
    const span = cum[seg] - cum[seg - 1] || 1;
    const t = Math.min(1, Math.max(0, (s - cum[seg - 1]) / span));
    pts.push([
      raw[seg - 1][0] + (raw[seg][0] - raw[seg - 1][0]) * t,
      raw[seg - 1][1] + (raw[seg][1] - raw[seg - 1][1]) * t,
    ]);
  }
  const r = { L, pts };
  cache.set(d, r);
  return r;
};

const fmt = (p: Pt) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;

// one ink stroke: centerline jitter, varying width, tapered ends
export const inkStroke = (
  d: string,
  o: InkOptions,
  seed: number,
  progress = 1,
): string => {
  if (progress <= 0) return "";
  const { L, pts } = samplePath(d);
  const n = pts.length - 1;
  const last = Math.max(1, Math.floor(n * progress));
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= last; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const nx = -ty;
    const ny = tx;
    const s = (L * i) / n;
    const j =
      o.wobble * noise1(seed, s / 11) + o.wobble * 0.35 * noise1(seed + 7, s / 3.5);
    const cx = pts[i][0] + nx * j;
    const cy = pts[i][1] + ny * j;
    const along = i / n;
    const endT = Math.min(along, 1 - along) * L;
    const taper = 1 - o.taper * (1 - Math.min(1, endT / 5));
    const w =
      (o.width * (1 + o.variation * noise1(seed + 31, s / 9)) * Math.max(0.25, taper)) /
      2;
    left.push([cx + nx * w, cy + ny * w]);
    right.push([cx - nx * w, cy - ny * w]);
  }
  return `M${left.map(fmt).join("L")}L${right.reverse().map(fmt).join("L")}Z`;
};

// fill shape: offset and wobbled so it does not sit exactly inside the lines
export const inkFill = (d: string, o: InkOptions, seed: number): string => {
  const { pts } = samplePath(d);
  const dx = o.offset * (0.6 + 0.4 * noise1(seed + 3, 1.7));
  const dy = o.offset * 0.7 * (0.6 + 0.4 * noise1(seed + 5, 2.3));
  return `M${pts
    .map((p, i) => {
      const j = o.wobble * 1.2 * noise1(seed + 11, i / 9);
      return fmt([p[0] + dx + j, p[1] + dy - j * 0.6]);
    })
    .join("L")}Z`;
};

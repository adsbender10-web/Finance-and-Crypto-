// Small helpers + SVG art generators shared by the sections.

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const fmt = (n, d = 2) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export const big = (n) =>
  n >= 1e12 ? "$" + (n / 1e12).toFixed(2) + "T" : n >= 1e9 ? "$" + (n / 1e9).toFixed(2) + "B" : "$" + (n / 1e6).toFixed(2) + "M";

export const priceFmt = (p) => (p >= 100 ? fmt(p) : p >= 1 ? fmt(p, 3) : fmt(p, 4));

export const num = (v) => parseFloat(String(v).replace(/,/g, "")) || 0;

export function series(seed, n, vol, drift) {
  const r = rng(seed);
  let v = 100;
  const a = [];
  for (let i = 0; i < n; i++) {
    v += (r() - 0.5) * vol + drift;
    a.push(v);
  }
  return a;
}

export function pts(a, w, h, pt = 8, pb = 8) {
  const mn = Math.min(...a), mx = Math.max(...a), sx = w / (a.length - 1);
  return a.map((v, i) => [i * sx, pt + ((mx - v) / (mx - mn || 1)) * (h - pt - pb)]);
}

// Green area chart (portfolio + phone)
export function areaSvg(a, w, h, id, pb = 0) {
  const p = pts(a, w, h, 10, pb);
  const d = p.map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" ");
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22c55e" stop-opacity=".45"/><stop offset="1" stop-color="#22c55e" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="#22c55e" stroke-width="2.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
}

export function sparkPoints(a) {
  return pts(a, 100, 30, 3, 3).map((x) => x[0].toFixed(1) + "," + x[1].toFixed(1)).join(" ");
}

// ---------- Mountains (auth art + insights images) ----------
function ridge(r, w, base, amp, peaks, jag) {
  let d = `M0 ${base}`;
  const n = 60;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    let y = base;
    peaks.forEach(([px, ph, pw]) => {
      y -= ph * Math.max(0, 1 - Math.abs(x - px) / pw);
    });
    y += (r() - 0.5) * jag;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export function mountainsSvg(seed, W, H, opts = {}) {
  const r = rng(seed), id = "m" + seed + Math.floor(r() * 1e6);
  const sunX = opts.sunX ?? W * 0.72, sunY = opts.sunY ?? H * 0.2;
  const main = [[W * 0.56, H * 0.5, W * 0.34], [W * 0.7, H * 0.36, W * 0.22], [W * 0.3, H * 0.26, W * 0.26], [W * 0.92, H * 0.22, W * 0.2]];
  let s = `<defs>
   <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5651f"/><stop offset=".35" stop-color="#7a3a14"/><stop offset=".7" stop-color="#2a160b"/><stop offset="1" stop-color="#0c0a09"/></linearGradient>
   <radialGradient id="${id}g" cx="${sunX / W}" cy="${sunY / H}" r=".6"><stop offset="0" stop-color="#ffb36b" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a20" stop-opacity="0"/></radialGradient>
   <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#140e0a"/><stop offset=".5" stop-color="#3a2315"/><stop offset=".62" stop-color="#9a5524"/><stop offset=".8" stop-color="#5a3219"/><stop offset="1" stop-color="#22150d"/></linearGradient>
   <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${id}s)"/><rect width="${W}" height="${H}" fill="url(#${id}g)"/>`;
  s += `<path d="${ridge(r, W, H * 0.62, 0, [[W * 0.15, H * 0.12, W * 0.2], [W * 0.45, H * 0.08, W * 0.2], [W * 0.9, H * 0.14, W * 0.22]], 8)} L${W} ${H} L0 ${H}Z" fill="#3a2318" opacity=".9"/>`;
  s += `<path d="${ridge(r, W, H * 0.85, 0, main, 10)} L${W} ${H} L0 ${H}Z" fill="url(#${id}a)"/>`;
  s += `<path d="${ridge(r, W, H * 0.9, 0, [[W * 0.38, H * 0.36, W * 0.22], [W * 0.88, H * 0.3, W * 0.2]], 9)} L${W} ${H} L0 ${H}Z" fill="#24160e" opacity=".85"/>`;
  s += `<path d="${ridge(r, W, H * 0.92, 0, [[W * 0.1, H * 0.2, W * 0.3], [W * 0.65, H * 0.12, W * 0.35]], 12)} L${W} ${H} L0 ${H}Z" fill="#120d0a"/>`;
  s += `<path d="${ridge(r, W, H * 1.02, 0, [[W * 0.35, H * 0.14, W * 0.4], [W * 0.95, H * 0.18, W * 0.3]], 10)} L${W} ${H} L0 ${H}Z" fill="#070606"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#${id}f)"/>`;
  if (opts.extra) s += opts.extra;
  return s;
}

// ---------- Insights images ----------
export const insightImg1 = mountainsSvg(77, 400, 200, {
  sunX: 300,
  sunY: 30,
  extra: `
   <defs><radialGradient id="bc" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".45" stop-color="#d8962f"/><stop offset="1" stop-color="#5c3608"/></radialGradient></defs>
   <rect width="400" height="200" fill="#000" opacity=".25"/>
   <ellipse cx="190" cy="190" rx="90" ry="10" fill="#000" opacity=".6"/>
   <circle cx="190" cy="104" r="78" fill="#4a2a06"/><circle cx="190" cy="100" r="76" fill="url(#bc)"/>
   <circle cx="190" cy="100" r="62" fill="none" stroke="#7a4a0e" stroke-width="3" stroke-dasharray="3 5" opacity=".7"/>
   <text x="190" y="128" font-family="Inter,Arial" font-size="80" font-weight="800" fill="#7a4a0e" text-anchor="middle" opacity=".85">₿</text>
   <text x="188" y="125" font-family="Inter,Arial" font-size="80" font-weight="800" fill="#ffd98a" text-anchor="middle" opacity=".55">₿</text>`,
});

export const insightImg2 = (() => {
  const r = rng(9);
  let p = 150, c = "";
  for (let i = 0; i < 34; i++) {
    const o = p, m = (r() - 0.38) * 18, cl = o - m, hi = Math.min(o, cl) - r() * 10, lo = Math.max(o, cl) + r() * 10, x = 12 + i * 11.4, up = cl < o, col = up ? "#22c55e" : "#ef4444";
    c += `<line x1="${x}" x2="${x}" y1="${hi}" y2="${lo}" stroke="${col}" stroke-width="1.3"/><rect x="${x - 3.4}" y="${Math.min(o, cl)}" width="6.8" height="${Math.max(2, Math.abs(cl - o))}" fill="${col}"/>`;
    p = Math.max(30, cl);
  }
  return `<rect width="400" height="200" fill="#0a0a0b"/><radialGradient id="cg"><stop offset="0" stop-color="#1c2a1f"/><stop offset="1" stop-color="#0a0a0b"/></radialGradient><rect width="400" height="200" fill="url(#cg)"/>${c}`;
})();

export const insightImg3 = mountainsSvg(91, 400, 200, { sunX: 120, sunY: 40 });

// ---------- Earn: coin stacks ----------
export const coinStackSvg = (() => {
  let h = `<defs><linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3d06"/><stop offset=".35" stop-color="#e08a2a"/><stop offset=".6" stop-color="#b8650f"/><stop offset="1" stop-color="#5a2a03"/></linearGradient>
  <radialGradient id="ct" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd18a"/><stop offset="1" stop-color="#c9741a"/></radialGradient>
  <radialGradient id="cb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffcf7a"/><stop offset=".55" stop-color="#f08a1c"/><stop offset="1" stop-color="#8a4200"/></radialGradient>
  <radialGradient id="cgl"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="150" cy="150" rx="150" ry="110" fill="url(#cgl)"/>`;
  function stack(x, yb, n, rx, ry, t) {
    for (let i = 0; i < n; i++) {
      const y = yb - i * t;
      h += `<path d="M${x - rx} ${y - t} v${t} a${rx} ${ry} 0 0 0 ${rx * 2} 0 v${-t}z" fill="url(#cs)"/><path d="M${x - rx} ${y - t + t * 0.55} a${rx} ${ry} 0 0 0 ${rx * 2} 0" stroke="#5a2a03" stroke-opacity=".5" fill="none"/>`;
      h += `<ellipse cx="${x}" cy="${y - t}" rx="${rx}" ry="${ry}" fill="url(#ct)"/>`;
    }
    h += `<ellipse cx="${x}" cy="${yb - n * t}" rx="${rx * 0.72}" ry="${ry * 0.62}" fill="none" stroke="#a45a10" stroke-opacity=".6"/>`;
  }
  stack(85, 220, 6, 52, 17, 12);
  stack(190, 232, 5, 56, 18, 12);
  stack(135, 175, 3, 48, 15, 11);
  h += `<g transform="rotate(10 165 70)"><circle cx="168" cy="74" r="52" fill="#7a3a00"/><circle cx="165" cy="70" r="52" fill="url(#cb)"/><circle cx="165" cy="70" r="42" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><text x="165" y="92" font-family="Inter,Arial" font-weight="800" font-size="62" fill="#fff" text-anchor="middle">₿</text></g>`;
  return h;
})();

// ---------- Learn: cubes + coin ----------
export const learnArtSvg = (() => {
  function cube(x, y, a, c1, c2, c3) {
    const h = a * 0.58;
    return `<path d="M${x} ${y} l${a} ${-h} l${a} ${h} l${-a} ${h}z" fill="${c1}"/><path d="M${x} ${y} l${a} ${h} v${a * 1.1} l${-a} ${-h} z" fill="${c2}"/><path d="M${x + a} ${y + h} l${a} ${-h} v${a * 1.1} l${-a} ${h}z" fill="${c3}"/>`;
  }
  return `<defs><radialGradient id="lg"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>
   <radialGradient id="lc" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffd08a"/><stop offset=".5" stop-color="#f08a1c"/><stop offset="1" stop-color="#8a4200"/></radialGradient></defs>
   <ellipse cx="170" cy="250" rx="160" ry="90" fill="url(#lg)"/>
   ${cube(150, 70, 72, "#ffb35c", "#e0761a", "#a24f08")}
   ${cube(46, 196, 80, "#ffa94a", "#d96d14", "#9a4806")}
   <ellipse cx="130" cy="203" rx="58" ry="16" fill="#000" opacity=".35"/>
   <circle cx="134" cy="160" r="56" fill="#7a3a00"/><circle cx="130" cy="156" r="56" fill="url(#lc)"/>
   <circle cx="130" cy="156" r="45" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
   <text x="130" y="180" font-family="Inter,Arial" font-weight="800" font-size="64" fill="#fff" text-anchor="middle">₿</text>`;
})();

// ---------- About: building ----------
export const buildingSvg = (() => {
  const cx = 470, top = 30, bot = 420, lx = 150, ltop = 150, rx = 700, rtop = -10;
  let h = `<defs><linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2b30"/><stop offset="1" stop-color="#09090a"/></linearGradient>
   <radialGradient id="bgl" cx=".7" cy=".1" r=".7"><stop offset="0" stop-color="#5a3010" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#b85a10"/></linearGradient></defs>
   <rect width="700" height="420" fill="url(#bgl)"/>
   <path d="M${lx} ${ltop} L${cx} ${top} L${cx} ${bot} L${lx} ${bot}Z" fill="url(#bs)"/>
   <path d="M${cx} ${top} L${rx} ${rtop} L${rx} ${bot} L${cx} ${bot}Z" fill="#0d0d0f"/>`;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14, x = lx + (cx - lx) * t, y = ltop + (top - ltop) * t;
    h += `<line x1="${x}" y1="${y}" x2="${x}" y2="${bot}" stroke="#3c3c42" stroke-width="${1 + t * 1.5}"/>`;
  }
  for (let f = 1; f <= 6; f++) {
    const k = f * 44;
    h += `<path d="M${lx} ${ltop + k} L${cx} ${top + k}" stroke="#1c1c20" stroke-width="5"/>`;
  }
  h += `<path d="M${lx} ${ltop} L${cx} ${top} L${cx} ${top + 16} L${lx} ${ltop + 12}Z" fill="#6a6a72" opacity=".8"/>`;
  const r = rng(5);
  for (let i = 0; i < 14; i++)
    for (let f = 2; f < 6; f++)
      if (r() > 0.72) {
        const t = i / 14, t2 = (i + 1) / 14, x1 = lx + (cx - lx) * t, x2 = lx + (cx - lx) * t2, y1 = ltop + (top - ltop) * t + f * 44 + 8, y2 = ltop + (top - ltop) * t2 + f * 44 + 8;
        h += `<path d="M${x1 + 2} ${y1} L${x2 - 2} ${y2} L${x2 - 2} ${y2 + 30} L${x1 + 2} ${y1 + 30}Z" fill="url(#win)" opacity="${0.25 + r() * 0.35}"/>`;
      }
  for (let i = 0; i < 4; i++)
    for (let f = 0; f < 6; f++) {
      const t = i / 4, t2 = (i + 0.82) / 4, x1 = cx + (rx - cx) * t + 6, x2 = cx + (rx - cx) * t2, y1 = top + (rtop - top) * t + 30 + f * 62, y2 = top + (rtop - top) * t2 + 30 + f * 62;
      h += `<path d="M${x1} ${y1} L${x2} ${y2} L${x2} ${y2 + 50} L${x1} ${y1 + 50}Z" fill="url(#win)" opacity="${0.55 + ((i + f) % 3) * 0.15}"/>`;
    }
  h += `<g transform="translate(395 150) skewY(-12)"><rect x="-8" y="-8" width="76" height="86" fill="#000" opacity=".25"/><path d="M52 14a30 30 0 1 0 0 42" fill="none" stroke="#ff8a1f" stroke-width="20" stroke-linecap="round"/></g>`;
  h += `<circle cx="425" cy="185" r="60" fill="#ff8a1f" opacity=".12"/>`;
  return h;
})();

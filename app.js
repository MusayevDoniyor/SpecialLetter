(() => {
  "use strict";

  const PARAMS = new URLSearchParams(window.location.search);
  const RAW_MSG = (PARAMS.get("msg") || (PARAMS.get("to") ? `for ${PARAMS.get("to")}` : "") || "for you")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, 24);
  const RAW_FROM = (PARAMS.get("from") || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 20);
  const NOTE = (PARAMS.get("note") || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 72);
  const FROM = RAW_FROM || "anonym";
  const MESSAGE = RAW_MSG || "for you";
  const SPEED = 1.5;
  const RAMP = " .,:;-~=+*ox%#&@";
  const EXTRA = "♥*+·-|_✦~";
  const CHARS = Array.from(new Set((RAMP + EXTRA + MESSAGE + "— " + FROM + NOTE).split("")));
  const CHAR_INDEX = Object.fromEntries(CHARS.map((c, i) => [c, i]));
  const N_RAMP = RAMP.length;

  const beat = (x) => x / SPEED;
  const T_SLIDE_IN = [beat(0.0), beat(1.9)];
  const T_TYPE = beat(1.4);
  const T_CUR_IN = [beat(2.5), beat(4.2)];
  const T_CLICK = beat(4.6);
  const T_DRAG = [beat(5.05), beat(6.5)];
  const T_CUR_OUT = [beat(6.6), beat(7.4)];
  const T_SLIDE = [beat(6.7), beat(8.1)];
  const T_RISE = [beat(7.1), beat(9.9)];
  const T_BLOOM = [beat(9.0), beat(11.9)];
  const T_SHINE = [beat(10.9), beat(12.6)];
  const T_HIDE = [beat(10.1), beat(11.9)];
  const TYPE_STEP = 0.075 / SPEED;

  const ENV_HW = 0.80;
  const ENV_H = 0.88;
  const ENV_Y0_START = -0.40;
  const ENV_Y0_FINAL = 0.13;
  const FLAP_DEPTH = 0.56 * ENV_H;
  const HEART_SIZE = 0.15;
  const ROSE_R = 0.36;
  const ROSE_Y = -0.60;
  const ROSE_GROW = 1.4;
  const ROSE_Y_FINAL = -0.36;
  const PIVOT_FINAL = 0.95;

  const WHITE = [1.0, 1.0, 1.0];
  const BLACK = [0.0, 0.0, 0.0];
  const CURSOR_PTS = [
    [0, 0],
    [0, 16],
    [3.8, 12.4],
    [6.6, 18.6],
    [9.0, 17.6],
    [6.3, 11.6],
    [11.4, 11.4],
  ];

  const THEMES = [
    {
      name: "Classic Crimson",
      paper: [1.00, 0.78, 0.70],
      paperFlap: [1.00, 0.84, 0.76],
      lining: [0.70, 0.30, 0.40],
      interior: [0.55, 0.20, 0.24],
      rayGold: [1.00, 0.70, 0.30],
      roseDark: [0.40, 0.00, 0.07],
      roseMid: [1.00, 0.08, 0.20],
      roseLight: [1.00, 0.58, 0.62],
      leafDark: [0.04, 0.30, 0.10],
      leafLight: [0.45, 0.95, 0.40],
      starAccent: [0.78, 0.62, 1.00],
      starWarm: [1.00, 0.86, 0.65],
      textCol: [1.00, 0.25, 0.40],
      petalCol: [1.00, 0.24, 0.36],
    },
    {
      name: "Sakura Blush",
      paper: [1.00, 0.88, 0.92],
      paperFlap: [1.00, 0.93, 0.96],
      lining: [0.82, 0.44, 0.60],
      interior: [0.62, 0.26, 0.42],
      rayGold: [1.00, 0.80, 0.72],
      roseDark: [0.50, 0.08, 0.28],
      roseMid: [1.00, 0.42, 0.66],
      roseLight: [1.00, 0.84, 0.92],
      leafDark: [0.06, 0.34, 0.22],
      leafLight: [0.52, 0.92, 0.68],
      starAccent: [0.74, 0.84, 1.00],
      starWarm: [1.00, 0.84, 0.90],
      textCol: [1.00, 0.46, 0.68],
      petalCol: [1.00, 0.56, 0.74],
    },
    {
      name: "Midnight Violet",
      paper: [0.90, 0.82, 1.00],
      paperFlap: [0.95, 0.89, 1.00],
      lining: [0.54, 0.30, 0.76],
      interior: [0.36, 0.16, 0.54],
      rayGold: [1.00, 0.78, 0.42],
      roseDark: [0.26, 0.02, 0.42],
      roseMid: [0.78, 0.18, 0.92],
      roseLight: [1.00, 0.68, 0.98],
      leafDark: [0.05, 0.28, 0.26],
      leafLight: [0.42, 0.90, 0.78],
      starAccent: [0.72, 0.62, 1.00],
      starWarm: [1.00, 0.88, 0.62],
      textCol: [0.88, 0.42, 1.00],
      petalCol: [0.85, 0.38, 0.96],
    },
    {
      name: "Golden Velvet",
      paper: [1.00, 0.90, 0.74],
      paperFlap: [1.00, 0.94, 0.82],
      lining: [0.74, 0.44, 0.18],
      interior: [0.52, 0.26, 0.10],
      rayGold: [1.00, 0.82, 0.36],
      roseDark: [0.44, 0.12, 0.02],
      roseMid: [1.00, 0.56, 0.12],
      roseLight: [1.00, 0.92, 0.56],
      leafDark: [0.08, 0.32, 0.10],
      leafLight: [0.58, 0.92, 0.36],
      starAccent: [1.00, 0.86, 0.52],
      starWarm: [1.00, 0.95, 0.82],
      textCol: [1.00, 0.72, 0.26],
      petalCol: [1.00, 0.68, 0.28],
    },
  ];

  // Deterministic PRNG (Mulberry32) so particle layouts match cleanly across resizes
  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const prog = (t, a, b) => clamp01((t - a) / (b - a));
  const smooth = (x) => x * x * (3 - 2 * x);
  const easeOut = (x) => 1 - (1 - x) ** 3;
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2);
  const lerp = (a, b, x) => a + (b - a) * x;

  function sstep(e0, e1, x) {
    const k = clamp01((x - e0) / (e1 - e0));
    return k * k * (3 - 2 * k);
  }

  function bezier(p0, p1, p2, p3, s) {
    const u = 1 - s;
    const u2 = u * u;
    const s2 = s * s;
    return [
      u2 * u * p0[0] + 3 * u2 * s * p1[0] + 3 * u * s2 * p2[0] + s2 * s * p3[0],
      u2 * u * p0[1] + 3 * u2 * s * p1[1] + 3 * u * s2 * p2[1] + s2 * s * p3[1],
    ];
  }

  function heartbeat(t) {
    const ph = t % 1.05;
    return (
      Math.exp(-(((ph - 0.15) / 0.06) ** 2)) +
      0.6 * Math.exp(-(((ph - 0.38) / 0.06) ** 2))
    );
  }

  function sdPolygon(px, py, pts) {
    let d = (px - pts[0][0]) ** 2 + (py - pts[0][1]) ** 2;
    let s = 1;
    let j = pts.length - 1;
    for (let i = 0; i < pts.length; i++) {
      const ex = pts[j][0] - pts[i][0];
      const ey = pts[j][1] - pts[i][1];
      const wx = px - pts[i][0];
      const wy = py - pts[i][1];
      const h = clamp01((wx * ex + wy * ey) / (ex * ex + ey * ey));
      const bx = wx - ex * h;
      const by = wy - ey * h;
      const dist2 = bx * bx + by * by;
      if (dist2 < d) d = dist2;
      const c1 = py >= pts[i][1];
      const c2 = py < pts[j][1];
      const c3 = ex * wy > ey * wx;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
      j = i;
    }
    return s * Math.sqrt(d);
  }

  class Scene {
    constructor(W, H, seed = 7, themeIdx = 0) {
      this.W = W;
      this.H = H;
      this.theme = THEMES[themeIdx] || THEMES[0];

      const minDim = Math.min(W, H);
      this.fontSize = Math.max(10, Math.min(15, Math.round(minDim / 70)));
      this.fontStr = `600 ${this.fontSize}px ui-monospace, "Cascadia Mono", "Consolas", "DejaVu Sans Mono", monospace`;

      // Measure monospace cell cleanly
      const probe = document.createElement("canvas").getContext("2d");
      probe.font = this.fontStr;
      this.cw = Math.max(6, Math.round(probe.measureText("M").width));
      this.ch = Math.max(10, Math.round(this.fontSize * 1.18));

      this.C = Math.max(8, Math.floor(W / this.cw));
      this.R = Math.max(8, Math.floor(H / this.ch));
      const { R, C } = this;
      this.N = R * C;
      this.ox = Math.floor((W - C * this.cw) / 2);
      this.oy = Math.floor((H - R * this.ch) / 2);
      this.S = Math.min(W / 2.0, H / 2.15);
      this.umax = W / 2 / this.S;
      this.vmax = H / 2 / this.S;

      this.xs = new Float32Array(C);
      this.ys = new Float32Array(R);
      this.au = new Float32Array(C);
      this.inx = new Uint8Array(C);
      for (let c = 0; c < C; c++) {
        const u = ((c + 0.5) * this.cw + this.ox - W / 2) / this.S;
        this.xs[c] = u;
        const au = Math.abs(u) / ENV_HW;
        this.au[c] = au;
        this.inx[c] = au <= 1 ? 1 : 0;
      }
      for (let r = 0; r < R; r++) {
        this.ys[r] = ((r + 0.5) * this.ch + this.oy - H / 2) / this.S;
      }

      // Pre-allocated typed grid buffers (zero GC per frame)
      this.lum = new Float32Array(this.N);
      this.colR = new Float32Array(this.N);
      this.colG = new Float32Array(this.N);
      this.colB = new Float32Array(this.N);
      this.chr = new Int16Array(this.N);
      this.pid = new Int16Array(this.N);

      this.vignette = new Float32Array(this.N);
      const invU2 = 1 / Math.max(this.umax * this.umax, 1e-4);
      const invV2 = 1 / Math.max(this.vmax * this.vmax, 1e-4);
      for (let r = 0; r < R; r++) {
        const vv = this.ys[r] * this.ys[r] * invV2;
        const rowOff = r * C;
        for (let c = 0; c < C; c++) {
          const rad = this.xs[c] * this.xs[c] * invU2 + vv;
          const vig = 1.0 - 0.14 * rad;
          this.vignette[rowOff + c] = vig < 0.72 ? 0.72 : vig > 1.0 ? 1.0 : vig;
        }
      }

      const rng = makeRng(seed);
      this.noiseU = new Float32Array(this.N);
      this.noise = new Float32Array(this.N);
      this.flick = new Float32Array(this.N);
      this.reveal = new Float32Array(this.N);
      this.scramble = new Int16Array(this.N);
      this.liningPat = new Uint8Array(this.N);
      this.envKeep = new Uint8Array(this.N);
      this.envEdge = new Uint8Array(this.N);

      for (let r = 0; r < R; r++) {
        const rowFrac = r / R;
        const rowOff = r * C;
        for (let c = 0; c < C; c++) {
          const idx = rowOff + c;
          const nu = rng();
          this.noiseU[idx] = nu;
          this.noise[idx] = nu - 0.5;
          this.flick[idx] = rng() * 6.2831853;
          this.reveal[idx] = (0.15 + 1.25 * (0.55 * rng() + 0.45 * rowFrac)) / SPEED;
          this.scramble[idx] = 5 + Math.floor(rng() * (N_RAMP - 5));
          this.liningPat[idx] = r % 4 === 1 && (((r >> 2) % 2) * 5 + c) % 10 === 0 ? 1 : 0;
        }
      }

      const nStars = Math.max(24, Math.floor(this.N / 75));
      this.stars = [];
      for (let i = 0; i < nStars; i++) {
        this.stars.push({
          r: Math.floor(rng() * R),
          c: Math.floor(rng() * C),
          ph: rng() * 6.2831853,
          sp: 0.6 + rng() * 1.8,
          tint: rng(),
        });
      }

      const burstChars = ["♥", "♥", "*", "+", "·"];
      this.burst = [];
      for (let i = 0; i < 52; i++) {
        this.burst.push({
          ang: rng() * 6.2831853,
          spd: 0.25 + rng() * 0.75,
          life: 0.7 + rng() * 0.9,
          ch: burstChars[Math.floor(rng() * burstChars.length)],
          hue: rng(),
        });
      }

      this.sparkles = [];
      for (let i = 0; i < 40; i++) {
        this.sparkles.push({ P: 1.1 + rng() * 1.7, ph: rng() });
      }
      this._sparkleCache = new Map();

      this.floaters = [];
      for (let i = 0; i < 14; i++) {
        const sign = rng() < 0.5 ? -1 : 1;
        this.floaters.push({
          x0: (0.42 + rng() * 0.43) * sign,
          off: rng(),
          P: 3.5 + rng() * 2.0,
          ph: rng() * 6.2831853,
        });
      }

      const petalGlyphs = ["*", "~", "·", "♥"];
      this.petals = [];
      for (let i = 0; i < 12; i++) {
        this.petals.push({
          x0: -0.95 + rng() * 1.9,
          off: rng(),
          P: 5.2 + rng() * 3.3,
          ph: rng() * 6.2831853,
          ch: petalGlyphs[Math.floor(rng() * petalGlyphs.length)],
        });
      }

      this.userBursts = [];
      this.tiltX = 0;
      this.tiltY = 0;

      // Offscreen canvases for crisp ASCII pass + GPU-accelerated bloom pass
      this.asciiCanvas = document.createElement("canvas");
      this.asciiCanvas.width = W;
      this.asciiCanvas.height = H;
      this.asciiCtx = this.asciiCanvas.getContext("2d", { alpha: false });

      this.glowCanvas = document.createElement("canvas");
      this.glowCanvas.width = Math.max(1, Math.floor(W / 4));
      this.glowCanvas.height = Math.max(1, Math.floor(H / 4));
      this.glowCtx = this.glowCanvas.getContext("2d", { alpha: false });
    }

    addClickBurst(pxX, pxY, tNow) {
      const x = (pxX - this.W / 2) / this.S;
      const y = (pxY - this.H / 2) / this.S;
      const glyphs = ["♥", "♥", "✦", "*", "+"];
      const particles = [];
      for (let i = 0; i < 28; i++) {
        particles.push({
          ang: Math.random() * 6.2831853,
          spd: 0.18 + Math.random() * 0.54,
          life: 0.55 + Math.random() * 0.70,
          ch: glyphs[Math.floor(Math.random() * glyphs.length)],
          hue: Math.random(),
        });
      }
      this.userBursts.push({ tClick: tNow, cx: x, cy: y, particles });
    }

    cell(x, y) {
      const c = Math.floor((x * this.S + this.W / 2 - this.ox) / this.cw);
      const r = Math.floor((y * this.S + this.H / 2 - this.oy) / this.ch);
      return [r, c];
    }

    regionBounds(x, y, rx, ry) {
      const [r0raw, c0raw] = this.cell(x - rx, y - ry);
      const [r1raw, c1raw] = this.cell(x + rx, y + ry);
      const r0 = Math.max(0, r0raw);
      const r1 = Math.min(this.R, r1raw + 1);
      const c0 = Math.max(0, c0raw);
      const c1 = Math.min(this.C, c1raw + 1);
      if (r0 >= r1 || c0 >= c1) return null;
      return [r0, r1, c0, c1];
    }

    setPixel(idx, l, col) {
      this.lum[idx] = l;
      this.colR[idx] = col[0];
      this.colG[idx] = col[1];
      this.colB[idx] = col[2];
      this.chr[idx] = -1;
    }

    put(r, c, ch, col, l = 1.0) {
      if (r >= 0 && r < this.R && c >= 0 && c < this.C) {
        const idx = r * this.C + c;
        this.chr[idx] = CHAR_INDEX[ch];
        this.colR[idx] = col[0];
        this.colG[idx] = col[1];
        this.colB[idx] = col[2];
        this.lum[idx] = l;
      }
    }

    drawStars(t) {
      const fade = smooth(prog(t, 0.3, 2.2));
      if (fade <= 0) return;
      const th = this.theme;
      const dc = Math.round(-(this.tiltX || 0) * 3.5);
      const dr = Math.round(-(this.tiltY || 0) * 2.5);
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        const b = ((0.5 + 0.5 * Math.sin(t * s.sp + s.ph)) ** 3) * 0.58 * fade;
        if (b <= 0.06) continue;
        const ch = b > 0.50 ? "✦" : b > 0.36 ? "+" : b > 0.18 ? "·" : ".";
        const col = s.tint < 0.35 ? th.starWarm : s.tint < 0.55 ? WHITE : th.starAccent;
        const rr = ((s.r + dr) % this.R + this.R) % this.R;
        const cc = ((s.c + dc) % this.C + this.C) % this.C;
        this.put(rr, cc, ch, col, b);
      }
    }

    drawRays(t, hx, hy, amt, Rr = ROSE_R) {
      if (amt <= 0) return;
      const b = this.regionBounds(hx, hy, Rr + 1.15, Rr + 1.15);
      if (!b) return;
      const [r0, r1, c0, c1] = b;
      const gold = this.theme.rayGold;
      for (let r = r0; r < r1; r++) {
        const dy = this.ys[r] - hy;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const dx = this.xs[c] - hx;
          const dist = Math.hypot(dx, dy);
          const phi = Math.atan2(dy, dx);
          const ray =
            (0.5 + 0.5 * Math.cos(12 * phi + 0.35 * t)) ** 12 +
            0.7 * (0.5 + 0.5 * Math.cos(7 * phi - 0.22 * t + 1.3)) ** 16;
          const fall = sstep(Rr * 0.95, Rr * 1.3, dist) * Math.exp(-(dist - Rr) / 0.32);
          const l = 0.34 * ray * fall * amt;
          if (l > 0.06) this.setPixel(rowOff + c, l, gold);
        }
      }
    }

    drawEnvBack(ey0, cFlap) {
      const { R, C, ys, au, inx, envKeep, envEdge, liningPat, noise } = this;
      const th = this.theme;
      const heartIdx = CHAR_INDEX["♥"];
      const heartCol = [th.roseMid[0] * 0.78, th.roseMid[1] * 0.78, th.roseMid[2] * 0.78];

      if (cFlap < 0) {
        const k = -cFlap;
        const tip = ey0 + FLAP_DEPTH * cFlap;
        for (let r = 0; r < R; r++) {
          const v = ys[r];
          if (v > ey0) continue;
          const rowOff = r * C;
          for (let c = 0; c < C; c++) {
            if (!inx[c]) continue;
            const line = ey0 + (tip - ey0) * (1 - au[c]);
            if (v < line) continue;
            const idx = rowOff + c;
            const depth = clamp01((ey0 - v) / (FLAP_DEPTH * k + 1e-6));
            let l = 0.08 + 0.08 * k + 0.06 * depth + 0.02 * noise[idx];
            const isEdge = v - line < 0.03;
            if (isEdge) l += 0.22;
            if (envKeep[idx]) {
              this.setPixel(idx, l, th.lining);
              if (k > 0.35 && liningPat[idx] && !isEdge) {
                this.chr[idx] = heartIdx;
                this.colR[idx] = heartCol[0];
                this.colG[idx] = heartCol[1];
                this.colB[idx] = heartCol[2];
                this.lum[idx] = 0.45 * k;
              }
            } else if (envEdge[idx]) {
              this.setPixel(idx, 0.95, th.rayGold);
            }
          }
        }
      }

      const ym = ey0 + 0.52 * ENV_H;
      for (let r = 0; r < R; r++) {
        const v = ys[r];
        if (v < ey0 || v >= ym) continue;
        const rowOff = r * C;
        for (let c = 0; c < C; c++) {
          if (!inx[c]) continue;
          const topLine = ey0 + (ym - ey0) * (1 - au[c]);
          if (v >= topLine) continue;
          const idx = rowOff + c;
          const depth = clamp01((v - ey0) / (ym - ey0));
          if (envKeep[idx]) {
            this.setPixel(idx, 0.18 + 0.14 * (1 - depth), th.interior);
          } else if (envEdge[idx]) {
            this.setPixel(idx, 0.95, th.rayGold);
          }
        }
      }
    }

    clipEnvelopePocket(ey0, hideAmt) {
      if (hideAmt >= 0.96) return;
      const revealLower = smooth(prog(hideAmt, 0.22, 0.94));
      const ey1 = ey0 + ENV_H;
      const { R, C, xs, ys } = this;
      for (let r = 0; r < R; r++) {
        const v = ys[r];
        if (v < ey0) continue;
        const rowOff = r * C;
        const belowBottom = v > ey1 - 0.015;
        for (let c = 0; c < C; c++) {
          if (!belowBottom && Math.abs(xs[c]) <= ENV_HW - 0.015) continue;
          const idx = rowOff + c;
          if (this.lum[idx] > 0.01) {
            this.lum[idx] *= revealLower;
            if (this.lum[idx] <= 0.02) {
              this.lum[idx] = 0;
              this.chr[idx] = -1;
            }
          }
        }
      }
    }

    drawEnvFront(ey0, cFlap, hideAmt = 0) {
      const { R, C, xs, ys, au, inx, envKeep, envEdge, noise } = this;
      const ey1 = ey0 + ENV_H;
      const ym = ey0 + 0.52 * ENV_H;
      const th = this.theme;
      const opaqueMask = hideAmt < 0.08;

      for (let r = 0; r < R; r++) {
        const v = ys[r];
        if (v < ey0 || v > ey1) continue;
        const rowOff = r * C;
        for (let c = 0; c < C; c++) {
          if (!inx[c]) continue;
          const a = au[c];
          const topLine = ey0 + (ym - ey0) * (1 - a);
          if (v < topLine) continue;
          const idx = rowOff + c;
          const botLine = ey1 - (ey1 - ym) * (1 - a);
          const isBottom = v >= botLine;
          let l = isBottom
            ? 0.50 + 0.08 * ((v - ym) / (ey1 - ym))
            : xs[c] < 0
              ? 0.30
              : 0.38;
          const dsh = botLine - v;
          if (!isBottom && dsh < 0.06) {
            l *= 0.45 + 0.55 * clamp01(dsh / 0.06);
          }
          if (isBottom && v - botLine < 0.03) l = 0.78;
          if (v - topLine < 0.03) l = 0.75;
          const border = Math.min(ENV_HW - Math.abs(xs[c]), v - ey0, ey1 - v);
          if (border < 0.02) l = 0.72;
          if (envKeep[idx]) {
            this.setPixel(idx, l + 0.03 * noise[idx], th.paper);
          } else if (envEdge[idx]) {
            this.setPixel(idx, 0.95, th.rayGold);
          } else if (opaqueMask) {
            this.setPixel(idx, 0.0, BLACK);
          }
        }
      }

      if (cFlap > 0) {
        const tip = ey0 + FLAP_DEPTH * cFlap;
        for (let r = 0; r < R; r++) {
          const v = ys[r];
          if (v < ey0 || v > tip + 0.06 * cFlap) continue;
          const rowOff = r * C;
          for (let c = 0; c < C; c++) {
            if (!inx[c]) continue;
            const idx = rowOff + c;
            const line = ey0 + (tip - ey0) * (1 - au[c]);
            if (v > line && v - line < 0.06 * cFlap && envKeep[idx]) {
              const topLine = ey0 + (ym - ey0) * (1 - au[c]);
              if (v >= topLine && v <= ey1) this.lum[idx] *= 0.45;
            } else if (v >= ey0 && v <= line) {
              const depth = clamp01((v - ey0) / (tip - ey0 + 1e-6));
              let l = 0.42 + 0.18 * cFlap - 0.08 * depth;
              if (line - v < 0.03) l = 0.8;
              if (envKeep[idx]) {
                this.setPixel(idx, l + 0.03 * noise[idx], th.paperFlap);
              } else if (envEdge[idx]) {
                this.setPixel(idx, 0.95, th.rayGold);
              } else if (opaqueMask) {
                this.setPixel(idx, 0.0, BLACK);
              }
            }
          }
        }
      }
    }

    drawHeart(cx, cy, size, alpha) {
      const b = this.regionBounds(cx, cy, size * 1.55, size * 1.55);
      if (!b) return;
      const [r0, r1, c0, c1] = b;
      const th = this.theme;
      for (let r = r0; r < r1; r++) {
        const y = -(this.ys[r] - cy) / size + 0.12;
        const yo = (y - 0.12) / 1.22 + 0.12;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const x = (this.xs[c] - cx) / size;
          const x2 = x * x;
          const y2 = y * y;
          const F = (x2 + y2 - 1) ** 3 - x2 * y2 * y;
          const idx = rowOff + c;
          if (F <= 0) {
            const hl = Math.exp(-(((x + 0.42) ** 2 + (y - 0.45) ** 2) / 0.12));
            const depth = clamp01(-F * 4);
            const l = clamp01((0.62 + 0.3 * depth + 0.4 * hl) * alpha);
            this.lum[idx] = l;
            this.colR[idx] = th.roseMid[0] + (th.roseLight[0] - th.roseMid[0]) * hl;
            this.colG[idx] = th.roseMid[1] + (th.roseLight[1] - th.roseMid[1]) * hl;
            this.colB[idx] = th.roseMid[2] + (th.roseLight[2] - th.roseMid[2]) * hl;
            this.chr[idx] = -1;
          } else if (alpha > 0.5) {
            const xo = x / 1.22;
            const ring = (xo * xo + yo * yo - 1) ** 3 - xo * xo * yo ** 3 <= 0;
            if (ring) this.setPixel(idx, 0.0, BLACK);
          }
        }
      }
    }

    drawText(t, ey0) {
      const spaced = MESSAGE.length <= 10 ? MESSAGE.split("").join(" ") : MESSAGE;
      const n = spaced.length;
      const [r, cMid] = this.cell(0.0, ey0 + 0.80 * ENV_H);
      const c0 = cMid - Math.floor(n / 2);

      const rStart = Math.max(0, r - 1);
      const rEnd = Math.min(this.R, r + 2);
      const cStart = Math.max(0, c0 - 3);
      const cEnd = Math.min(this.C, c0 + n + 3);
      for (let rr = rStart; rr < rEnd; rr++) {
        const rowOff = rr * this.C;
        for (let cc = cStart; cc < cEnd; cc++) {
          const idx = rowOff + cc;
          if (this.envKeep[idx]) this.setPixel(idx, 0.0, BLACK);
        }
      }

      if (t < T_TYPE) return;
      const th = this.theme;
      const shown = Math.floor((t - T_TYPE) / TYPE_STEP);
      const shimmerPos = ((t - T_TYPE) * 3.0) % Math.max(n + 6, 1);
      const lim = Math.min(shown, n);
      for (let i = 0; i < lim; i++) {
        const ch = spaced[i];
        const cc = c0 + i;
        if (ch !== " " && r >= 0 && r < this.R && cc >= 0 && cc < this.C && this.envKeep[r * this.C + cc]) {
          const dist = Math.abs(i - shimmerPos);
          const boost = shown > n ? Math.max(0.0, 1.0 - dist / 2.2) : 0.0;
          const col = [
            th.textCol[0] + (1 - th.textCol[0]) * (0.45 * boost),
            th.textCol[1] + (1 - th.textCol[1]) * (0.45 * boost),
            th.textCol[2] + (1 - th.textCol[2]) * (0.45 * boost),
          ];
          this.put(r, cc, ch, col, 1.0);
        }
      }
      if (shown <= n + 8 && Math.floor(t * 4) % 2 === 0) {
        const cc = c0 + Math.min(shown, n);
        if (r >= 0 && r < this.R && cc >= 0 && cc < this.C && this.envKeep[r * this.C + cc]) {
          this.put(r, cc, "_", th.roseLight, 1.0);
        }
      }
      if (shown > n) {
        const pulse = 0.55 + 0.45 * Math.sin((t - T_TYPE) * 4.5);
        for (const dc of [-2, n + 1]) {
          const cc = c0 + dc;
          if (r >= 0 && r < this.R && cc >= 0 && cc < this.C && this.envKeep[r * this.C + cc]) {
            this.put(r, cc, "♥", th.roseLight, pulse);
          }
        }
      }
    }

    drawNote(t, ey0) {
      if (!NOTE) return;
      const maxLine = 24, lines = [];
      let line = "";
      for (const word of NOTE.split(/\s+/)) {
        const next = line ? `${line} ${word}` : word;
        if (next.length > maxLine && line) { lines.push(line); line = word; }
        else line = next;
      }
      if (line) lines.push(line);
      const clipped = lines.slice(0, 3);
      const start = T_TYPE + Math.min(MESSAGE.length, 24) * TYPE_STEP + 0.18;
      const shown = Math.max(0, Math.floor((t - start) / TYPE_STEP));
      const midRow = this.R - 10;
      const firstRow = midRow - Math.floor((clipped.length - 1) / 2);
      let cursor = 0;
      for (let i = 0; i < clipped.length; i++) {
        const text = clipped[i], [_, midCol] = this.cell(0, 0);
        const firstCol = midCol - Math.floor(text.length / 2);
        for (let j = 0; j < text.length; j++, cursor++) {
          if (cursor >= shown) return;
          if (text[j] !== " ") this.put(firstRow + i, firstCol + j, text[j], this.theme.textCol, 0.84);
        }
        cursor++;
      }
    }

    drawLeaf(px, pv, ca, sa, bx, by, theta, L, Wd, curl, b) {
      if (!b) return;
      const [r0, r1, c0, c1] = b;
      const cs = Math.cos(theta);
      const sn = Math.sin(theta);
      const th = this.theme;
      for (let r = r0; r < r1; r++) {
        const dv = this.ys[r] - pv;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const du = this.xs[c] - px;
          const Ur = px + du * ca + dv * sa;
          const Vr = pv - du * sa + dv * ca;
          const dx = Ur - bx;
          const dy = Vr - by;
          const al = dx * cs + dy * sn;
          const q = al / L;
          if (q <= 0 || q >= 1) continue;
          const ac = -dx * sn + dy * cs - curl * Wd * q * q;
          const hw = Wd * Math.max(Math.sin(Math.PI * clamp01(q)), 0) ** 0.85 + 1e-6;
          if (Math.abs(ac) >= hw) continue;
          const side = ac / hw;
          const absSide = Math.abs(side);
          const veinFrac = ((q - absSide * 0.35) * 7) % 1;
          const vein = Math.abs((veinFrac < 0 ? veinFrac + 1 : veinFrac) - 0.5) < 0.1 ? 1 : 0;
          let l = 0.45 + 0.28 * (side < 0 ? 1 : 0) + 0.15 * (1 - absSide);
          if (absSide < 0.14) l = 0.22;
          l -= 0.12 * vein;
          if (absSide > 0.86) l = 0.15;
          const lc = clamp01(l);
          const idx = rowOff + c;
          this.lum[idx] = l;
          this.colR[idx] = th.leafDark[0] + (th.leafLight[0] - th.leafDark[0]) * lc;
          this.colG[idx] = th.leafDark[1] + (th.leafLight[1] - th.leafDark[1]) * lc;
          this.colB[idx] = th.leafDark[2] + (th.leafLight[2] - th.leafDark[2]) * lc;
          this.chr[idx] = -1;
        }
      }
    }

    drawRose(t, px, pv, hv, bloom, grow, sway, shine, Rh = ROSE_R) {
      const k = Rh / ROSE_R;
      const ca = Math.cos(sway);
      const sa = Math.sin(sway);
      const th = this.theme;
      const length = pv - hv;
      const bend = 0.04 * k;
      const half = 0.042 * k;

      const stemB = this.regionBounds(px, (pv + hv) * 0.5, Rh * 1.6, Math.abs(pv - hv) * 0.5 + Rh * 0.8);
      if (stemB) {
        const [r0, r1, c0, c1] = stemB;
        const invLen = 1 / Math.max(length, 1e-3);
        for (let r = r0; r < r1; r++) {
          const dv = this.ys[r] - pv;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const du = this.xs[c] - px;
            const Ur = px + du * ca + dv * sa;
            const Vr = pv - du * sa + dv * ca;
            const s = (pv - Vr) * invLen;
            if (s < 0 || s > 1) continue;
            const xs = px + bend * Math.sin(Math.PI * s);
            const d = (Ur - xs) / half;
            if (Math.abs(d) >= 1) continue;
            let l = 0.42 + 0.4 * (1 - d * d) - 0.18 * d;
            if (Math.abs(d) > 0.75) l = 0.2;
            const lc = clamp01(l);
            const idx = rowOff + c;
            this.lum[idx] = l;
            this.colR[idx] = th.leafDark[0] + (th.leafLight[0] - th.leafDark[0]) * lc;
            this.colG[idx] = th.leafDark[1] + (th.leafLight[1] - th.leafDark[1]) * lc;
            this.colB[idx] = th.leafDark[2] + (th.leafLight[2] - th.leafDark[2]) * lc;
            this.chr[idx] = -1;
          }
        }

        const thornCol = [th.leafLight[0] * 0.65, th.leafLight[1] * 0.65, th.leafLight[2] * 0.65];
        for (const [sl, sgn] of [[0.28, -1], [0.47, 1], [0.66, -1]]) {
          const tx = px + bend * Math.sin(Math.PI * sl) + sgn * half * 0.8;
          const ty = pv - sl * length;
          const sz = 0.05 * k * grow;
          if (sz <= 0.005) continue;
          const tb = this.regionBounds(
            px - sa * (ty - pv) + ca * (tx - px),
            pv + ca * (ty - pv) + sa * (tx - px),
            sz * 1.6,
            sz * 1.6
          );
          if (!tb) continue;
          const pts = [[tx, ty - sz * 0.5], [tx + sgn * sz, ty - sz * 1.1], [tx, ty + sz * 0.5]];
          for (let r = tb[0]; r < tb[1]; r++) {
            const dv = this.ys[r] - pv;
            const rowOff = r * this.C;
            for (let c = tb[2]; c < tb[3]; c++) {
              const du = this.xs[c] - px;
              if (sdPolygon(px + du * ca + dv * sa, pv - du * sa + dv * ca, pts) < 0) {
                this.setPixel(rowOff + c, 0.45, thornCol);
              }
            }
          }
        }

        if (grow > 0) {
          for (const [sl, angL, flip] of [[0.36, -0.35, 1], [0.58, Math.PI + 0.4, -1]]) {
            const bx = px + bend * Math.sin(Math.PI * sl);
            const by = pv - sl * length;
            const lLen = 0.42 * k * grow;
            const cxL = bx + 0.5 * lLen * Math.cos(angL);
            const cyL = by + 0.5 * lLen * Math.sin(angL);
            const wxL = px + ca * (cxL - px) - sa * (cyL - pv);
            const wyL = pv + sa * (cxL - px) + ca * (cyL - pv);
            const lb = this.regionBounds(wxL, wyL, lLen * 0.75, lLen * 0.75);
            this.drawLeaf(px, pv, ca, sa, bx, by, angL, lLen, 0.13 * k * grow, 0.5 * flip, lb);
          }
        }
      }

      const o = smooth(bloom);
      const hxS = px - sa * (hv - pv);
      const hyS = pv + ca * (hv - pv);
      const reg = this.regionBounds(hxS, hyS, Rh * 1.32, Rh * 1.32);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;

      for (let r = r0; r < r1; r++) {
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) this.pid[rowOff + c] = -1;
      }

      const sweep = ((t * 0.3) % 1.0) * 3.6 - 1.8;
      const pulse = 1 + 0.10 * shine * (0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 2.4));
      let order = 0;

      const paintPetalCell = (idx, baseLum, tone, glint) => {
        const lumM = clamp01((baseLum + 0.3 * glint) * pulse);
        const lc = clamp01(lumM * 1.25 * tone);
        let cr = th.roseDark[0] + (th.roseMid[0] - th.roseDark[0]) * lc;
        let cg = th.roseDark[1] + (th.roseMid[1] - th.roseDark[1]) * lc;
        let cb = th.roseDark[2] + (th.roseMid[2] - th.roseDark[2]) * lc;
        const hi = clamp01((lumM - 0.78) * 2.5);
        if (hi > 0) {
          cr += (th.roseLight[0] - cr) * hi;
          cg += (th.roseLight[1] - cg) * hi;
          cb += (th.roseLight[2] - cb) * hi;
        }
        this.lum[idx] = lumM;
        this.colR[idx] = cr;
        this.colG[idx] = cg;
        this.colB[idx] = cb;
        this.chr[idx] = -1;
        this.pid[idx] = order;
      };

      const drawEllPetal = (cx, cy, rx, ry, rot, ruffle, tone, lumFn) => {
        order++;
        const c_ = Math.cos(rot);
        const s_ = Math.sin(rot);
        for (let r = r0; r < r1; r++) {
          const dv = this.ys[r] - pv;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const du = this.xs[c] - px;
            const Ur = px + du * ca + dv * sa;
            const Vr = pv - du * sa + dv * ca;
            const x = (Ur - px) / Rh;
            const y = (Vr - hv) / Rh;
            const dx = x - cx;
            const dy = y - cy;
            const qx = (dx * c_ + dy * s_) / rx;
            const qy = (-dx * s_ + dy * c_) / ry;
            let e = qx * qx + qy * qy;
            if (ruffle) e *= 1 + ruffle * Math.sin(7 * Math.atan2(qy, qx) + cx * 9);
            if (e >= 1) continue;
            const glint = Math.exp(-((((x + y) * 0.707 - sweep) / 0.12) ** 2)) * shine;
            paintPetalCell(rowOff + c, lumFn(qx, qy, e), tone, glint);
          }
        }
      };

      if (o > 0.25) {
        for (const sgn of [-1, 1]) {
          drawEllPetal(
            sgn * lerp(0.32, 0.84, o),
            lerp(0.05, 0.28, o),
            lerp(0.24, 0.42, o),
            0.46,
            sgn * lerp(0.15, 0.95, o),
            0.09 * o,
            0.82,
            (qx, qy, e) => {
              let l = 0.48 + 0.18 * clamp01(0.3 - qy * 0.6);
              if (qy < 0.25) l += 0.28 * sstep(0.60, 0.85, Math.sqrt(e));
              return l;
            }
          );
        }
      }

      for (const sgn of [-1, 1]) {
        drawEllPetal(
          sgn * lerp(0.2, 0.68, o),
          lerp(-0.05, 0.14, o),
          lerp(0.28, 0.46, o),
          0.5,
          sgn * lerp(0.05, 0.7, o),
          0.06 * o,
          0.9,
          (qx, qy, e) => {
            let l = 0.6 + 0.2 * clamp01(0.4 - qy * 0.7);
            if (qy < 0.3) l += 0.35 * sstep(0.55, 0.8, Math.sqrt(e));
            return l;
          }
        );
      }

      for (const [cx, cy, r_] of [[-0.46, -0.42, 0.42], [0.46, -0.42, 0.42], [0.0, -0.66, 0.5]]) {
        drawEllPetal(
          cx * lerp(0.3, 1, o),
          lerp(-0.3, cy, o),
          lerp(0.25, r_ * 1.15, o),
          lerp(0.25, r_ * 0.85, o),
          0.0,
          0.07 * o,
          0.85,
          (qx, qy, e) => {
            let l = 0.58 + 0.18 * clamp01(-qy);
            if (qy < 0.15) l += 0.4 * sstep(0.55, 0.78, Math.sqrt(e));
            return l;
          }
        );
      }

      drawEllPetal(
        0.0,
        lerp(-0.42, -0.46, o),
        lerp(0.3, 0.36, o),
        lerp(0.48, 0.3, o),
        0.0,
        0.0,
        1.0,
        (qx, qy, e) => {
          const rad = Math.sqrt(e);
          const thA = Math.atan2(qy, qx);
          const f = (rad * 2.6 - thA / (2 * Math.PI) + 10.0) % 1.0;
          return Math.abs(f - 0.5) > 0.36 ? 0.12 : 0.55 + 0.4 * rad;
        }
      );

      // Cup body (right, left, lip)
      const cupRx = lerp(0.34, 0.82, o);
      const cupCy = lerp(-0.02, -0.08, o);
      const cupRy = 0.66;
      const rimBase = lerp(-0.18, -0.3, o);
      const seamBase = 0.18 * lerp(0.4, 1, o);
      const orderRight = ++order;
      const orderLeft = ++order;
      const orderLip = ++order;

      for (let r = r0; r < r1; r++) {
        const dv = this.ys[r] - pv;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const du = this.xs[c] - px;
          const Ur = px + du * ca + dv * sa;
          const Vr = pv - du * sa + dv * ca;
          const x = (Ur - px) / Rh;
          const y = (Vr - hv) / Rh;
          const qx = x / cupRx;
          const qy = (y - cupCy) / cupRy;
          if (qx * qx + qy * qy >= 1) continue;
          const rimY = rimBase + 0.07 * o * Math.cos(x * 6.5) + 0.12 * qx * qx;
          if (y < rimY) continue;
          const seam = seamBase - 0.35 * (y - rimY) * o;
          const shade = 0.55 + 0.3 * clamp01(1 - Math.abs(qx + 0.3)) - 0.15 * clamp01(qy);
          const glint = Math.exp(-((((x + y) * 0.707 - sweep) / 0.12) ** 2)) * shine;
          const idx = rowOff + c;
          if (x > seam) {
            order = orderRight;
            paintPetalCell(idx, shade * 0.9, 0.9, glint);
          } else {
            order = orderLeft;
            paintPetalCell(idx, shade + 0.08, 1.0, glint);
          }
          if (y - rimY < 0.11) {
            order = orderLip;
            paintPetalCell(idx, 0.97, 1.1, glint);
          }
        }
      }

      // Petal edge silhouette pass
      for (let r = r0; r < r1; r++) {
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const idx = rowOff + c;
          const cur = this.pid[idx];
          if (cur < 0) continue;
          const up = r > r0 ? this.pid[idx - this.C] : -1;
          const dn = r + 1 < r1 ? this.pid[idx + this.C] : -1;
          const lf = c > c0 ? this.pid[idx - 1] : -1;
          const rt = c + 1 < c1 ? this.pid[idx + 1] : -1;
          if (up < cur || dn < cur || lf < cur || rt < cur) {
            this.setPixel(idx, 0.16, th.roseDark);
          }
        }
      }

      const sepLen = lerp(0.3, 0.45, o);
      for (const deg of [28, 75, 105, 152]) {
        this.drawLeaf(px, pv, ca, sa, px, hv + 0.5 * Rh, (deg * Math.PI) / 180, sepLen * Rh, 0.035 * k, 0.0, reg);
      }
    }

    drawSparkles(t, hx, hy, amt, Rr = ROSE_R) {
      if (amt <= 0) return;
      const varmRatio = this.cw / this.ch;
      const col = this.theme.starWarm;
      for (let k = 0; k < this.sparkles.length; k++) {
        const sp = this.sparkles[k];
        const pos = t / sp.P + sp.ph;
        const cyc = Math.floor(pos);
        const b = (Math.sin(Math.PI * (pos - cyc)) ** 4) * amt;
        if (b < 0.08) continue;
        const key = `${k}:${cyc}`;
        let cached = this._sparkleCache.get(key);
        if (!cached) {
          const rnd = makeRng(k * 7919 + cyc + 1);
          cached = [rnd() * 6.2831853, 1.15 + rnd() * 1.05];
          if (this._sparkleCache.size > 1024) this._sparkleCache.clear();
          this._sparkleCache.set(key, cached);
        }
        const rad = Rr * cached[1];
        const [r, c] = this.cell(hx + rad * Math.cos(cached[0]), hy + rad * Math.sin(cached[0]) * 0.9);
        const arm = Math.round(b * 3.5);
        const varm = Math.round(arm * varmRatio * 1.2);
        for (let j = 1; j <= arm; j++) {
          const fl = b * (1 - j / (arm + 1));
          this.put(r, c - j, "-", col, fl);
          this.put(r, c + j, "-", col, fl);
        }
        for (let j = 1; j <= varm; j++) {
          const fl = b * (1 - j / (varm + 1));
          this.put(r - j, c, "|", col, fl);
          this.put(r + j, c, "|", col, fl);
        }
        this.put(r, c, b > 0.55 ? "✦" : b > 0.25 ? "+" : "·", col, b);
      }
    }

    drawFloaters(t, ey0, amt, base) {
      if (amt <= 0) return;
      const th = this.theme;
      for (let i = 0; i < this.floaters.length; i++) {
        const f = this.floaters[i];
        let local = ((t - T_SHINE[0]) / f.P + f.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt;
        if (a < 0.1) continue;
        const x = f.x0 + 0.06 * Math.sin(6.2831853 * local * 1.3 + f.ph);
        const y = (base === undefined ? ey0 - 0.02 : base) - local * 1.3;
        const [r, c] = this.cell(x, y);
        const blend = 0.5 + 0.5 * Math.sin(f.ph);
        const col = [
          th.roseMid[0] + (th.roseLight[0] - th.roseMid[0]) * blend,
          th.roseMid[1] + (th.roseLight[1] - th.roseMid[1]) * blend,
          th.roseMid[2] + (th.roseLight[2] - th.roseMid[2]) * blend,
        ];
        this.put(r, c, "♥", col, a);
      }
    }

    drawFallingPetals(t, amt) {
      if (amt <= 0) return;
      const th = this.theme;
      const span = Math.max(this.vmax * 2.1, 1.8);
      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        let local = ((t - T_BLOOM[1]) / p.P + p.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt * 0.72;
        if (a < 0.08) continue;
        const x = p.x0 + 0.14 * Math.sin(6.2831853 * local * 1.6 + p.ph);
        const y = -this.vmax + local * span;
        const [r, c] = this.cell(x, y);
        const blend = 0.35 + 0.35 * Math.cos(p.ph + local * 6.2831853);
        const col = [
          th.petalCol[0] + (th.roseLight[0] - th.petalCol[0]) * blend,
          th.petalCol[1] + (th.roseLight[1] - th.petalCol[1]) * blend,
          th.petalCol[2] + (th.roseLight[2] - th.petalCol[2]) * blend,
        ];
        this.put(r, c, p.ch, col, a);
      }
    }

    drawBurst(t, hx, hy) {
      const tau = t - (T_CLICK + 0.08);
      if (tau <= 0 || tau > 1.8) return;
      const th = this.theme;
      for (let i = 0; i < this.burst.length; i++) {
        const b = this.burst[i];
        if (tau > b.life) continue;
        const x = hx + Math.cos(b.ang) * b.spd * tau;
        const y = hy + Math.sin(b.ang) * b.spd * tau * 0.9 + 0.55 * tau * tau;
        const fade = 1 - tau / b.life;
        const col = [
          th.roseMid[0] + (th.rayGold[0] - th.roseMid[0]) * b.hue,
          th.roseMid[1] + (th.rayGold[1] - th.roseMid[1]) * b.hue,
          th.roseMid[2] + (th.rayGold[2] - th.roseMid[2]) * b.hue,
        ];
        const [r, c] = this.cell(x, y);
        this.put(r, c, b.ch, col, fade);
      }
    }

    drawUserBursts(t) {
      if (!this.userBursts.length) return;
      const th = this.theme;
      const alive = [];
      for (let bIdx = 0; bIdx < this.userBursts.length; bIdx++) {
        const ub = this.userBursts[bIdx];
        const tau = t - ub.tClick;
        if (tau < 0 || tau > 1.5) continue;
        alive.push(ub);
        if (tau < 0.55) {
          const reg = this.regionBounds(ub.cx, ub.cy, 0.65, 0.65);
          if (reg) {
            const rad = 0.03 + 0.45 * easeOut(tau / 0.55);
            const fade = 1 - tau / 0.55;
            for (let r = reg[0]; r < reg[1]; r++) {
              const dy = this.ys[r] - ub.cy;
              const rowOff = r * this.C;
              for (let c = reg[2]; c < reg[3]; c++) {
                const dist = Math.hypot(this.xs[c] - ub.cx, dy);
                const ring = Math.exp(-(((dist - rad) / 0.022) ** 2)) * fade;
                if (ring > 0.22) this.setPixel(rowOff + c, ring, th.roseLight);
              }
            }
          }
        }
        for (let i = 0; i < ub.particles.length; i++) {
          const p = ub.particles[i];
          if (tau > p.life) continue;
          const x = ub.cx + Math.cos(p.ang) * p.spd * tau;
          const y = ub.cy + Math.sin(p.ang) * p.spd * tau * 0.9 + 0.45 * tau * tau;
          const fade = 1 - tau / p.life;
          const col = [
            th.roseMid[0] + (th.rayGold[0] - th.roseMid[0]) * p.hue,
            th.roseMid[1] + (th.rayGold[1] - th.roseMid[1]) * p.hue,
            th.roseMid[2] + (th.rayGold[2] - th.roseMid[2]) * p.hue,
          ];
          const [r, c] = this.cell(x, y);
          this.put(r, c, p.ch, col, fade);
        }
      }
      this.userBursts = alive;
    }

    drawRipple(t, cx, cy) {
      if (!(t > T_CLICK && t < T_CLICK + 0.72)) return;
      const reg = this.regionBounds(cx, cy, 0.72, 0.72);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;
      for (const delay of [0.0, 0.12]) {
        const tau = t - T_CLICK - delay;
        if (tau <= 0 || tau >= 0.6) continue;
        const rad = 0.04 + 0.6 * easeOut(tau / 0.6);
        const fade = 1 - tau / 0.6;
        for (let r = r0; r < r1; r++) {
          const dy = this.ys[r] - cy;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const dist = Math.hypot(this.xs[c] - cx, dy);
            const ring = Math.exp(-(((dist - rad) / 0.022) ** 2)) * fade;
            if (ring > 0.25) this.setPixel(rowOff + c, ring, this.theme.roseLight);
          }
        }
      }
    }

    drawCursor(x, y, scale) {
      const k = 0.023 * scale;
      const b = this.regionBounds(x + 6.0 * k, y + 9.5 * k, 9.0 * k + 0.05, 11.5 * k + 0.05);
      if (!b) return;
      const pts = CURSOR_PTS.map(([px, py]) => [x + px * k, y + py * k]);
      for (let r = b[0]; r < b[1]; r++) {
        const py = this.ys[r];
        const rowOff = r * this.C;
        for (let c = b[2]; c < b[3]; c++) {
          const d = sdPolygon(this.xs[c], py, pts);
          if (d < 0) {
            this.setPixel(rowOff + c, 0.85 + 0.15 * clamp01(-d / 0.03), WHITE);
          } else if (d < 0.032) {
            this.setPixel(rowOff + c, 0.0, BLACK);
          }
        }
      }
    }

    render(t, displayCtx) {
      this.lum.fill(0);
      this.colR.fill(0);
      this.colG.fill(0);
      this.colB.fill(0);
      this.chr.fill(-1);

      const hide = easeInOut(prog(t, T_HIDE[0], T_HIDE[1]));
      const ey0 = lerp(ENV_Y0_START, ENV_Y0_FINAL, easeInOut(prog(t, T_SLIDE[0], T_SLIDE[1]))) + 0.25 * hide;
      const th_ = hide * 1.1;
      for (let i = 0; i < this.N; i++) {
        const nu = this.noiseU[i];
        this.envKeep[i] = nu >= th_ ? 1 : 0;
        this.envEdge[i] = hide > 0 && nu < th_ && nu > th_ - 0.08 ? 1 : 0;
      }

      const pd = prog(t, T_DRAG[0], T_DRAG[1]);
      let cFlap;
      if (t < T_DRAG[0]) {
        cFlap = 1.0;
      } else if (pd < 1) {
        cFlap = Math.cos(Math.PI * easeInOut(pd));
      } else {
        const tau = t - T_DRAG[1];
        cFlap = -1 + 0.1 * Math.exp(-5 * tau) * Math.abs(Math.sin(11 * tau));
      }
      const tip = ey0 + FLAP_DEPTH * cFlap;
      const heart = [0.0, ey0 + FLAP_DEPTH - 0.07];

      const rise = easeInOut(prog(t, T_RISE[0], T_RISE[1]));
      const px = 0.0;
      const pv = lerp(ey0 + 0.78, PIVOT_FINAL, hide);
      const hv = lerp(lerp(ey0 + 0.62, ROSE_Y, rise), ROSE_Y_FINAL, hide);
      const Rr = ROSE_R * lerp(1.0, ROSE_GROW, hide);
      const bloom = prog(t, T_BLOOM[0], T_BLOOM[1]);
      const shine = smooth(prog(t, T_SHINE[0], T_SHINE[1]));
      const grow = smooth(prog(t, T_RISE[0] + 1.0 / SPEED, T_RISE[1] + 0.6 / SPEED));
      const sway =
        (0.035 * Math.sin((6.2831853 * t) / 4.2) + 0.012 * Math.sin((6.2831853 * t) / 1.7)) *
        smooth(prog(t, T_RISE[1] - 0.8 / SPEED, T_RISE[1] + 1.5 / SPEED));
      const hxS = px - Math.sin(sway) * (hv - pv);
      const hyS = pv + Math.cos(sway) * (hv - pv);

      let cursor = null;
      const target = [heart[0] + 0.03, heart[1] + 0.01];
      if (t >= T_CUR_IN[0] && t <= T_CUR_OUT[1]) {
        const start = [this.umax + 0.2, target[1] + 0.9];
        let press = 1 - 0.2 * Math.exp(-(((t - T_CLICK) / 0.07) ** 2));
        let pos;
        if (t <= T_CUR_IN[1]) {
          const s = easeInOut(prog(t, T_CUR_IN[0], T_CUR_IN[1]));
          pos = bezier(
            start,
            [start[0] - 0.15, start[1] - 0.35],
            [target[0] + 0.45, target[1] + 0.3],
            target,
            s
          );
        } else if (t < T_DRAG[0]) {
          pos = target;
        } else if (t <= T_DRAG[1] || t < T_CUR_OUT[0]) {
          pos = [target[0] + 0.05 * Math.sin(Math.PI * pd), tip + (target[1] - (ey0 + FLAP_DEPTH))];
          press = t <= T_DRAG[1] ? 0.92 : 1.0;
        } else {
          const end = [target[0], ey0 - FLAP_DEPTH + (target[1] - (ey0 + FLAP_DEPTH))];
          const s = prog(t, T_CUR_OUT[0], T_CUR_OUT[1]) ** 2;
          pos = [lerp(end[0], this.umax + 0.3, s), lerp(end[1], end[1] - 0.25, s)];
        }
        cursor = [pos[0], pos[1], press];
      }

      this.drawStars(t);
      this.drawRays(t, hxS, hyS, shine, Rr);
      this.drawEnvBack(ey0, cFlap);
      if (t >= T_RISE[0]) {
        this.drawRose(t, px, pv, hv, bloom, grow, sway, shine, Rr);
        this.clipEnvelopePocket(ey0, hide);
      }
      this.drawEnvFront(ey0, cFlap, hide);
      this.drawText(t, ey0);
      if (t < T_CLICK + 0.25) {
        const hover = smooth(prog(t, T_CUR_IN[1] - 0.2, T_CUR_IN[1] + 0.15));
        const pop = prog(t, T_CLICK + 0.05, T_CLICK + 0.25);
        const size = HEART_SIZE * (1 + 0.08 * heartbeat(t) + 0.08 * hover) * (1 + 0.45 * pop);
        this.drawHeart(heart[0], heart[1], size, 1 - pop);
      }
      this.drawFloaters(t, ey0, shine, lerp(ey0 - 0.02, pv, hide));
      this.drawFallingPetals(t, shine);
      this.drawBurst(t, heart[0], heart[1]);
      this.drawRipple(t, target[0], target[1]);
      this.drawSparkles(t, hxS, hyS, shine, Rr);
      this.drawUserBursts(t);
      if (cursor) this.drawCursor(cursor[0], cursor[1], cursor[2]);

      if (shine > 0.03) {
        const sig = `— ${FROM}`;
        const sr = Math.max(2, this.R - 6);
        const sc0 = Math.max(1, Math.floor((this.C - sig.length) / 2));
        const th = this.theme;
        const col = [
          lerp(th.paper[0], th.roseLight[0], 0.45),
          lerp(th.paper[1], th.roseLight[1], 0.45),
          lerp(th.paper[2], th.roseLight[2], 0.45),
        ];
        const pulse = 0.72 + 0.18 * Math.sin(t * 2.0);
        for (let i = 0; i < sig.length; i++) {
          if (sig[i] !== " ") this.put(sr, sc0 + i, sig[i], col, clamp01(shine * pulse));
        }
      }

      const scrambleFrame = t < T_SLIDE_IN[1] + 0.4 / SPEED;
      const scrPhase = Math.floor(t * 24) % 64;
      for (let i = 0; i < this.N; i++) {
        let l = this.lum[i] * this.vignette[i];
        if (l > 0.05) l += 0.035 * Math.sin(t * 3.1 + this.flick[i]);
        if (scrambleFrame) {
          const occ = l > 0.03 || this.chr[i] >= 0;
          if (occ) {
            const rev = this.reveal[i];
            if (t < rev - 0.3) {
              l = 0;
              this.chr[i] = -1;
            } else if (t < rev) {
              this.chr[i] = (this.scramble[i] + scrPhase) % N_RAMP;
              this.colR[i] = 1.0;
              this.colG[i] = 0.95;
              this.colB[i] = 0.95;
              l = 0.9;
            }
          }
        }
        this.lum[i] = l;
      }

      const bloomAmt = 0.45 + 0.35 * shine * (0.6 + 0.4 * Math.sin((6.2831853 * t) / 2.4));
      this.compose(bloomAmt, displayCtx);
    }

    compose(bloomAmt, displayCtx) {
      const { R, C, cw, ch, ox, oy, W, H, asciiCtx, asciiCanvas, glowCtx, glowCanvas } = this;

      asciiCtx.fillStyle = "#000";
      asciiCtx.fillRect(0, 0, W, H);
      asciiCtx.font = this.fontStr;
      asciiCtx.textBaseline = "top";
      asciiCtx.textAlign = "left";

      let lastFill = "";
      for (let r = 0; r < R; r++) {
        const y = oy + r * ch;
        const rowOff = r * C;
        for (let c = 0; c < C; c++) {
          const idx = rowOff + c;
          const lRaw = this.lum[idx];
          const l = lRaw < 0 ? 0 : lRaw > 1 ? 1 : lRaw;
          let ci = this.chr[idx];
          if (ci < 0) {
            ci = Math.min(N_RAMP - 1, Math.max(0, Math.floor(l * (N_RAMP - 1) + 0.5)));
          }
          if (ci === 0 || l <= 0.015) continue;

          const scale = (0.3 + 0.7 * l) * 1.15 * 255;
          const rr = Math.min(255, Math.max(0, Math.round(this.colR[idx] * scale)));
          const gg = Math.min(255, Math.max(0, Math.round(this.colG[idx] * scale)));
          const bb = Math.min(255, Math.max(0, Math.round(this.colB[idx] * scale)));
          if ((rr | gg | bb) === 0) continue;

          const fill = `rgb(${rr},${gg},${bb})`;
          if (fill !== lastFill) {
            asciiCtx.fillStyle = fill;
            lastFill = fill;
          }
          asciiCtx.fillText(CHARS[ci], ox + c * cw, y);
        }
      }

      const px = Math.round((this.tiltX || 0) * 8);
      const py = Math.round((this.tiltY || 0) * 6);
      const gx = Math.round((this.tiltX || 0) * 14);
      const gy = Math.round((this.tiltY || 0) * 10);

      // Draw crisp ASCII layer
      displayCtx.globalCompositeOperation = "source-over";
      displayCtx.globalAlpha = 1;
      displayCtx.fillStyle = "#000";
      displayCtx.fillRect(0, 0, W, H);
      displayCtx.drawImage(asciiCanvas, px, py);

      // Hardware-accelerated bloom pass on downsampled offscreen canvas
      const sw = glowCanvas.width;
      const sh = glowCanvas.height;
      glowCtx.globalCompositeOperation = "source-over";
      glowCtx.filter = "blur(2.5px)";
      glowCtx.drawImage(asciiCanvas, 0, 0, sw, sh);
      glowCtx.filter = "none";

      displayCtx.globalCompositeOperation = "lighter";
      displayCtx.globalAlpha = Math.min(1, 0.72 * bloomAmt);
      displayCtx.drawImage(glowCanvas, gx, gy, W, H);
      displayCtx.globalAlpha = Math.min(1, 0.55 * bloomAmt);
      displayCtx.drawImage(glowCanvas, gx, gy, W, H);
      displayCtx.globalCompositeOperation = "source-over";
      displayCtx.globalAlpha = 1;
    }
  }

  // Application Controller
  const canvas = document.getElementById("canvas");
  const displayCtx = canvas.getContext("2d", { alpha: false });
  const noteOverlay = document.createElement("p");
  noteOverlay.className = "letter-note-overlay";
  noteOverlay.hidden = true;
  canvas.parentElement.appendChild(noteOverlay);
  const hud = document.getElementById("hud");
  const debugPill = document.getElementById("debugPill");
  const btnReplay = document.getElementById("btnReplay");
  const btnPause = document.getElementById("btnPause");
  const btnSound = document.getElementById("btnSound");
  const btnFullscreen = document.getElementById("btnFullscreen");
  const musicBox = window.SpecialLetterCore ? new window.SpecialLetterCore.MusicBox() : null;
  const btnHideHud = document.getElementById("btnHideHud");
  const btnShowHud = document.getElementById("btnShowHud");
  const themeDots = Array.from(document.querySelectorAll(".theme-dot"));

  let scene = null;
  const rawTheme = Number.parseInt(PARAMS.get("theme") || "", 10);
  let themeIdx = Number.isInteger(rawTheme) && rawTheme >= 1 && rawTheme <= THEMES.length
    ? rawTheme - 1
    : 0;
  let t0 = performance.now() / 1000;
  let paused = false;
  let pauseT = 0;
  let showDebug = false;
  let hudHidden = false;
  let lastFrameMs = 16.7;
  let idleTimer = null;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let baseBeta = null;
  let baseGamma = null;
  let gyroBound = false;

  function bindGyroscope() {
    if (gyroBound) return;
    gyroBound = true;
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma === null || e.beta === null) return;
      if (baseGamma === null || baseBeta === null) {
        baseGamma = e.gamma;
        baseBeta = e.beta;
      }
      targetTiltX = Math.max(-1, Math.min(1, (e.gamma - baseGamma) / 26));
      targetTiltY = Math.max(-1, Math.min(1, (e.beta - baseBeta) / 26));
    });
  }

  if (typeof DeviceOrientationEvent === "undefined" || typeof DeviceOrientationEvent.requestPermission !== "function") {
    bindGyroscope();
  }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    targetTiltX = Math.max(-1, Math.min(1, window.innerWidth ? (e.clientX / window.innerWidth - 0.5) * 2 : 0));
    targetTiltY = Math.max(-1, Math.min(1, window.innerHeight ? (e.clientY / window.innerHeight - 0.5) * 2 : 0));
  });

  const currentT = (nowSec = performance.now() / 1000) => (paused ? pauseT : nowSec - t0);

  function bumpHudIdle() {
    hud.classList.remove("is-idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => hud.classList.add("is-idle"), 3500);
  }

  function resizeScene() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = window.innerWidth;
    const cssH = window.innerHeight;
    // Cap canvas backing resolution cleanly to stay silky smooth at 60 FPS on HiDPI
    const scale = Math.min(dpr, 1.5);
    const W = Math.max(320, Math.round(cssW * scale));
    const H = Math.max(320, Math.round(cssH * scale));
    canvas.width = W;
    canvas.height = H;
    scene = new Scene(W, H, 7, themeIdx);
  }

  function setTheme(idx) {
    themeIdx = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
    if (scene) scene.theme = THEMES[themeIdx];
    themeDots.forEach((dot, i) => dot.classList.toggle("active", i === themeIdx));
    bumpHudIdle();
  }

  function restart() {
    t0 = performance.now() / 1000;
    pauseT = 0;
    if (musicBox) musicBox.reset();
    if (scene) scene.userBursts = [];
    bumpHudIdle();
  }

  function togglePause() {
    const now = performance.now() / 1000;
    if (paused) {
      t0 = now - pauseT;
      paused = false;
      btnPause.textContent = "Pause";
      btnPause.classList.remove("is-active");
    } else {
      pauseT = now - t0;
      paused = true;
      btnPause.textContent = "Play";
      btnPause.classList.add("is-active");
    }
    bumpHudIdle();
  }

  function scrub(delta) {
    const now = performance.now() / 1000;
    const tNew = Math.max(0, currentT(now) + delta);
    if (paused) {
      pauseT = tNew;
    } else {
      t0 = now - tNew;
    }
    bumpHudIdle();
  }

  function toggleDebug() {
    showDebug = !showDebug;
    debugPill.hidden = !showDebug;
    bumpHudIdle();
  }

  function setHudHidden(hidden) {
    hudHidden = hidden;
    hud.classList.toggle("is-hidden", hidden);
    btnShowHud.hidden = !hidden;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
    bumpHudIdle();
  }

  btnReplay.addEventListener("click", restart);
  btnPause.addEventListener("click", togglePause);
  if (btnSound && musicBox) {
    btnSound.addEventListener("click", () => {
      musicBox.toggle(btnSound);
      bumpHudIdle();
    });
  }
  btnFullscreen.addEventListener("click", toggleFullscreen);
  btnHideHud.addEventListener("click", () => setHudHidden(true));
  btnShowHud.addEventListener("click", () => {
    setHudHidden(false);
    bumpHudIdle();
  });
  themeDots.forEach((dot) => {
    dot.addEventListener("click", () => setTheme(Number(dot.dataset.theme)));
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (!scene) return;
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission().then((res) => { if (res === "granted") bindGyroscope(); }).catch(() => {});
    }
    const rect = canvas.getBoundingClientRect();
    const pxX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const pxY = ((e.clientY - rect.top) / rect.height) * canvas.height;
    scene.addClickBurst(pxX, pxY, currentT());
    if (musicBox) musicBox.playTap();
    bumpHudIdle();
  });

  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === " " || k === "r" || k === "R") {
      e.preventDefault();
      restart();
    } else if (k === "p" || k === "P") {
      togglePause();
    } else if ((k === "m" || k === "M") && btnSound && musicBox) {
      musicBox.toggle(btnSound);
      bumpHudIdle();
    } else if (k === "f" || k === "F") {
      toggleFullscreen();
    } else if (k === "d" || k === "D") {
      toggleDebug();
    } else if (k === "h" || k === "H") {
      setHudHidden(!hudHidden);
    } else if (k === "ArrowLeft") {
      scrub(-0.5);
    } else if (k === "ArrowRight") {
      scrub(0.5);
    } else if (k >= "1" && k <= "4") {
      setTheme(Number(k) - 1);
    }
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeScene, 120);
  });

  resizeScene();
  setTheme(themeIdx);
  bumpHudIdle();

    function drawNoteOverlay(t) {
      if (!NOTE) return;
      if (!scene) { noteOverlay.hidden = true; return; }
      const start = T_TYPE + Math.min(MESSAGE.length, 24) * TYPE_STEP + 0.18;
      const shown = Math.max(0, Math.floor((t - start) / TYPE_STEP));
      const color = scene.theme.textCol.map((value) => Math.round(value * 255));
      noteOverlay.style.setProperty("--note-color", `rgb(${color[0]}, ${color[1]}, ${color[2]})`);
      noteOverlay.textContent = NOTE.slice(0, shown);
      noteOverlay.hidden = shown <= 0;
    }

    function frame() {
    const start = performance.now();
    const t = currentT(start / 1000);
    if (musicBox) musicBox.onTime(t, paused);
    if (scene) {
      scene.tiltX = lerp(scene.tiltX || 0, targetTiltX, 0.08);
      scene.tiltY = lerp(scene.tiltY || 0, targetTiltY, 0.08);
    }
    scene.render(t, displayCtx);
      drawNoteOverlay(t);
    const spent = performance.now() - start;
    lastFrameMs = lastFrameMs * 0.85 + spent * 0.15;
    if (showDebug) {
      const fps = Math.min(120, 1000 / Math.max(lastFrameMs, 1));
      debugPill.textContent = `t=${t.toFixed(2)}s | ${lastFrameMs.toFixed(1)}ms (${fps.toFixed(0)} fps) | ${scene.theme.name}`;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();

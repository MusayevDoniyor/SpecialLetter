(() => {
  "use strict";

  const PARAMS = new URLSearchParams(window.location.search);
  const RAW_MSG = (PARAMS.get("msg") || (PARAMS.get("to") ? `for ${PARAMS.get("to")}` : "") || "for you")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, 24);
  const MESSAGE = RAW_MSG || "for you";
  const SPEED = 1.5;
  const RAMP = " .,:;-~=+*ox%#&@";
  const EXTRA = "♥*+·-|_✦~♦❄";
  const CHARS = Array.from(new Set((RAMP + EXTRA + MESSAGE).split("")));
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
  const T_BOX_IN = [beat(6.9), beat(8.5)];
  const T_UNTIE = [beat(8.5), beat(9.6)];
  const T_OPEN = [beat(9.3), beat(10.6)];
  const T_SURPRISE = [beat(9.8), beat(12.2)];
  const T_SHINE = [beat(10.6), beat(12.5)];
  const T_HIDE = [beat(10.1), beat(11.9)];
  const TYPE_STEP = 0.075 / SPEED;

  const ENV_HW = 0.80;
  const ENV_H = 0.88;
  const ENV_Y0_START = -0.40;
  const ENV_Y0_FINAL = 0.13;
  const FLAP_DEPTH = 0.56 * ENV_H;
  const HEART_DY = 0.30 * ENV_H;
  const HEART_SZ = 0.095;

  const CUR_A = 0.088;
  const CUR_B = 0.056;
  const CUR_THETA = -0.58;
  const CUR_CT = Math.cos(CUR_THETA);
  const CUR_ST = Math.sin(CUR_THETA);
  const CUR_POLY = [
    [0.0, 0.0],
    [0.0, CUR_A],
    [0.24 * CUR_B, 0.72 * CUR_A],
    [0.54 * CUR_B, 1.08 * CUR_A],
    [0.72 * CUR_B, 1.00 * CUR_A],
    [0.44 * CUR_B, 0.66 * CUR_A],
    [CUR_B, 0.66 * CUR_A],
  ];

  const BLACK = [0.0, 0.0, 0.0];
  const SURPRISE_NAMES = ["Crystal Heart", "Snow Globe", "Starburst"];

  const THEMES = [
    {
      name: "Classic Noel",
      paper: [0.99, 0.90, 0.90],
      paperFlap: [1.00, 0.95, 0.95],
      lining: [0.76, 0.24, 0.30],
      interior: [0.54, 0.16, 0.20],
      rayGold: [1.00, 0.82, 0.36],
      boxDark: [0.46, 0.04, 0.09],
      boxMid: [0.92, 0.14, 0.24],
      boxLight: [1.00, 0.66, 0.68],
      ribbonDark: [0.68, 0.46, 0.08],
      ribbonLight: [1.00, 0.90, 0.45],
      surpriseMid: [1.00, 0.28, 0.42],
      surpriseLight: [1.00, 0.94, 0.78],
      pineDark: [0.04, 0.32, 0.14],
      pineLight: [0.36, 0.88, 0.48],
      starAccent: [1.00, 0.86, 0.52],
      starWarm: [1.00, 0.95, 0.84],
      textCol: [0.98, 0.22, 0.34],
    },
    {
      name: "Winter Frost",
      paper: [0.88, 0.94, 1.00],
      paperFlap: [0.94, 0.98, 1.00],
      lining: [0.38, 0.62, 0.92],
      interior: [0.22, 0.42, 0.72],
      rayGold: [0.76, 0.92, 1.00],
      boxDark: [0.08, 0.24, 0.54],
      boxMid: [0.26, 0.60, 0.98],
      boxLight: [0.84, 0.96, 1.00],
      ribbonDark: [0.58, 0.66, 0.78],
      ribbonLight: [0.98, 0.99, 1.00],
      surpriseMid: [0.46, 0.84, 1.00],
      surpriseLight: [0.96, 0.99, 1.00],
      pineDark: [0.05, 0.34, 0.30],
      pineLight: [0.48, 0.92, 0.86],
      starAccent: [0.74, 0.88, 1.00],
      starWarm: [0.96, 0.99, 1.00],
      textCol: [0.42, 0.76, 1.00],
    },
    {
      name: "Velvet Emerald",
      paper: [0.94, 0.97, 0.92],
      paperFlap: [0.98, 1.00, 0.96],
      lining: [0.26, 0.64, 0.42],
      interior: [0.16, 0.44, 0.28],
      rayGold: [1.00, 0.80, 0.48],
      boxDark: [0.04, 0.28, 0.14],
      boxMid: [0.12, 0.70, 0.40],
      boxLight: [0.64, 0.96, 0.74],
      ribbonDark: [0.68, 0.34, 0.28],
      ribbonLight: [1.00, 0.74, 0.62],
      surpriseMid: [1.00, 0.56, 0.46],
      surpriseLight: [1.00, 0.92, 0.82],
      pineDark: [0.04, 0.36, 0.18],
      pineLight: [0.46, 0.94, 0.56],
      starAccent: [1.00, 0.80, 0.56],
      starWarm: [1.00, 0.94, 0.82],
      textCol: [0.26, 0.84, 0.54],
    },
    {
      name: "Midnight Gala",
      paper: [0.92, 0.86, 1.00],
      paperFlap: [0.96, 0.92, 1.00],
      lining: [0.56, 0.32, 0.82],
      interior: [0.36, 0.16, 0.58],
      rayGold: [1.00, 0.86, 0.44],
      boxDark: [0.24, 0.05, 0.46],
      boxMid: [0.64, 0.24, 0.96],
      boxLight: [0.94, 0.78, 1.00],
      ribbonDark: [0.70, 0.50, 0.14],
      ribbonLight: [1.00, 0.92, 0.56],
      surpriseMid: [0.96, 0.54, 1.00],
      surpriseLight: [1.00, 0.94, 0.80],
      pineDark: [0.06, 0.30, 0.28],
      pineLight: [0.46, 0.92, 0.82],
      starAccent: [0.84, 0.70, 1.00],
      starWarm: [1.00, 0.92, 0.68],
      textCol: [0.82, 0.46, 1.00],
    },
  ];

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
      const k = clamp01((wx * ex + wy * ey) / (ex * ex + ey * ey));
      const bx = wx - ex * k;
      const by = wy - ey * k;
      d = Math.min(d, bx * bx + by * by);
      const cond = [py >= pts[i][1], py < pts[j][1], ex * wy > ey * wx];
      if ((cond[0] && cond[1] && cond[2]) || (!cond[0] && !cond[1] && !cond[2])) {
        s *= -1;
      }
      j = i;
    }
    return s * Math.sqrt(d);
  }

  class Atlas {
    constructor(cellH) {
      this.cellH = cellH;
      this.cellW = Math.max(4, Math.round(cellH * 0.56));
      this.font = `bold ${cellH}px ui-monospace, "Cascadia Mono", "Consolas", "DejaVu Sans Mono", monospace`;
      this.tiles = [];
      this._build();
    }

    _build() {
      for (const ch of CHARS) {
        const c = document.createElement("canvas");
        c.width = this.cellW;
        c.height = this.cellH;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, this.cellW, this.cellH);
        ctx.fillStyle = "#ffffff";
        ctx.font = this.font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ch, this.cellW / 2, this.cellH / 2 + 0.5);
        const data = ctx.getImageData(0, 0, this.cellW, this.cellH).data;
        const mask = new Float32Array(this.cellW * this.cellH);
        for (let i = 0; i < mask.length; i++) {
          mask[i] = data[i * 4] / 255;
        }
        this.tiles.push(mask);
      }
    }
  }

  class Scene {
    constructor(width, height, cellH, themeIdx, surpriseIdx) {
      this.atlas = new Atlas(cellH);
      this.cw = this.atlas.cellW;
      this.ch = this.atlas.cellH;
      this.W = width;
      this.H = height;
      this.C = Math.max(10, Math.floor(width / this.cw));
      this.R = Math.max(10, Math.floor(height / this.ch));
      this.N = this.R * this.C;
      this.theme = THEMES[themeIdx] || THEMES[0];
      this.surpriseIdx = surpriseIdx % SURPRISE_NAMES.length;

      this.lum = new Float32Array(this.N);
      this.colR = new Float32Array(this.N);
      this.colG = new Float32Array(this.N);
      this.colB = new Float32Array(this.N);
      this.chr = new Int16Array(this.N);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width / 2.2, height / 1.9);
      this.xs = new Float32Array(this.C);
      this.ys = new Float32Array(this.R);
      for (let c = 0; c < this.C; c++) this.xs[c] = ((c + 0.5) * this.cw - cx) / scale;
      for (let r = 0; r < this.R; r++) this.ys[r] = ((r + 0.5) * this.ch - cy) / scale;
      this.vmax = Math.abs(this.ys[0]);
      this.xmax = Math.abs(this.xs[0]);

      this.au = new Float32Array(this.C);
      this.inx = new Uint8Array(this.C);
      for (let c = 0; c < this.C; c++) {
        const ax = Math.abs(this.xs[c]);
        this.au[c] = ax / ENV_HW;
        if (ax <= ENV_HW) this.inx[c] = 1;
      }

      const rng = makeRng(2026);
      this.noise = new Float32Array(this.N);
      this.envKeep = new Uint8Array(this.N);
      this.envEdge = new Uint8Array(this.N);
      this.liningPat = new Uint8Array(this.N);
      for (let r = 0; r < this.R; r++) {
        const rowOff = r * this.C;
        for (let c = 0; c < this.C; c++) {
          const idx = rowOff + c;
          const u = rng();
          this.noise[idx] = u - 0.5;
          this.envKeep[idx] = u < 0.87 ? 1 : 0;
          this.envEdge[idx] = u < 0.05 ? 1 : 0;
          this.liningPat[idx] = (r + c) % 4 === 0 && ((r - c) % 3 === 0 || (r + c) % 6 === 0) ? 1 : 0;
        }
      }

      const sRng = makeRng(77);
      this.stars = Array.from({ length: 130 }, () => ({
        r: Math.floor(sRng() * this.R),
        c: Math.floor(sRng() * this.C),
        ph: sRng() * Math.PI * 2,
        sp: 1.5 + sRng() * 2.5,
        kind: sRng() < 0.14 ? 2 : sRng() < 0.45 ? 1 : 0,
        tier: sRng(),
      }));

      const fRng = makeRng(109);
      this.floaters = Array.from({ length: 16 }, () => ({
        x0: -0.68 + fRng() * 1.36,
        P: 3.4 + fRng() * 2.6,
        off: fRng(),
        ph: fRng() * Math.PI * 2,
      }));

      const snowRng = makeRng(1231);
      this.snow = Array.from({ length: 42 }, () => ({
        x0: -this.xmax + snowRng() * 2 * this.xmax,
        P: 5.5 + snowRng() * 4.5,
        off: snowRng(),
        ph: snowRng() * Math.PI * 2,
        ch: snowRng() < 0.35 ? "❄" : snowRng() < 0.7 ? "*" : "·",
      }));

      const fwRng = makeRng(999);
      this.fireworks = Array.from({ length: 5 }, (_, idx) => {
        const cxFw = -0.68 + idx * 0.34 + (fwRng() - 0.5) * 0.1;
        const cyFw = -0.78 + (fwRng() - 0.5) * 0.24;
        const rays = Array.from({ length: 18 }, () => ({
          ang: fwRng() * Math.PI * 2,
          spd: 0.22 + fwRng() * 0.24,
          hue: fwRng(),
          ch: fwRng() < 0.45 ? "✦" : fwRng() < 0.8 ? "*" : "♥",
        }));
        return { cx: cxFw, cy: cyFw, delay: idx * 0.65, period: 3.6, rays };
      });

      const bRng = makeRng(42);
      this.burst = Array.from({ length: 28 }, () => ({
        ang: bRng() * Math.PI * 2,
        spd: 0.32 + bRng() * 0.48,
        life: 0.9 + bRng() * 0.8,
        ch: bRng() < 0.5 ? "♥" : bRng() < 0.85 ? "*" : "✦",
        hue: bRng(),
      }));

      this.userBursts = [];

      const offW = this.C * this.cw;
      const offH = this.R * this.ch;
      this.offCanvas = document.createElement("canvas");
      this.offCanvas.width = offW;
      this.offCanvas.height = offH;
      this.offCtx = this.offCanvas.getContext("2d", { alpha: false });
      this.imgData = this.offCtx.createImageData(offW, offH);

      const bloomScale = 3;
      this.glowCanvas = document.createElement("canvas");
      this.glowCanvas.width = Math.max(16, Math.round(offW / bloomScale));
      this.glowCanvas.height = Math.max(16, Math.round(offH / bloomScale));
      this.glowCtx = this.glowCanvas.getContext("2d", { alpha: false });
    }

    cell(x, y) {
      const c = Math.round((x - this.xs[0]) / (this.xs[1] - this.xs[0]));
      const r = Math.round((y - this.ys[0]) / (this.ys[1] - this.ys[0]));
      return [r, c];
    }

    regionBounds(cx, cy, hx, hy) {
      const dx = this.xs[1] - this.xs[0];
      const dy = this.ys[1] - this.ys[0];
      const c0 = Math.max(0, Math.floor((cx - hx - this.xs[0]) / dx));
      const c1 = Math.min(this.C, Math.ceil((cx + hx - this.xs[0]) / dx) + 1);
      const r0 = Math.max(0, Math.floor((cy - hy - this.ys[0]) / dy));
      const r1 = Math.min(this.R, Math.ceil((cy + hy - this.ys[0]) / dy) + 1);
      return c0 < c1 && r0 < r1 ? [r0, r1, c0, c1] : null;
    }

    clear() {
      this.lum.fill(0);
      this.colR.fill(0);
      this.colG.fill(0);
      this.colB.fill(0);
      this.chr.fill(-1);
    }

    setPixel(idx, lum, col, chr = -1) {
      this.lum[idx] = lum;
      this.colR[idx] = col[0];
      this.colG[idx] = col[1];
      this.colB[idx] = col[2];
      this.chr[idx] = chr;
    }

    put(r, c, ch, col, lum = 1.0) {
      if (r < 0 || r >= this.R || c < 0 || c >= this.C) return;
      const idx = r * this.C + c;
      this.lum[idx] = clamp01(lum);
      this.colR[idx] = col[0];
      this.colG[idx] = col[1];
      this.colB[idx] = col[2];
      this.chr[idx] = CHAR_INDEX[ch] ?? -1;
    }

    drawStars(t) {
      const th = this.theme;
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        const b = 0.08 + 0.16 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
        const idx = s.r * this.C + s.c;
        if (b <= this.lum[idx]) continue;
        this.lum[idx] = b;
        const col = s.tier < 0.72 ? th.paper : s.tier < 0.87 ? th.starAccent : th.starWarm;
        this.colR[idx] = col[0];
        this.colG[idx] = col[1];
        this.colB[idx] = col[2];
        this.chr[idx] = CHAR_INDEX[s.kind === 2 ? "✦" : s.kind === 1 ? "+" : "·"] ?? -1;
      }
    }

    drawEnvBack(ey0, oFlap, k) {
      const { R, C, xs, ys, au, inx, envKeep, envEdge, liningPat } = this;
      const th = this.theme;
      const heartCol = th.surpriseMid;
      const heartIdx = CHAR_INDEX["♥"] ?? -1;

      if (oFlap > 0) {
        const peak = ey0 - FLAP_DEPTH * oFlap;
        for (let r = 0; r < R; r++) {
          const v = ys[r];
          if (v < peak || v > ey0) continue;
          const rowOff = r * C;
          for (let c = 0; c < C; c++) {
            if (!inx[c]) continue;
            const line = ey0 - (ey0 - peak) * (1 - au[c]);
            if (v < line) continue;
            const idx = rowOff + c;
            const depth = clamp01((ey0 - v) / (ey0 - peak + 1e-6));
            let l = 0.30 + 0.18 * oFlap + 0.10 * (1 - depth);
            if (v - line < 0.03) l += 0.22;
            if (envKeep[idx]) {
              this.setPixel(idx, l, th.lining);
              if (k > 0.35 && liningPat[idx] && v - line >= 0.03) {
                this.setPixel(idx, 0.45 * k, heartCol, heartIdx);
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

    drawEnvFront(ey0, cFlap) {
      const { R, C, xs, ys, au, inx, envKeep, envEdge, noise } = this;
      const ey1 = ey0 + ENV_H;
      const ym = ey0 + 0.52 * ENV_H;
      const th = this.theme;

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
            this.colR[idx] = th.surpriseMid[0] + (th.surpriseLight[0] - th.surpriseMid[0]) * hl;
            this.colG[idx] = th.surpriseMid[1] + (th.surpriseLight[1] - th.surpriseMid[1]) * hl;
            this.colB[idx] = th.surpriseMid[2] + (th.surpriseLight[2] - th.surpriseMid[2]) * hl;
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
          this.put(r, cc, "_", th.textCol, 0.9);
        }
      }
      if (shown >= n + 1) {
        const s1 = smooth(prog(shown, n + 1, n + 4));
        this.put(r, c0 - 2, "♥", th.surpriseMid, s1);
        this.put(r, c0 + n + 1, "♥", th.surpriseMid, s1);
      }
    }

    drawCursor(cx, cy) {
      const b = this.regionBounds(cx, cy, 0.14, 0.14);
      if (!b) return;
      const [r0, r1, c0, c1] = b;
      const th = this.theme;
      for (let r = r0; r < r1; r++) {
        const dy = this.ys[r] - cy;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const dx = this.xs[c] - cx;
          const px = dx * CUR_CT - dy * CUR_ST;
          const py = dx * CUR_ST + dy * CUR_CT;
          if (px < -0.02 || px > CUR_B + 0.02 || py < -0.02 || py > CUR_A + 0.02) continue;
          const sd = sdPolygon(px, py, CUR_POLY);
          if (sd <= 0.0) {
            this.setPixel(rowOff + c, 1.0, th.paperFlap);
          } else if (sd <= 0.014) {
            this.setPixel(rowOff + c, 0.0, BLACK);
          }
        }
      }
    }

    drawGiftBeam(boxTopY, openAmt, t) {
      if (openAmt <= 0.08) return;
      const th = this.theme;
      const reg = this.regionBounds(0.0, boxTopY - 0.55, 0.72, 0.65);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;
      const pulse = 0.88 + 0.12 * Math.sin(t * 3.1);
      for (let r = r0; r < r1; r++) {
        const y = this.ys[r];
        if (y > boxTopY + 0.02) continue;
        const h = clamp01((boxTopY - y) / 1.05);
        const halfW = 0.24 + 0.36 * h;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const x = this.xs[c];
          const nx = Math.abs(x) / halfW;
          if (nx >= 1.0) continue;
          const g = Math.exp(-nx * nx * 2.2) * Math.exp(-h * 1.9) * openAmt * 0.56 * pulse;
          const idx = rowOff + c;
          if (g > this.lum[idx]) {
            this.setPixel(idx, g, th.rayGold);
          }
        }
      }
    }

    drawSurprise(t, boxTopY, surpriseAmt) {
      if (surpriseAmt <= 0.02) return;
      const th = this.theme;
      const emerge = easeOut(surpriseAmt);
      const hover = 0.025 * Math.sin(t * 2.1);
      const cy = lerp(boxTopY + 0.08, boxTopY - 0.40, emerge) + hover;
      const sc = 0.45 + 0.55 * emerge;

      if (this.surpriseIdx === 0) {
        // Surprise 1: Faceted Glowing Crystal Heart
        const reg = this.regionBounds(0.0, cy, 0.55, 0.50);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          const pulse = 1.0 + 0.04 * Math.sin(t * 2.8);
          const sz = 0.23 * sc * pulse;
          for (let r = r0; r < r1; r++) {
            const y = -(this.ys[r] - cy) / sz + 0.14;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const x = this.xs[c] / sz;
              const F = (x * x + y * y - 1) ** 3 - x * x * y ** 3;
              if (F > 0) continue;
              const depth = clamp01(-F * 2.5);
              const facet = 0.5 + 0.5 * Math.sin(x * 7.5 + t * 1.6) * Math.cos(y * 7.5 - t * 1.2);
              const hl = Math.exp(-(((x + 0.38) ** 2 + (y - 0.44) ** 2) / 0.14));
              const lum = clamp01((0.42 + 0.35 * depth + 0.18 * facet + 0.38 * hl) * surpriseAmt);
              const mix = clamp01(0.28 * depth + 0.25 * facet + 0.65 * hl);
              const col = [
                lerp(th.surpriseMid[0], th.surpriseLight[0], mix),
                lerp(th.surpriseMid[1], th.surpriseLight[1], mix),
                lerp(th.surpriseMid[2], th.surpriseLight[2], mix),
              ];
              const idx = rowOff + c;
              const ch = hl > 0.55 ? CHAR_INDEX["✦"] : facet > 0.78 ? CHAR_INDEX["♦"] : -1;
              this.setPixel(idx, lum, col, ch);
            }
          }
        }
        for (let i = 0; i < 6; i++) {
          const ang = t * 1.35 + (i * Math.PI * 2) / 6;
          const ox = Math.cos(ang) * 0.34 * sc;
          const oy = cy + Math.sin(ang) * 0.24 * sc;
          const [rr, cc] = this.cell(ox, oy);
          this.put(rr, cc, i % 2 === 0 ? "✦" : "♥", th.rayGold, 0.88 * surpriseAmt);
        }
      } else if (this.surpriseIdx === 1) {
        // Surprise 2: Mini Snow Globe with tiny pine tree & snow
        const domeR = 0.28 * sc;
        const reg = this.regionBounds(0.0, cy, domeR + 0.08, domeR + 0.14);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          for (let r = r0; r < r1; r++) {
            const y = this.ys[r];
            const dy = y - cy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const x = this.xs[c];
              const dist = Math.hypot(x, dy);
              const idx = rowOff + c;
              // Pedestal base
              if (dy > domeR * 0.70 && dy < domeR * 1.12 && Math.abs(x) < domeR * (0.68 + 0.2 * ((dy - domeR * 0.7) / (domeR * 0.42)))) {
                const l = (0.58 + 0.24 * (1 - Math.abs(x) / domeR)) * surpriseAmt;
                this.setPixel(idx, l, th.ribbonLight);
                continue;
              }
              if (dist > domeR) continue;
              // Rim & glass sheen
              const rim = smooth((dist - domeR * 0.84) / (domeR * 0.16));
              const gloss = Math.exp(-(((x + domeR * 0.42) ** 2 + (dy + domeR * 0.42) ** 2) / (domeR * domeR * 0.16)));
              // Mini pine tree inside dome
              const ty = (dy - domeR * 0.65) / (domeR * 1.25); // -1..0
              let treeMask = 0;
              if (dy > -domeR * 0.56 && dy < domeR * 0.55) {
                const tier = ((-ty) * 3) % 1;
                const halfW = clamp01((dy + domeR * 0.56) / (domeR * 1.1)) * domeR * 0.48 * (0.55 + 0.45 * tier);
                if (Math.abs(x) < halfW) treeMask = 1;
              }
              if (dy >= domeR * 0.52 && dy < domeR * 0.70 && Math.abs(x) < domeR * 0.10) {
                this.setPixel(idx, 0.52 * surpriseAmt, th.ribbonDark);
              } else if (treeMask) {
                const ornament = ((r * 3 + c * 5) % 11 === 0);
                if (ornament) {
                  const tw = 0.5 + 0.5 * Math.sin(t * 4.5 + r + c);
                  this.setPixel(idx, (0.65 + 0.35 * tw) * surpriseAmt, th.rayGold, CHAR_INDEX["*"]);
                } else {
                  const l = (0.38 + 0.36 * (1 - Math.abs(x) / domeR)) * surpriseAmt;
                  this.setPixel(idx, l, th.pineLight);
                }
              } else {
                const l = clamp01((0.14 + 0.55 * rim + 0.60 * gloss) * surpriseAmt);
                const col = [
                  lerp(th.starAccent[0], th.starWarm[0], gloss + 0.4 * rim),
                  lerp(th.starAccent[1], th.starWarm[1], gloss + 0.4 * rim),
                  lerp(th.starAccent[2], th.starWarm[2], gloss + 0.4 * rim),
                ];
                this.setPixel(idx, l, col);
              }
            }
          }
        }
        // Tiny swirling snow inside the globe
        for (let i = 0; i < 10; i++) {
          const sx = Math.sin(t * 1.8 + i * 1.9) * domeR * 0.62;
          const sy = cy + (((t * 0.25 + i * 0.17) % 1) - 0.5) * domeR * 1.1;
          if (Math.hypot(sx, sy - cy) < domeR * 0.82) {
            const [rr, cc] = this.cell(sx, sy);
            this.put(rr, cc, "·", th.starWarm, 0.9 * surpriseAmt);
          }
        }
      } else {
        // Surprise 3: Radiant Rotating Starburst Crystal
        const reg = this.regionBounds(0.0, cy, 0.42, 0.42);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          const rot = t * 0.45;
          for (let r = r0; r < r1; r++) {
            const dy = this.ys[r] - cy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const dx = this.xs[c];
              const rad = Math.hypot(dx, dy);
              if (rad > 0.38 * sc) continue;
              const ang = Math.atan2(dy, dx) - rot;
              const spike5 = 0.5 + 0.5 * Math.cos(ang * 5);
              const spike10 = 0.5 + 0.5 * Math.cos(ang * 10 + Math.PI);
              const starR = (0.14 + 0.18 * (spike5 ** 2) + 0.05 * spike10) * sc;
              if (rad <= starR) {
                const depth = clamp01(1 - rad / (starR + 1e-6));
                const lum = clamp01((0.46 + 0.54 * depth) * surpriseAmt);
                const col = [
                  lerp(th.rayGold[0], th.starWarm[0], depth),
                  lerp(th.rayGold[1], th.starWarm[1], depth),
                  lerp(th.rayGold[2], th.starWarm[2], depth),
                ];
                this.setPixel(rowOff + c, lum, col, depth > 0.72 ? CHAR_INDEX["✦"] : -1);
              }
            }
          }
        }
        for (let i = 0; i < 8; i++) {
          const ang = t * 0.8 + (i * Math.PI * 2) / 8;
          const dist = (0.34 + 0.05 * Math.sin(t * 3 + i)) * sc;
          const [rr, cc] = this.cell(Math.cos(ang) * dist, cy + Math.sin(ang) * dist);
          this.put(rr, cc, i % 2 === 0 ? "✦" : "*", th.surpriseLight, 0.92 * surpriseAmt);
        }
      }
    }

    drawGiftBox(t, riseAmt, untieAmt, openAmt) {
      if (riseAmt <= 0.01) return;
      const th = this.theme;

      const wobble = untieAmt > 0.05 && openAmt < 0.3
        ? Math.sin(t * 24) * 0.012 * Math.sin(Math.PI * clamp01(untieAmt))
        : 0;

      const boxYCenter = lerp(0.88, 0.34, easeOut(riseAmt));
      const bw = 0.42;
      const bh = 0.28;
      const boxTop = boxYCenter - bh;
      const boxBot = boxYCenter + bh;

      // Ground shadow under the box
      const shadReg = this.regionBounds(wobble, boxBot + 0.03, bw * 1.15, 0.07);
      if (shadReg) {
        for (let r = shadReg[0]; r < shadReg[1]; r++) {
          const dy = (this.ys[r] - (boxBot + 0.03)) / 0.05;
          const rowOff = r * this.C;
          for (let c = shadReg[2]; c < shadReg[3]; c++) {
            const dx = (this.xs[c] - wobble) / (bw * 1.05);
            const s = Math.exp(-(dx * dx + dy * dy) * 2.2) * 0.35 * riseAmt;
            if (s > 0.06) this.setPixel(rowOff + c, 0.0, BLACK);
          }
        }
      }

      // Open interior glow gap behind lid
      if (openAmt > 0.02) {
        const regIn = this.regionBounds(wobble, boxTop, bw, 0.08);
        if (regIn) {
          for (let r = regIn[0]; r < regIn[1]; r++) {
            const y = this.ys[r];
            if (y < boxTop - 0.04 || y > boxTop + 0.04) continue;
            const rowOff = r * this.C;
            for (let c = regIn[2]; c < regIn[3]; c++) {
              const x = this.xs[c] - wobble;
              if (Math.abs(x) < bw * 0.92) {
                const glow = (1 - Math.abs(x) / bw) * openAmt * 0.72;
                this.setPixel(rowOff + c, glow, th.rayGold);
              }
            }
          }
        }
      }

      // Gift box body
      const bodyReg = this.regionBounds(wobble, boxYCenter, bw + 0.04, bh + 0.04);
      if (bodyReg) {
        const [r0, r1, c0, c1] = bodyReg;
        for (let r = r0; r < r1; r++) {
          const y = this.ys[r];
          if (y < boxTop || y > boxBot) continue;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const x = this.xs[c] - wobble;
            if (Math.abs(x) > bw) continue;
            const idx = rowOff + c;
            const vRibbon = Math.abs(x) < 0.058;
            const hRibbon = Math.abs(y - (boxYCenter + 0.02)) < 0.048;
            const sideShade = x < 0 ? 0.14 * (-x / bw) : 0.24 * (x / bw);
            const edge = Math.min(bw - Math.abs(x), boxBot - y, y - boxTop);
            if (vRibbon || hRibbon) {
              const sheen = 1 - Math.abs(x) / 0.058;
              const l = clamp01((0.64 + 0.28 * sheen - 0.14 * (x / bw)) * riseAmt);
              const col = [
                lerp(th.ribbonDark[0], th.ribbonLight[0], clamp01(0.5 + 0.5 * sheen)),
                lerp(th.ribbonDark[1], th.ribbonLight[1], clamp01(0.5 + 0.5 * sheen)),
                lerp(th.ribbonDark[2], th.ribbonLight[2], clamp01(0.5 + 0.5 * sheen)),
              ];
              this.setPixel(idx, l, col);
            } else {
              let l = 0.42 + (x < 0 ? 0.12 : -0.06) + sideShade * 0.3 + 0.03 * this.noise[idx];
              if (edge < 0.018) l += 0.24;
              const mix = clamp01(0.42 + (x < 0 ? 0.22 : -0.15));
              const col = [
                lerp(th.boxDark[0], th.boxMid[0], mix),
                lerp(th.boxDark[1], th.boxMid[1], mix),
                lerp(th.boxDark[2], th.boxMid[2], mix),
              ];
              this.setPixel(idx, clamp01(l * riseAmt), col);
            }
          }
        }
      }

      // Lid (lifts & tilts open cleanly)
      const openEase = easeInOut(openAmt);
      const lidLift = 0.28 * openEase;
      const lidShiftX = -0.10 * openEase;
      const lidAngle = -0.34 * openEase;
      const lidCa = Math.cos(lidAngle);
      const lidSa = Math.sin(lidAngle);
      const lidW = bw + 0.035;
      const lidH = 0.068;
      const lidCx = wobble + lidShiftX;
      const lidCy = boxTop - lidH * 0.45 - lidLift;

      const lidReg = this.regionBounds(lidCx, lidCy, lidW + 0.14, lidH + 0.24);
      if (lidReg) {
        const [r0, r1, c0, c1] = lidReg;
        for (let r = r0; r < r1; r++) {
          const dy = this.ys[r] - lidCy;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const dx = this.xs[c] - lidCx;
            const lx = dx * lidCa + dy * lidSa;
            const ly = -dx * lidSa + dy * lidCa;
            if (Math.abs(lx) > lidW || Math.abs(ly) > lidH) continue;
            const idx = rowOff + c;
            const isRib = Math.abs(lx) < 0.062;
            const edge = Math.min(lidW - Math.abs(lx), lidH - Math.abs(ly));
            if (isRib) {
              this.setPixel(idx, clamp01(0.88 * riseAmt), th.ribbonLight);
            } else {
              let l = 0.56 - 0.14 * (lx / lidW) + 0.12 * (-ly / lidH);
              if (edge < 0.016) l += 0.22;
              const col = [
                lerp(th.boxMid[0], th.boxLight[0], clamp01(0.35 + 0.25 * (-ly / lidH))),
                lerp(th.boxMid[1], th.boxLight[1], clamp01(0.35 + 0.25 * (-ly / lidH))),
                lerp(th.boxMid[2], th.boxLight[2], clamp01(0.35 + 0.25 * (-ly / lidH))),
              ];
              this.setPixel(idx, clamp01(l * riseAmt), col);
            }
          }
        }
      }

      // Bow & fluttering untied ribbons on top of the lid
      const untie = easeOut(untieAmt);
      const bowSpread = 0.14 + 0.22 * untie;
      const bowDrop = 0.06 * untie;
      const bowAlpha = clamp01(riseAmt * (1 - 0.45 * openEase));
      if (bowAlpha > 0.05) {
        const bowCx = lidCx;
        const bowCy = lidCy - lidH - 0.04 + bowDrop;
        const bowReg = this.regionBounds(bowCx, bowCy, 0.52, 0.22);
        if (bowReg) {
          const [r0, r1, c0, c1] = bowReg;
          for (let r = r0; r < r1; r++) {
            const dy = this.ys[r] - bowCy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const dx = this.xs[c] - bowCx;
              const idx = rowOff + c;
              const leftLoop = Math.hypot((dx + bowSpread) / 0.13, dy / 0.075);
              const rightLoop = Math.hypot((dx - bowSpread) / 0.13, dy / 0.075);
              const knot = Math.hypot(dx / 0.055, (dy - 0.02) / 0.045);
              const inLeft = leftLoop < 1.0 && leftLoop > 0.42;
              const inRight = rightLoop < 1.0 && rightLoop > 0.42;
              const inKnot = knot < 1.0 && untie < 0.7;
              if (inLeft || inRight || inKnot) {
                const l = clamp01((0.76 + 0.22 * (1 - Math.abs(dy) / 0.08)) * bowAlpha);
                this.setPixel(idx, l, th.ribbonLight);
              }
            }
          }
        }
      }
    }

    drawFireworks(t, amt) {
      if (amt <= 0.02) return;
      const th = this.theme;
      for (let i = 0; i < this.fireworks.length; i++) {
        const fw = this.fireworks[i];
        const age = t - T_OPEN[1] - fw.delay;
        if (age < 0) continue;
        const tau = age % fw.period;
        if (tau > 1.7) continue;
        const fade = smooth(1 - tau / 1.7) * amt;
        for (let j = 0; j < fw.rays.length; j++) {
          const ray = fw.rays[j];
          const x = fw.cx + Math.cos(ray.ang) * ray.spd * tau;
          const y = fw.cy + Math.sin(ray.ang) * ray.spd * tau + 0.12 * tau * tau;
          const [r, c] = this.cell(x, y);
          const col = [
            lerp(th.surpriseMid[0], th.rayGold[0], ray.hue),
            lerp(th.surpriseMid[1], th.rayGold[1], ray.hue),
            lerp(th.surpriseMid[2], th.rayGold[2], ray.hue),
          ];
          this.put(r, c, ray.ch, col, fade);
        }
      }
    }

    drawSnow(t, amt) {
      if (amt <= 0.02) return;
      const th = this.theme;
      const span = Math.max(this.vmax * 2.1, 1.8);
      for (let i = 0; i < this.snow.length; i++) {
        const s = this.snow[i];
        let local = ((t - T_BOX_IN[0]) / s.P + s.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt * 0.72;
        if (a < 0.08) continue;
        const x = s.x0 + 0.09 * Math.sin(6.2831853 * local * 1.4 + s.ph);
        const y = -this.vmax + local * span;
        const [r, c] = this.cell(x, y);
        this.put(r, c, s.ch, th.starWarm, a);
      }
    }

    drawFloaters(t, amt) {
      if (amt <= 0) return;
      const th = this.theme;
      for (let i = 0; i < this.floaters.length; i++) {
        const f = this.floaters[i];
        let local = ((t - T_SHINE[0]) / f.P + f.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt;
        if (a < 0.1) continue;
        const x = f.x0 + 0.06 * Math.sin(6.2831853 * local * 1.3 + f.ph);
        const y = 0.25 - local * 1.3;
        const [r, c] = this.cell(x, y);
        const blend = 0.5 + 0.5 * Math.sin(f.ph);
        const col = [
          lerp(th.surpriseMid[0], th.surpriseLight[0], blend),
          lerp(th.surpriseMid[1], th.surpriseLight[1], blend),
          lerp(th.surpriseMid[2], th.surpriseLight[2], blend),
        ];
        this.put(r, c, "♥", col, a);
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
          lerp(th.surpriseMid[0], th.rayGold[0], b.hue),
          lerp(th.surpriseMid[1], th.rayGold[1], b.hue),
          lerp(th.surpriseMid[2], th.rayGold[2], b.hue),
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
                if (ring > 0.22) this.setPixel(rowOff + c, ring, th.surpriseLight);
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
            lerp(th.surpriseMid[0], th.rayGold[0], p.hue),
            lerp(th.surpriseMid[1], th.rayGold[1], p.hue),
            lerp(th.surpriseMid[2], th.rayGold[2], p.hue),
          ];
          const [r, c] = this.cell(x, y);
          this.put(r, c, p.ch, col, fade);
        }
      }
      this.userBursts = alive;
    }

    addClickBurst(clientX, clientY, t) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      const x = this.xs[0] + nx * (this.xs[this.C - 1] - this.xs[0]);
      const y = this.ys[0] + ny * (this.ys[this.R - 1] - this.ys[0]);
      const rng = makeRng(Math.floor(t * 1000) ^ Math.floor(clientX * 31 + clientY * 17));
      const particles = Array.from({ length: 22 }, () => ({
        ang: rng() * Math.PI * 2,
        spd: 0.28 + rng() * 0.55,
        life: 0.75 + rng() * 0.7,
        ch: rng() < 0.45 ? "♥" : rng() < 0.75 ? "✦" : "❄",
        hue: rng(),
      }));
      this.userBursts.push({ cx: x, cy: y, tClick: t, particles });
      if (this.userBursts.length > 8) this.userBursts.shift();
    }

    render(t, displayCtx) {
      this.clear();
      this.drawStars(t);

      const ey0 = lerp(
        lerp(this.vmax + 0.08, ENV_Y0_START, easeOut(prog(t, T_SLIDE_IN[0], T_SLIDE_IN[1]))),
        ENV_Y0_FINAL,
        easeInOut(prog(t, T_SLIDE[0], T_SLIDE[1]))
      );
      const uClick = prog(t, T_CLICK, T_CLICK + 0.45);
      const kOpen = smooth(prog(t, T_CLICK + 0.05, T_DRAG[1]));
      const envFade = 1 - smooth(prog(t, T_HIDE[0], T_HIDE[1]));

      const riseAmt = smooth(prog(t, T_BOX_IN[0], T_BOX_IN[1]));
      const untieAmt = smooth(prog(t, T_UNTIE[0], T_UNTIE[1]));
      const openAmt = smooth(prog(t, T_OPEN[0], T_OPEN[1]));
      const surpriseAmt = smooth(prog(t, T_SURPRISE[0], T_SURPRISE[1]));
      const shineAmt = smooth(prog(t, T_SHINE[0], T_SHINE[1]));

      const boxYCenter = lerp(0.88, 0.34, easeOut(riseAmt));
      const boxTop = boxYCenter - 0.28;

      this.drawGiftBeam(boxTop, openAmt, t);

      if (envFade > 0.01) {
        const cFlap = clamp01(1 - kOpen * 2);
        const oFlap = clamp01(kOpen * 2 - 1);
        this.drawEnvBack(ey0, oFlap, kOpen);
        this.drawEnvFront(ey0, cFlap);
        this.drawText(t, ey0);
        const hx = 0.0;
        const hy = ey0 + HEART_DY;
        const pop = Math.sin(Math.PI * uClick);
        const hb = t >= T_TYPE && t < T_CLICK ? 0.04 * heartbeat(t) : 0.0;
        const hsz = HEART_SZ * (1.0 - 0.20 * pop + hb);
        this.drawHeart(hx, hy, hsz, envFade);
        this.drawBurst(t, hx, hy);
      }

      if (riseAmt > 0.01) {
        this.drawGiftBox(t, riseAmt, untieAmt, openAmt);
        this.drawSurprise(t, boxTop, surpriseAmt);
      }

      this.drawFireworks(t, shineAmt);
      this.drawSnow(t, riseAmt * 0.85 + 0.15);
      this.drawFloaters(t, shineAmt);
      this.drawUserBursts(t);

      // Cursor over envelope heart
      const cIn = easeOut(prog(t, T_CUR_IN[0], T_CUR_IN[1]));
      const cOut = easeInOut(prog(t, T_CUR_OUT[0], T_CUR_OUT[1]));
      if (cIn > 0 && cOut < 1 && envFade > 0.1) {
        const hy = ey0 + HEART_DY;
        const drag = easeInOut(prog(t, T_DRAG[0], T_DRAG[1]));
        const cx = lerp(0.55, 0.01, cIn) + lerp(0.0, 0.85, cOut);
        const cy = lerp(-0.55, hy + 0.01, cIn) - 0.24 * drag + lerp(0.0, -0.45, cOut);
        this.drawCursor(cx, cy);
      }

      this._blit(displayCtx);
    }

    _blit(displayCtx) {
      const { R, C, cw, ch, lum, colR, colG, colB, chr } = this;
      const { tiles } = this.atlas;
      const offW = C * cw;
      const buf = this.imgData.data;

      for (let r = 0; r < R; r++) {
        const cellRowOff = r * C;
        const yBase = r * ch;
        for (let c = 0; c < C; c++) {
          const idx = cellRowOff + c;
          const l = lum[idx];
          const xBase = c * cw;
          if (l <= 0.015) {
            for (let py = 0; py < ch; py++) {
              let p = ((yBase + py) * offW + xBase) * 4;
              for (let px = 0; px < cw; px++) {
                buf[p] = 0;
                buf[p + 1] = 0;
                buf[p + 2] = 0;
                buf[p + 3] = 255;
                p += 4;
              }
            }
            continue;
          }

          let tileIdx = chr[idx];
          if (tileIdx < 0) {
            const rampPos = Math.min(N_RAMP - 1, Math.max(1, Math.floor(l * (N_RAMP - 1) + 0.5)));
            tileIdx = rampPos;
          }
          const mask = tiles[tileIdx];
          const boost = 0.55 + 0.65 * l;
          const cr = Math.min(255, colR[idx] * boost * 255);
          const cg = Math.min(255, colG[idx] * boost * 255);
          const cb = Math.min(255, colB[idx] * boost * 255);

          let m = 0;
          for (let py = 0; py < ch; py++) {
            let p = ((yBase + py) * offW + xBase) * 4;
            for (let px = 0; px < cw; px++) {
              const mv = mask[m++];
              buf[p] = cr * mv;
              buf[p + 1] = cg * mv;
              buf[p + 2] = cb * mv;
              buf[p + 3] = 255;
              p += 4;
            }
          }
        }
      }

      this.offCtx.putImageData(this.imgData, 0, 0);
      this.glowCtx.drawImage(this.offCanvas, 0, 0, this.glowCanvas.width, this.glowCanvas.height);

      displayCtx.globalCompositeOperation = "source-over";
      displayCtx.fillStyle = "#000000";
      displayCtx.fillRect(0, 0, this.W, this.H);

      const dx = Math.floor((this.W - offW) * 0.5);
      const dy = Math.floor((this.H - R * ch) * 0.5);
      displayCtx.drawImage(this.offCanvas, dx, dy);

      displayCtx.save();
      displayCtx.globalCompositeOperation = "screen";
      displayCtx.globalAlpha = 0.55;
      displayCtx.filter = "blur(8px)";
      displayCtx.drawImage(this.glowCanvas, dx, dy, offW, R * ch);
      displayCtx.restore();
    }
  }

  // Application Controller
  const canvas = document.getElementById("canvas");
  const displayCtx = canvas.getContext("2d", { alpha: false });
  const hud = document.getElementById("hud");
  const debugPill = document.getElementById("debugPill");
  const btnReplay = document.getElementById("btnReplay");
  const btnPause = document.getElementById("btnPause");
  const btnFullscreen = document.getElementById("btnFullscreen");
  const btnHideHud = document.getElementById("btnHideHud");
  const btnShowHud = document.getElementById("btnShowHud");
  const themeDots = Array.from(document.querySelectorAll(".theme-dot"));

  let scene = null;
  const rawTheme = Number.parseInt(PARAMS.get("theme") || "", 10);
  let themeIdx = Number.isInteger(rawTheme) && rawTheme >= 1 && rawTheme <= THEMES.length
    ? rawTheme - 1
    : 0;
  const rawGift = Number.parseInt(PARAMS.get("gift") || "", 10);
  let surpriseIdx = Number.isInteger(rawGift) && rawGift >= 1 && rawGift <= SURPRISE_NAMES.length
    ? rawGift - 1
    : Math.floor(Math.random() * SURPRISE_NAMES.length);

  let t0 = performance.now() / 1000;
  let paused = false;
  let pauseT = 0;
  let showDebug = false;
  let hudHidden = false;
  let lastFrameMs = 16.7;
  let idleTimer = null;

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
    const scale = Math.min(dpr, 1.5);
    const W = Math.max(320, Math.round(cssW * scale));
    const H = Math.max(320, Math.round(cssH * scale));
    canvas.width = W;
    canvas.height = H;
    scene = new Scene(W, H, 7, themeIdx, surpriseIdx);
  }

  function setTheme(idx) {
    themeIdx = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
    if (scene) scene.theme = THEMES[themeIdx];
    themeDots.forEach((dot, i) => dot.classList.toggle("active", i === themeIdx));
    bumpHudIdle();
  }

  function restart() {
    surpriseIdx = (surpriseIdx + 1) % SURPRISE_NAMES.length;
    if (scene) {
      scene.surpriseIdx = surpriseIdx;
      scene.userBursts = [];
    }
    t0 = performance.now() / 1000;
    pauseT = 0;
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

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
    bumpHudIdle();
  }

  function setHudHidden(hidden) {
    hudHidden = hidden;
    hud.classList.toggle("is-hidden", hidden);
    btnShowHud.hidden = !hidden;
    if (!hidden) bumpHudIdle();
  }

  function toggleDebug() {
    showDebug = !showDebug;
    debugPill.hidden = !showDebug;
    bumpHudIdle();
  }

  btnReplay.addEventListener("click", restart);
  btnPause.addEventListener("click", togglePause);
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
    const t = currentT();
    if (scene) scene.addClickBurst(e.clientX, e.clientY, t);
    if (paused) togglePause();
    bumpHudIdle();
  });

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (e.code === "Space" || k === "r") {
      e.preventDefault();
      restart();
    } else if (k === "p") {
      togglePause();
    } else if (k === "f") {
      toggleFullscreen();
    } else if (k === "h") {
      setHudHidden(!hudHidden);
    } else if (k === "d") {
      toggleDebug();
    } else if (e.key === "ArrowLeft") {
      scrub(-0.5);
    } else if (e.key === "ArrowRight") {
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

  function frame() {
    const start = performance.now();
    const t = currentT(start / 1000);
    scene.render(t, displayCtx);
    const spent = performance.now() - start;
    lastFrameMs = lastFrameMs * 0.85 + spent * 0.15;
    if (showDebug) {
      const fps = Math.min(120, 1000 / Math.max(lastFrameMs, 1));
      const sName = SURPRISE_NAMES[scene.surpriseIdx] || "Gift";
      debugPill.textContent = `t=${t.toFixed(2)}s | ${lastFrameMs.toFixed(1)}ms (${fps.toFixed(0)} fps) | ${scene.theme.name} · ${sName}`;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();

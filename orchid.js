(() => {
  "use strict";

  const {
    HEART_SIZE, T_CLICK, T_RISE, T_BLOOM, T_SHINE, T_HIDE,
    clamp01, prog, smooth, easeOut, easeInOut, lerp, bezier, heartbeat,
    makeRng, BaseScene, runApp,
  } = window.SpecialLetterCore;

  const THEMES = [
    {
      name: "Porcelain Orchid", paper: [0.98, 0.91, 0.92], paperFlap: [1.00, 0.97, 0.96],
      lining: [0.70, 0.43, 0.54], interior: [0.48, 0.26, 0.37], rayGold: [1.00, 0.84, 0.57],
      orchidDark: [0.50, 0.31, 0.40], orchidMid: [0.92, 0.77, 0.82], orchidLight: [1.00, 0.97, 0.91],
      lip: [0.83, 0.45, 0.49], leafDark: [0.07, 0.28, 0.19], leafLight: [0.43, 0.72, 0.44],
      starAccent: [0.82, 0.70, 0.92], starWarm: [1.00, 0.91, 0.73], textCol: [0.88, 0.59, 0.72],
    },
    {
      name: "Blush Orchid", paper: [1.00, 0.88, 0.91], paperFlap: [1.00, 0.94, 0.96],
      lining: [0.82, 0.39, 0.56], interior: [0.60, 0.22, 0.39], rayGold: [1.00, 0.79, 0.63],
      orchidDark: [0.62, 0.20, 0.40], orchidMid: [0.96, 0.55, 0.70], orchidLight: [1.00, 0.91, 0.91],
      lip: [0.88, 0.30, 0.47], leafDark: [0.06, 0.30, 0.19], leafLight: [0.48, 0.78, 0.46],
      starAccent: [0.78, 0.74, 1.00], starWarm: [1.00, 0.89, 0.83], textCol: [1.00, 0.48, 0.67],
    },
    {
      name: "Moonlit Orchid", paper: [0.93, 0.90, 1.00], paperFlap: [0.98, 0.96, 1.00],
      lining: [0.56, 0.43, 0.78], interior: [0.34, 0.25, 0.56], rayGold: [0.91, 0.84, 1.00],
      orchidDark: [0.38, 0.28, 0.62], orchidMid: [0.72, 0.63, 0.91], orchidLight: [0.97, 0.94, 1.00],
      lip: [0.74, 0.46, 0.83], leafDark: [0.08, 0.25, 0.27], leafLight: [0.44, 0.75, 0.70],
      starAccent: [0.72, 0.72, 1.00], starWarm: [0.96, 0.91, 1.00], textCol: [0.76, 0.62, 1.00],
    },
    {
      name: "Golden Orchid", paper: [1.00, 0.93, 0.79], paperFlap: [1.00, 0.97, 0.88],
      lining: [0.76, 0.48, 0.20], interior: [0.52, 0.31, 0.10], rayGold: [1.00, 0.84, 0.40],
      orchidDark: [0.56, 0.30, 0.08], orchidMid: [0.94, 0.70, 0.28], orchidLight: [1.00, 0.97, 0.72],
      lip: [0.89, 0.43, 0.12], leafDark: [0.10, 0.29, 0.10], leafLight: [0.56, 0.78, 0.32],
      starAccent: [1.00, 0.78, 0.36], starWarm: [1.00, 0.94, 0.70], textCol: [0.98, 0.69, 0.28],
    },
  ];

  const BLOOMS = [
    { x: -0.39, y: -0.34, r: 0.17, rot: -0.24, delay: 0.00 },
    { x: -0.11, y: -0.47, r: 0.19, rot: 0.16, delay: 0.12 },
    { x: 0.22, y: -0.35, r: 0.18, rot: 0.36, delay: 0.25 },
    { x: 0.37, y: -0.06, r: 0.16, rot: 0.64, delay: 0.40 },
    { x: 0.08, y: -0.04, r: 0.15, rot: -0.42, delay: 0.54 },
  ];

  class OrchidScene extends BaseScene {
    constructor(W, H, themeIdx, message) {
      super(W, H, { seed: 2029, theme: THEMES[themeIdx] || THEMES[0], extraChars: "✿❀·", message });
      const rng = makeRng(929);
      const glyphs = ["✿", "·", "*", "✦"];
      this.drift = Array.from({ length: 24 }, () => ({
        x: -this.umax + rng() * 2 * this.umax,
        y: -this.vmax + rng() * 2 * this.vmax,
        phase: rng() * Math.PI * 2,
        speed: 0.12 + rng() * 0.22,
        glyph: glyphs[Math.floor(rng() * glyphs.length)],
      }));
    }

    drawStem(p0, p1, p2, p3, rStart, rEnd, grow) {
      if (grow <= 0.01) return;
      const th = this.theme;
      const steps = 38, maxStep = Math.floor(steps * easeOut(grow));
      for (let i = 0; i <= maxStep; i++) {
        const s = i / steps;
        const [x, y] = bezier(p0, p1, p2, p3, s);
        const r = lerp(rStart, rEnd, s);
        const reg = this.regionBounds(x, y, r + 0.012, r + 0.012);
        if (!reg) continue;
        for (let row = reg[0]; row < reg[1]; row++) {
          const dy = this.ys[row] - y, rowOff = row * this.C;
          for (let col = reg[2]; col < reg[3]; col++) {
            const dx = this.xs[col] - x, d = Math.hypot(dx, dy);
            if (d > r) continue;
            const shade = clamp01(0.56 - 0.32 * dx / (r + 1e-4) - 0.20 * dy / (r + 1e-4));
            const color = [lerp(th.leafDark[0], th.leafLight[0], shade), lerp(th.leafDark[1], th.leafLight[1], shade), lerp(th.leafDark[2], th.leafLight[2], shade)];
            this.setPixel(rowOff + col, 0.54 + 0.34 * shade, color);
          }
        }
      }
    }

    drawOrchid(cx, cy, size, rotation, bloom) {
      if (bloom <= 0.02) return;
      const th = this.theme, rNow = size * easeOut(bloom);
      const reg = this.regionBounds(cx, cy, rNow * 0.86, rNow * 0.86);
      if (!reg) return;
      const petals = [-Math.PI / 2, -Math.PI / 2 + 1.28, -Math.PI / 2 - 1.28, Math.PI - 0.16, 0.16];
      for (let row = reg[0]; row < reg[1]; row++) {
        const dy = this.ys[row] - cy, rowOff = row * this.C;
        for (let col = reg[2]; col < reg[3]; col++) {
          const dx = this.xs[col] - cx;
          let best = 0, bestShade = 0;
          for (let i = 0; i < petals.length; i++) {
            const a = petals[i] + rotation;
            const ux = Math.cos(a), uy = Math.sin(a);
            const along = dx * ux + dy * uy - rNow * 0.25;
            const across = -dx * uy + dy * ux;
            const length = rNow * (i === 0 ? 0.48 : 0.43);
            const width = rNow * (i < 3 ? 0.29 : 0.31);
            const q = (along / length) ** 2 + (across / width) ** 2;
            if (q < 1 && 1 - q > best) { best = 1 - q; bestShade = clamp01(0.58 - 0.34 * along / length + 0.10 * (1 - Math.abs(across / width))); }
          }
          if (best <= 0) continue;
          const idx = rowOff + col;
          const edge = clamp01((1 - best) * 3.5);
          const mix = clamp01(0.22 + 0.50 * bestShade + 0.24 * edge);
          const color = [lerp(th.orchidDark[0], th.orchidLight[0], mix), lerp(th.orchidDark[1], th.orchidLight[1], mix), lerp(th.orchidDark[2], th.orchidLight[2], mix)];
          this.setPixel(idx, clamp01((0.46 + 0.38 * bestShade + 0.12 * best) * bloom), color);
        }
      }

      // The orchid lip and golden throat give the flower its distinctive center.
      const lipReg = this.regionBounds(cx, cy + rNow * 0.10, rNow * 0.27, rNow * 0.28);
      if (lipReg) {
        for (let row = lipReg[0]; row < lipReg[1]; row++) {
          const dy = (this.ys[row] - cy - rNow * 0.10) / (rNow * 0.25), rowOff = row * this.C;
          for (let col = lipReg[2]; col < lipReg[3]; col++) {
            const dx = (this.xs[col] - cx) / (rNow * 0.24);
            const d = dx * dx + dy * dy;
            if (d > 1) continue;
            const shade = clamp01(1 - d * 0.64 + 0.18 * Math.exp(-((dx - 0.25) ** 2 + (dy + 0.3) ** 2) * 5));
            this.setPixel(rowOff + col, 0.76 * bloom, [lerp(th.lip[0], th.orchidLight[0], shade * 0.45), lerp(th.lip[1], th.orchidLight[1], shade * 0.45), lerp(th.lip[2], th.orchidLight[2], shade * 0.45)]);
          }
        }
      }
      if (bloom > 0.38) {
        const a = smooth((bloom - 0.38) / 0.5);
        const [r, c] = this.cell(cx, cy - rNow * 0.02);
        this.put(r, c, "✦", th.rayGold, 0.95 * a);
      }
    }

    drawDrift(t, amt) {
      if (amt <= 0.02) return;
      for (const p of this.drift) {
        const x = p.x + Math.sin(t * 0.24 + p.phase) * 0.12;
        const y = ((p.y + t * p.speed + this.vmax) % (2 * this.vmax)) - this.vmax;
        const a = (0.18 + 0.30 * (0.5 + 0.5 * Math.sin(t + p.phase))) * amt;
        const [row, col] = this.cell(x, y);
        this.put(row, col, p.glyph, this.theme.orchidLight, a);
      }
    }

    render(t, displayCtx) {
      this.lum.fill(0); this.colR.fill(0); this.colG.fill(0); this.colB.fill(0); this.chr.fill(-1);
      const { hide, ey0, cFlap, heart, target, cursor } = this.computeEnvelopeFrame(t);
      const grow = easeInOut(prog(t, T_RISE[0], T_RISE[1]));
      const bloomBase = prog(t, T_BLOOM[0], T_BLOOM[1]);
      const shine = smooth(prog(t, T_SHINE[0], T_SHINE[1]));
      const swayX = 0.014 * Math.sin(t * 1.1) * smooth(prog(t, T_RISE[1] - 0.5, T_RISE[1] + 1.0));
      const swayY = 0.009 * Math.cos(t * 0.9) * smooth(prog(t, T_RISE[1] - 0.5, T_RISE[1] + 1.0));
      const rootX = lerp(0.16, 0.48, hide), rootY = lerp(ey0 + 0.43, 0.64, hide);

      this.drawStars(t);
      this.drawRays(t, 0.04, -0.20, shine, 0.36);
      this.drawEnvBack(ey0, cFlap);
      if (t >= T_RISE[0]) {
        this.drawStem([rootX, rootY], [0.22, 0.30], [-0.10, 0.04], [0.02 + swayX, -0.48 + swayY], 0.048, 0.016, grow);
        this.drawStem([0.08, -0.10], [-0.10, -0.12], [-0.28, -0.30], [-0.48 + swayX, -0.37 + swayY], 0.028, 0.012, prog(grow, 0.25, 0.9));
        this.drawStem([0.14, 0.16], [0.32, 0.10], [0.45, -0.03], [0.43 + swayX, -0.14 + swayY], 0.026, 0.011, prog(grow, 0.38, 1));
        for (const flower of BLOOMS) {
          const amount = smooth(prog(bloomBase, flower.delay * 0.55, flower.delay * 0.55 + 0.52));
          this.drawOrchid(flower.x + swayX, flower.y + swayY, flower.r, flower.rot, amount);
        }
        this.clipEnvelopePocket(ey0, hide);
      }
      this.drawEnvFront(ey0, cFlap, hide);
      this.drawText(t, ey0);
      if (t < T_CLICK + 0.25) {
        const hover = smooth(prog(t, T_CLICK - 0.35, T_CLICK)), pop = prog(t, T_CLICK + 0.05, T_CLICK + 0.25);
        this.drawHeart(heart[0], heart[1], HEART_SIZE * (1 + 0.08 * heartbeat(t) + 0.08 * hover) * (1 + 0.45 * pop), 1 - pop);
      }
      this.drawDrift(t, shine);
      this.drawFloaters(t, ey0, shine, lerp(ey0 - 0.02, 0.1, hide));
      this.drawBurst(t, heart[0], heart[1]); this.drawRipple(t, target[0], target[1]);
      this.drawSparkles(t, 0.04, -0.18, shine, 0.4); this.drawUserBursts(t);
      if (cursor) this.drawCursor(cursor[0], cursor[1], cursor[2]);
      this.finalizeFrame(t, shine, displayCtx);
    }
  }

  runApp({ themes: THEMES, createScene: (W, H, themeIdx, message) => new OrchidScene(W, H, themeIdx, message) });
})();

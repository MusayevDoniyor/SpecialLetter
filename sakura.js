(() => {
  "use strict";

  const {
    BLACK,
    HEART_SIZE,
    T_CLICK,
    T_RISE,
    T_BLOOM,
    T_SHINE,
    clamp01,
    prog,
    smooth,
    easeOut,
    easeInOut,
    lerp,
    bezier,
    heartbeat,
    makeRng,
    BaseScene,
    runApp,
  } = window.SpecialLetterCore;

  const THEMES = [
    {
      name: "Spring Sakura",
      paper: [1.00, 0.90, 0.94],
      paperFlap: [1.00, 0.95, 0.97],
      lining: [0.82, 0.44, 0.60],
      interior: [0.60, 0.24, 0.40],
      rayGold: [1.00, 0.84, 0.68],
      barkDark: [0.22, 0.08, 0.12],
      barkLight: [0.46, 0.24, 0.28],
      sakuraDark: [0.76, 0.20, 0.42],
      sakuraMid: [1.00, 0.56, 0.74],
      sakuraLight: [1.00, 0.92, 0.96],
      roseMid: [1.00, 0.50, 0.70],
      roseLight: [1.00, 0.90, 0.95],
      starAccent: [0.84, 0.78, 1.00],
      starWarm: [1.00, 0.90, 0.94],
      textCol: [1.00, 0.46, 0.68],
    },
    {
      name: "Moonlight Blossom",
      paper: [0.92, 0.90, 1.00],
      paperFlap: [0.96, 0.95, 1.00],
      lining: [0.54, 0.42, 0.80],
      interior: [0.34, 0.24, 0.58],
      rayGold: [0.84, 0.92, 1.00],
      barkDark: [0.14, 0.10, 0.26],
      barkLight: [0.34, 0.26, 0.52],
      sakuraDark: [0.54, 0.34, 0.86],
      sakuraMid: [0.84, 0.70, 1.00],
      sakuraLight: [0.98, 0.96, 1.00],
      roseMid: [0.82, 0.66, 1.00],
      roseLight: [0.98, 0.96, 1.00],
      starAccent: [0.76, 0.88, 1.00],
      starWarm: [0.98, 0.96, 1.00],
      textCol: [0.82, 0.66, 1.00],
    },
    {
      name: "Sunset Peach",
      paper: [1.00, 0.92, 0.86],
      paperFlap: [1.00, 0.96, 0.92],
      lining: [0.84, 0.46, 0.34],
      interior: [0.62, 0.28, 0.18],
      rayGold: [1.00, 0.82, 0.44],
      barkDark: [0.24, 0.10, 0.08],
      barkLight: [0.50, 0.26, 0.18],
      sakuraDark: [0.82, 0.24, 0.18],
      sakuraMid: [1.00, 0.54, 0.40],
      sakuraLight: [1.00, 0.92, 0.80],
      roseMid: [1.00, 0.52, 0.38],
      roseLight: [1.00, 0.92, 0.80],
      starAccent: [1.00, 0.80, 0.62],
      starWarm: [1.00, 0.95, 0.86],
      textCol: [1.00, 0.52, 0.38],
    },
    {
      name: "Midnight Neon",
      paper: [0.96, 0.84, 1.00],
      paperFlap: [0.98, 0.90, 1.00],
      lining: [0.74, 0.18, 0.66],
      interior: [0.48, 0.08, 0.44],
      rayGold: [1.00, 0.66, 0.92],
      barkDark: [0.18, 0.04, 0.22],
      barkLight: [0.42, 0.14, 0.48],
      sakuraDark: [0.72, 0.06, 0.54],
      sakuraMid: [1.00, 0.24, 0.76],
      sakuraLight: [1.00, 0.80, 0.96],
      roseMid: [1.00, 0.24, 0.76],
      roseLight: [1.00, 0.80, 0.96],
      starAccent: [0.76, 0.62, 1.00],
      starWarm: [1.00, 0.86, 0.98],
      textCol: [1.00, 0.32, 0.80],
    },
  ];

  const BLOSSOMS = [
    { x: -0.44, y: -0.10, r: 0.19, rot: 0.2, delay: 0.0 },
    { x: -0.22, y: -0.42, r: 0.17, rot: 0.8, delay: 0.12 },
    { x: 0.04, y: -0.06, r: 0.22, rot: -0.3, delay: 0.22 },
    { x: 0.26, y: -0.28, r: 0.20, rot: 0.5, delay: 0.34 },
    { x: 0.52, y: -0.46, r: 0.18, rot: -0.6, delay: 0.46 },
    { x: 0.48, y: 0.02, r: 0.16, rot: 1.1, delay: 0.56 },
  ];

  class SakuraScene extends BaseScene {
    constructor(W, H, themeIdx, message) {
      super(W, H, {
        seed: 2028,
        theme: THEMES[themeIdx] || THEMES[0],
        extraChars: "✿❀",
        message,
      });

      const pRng = makeRng(404);
      const glyphs = ["✿", "❀", "*", "·", "♥"];
      this.windPetals = Array.from({ length: 34 }, () => ({
        x0: -this.umax - 0.3 + pRng() * (2 * this.umax + 0.6),
        y0: -this.vmax + pRng() * (2 * this.vmax),
        vx: 0.22 + pRng() * 0.28,
        vy: 0.16 + pRng() * 0.22,
        P: 5.0 + pRng() * 4.0,
        off: pRng(),
        ph: pRng() * Math.PI * 2,
        ch: glyphs[Math.floor(pRng() * glyphs.length)],
      }));
    }

    drawBranchSegment(p0, p1, p2, p3, rStart, rEnd, growAmt) {
      if (growAmt <= 0.01) return;
      const th = this.theme;
      const steps = 42;
      const maxStep = Math.floor(steps * easeOut(growAmt));
      for (let i = 0; i <= maxStep; i++) {
        const s = i / steps;
        const [bx, by] = bezier(p0, p1, p2, p3, s);
        const rad = lerp(rStart, rEnd, s);
        const reg = this.regionBounds(bx, by, rad + 0.015, rad + 0.015);
        if (!reg) continue;
        for (let r = reg[0]; r < reg[1]; r++) {
          const dy = this.ys[r] - by;
          const rowOff = r * this.C;
          for (let c = reg[2]; c < reg[3]; c++) {
            const dx = this.xs[c] - bx;
            const d = Math.hypot(dx, dy);
            if (d > rad) continue;
            const shade = clamp01(0.45 - 0.35 * (dx / (rad + 1e-4)) - 0.25 * (dy / (rad + 1e-4)));
            const col = [
              lerp(th.barkDark[0], th.barkLight[0], shade),
              lerp(th.barkDark[1], th.barkLight[1], shade),
              lerp(th.barkDark[2], th.barkLight[2], shade),
            ];
            this.setPixel(rowOff + c, 0.38 + 0.32 * shade, col);
          }
        }
      }
    }

    drawBlossom(t, bx, by, maxR, rot, bloomAmt, swayX, swayY) {
      if (bloomAmt <= 0.02) return;
      const th = this.theme;
      const rNow = maxR * easeOut(bloomAmt);
      const cx = bx + swayX;
      const cy = by + swayY;
      const reg = this.regionBounds(cx, cy, rNow + 0.03, rNow + 0.03);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;

      for (let r = r0; r < r1; r++) {
        const dy = this.ys[r] - cy;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const dx = this.xs[c] - cx;
          const dist = Math.hypot(dx, dy);
          if (dist > rNow * 1.15) continue;
          const ang = Math.atan2(dy, dx) - rot;
          // 5 notched cherry-blossom petals
          const lobe = Math.abs(Math.cos(2.5 * ang));
          const notch = 1.0 - 0.18 * Math.exp(-(((Math.sin(2.5 * ang)) / 0.18) ** 2));
          const petalR = rNow * (0.34 + 0.66 * (lobe ** 0.72)) * notch;
          const idx = rowOff + c;
          if (dist <= petalR) {
            const nr = dist / (petalR + 1e-5);
            const hl = Math.exp(-(((nr - 0.55) / 0.35) ** 2));
            const mix = clamp01(0.20 + 0.72 * nr + 0.22 * hl);
            const col = [
              lerp(th.sakuraDark[0], th.sakuraLight[0], mix),
              lerp(th.sakuraDark[1], th.sakuraLight[1], mix),
              lerp(th.sakuraDark[2], th.sakuraLight[2], mix),
            ];
            const lum = clamp01((0.52 + 0.44 * nr) * bloomAmt);
            this.setPixel(idx, lum, col);
          } else if (dist <= petalR + 0.015) {
            this.setPixel(idx, 0.0, BLACK);
          }
        }
      }

      // Golden stamen center
      if (bloomAmt > 0.35) {
        const stA = smooth((bloomAmt - 0.35) / 0.55);
        for (let i = 0; i < 5; i++) {
          const a = rot + (i * Math.PI * 2) / 5;
          const [sr, sc] = this.cell(cx + Math.cos(a) * rNow * 0.16, cy + Math.sin(a) * rNow * 0.16);
          this.put(sr, sc, "*", th.rayGold, 0.95 * stA);
        }
        const [cr, cc] = this.cell(cx, cy);
        this.put(cr, cc, "✦", th.starWarm, 0.98 * stA);
      }
    }

    drawSakuraWind(t, amt) {
      if (amt <= 0.02) return;
      const th = this.theme;
      const spanX = Math.max(this.umax * 2.2, 2.0);
      const spanY = Math.max(this.vmax * 2.2, 2.0);
      for (let i = 0; i < this.windPetals.length; i++) {
        const p = this.windPetals[i];
        let local = ((t - T_BLOOM[0]) / p.P + p.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt * 0.80;
        if (a < 0.08) continue;
        const x = ((p.x0 + local * spanX * 0.95 + this.umax) % spanX) - this.umax;
        const y = ((p.y0 + local * spanY * 0.85 + 0.08 * Math.sin(t * 2.1 + p.ph) + this.vmax) % spanY) - this.vmax;
        const [r, c] = this.cell(x, y);
        const col = [
          lerp(th.sakuraMid[0], th.sakuraLight[0], 0.5 + 0.5 * Math.sin(p.ph + t)),
          lerp(th.sakuraMid[1], th.sakuraLight[1], 0.5 + 0.5 * Math.sin(p.ph + t)),
          lerp(th.sakuraMid[2], th.sakuraLight[2], 0.5 + 0.5 * Math.sin(p.ph + t)),
        ];
        this.put(r, c, p.ch, col, a);
      }
    }

    render(t, displayCtx) {
      this.lum.fill(0);
      this.colR.fill(0);
      this.colG.fill(0);
      this.colB.fill(0);
      this.chr.fill(-1);

      const { hide, ey0, cFlap, heart, target, cursor } = this.computeEnvelopeFrame(t);
      const rise = easeInOut(prog(t, T_RISE[0], T_RISE[1]));
      const bloomBase = prog(t, T_BLOOM[0], T_BLOOM[1]);
      const shine = smooth(prog(t, T_SHINE[0], T_SHINE[1]));

      const swayX = 0.018 * Math.sin(t * 1.4) * smooth(prog(t, T_RISE[1] - 0.5, T_RISE[1] + 1.0));
      const swayY = 0.010 * Math.cos(t * 1.1) * smooth(prog(t, T_RISE[1] - 0.5, T_RISE[1] + 1.0));

      // Anchor branch base inside the open envelope pocket and reveal full lower sweep on T_HIDE
      const rootX = lerp(-0.18, -0.58, hide);
      const rootY = lerp(ey0 + 0.44, 0.62, hide);

      this.drawStars(t);
      this.drawRays(t, 0.08, -0.22, shine, 0.36);
      this.drawEnvBack(ey0, cFlap);

      if (t >= T_RISE[0]) {
        // Main sweeping diagonal cherry branch
        this.drawBranchSegment(
          [rootX, rootY],
          [-0.22, 0.16],
          [0.14, -0.14],
          [0.54 + swayX * 0.5, -0.46 + swayY * 0.5],
          0.038,
          0.015,
          rise
        );
        // Left blossom twig
        this.drawBranchSegment(
          [-0.18, 0.10],
          [-0.30, 0.02],
          [-0.38, -0.04],
          [-0.44 + swayX, -0.10 + swayY],
          0.024,
          0.010,
          prog(rise, 0.25, 0.85)
        );
        // Upper blossom twig
        this.drawBranchSegment(
          [0.02, -0.05],
          [-0.10, -0.20],
          [-0.16, -0.32],
          [-0.22 + swayX, -0.42 + swayY],
          0.022,
          0.010,
          prog(rise, 0.40, 0.95)
        );
        // Lower-right twig
        this.drawBranchSegment(
          [0.24, -0.20],
          [0.34, -0.12],
          [0.42, -0.04],
          [0.48 + swayX, 0.02 + swayY],
          0.020,
          0.009,
          prog(rise, 0.55, 1.0)
        );

        for (let i = 0; i < BLOSSOMS.length; i++) {
          const bl = BLOSSOMS[i];
          const bProg = smooth(prog(bloomBase, bl.delay * 0.55, bl.delay * 0.55 + 0.52));
          this.drawBlossom(t, bl.x, bl.y, bl.r, bl.rot, bProg, swayX, swayY);
        }

        this.clipEnvelopePocket(ey0, hide);
      }

      this.drawEnvFront(ey0, cFlap, hide);
      this.drawText(t, ey0);
      if (t < T_CLICK + 0.25) {
        const hover = smooth(prog(t, T_CLICK - 0.35, T_CLICK));
        const pop = prog(t, T_CLICK + 0.05, T_CLICK + 0.25);
        const size = HEART_SIZE * (1 + 0.08 * heartbeat(t) + 0.08 * hover) * (1 + 0.45 * pop);
        this.drawHeart(heart[0], heart[1], size, 1 - pop);
      }
      this.drawSakuraWind(t, smooth(prog(bloomBase, 0.2, 0.9)));
      this.drawFloaters(t, ey0, shine, lerp(ey0 - 0.02, 0.10, hide));
      this.drawBurst(t, heart[0], heart[1]);
      this.drawRipple(t, target[0], target[1]);
      this.drawSparkles(t, 0.04, -0.16, shine, 0.42);
      this.drawUserBursts(t);
      if (cursor) this.drawCursor(cursor[0], cursor[1], cursor[2]);

      this.finalizeFrame(t, shine, displayCtx);
    }
  }

  runApp({
    themes: THEMES,
    createScene: (W, H, themeIdx, message) => new SakuraScene(W, H, themeIdx, message),
  });
})();

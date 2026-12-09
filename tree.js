(() => {
  "use strict";

  const {
    HEART_SIZE,
    beat,
    T_CLICK,
    T_RISE,
    T_SHINE,
    clamp01,
    prog,
    smooth,
    easeOut,
    easeInOut,
    lerp,
    sstep,
    heartbeat,
    makeRng,
    BaseScene,
    runApp,
  } = window.SpecialLetterCore;

  const T_ORNAMENTS = [beat(9.4), beat(11.6)];
  const T_STAR = [beat(10.0), beat(11.8)];

  const THEMES = [
    {
      name: "Classic Pine",
      paper: [0.96, 0.94, 0.90],
      paperFlap: [1.00, 0.98, 0.94],
      lining: [0.22, 0.56, 0.32],
      interior: [0.12, 0.36, 0.20],
      rayGold: [1.00, 0.84, 0.34],
      pineDark: [0.03, 0.24, 0.10],
      pineMid: [0.10, 0.56, 0.24],
      pineLight: [0.42, 0.90, 0.46],
      trunkCol: [0.48, 0.26, 0.14],
      ornColors: [
        [1.00, 0.18, 0.30],
        [1.00, 0.82, 0.22],
        [0.28, 0.72, 1.00],
        [1.00, 0.92, 0.86],
      ],
      heartMid: [1.00, 0.22, 0.34],
      heartLight: [1.00, 0.86, 0.72],
      starAccent: [1.00, 0.86, 0.42],
      starWarm: [1.00, 0.96, 0.84],
      textCol: [0.24, 0.86, 0.48],
    },
    {
      name: "Frosted Winter",
      paper: [0.88, 0.95, 1.00],
      paperFlap: [0.95, 0.99, 1.00],
      lining: [0.34, 0.60, 0.88],
      interior: [0.20, 0.40, 0.68],
      rayGold: [0.76, 0.94, 1.00],
      pineDark: [0.06, 0.26, 0.36],
      pineMid: [0.22, 0.60, 0.74],
      pineLight: [0.74, 0.96, 1.00],
      trunkCol: [0.38, 0.46, 0.58],
      ornColors: [
        [0.44, 0.84, 1.00],
        [0.98, 0.99, 1.00],
        [0.64, 0.72, 1.00],
        [1.00, 0.76, 0.88],
      ],
      heartMid: [0.42, 0.78, 1.00],
      heartLight: [0.96, 0.99, 1.00],
      starAccent: [0.76, 0.92, 1.00],
      starWarm: [0.98, 0.99, 1.00],
      textCol: [0.44, 0.82, 1.00],
    },
    {
      name: "Golden Gala",
      paper: [1.00, 0.92, 0.78],
      paperFlap: [1.00, 0.96, 0.86],
      lining: [0.70, 0.48, 0.16],
      interior: [0.48, 0.30, 0.08],
      rayGold: [1.00, 0.88, 0.42],
      pineDark: [0.05, 0.26, 0.10],
      pineMid: [0.16, 0.50, 0.18],
      pineLight: [0.78, 0.86, 0.36],
      trunkCol: [0.48, 0.30, 0.12],
      ornColors: [
        [1.00, 0.80, 0.24],
        [1.00, 0.95, 0.76],
        [1.00, 0.52, 0.20],
        [1.00, 0.34, 0.38],
      ],
      heartMid: [1.00, 0.68, 0.20],
      heartLight: [1.00, 0.96, 0.78],
      starAccent: [1.00, 0.86, 0.44],
      starWarm: [1.00, 0.96, 0.84],
      textCol: [1.00, 0.76, 0.28],
    },
    {
      name: "Northern Aurora",
      paper: [0.90, 0.86, 1.00],
      paperFlap: [0.95, 0.92, 1.00],
      lining: [0.46, 0.32, 0.78],
      interior: [0.28, 0.16, 0.54],
      rayGold: [0.68, 0.98, 0.86],
      pineDark: [0.04, 0.22, 0.28],
      pineMid: [0.12, 0.54, 0.52],
      pineLight: [0.46, 0.96, 0.78],
      trunkCol: [0.32, 0.22, 0.44],
      ornColors: [
        [0.82, 0.42, 1.00],
        [0.34, 0.96, 0.76],
        [1.00, 0.48, 0.82],
        [1.00, 0.88, 0.48],
      ],
      heartMid: [0.84, 0.40, 1.00],
      heartLight: [0.74, 0.98, 0.92],
      starAccent: [0.72, 0.96, 0.88],
      starWarm: [0.96, 0.88, 1.00],
      textCol: [0.76, 0.48, 1.00],
    },
  ];

  class TreeScene extends BaseScene {
    constructor(W, H, themeIdx, message) {
      super(W, H, {
        seed: 2027,
        theme: THEMES[themeIdx] || THEMES[0],
        extraChars: "o@❄",
        message,
      });

      // Larger, well-spaced 3D shaded baubles across all 5 pine tiers
      const bRng = makeRng(512);
      this.baubles = [];
      for (let i = 0; i < 24; i++) {
        const ny = 0.15 + (i / 23) * 0.78;
        const maxHw = 0.06 + ny * 0.56;
        const x = (bRng() * 2 - 1) * maxHw * 0.74;
        const y = -0.66 + ny * 1.12;
        this.baubles.push({
          x,
          y,
          ny,
          r: 0.042 + bRng() * 0.012,
          colorIdx: i % 4,
          phase: bRng() * Math.PI * 2,
          speed: 2.0 + bRng() * 2.4,
        });
      }

      // 42 twinkling fairy lights across the larger tree
      const lRng = makeRng(314);
      const lightGlyphs = ["✦", "*", "♥", "o"];
      this.lights = Array.from({ length: 42 }, (_, idx) => {
        const ny = 0.10 + (idx / 42) * 0.85;
        const maxHw = 0.06 + ny * 0.58;
        return {
          x: (lRng() * 2 - 1) * maxHw * 0.84,
          y: -0.66 + ny * 1.12,
          ny,
          colorIdx: idx % 4,
          phase: lRng() * Math.PI * 2,
          speed: 2.8 + lRng() * 3.4,
          ch: lightGlyphs[idx % lightGlyphs.length],
        };
      });

      // 4 varied presents tucked cleanly around the tree base (interactive spring tilt)
      this.presents = [
        {
          cx: -0.50,
          cy: 0.62,
          hw: 0.15,
          hh: 0.08,
          boxDark: [0.46, 0.05, 0.10],
          boxMid: [0.94, 0.16, 0.26],
          ribCol: [1.00, 0.88, 0.40],
          tiltStart: -10,
          tiltDir: 1,
        },
        {
          cx: -0.22,
          cy: 0.58,
          hw: 0.085,
          hh: 0.13,
          boxDark: [0.08, 0.24, 0.56],
          boxMid: [0.24, 0.62, 0.98],
          ribCol: [0.96, 0.98, 1.00],
          tiltStart: -10,
          tiltDir: 1,
        },
        {
          cx: 0.22,
          cy: 0.60,
          hw: 0.11,
          hh: 0.105,
          boxDark: [0.05, 0.30, 0.16],
          boxMid: [0.14, 0.72, 0.42],
          ribCol: [1.00, 0.72, 0.60],
          tiltStart: -10,
          tiltDir: 1,
        },
        {
          cx: 0.50,
          cy: 0.62,
          hw: 0.135,
          hh: 0.088,
          boxDark: [0.26, 0.06, 0.46],
          boxMid: [0.66, 0.26, 0.96],
          ribCol: [1.00, 0.90, 0.52],
          tiltStart: -10,
          tiltDir: 1,
        },
      ];

      const snowRng = makeRng(2512);
      this.snow = Array.from({ length: 50 }, () => ({
        x0: -this.umax + snowRng() * 2 * this.umax,
        P: 5.0 + snowRng() * 4.5,
        off: snowRng(),
        ph: snowRng() * Math.PI * 2,
        ch: snowRng() < 0.35 ? "❄" : snowRng() < 0.7 ? "*" : "·",
      }));
    }

    onPointerDown(wx, wy, t) {
      for (let i = 0; i < this.presents.length; i++) {
        const p = this.presents[i];
        if (Math.abs(wx - p.cx) <= p.hw + 0.08 && Math.abs(wy - p.cy) <= p.hh + 0.09) {
          p.tiltStart = t;
          p.tiltDir = wx >= p.cx ? 1 : -1;
        }
      }
    }

    drawTreeGlow(t, amt) {
      if (amt <= 0.05) return;
      const th = this.theme;
      const reg = this.regionBounds(0.0, -0.08, 1.35, 1.25);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;
      const pulse = 0.86 + 0.14 * Math.sin(t * 2.2);
      for (let r = r0; r < r1; r++) {
        const dy = this.ys[r] + 0.08;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const dx = this.xs[c];
          const g = Math.exp(-(dx * dx * 5.0 + dy * dy * 3.2)) * 0.22 * amt * pulse;
          const idx = rowOff + c;
          if (g > 0.016 && g > this.lum[idx]) {
            this.setPixel(idx, g, th.rayGold);
          }
        }
      }
    }

    drawPresentsUnderTree(t, revealAmt) {
      if (revealAmt <= 0.05) return;
      for (let i = 0; i < this.presents.length; i++) {
        const p = this.presents[i];
        const tau = t - p.tiltStart;
        const angle = tau >= 0 && tau < 1.5
          ? p.tiltDir * 0.26 * Math.exp(-5.2 * tau) * Math.sin(19.0 * tau)
          : 0;
        const ca = Math.cos(angle);
        const sa = Math.sin(angle);

        const reg = this.regionBounds(p.cx, p.cy, p.hw + 0.08, p.hh + 0.10);
        if (!reg) continue;
        const [r0, r1, c0, c1] = reg;
        for (let r = r0; r < r1; r++) {
          const dy = this.ys[r] - p.cy;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const dx = this.xs[c] - p.cx;
            const lx = dx * ca + dy * sa;
            const ly = -dx * sa + dy * ca;
            const idx = rowOff + c;

            if (ly < -p.hh && ly >= -p.hh - 0.048) {
              const bx = Math.abs(lx) - 0.030;
              const by = ly + p.hh + 0.024;
              if (Math.hypot(bx / 0.034, by / 0.024) < 1.0 || Math.abs(lx) < 0.018) {
                this.setPixel(idx, 0.90 * revealAmt, p.ribCol);
              }
              continue;
            }

            if (Math.abs(lx) > p.hw || Math.abs(ly) > p.hh) continue;
            const isRib = Math.abs(lx) < 0.022 || Math.abs(ly + 0.01) < 0.019;
            const lidLip = Math.abs(ly + p.hh * 0.56) < 0.014;
            if (isRib) {
              this.setPixel(idx, clamp01(0.88 * revealAmt), p.ribCol);
            } else {
              const shade = 0.50 - 0.18 * (lx / p.hw) + (lidLip ? 0.16 : 0);
              const mix = clamp01(0.45 - 0.25 * (lx / p.hw));
              const col = [
                lerp(p.boxDark[0], p.boxMid[0], mix),
                lerp(p.boxDark[1], p.boxMid[1], mix),
                lerp(p.boxDark[2], p.boxMid[2], mix),
              ];
              this.setPixel(idx, clamp01(shade * revealAmt), col);
            }
          }
        }
      }
    }

    drawTree(t, growAmt, ornAmt, hideAmt) {
      if (growAmt <= 0.01) return;
      const th = this.theme;
      const easeG = easeOut(growAmt);
      const yTop = -0.66;
      const yBase = 0.46;
      const curTop = lerp(yBase + 0.22, yTop, easeG);
      const trunkTop = 0.42;
      const trunkBot = 0.70;

      // Trunk
      const trReg = this.regionBounds(0.0, 0.56, 0.14, 0.18);
      if (trReg && easeG > 0.1) {
        const trunkA = smooth((easeG - 0.1) / 0.35);
        for (let r = trReg[0]; r < trReg[1]; r++) {
          const y = this.ys[r];
          if (y < trunkTop || y > trunkBot) continue;
          const rowOff = r * this.C;
          for (let c = trReg[2]; c < trReg[3]; c++) {
            const x = this.xs[c];
            if (Math.abs(x) <= 0.075) {
              const shade = 0.58 - 0.22 * (x / 0.075);
              this.setPixel(rowOff + c, clamp01(shade * trunkA), th.trunkCol);
            }
          }
        }
      }

      // Snow mound at base of tree
      const baseReg = this.regionBounds(0.0, trunkBot + 0.02, 0.72, 0.09);
      if (baseReg && easeG > 0.2) {
        const ba = smooth((easeG - 0.2) / 0.4);
        for (let r = baseReg[0]; r < baseReg[1]; r++) {
          const dy = (this.ys[r] - (trunkBot + 0.02)) / 0.055;
          const rowOff = r * this.C;
          for (let c = baseReg[2]; c < baseReg[3]; c++) {
            const dx = this.xs[c] / 0.66;
            const d = dx * dx + dy * dy;
            if (d < 1.0) {
              this.setPixel(rowOff + c, (0.46 * (1 - d) + 0.14) * ba, th.starWarm);
            }
          }
        }
      }

      // 5 clearly tiered pine boughs + crisp diagonal tinsel garland
      const treeReg = this.regionBounds(0.0, -0.10, 0.72, 0.62);
      if (treeReg) {
        const [r0, r1, c0, c1] = treeReg;
        const garlandPhase = t * 2.2;
        for (let r = r0; r < r1; r++) {
          const y = this.ys[r];
          if (y < curTop || y > yBase) continue;
          const ny = clamp01((y - yTop) / (yBase - yTop));
          const tierPos = (ny * 5.0) % 1.0;
          const boughIndent = 0.62 + 0.38 * Math.pow(tierPos, 0.65);
          const halfW = (0.055 + ny * 0.58) * boughIndent * (0.45 + 0.55 * easeG);
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const x = this.xs[c];
            if (Math.abs(x) > halfW) continue;
            const idx = rowOff + c;
            const nx = x / (halfW + 1e-6);

            const gar = Math.sin(x * 11.5 + y * 9.5);
            const isGarland = ornAmt > 0.05 && Math.abs(gar) < 0.11;
            if (isGarland) {
              const shimmer = 0.5 + 0.5 * Math.sin(garlandPhase - x * 6.0 - y * 5.0);
              const l = clamp01((0.58 + 0.42 * shimmer) * ornAmt);
              const col = [
                lerp(th.rayGold[0], th.starWarm[0], shimmer),
                lerp(th.rayGold[1], th.starWarm[1], shimmer),
                lerp(th.rayGold[2], th.starWarm[2], shimmer),
              ];
              this.setPixel(idx, l, col, shimmer > 0.68 ? this.charIndex["*"] : -1);
            } else {
              const edgeGlow = smooth((Math.abs(nx) - 0.78) / 0.22);
              const leftLight = clamp01(0.55 - 0.32 * nx + 0.18 * edgeGlow + 0.12 * this.noise[idx]);
              const lum = clamp01((0.30 + 0.44 * leftLight + 0.16 * tierPos) * easeG);
              const col = [
                lerp(th.pineDark[0], nx < 0.2 ? th.pineLight[0] : th.pineMid[0], leftLight),
                lerp(th.pineDark[1], nx < 0.2 ? th.pineLight[1] : th.pineMid[1], leftLight),
                lerp(th.pineDark[2], nx < 0.2 ? th.pineLight[2] : th.pineMid[2], leftLight),
              ];
              this.setPixel(idx, lum, col);
            }
          }
        }
      }

      // Multi-cell 3D shaded baubles with dark outline so each ornament pops cleanly
      if (ornAmt > 0.02) {
        for (let i = 0; i < this.baubles.length; i++) {
          const b = this.baubles[i];
          if (easeG < b.ny * 0.9) continue;
          const reg = this.regionBounds(b.x, b.y, b.r + 0.02, b.r + 0.02);
          if (!reg) continue;
          const pulse = 0.65 + 0.35 * Math.sin(t * b.speed + b.phase);
          const baseCol = th.ornColors[b.colorIdx % th.ornColors.length];
          for (let r = reg[0]; r < reg[1]; r++) {
            const dy = this.ys[r] - b.y;
            const rowOff = r * this.C;
            for (let c = reg[2]; c < reg[3]; c++) {
              const dx = this.xs[c] - b.x;
              const dist = Math.hypot(dx, dy);
              if (dist > b.r * 1.15) continue;
              const idx = rowOff + c;
              if (dist > b.r) {
                this.setPixel(idx, 0.0, [0, 0, 0]);
                continue;
              }
              const nx = dx / b.r;
              const ny = dy / b.r;
              const hl = Math.exp(-(((nx + 0.34) ** 2 + (ny + 0.38) ** 2) / 0.22));
              const lum = clamp01((0.66 + 0.28 * pulse + 0.42 * hl) * ornAmt);
              const col = [
                lerp(baseCol[0], th.starWarm[0], hl * 0.88),
                lerp(baseCol[1], th.starWarm[1], hl * 0.88),
                lerp(baseCol[2], th.starWarm[2], hl * 0.88),
              ];
              this.setPixel(idx, lum, col, hl > 0.65 ? this.charIndex["✦"] : -1);
            }
          }
        }

        // Twinkling fairy lights
        for (let i = 0; i < this.lights.length; i++) {
          const o = this.lights[i];
          if (easeG < o.ny * 0.9) continue;
          const pulse = 0.5 + 0.5 * Math.sin(t * o.speed + o.phase);
          const lum = clamp01((0.55 + 0.45 * pulse) * ornAmt);
          const baseCol = th.ornColors[o.colorIdx % th.ornColors.length];
          const col = [
            lerp(baseCol[0], th.starWarm[0], pulse * 0.58),
            lerp(baseCol[1], th.starWarm[1], pulse * 0.58),
            lerp(baseCol[2], th.starWarm[2], pulse * 0.58),
          ];
          const [rr, cc] = this.cell(o.x, o.y);
          this.put(rr, cc, o.ch, col, lum);
        }
      }

      this.drawPresentsUnderTree(t, smooth(prog(hideAmt, 0.35, 0.98)) * ornAmt);
    }

    drawStarTopper(t, starAmt) {
      if (starAmt <= 0.02) return;
      const th = this.theme;
      const cy = -0.75;
      const sc = easeOut(starAmt);
      const pulse = 1.0 + 0.07 * Math.sin(t * 3.2);
      const reg = this.regionBounds(0.0, cy, 0.22, 0.22);
      if (reg) {
        const [r0, r1, c0, c1] = reg;
        for (let r = r0; r < r1; r++) {
          const dy = this.ys[r] - cy;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const dx = this.xs[c];
            const rad = Math.hypot(dx, dy);
            if (rad > 0.19 * sc * pulse) continue;
            const ang = Math.atan2(dy, dx) + Math.PI / 2;
            const sp = 0.5 + 0.5 * Math.cos(ang * 5);
            const starR = (0.042 + 0.105 * (sp ** 3.4)) * sc * pulse;
            if (rad <= starR) {
              const d = clamp01(1 - rad / (starR + 1e-6));
              const col = [
                lerp(th.rayGold[0], th.starWarm[0], d),
                lerp(th.rayGold[1], th.starWarm[1], d),
                lerp(th.rayGold[2], th.starWarm[2], d),
              ];
              this.setPixel(rowOff + c, clamp01((0.70 + 0.30 * d) * starAmt), col, d > 0.65 ? this.charIndex["✦"] : -1);
            } else if (rad <= starR + 0.016) {
              this.setPixel(rowOff + c, 0.0, [0, 0, 0]);
            }
          }
        }
      }
    }

    drawSnow(t, amt) {
      if (amt <= 0.02) return;
      const th = this.theme;
      const span = Math.max(this.vmax * 2.1, 1.8);
      for (let i = 0; i < this.snow.length; i++) {
        const s = this.snow[i];
        let local = ((t - T_RISE[0]) / s.P + s.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt * 0.76;
        if (a < 0.08) continue;
        const x = s.x0 + 0.10 * Math.sin(6.2831853 * local * 1.4 + s.ph);
        const y = -this.vmax + local * span;
        const [r, c] = this.cell(x, y);
        this.put(r, c, s.ch, th.starWarm, a);
      }
    }

    render(t, displayCtx) {
      this.lum.fill(0);
      this.colR.fill(0);
      this.colG.fill(0);
      this.colB.fill(0);
      this.chr.fill(-1);

      const { hide, ey0, cFlap, heart, target, cursor } = this.computeEnvelopeFrame(t);
      const growAmt = easeInOut(prog(t, T_RISE[0], T_RISE[1]));
      const ornAmt = smooth(prog(t, T_ORNAMENTS[0], T_ORNAMENTS[1]));
      const starAmt = smooth(prog(t, T_STAR[0], T_STAR[1]));
      const shine = smooth(prog(t, T_SHINE[0], T_SHINE[1]));

      this.drawStars(t);
      this.drawRays(t, 0.0, -0.75, starAmt * 0.9, 0.18);
      this.drawEnvBack(ey0, cFlap);
      if (t >= T_RISE[0]) {
        this.drawTree(t, growAmt, ornAmt, hide);
        this.drawStarTopper(t, starAmt);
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
      this.drawSnow(t, growAmt * 0.85 + 0.15);
      this.drawFloaters(t, ey0, shine, lerp(ey0 - 0.02, 0.25, hide));
      this.drawBurst(t, heart[0], heart[1]);
      this.drawRipple(t, target[0], target[1]);
      this.drawSparkles(t, 0.0, -0.75, starAmt, 0.26);
      this.drawUserBursts(t);
      if (cursor) this.drawCursor(cursor[0], cursor[1], cursor[2]);

      this.finalizeFrame(t, shine, displayCtx);
    }
  }

  runApp({
    themes: THEMES,
    createScene: (W, H, themeIdx, message) => new TreeScene(W, H, themeIdx, message),
    onPointerDown: (wx, wy, t, scene) => {
      scene.onPointerDown(wx, wy, t);
    },
  });
})();

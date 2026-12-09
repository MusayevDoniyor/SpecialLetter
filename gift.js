(() => {
  "use strict";

  const {
    HEART_SIZE,
    beat,
    T_TYPE,
    T_CLICK,
    T_RISE,
    clamp01,
    prog,
    smooth,
    easeOut,
    easeInOut,
    lerp,
    heartbeat,
    makeRng,
    BaseScene,
    runApp,
  } = window.SpecialLetterCore;

  // Gift opens ONLY after fully exiting the envelope (T_HIDE ends at beat(11.9))
  const T_UNTIE = [beat(12.0), beat(13.2)];
  const T_OPEN = [beat(13.1), beat(14.3)];
  const T_DROP = [beat(13.9), beat(15.6)];
  const T_SURPRISE = [beat(13.7), beat(15.8)];
  const T_SHINE = [beat(14.2), beat(16.2)];

  const SURPRISE_NAMES = ["Crystal Heart", "Snow Globe", "Starburst"];

  const THEMES = [
    {
      name: "Classic Noel",
      paper: [1.00, 0.84, 0.82],
      paperFlap: [1.00, 0.90, 0.88],
      lining: [0.76, 0.24, 0.30],
      interior: [0.54, 0.16, 0.20],
      rayGold: [1.00, 0.82, 0.34],
      boxDark: [0.44, 0.03, 0.08],
      boxMid: [0.94, 0.14, 0.24],
      boxLight: [1.00, 0.66, 0.68],
      ribbonDark: [0.72, 0.50, 0.08],
      ribbonLight: [1.00, 0.92, 0.46],
      surpriseMid: [1.00, 0.22, 0.40],
      surpriseLight: [1.00, 0.92, 0.78],
      pineDark: [0.04, 0.32, 0.14],
      pineLight: [0.40, 0.92, 0.50],
      starAccent: [1.00, 0.86, 0.52],
      starWarm: [1.00, 0.96, 0.86],
      textCol: [0.98, 0.24, 0.36],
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
      surpriseMid: [1.00, 0.54, 0.44],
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

  class GiftScene extends BaseScene {
    constructor(W, H, themeIdx, message, surpriseIdx) {
      super(W, H, {
        seed: 2026,
        theme: THEMES[themeIdx] || THEMES[0],
        extraChars: "♦❄",
        message,
      });

      this.surpriseIdx = surpriseIdx % SURPRISE_NAMES.length;
      this.tiltStart = -10;
      this.tiltDir = 1;
      this.lastBoxY = 0.24;

      const snowRng = makeRng(1231);
      this.snow = Array.from({ length: 44 }, () => ({
        x0: -this.umax + snowRng() * 2 * this.umax,
        P: 5.5 + snowRng() * 4.5,
        off: snowRng(),
        ph: snowRng() * Math.PI * 2,
        ch: snowRng() < 0.32 ? "❄" : snowRng() < 0.7 ? "*" : "·",
      }));

      const fwRng = makeRng(999);
      this.fireworks = Array.from({ length: 5 }, (_, idx) => {
        const cxFw = -0.72 + idx * 0.36 + (fwRng() - 0.5) * 0.1;
        const cyFw = -0.68 + (fwRng() - 0.5) * 0.22;
        const rays = Array.from({ length: 18 }, () => ({
          ang: fwRng() * Math.PI * 2,
          spd: 0.22 + fwRng() * 0.24,
          hue: fwRng(),
          ch: fwRng() < 0.45 ? "✦" : fwRng() < 0.8 ? "*" : "♥",
        }));
        return { cx: cxFw, cy: cyFw, delay: idx * 0.65, period: 3.6, rays };
      });
    }

    onPointerDown(wx, wy, t) {
      if (Math.abs(wx) <= 0.48 && Math.abs(wy - this.lastBoxY) <= 0.34) {
        this.tiltStart = t;
        this.tiltDir = wx >= 0 ? 1 : -1;
      }
    }

    drawGiftBeam(boxTopY, openAmt, dropAmt, t) {
      if (openAmt <= 0.08) return;
      const th = this.theme;
      const beamFade = openAmt * (1 - 0.35 * dropAmt);
      const reg = this.regionBounds(0.0, boxTopY - 0.55, 0.78, 0.65);
      if (!reg) return;
      const [r0, r1, c0, c1] = reg;
      const pulse = 0.88 + 0.12 * Math.sin(t * 3.1);
      for (let r = r0; r < r1; r++) {
        const y = this.ys[r];
        if (y > boxTopY + 0.02) continue;
        const h = clamp01((boxTopY - y) / 1.15);
        const halfW = 0.22 + 0.38 * h;
        const rowOff = r * this.C;
        for (let c = c0; c < c1; c++) {
          const x = this.xs[c];
          const nx = Math.abs(x) / halfW;
          if (nx >= 1.0) continue;
          const g = Math.exp(-nx * nx * 2.2) * Math.exp(-h * 1.9) * beamFade * 0.46 * pulse;
          const idx = rowOff + c;
          if (g > 0.04 && g > this.lum[idx]) {
            this.setPixel(idx, g, th.rayGold);
          }
        }
      }
    }

    drawSurprise(t, boxTopY, surpriseAmt, dropAmt) {
      if (surpriseAmt <= 0.02) return;
      const th = this.theme;
      const emerge = easeOut(surpriseAmt);
      const hover = 0.022 * Math.sin(t * 2.1);
      // Rises from inside the box right up into the prominent center of the screen
      const cy = lerp(boxTopY + 0.06, -0.14, emerge) + hover;
      const sc = lerp(0.42, 1.0, emerge);

      if (this.surpriseIdx === 0) {
        // Surprise 1: Big Crisp Faceted Crystal Heart
        const reg = this.regionBounds(0.0, cy, 0.58, 0.54);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          const pulse = 1.0 + 0.035 * Math.sin(t * 2.6);
          const sz = 0.32 * sc * pulse;
          for (let r = r0; r < r1; r++) {
            const y = -(this.ys[r] - cy) / sz + 0.14;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const x = this.xs[c] / sz;
              const F = (x * x + y * y - 1) ** 3 - x * x * y ** 3;
              if (F > 0.08) continue;
              const idx = rowOff + c;
              if (F > 0) {
                // Crisp dark border outline so heart pops cleanly
                this.setPixel(idx, 0.0, [0, 0, 0]);
                continue;
              }
              const depth = clamp01(-F * 2.4);
              const facet = 0.5 + 0.5 * Math.sin(x * 6.5 + t * 1.4) * Math.cos(y * 6.5 - t * 1.1);
              const hl = Math.exp(-(((x + 0.36) ** 2 + (y - 0.42) ** 2) / 0.15));
              const lum = clamp01((0.46 + 0.34 * depth + 0.16 * facet + 0.38 * hl) * surpriseAmt);
              const mix = clamp01(0.26 * depth + 0.22 * facet + 0.70 * hl);
              const col = [
                lerp(th.surpriseMid[0], th.surpriseLight[0], mix),
                lerp(th.surpriseMid[1], th.surpriseLight[1], mix),
                lerp(th.surpriseMid[2], th.surpriseLight[2], mix),
              ];
              const ch = hl > 0.60 ? this.charIndex["✦"] : facet > 0.84 ? this.charIndex["♦"] : -1;
              this.setPixel(idx, lum, col, ch);
            }
          }
        }
        for (let i = 0; i < 6; i++) {
          const ang = t * 1.35 + (i * Math.PI * 2) / 6;
          const ox = Math.cos(ang) * 0.44 * sc;
          const oy = cy + Math.sin(ang) * 0.32 * sc;
          const [rr, cc] = this.cell(ox, oy);
          this.put(rr, cc, i % 2 === 0 ? "✦" : "♥", th.rayGold, 0.90 * surpriseAmt);
        }
      } else if (this.surpriseIdx === 1) {
        // Surprise 2: High-Contrast Snow Globe with dark interior + bright tree inside
        const domeR = 0.36 * sc;
        const reg = this.regionBounds(0.0, cy, domeR + 0.08, domeR + 0.15);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          for (let r = r0; r < r1; r++) {
            const dy = this.ys[r] - cy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const x = this.xs[c];
              const dist = Math.hypot(x, dy);
              const idx = rowOff + c;
              // Gold pedestal base
              if (dy > domeR * 0.72 && dy < domeR * 1.12 && Math.abs(x) < domeR * (0.64 + 0.2 * ((dy - domeR * 0.72) / (domeR * 0.4)))) {
                const l = (0.62 + 0.28 * (1 - Math.abs(x) / domeR)) * surpriseAmt;
                this.setPixel(idx, l, th.ribbonLight);
                continue;
              }
              if (dist > domeR) continue;

              const isRim = dist >= domeR * 0.88;
              const gloss = Math.exp(-(((x + domeR * 0.44) ** 2 + (dy + domeR * 0.44) ** 2) / (domeR * domeR * 0.12)));

              // Crisp miniature pine tree inside dark glass dome
              const ty = (dy - domeR * 0.62) / (domeR * 1.24);
              let treeMask = 0;
              if (dy > -domeR * 0.56 && dy < domeR * 0.52) {
                const tier = ((-ty) * 3.0) % 1;
                const halfW = clamp01((dy + domeR * 0.56) / (domeR * 1.08)) * domeR * 0.52 * (0.55 + 0.45 * tier);
                if (Math.abs(x) < halfW) treeMask = 1;
              }

              if (dy >= domeR * 0.50 && dy < domeR * 0.72 && Math.abs(x) < domeR * 0.10) {
                this.setPixel(idx, 0.55 * surpriseAmt, th.ribbonDark);
              } else if (treeMask) {
                const ornament = ((r * 3 + c * 5) % 9 === 0);
                if (ornament) {
                  const tw = 0.5 + 0.5 * Math.sin(t * 4.5 + r + c);
                  this.setPixel(idx, (0.72 + 0.28 * tw) * surpriseAmt, th.rayGold, this.charIndex["*"]);
                } else {
                  const l = (0.48 + 0.40 * (1 - Math.abs(x) / domeR)) * surpriseAmt;
                  this.setPixel(idx, l, th.pineLight);
                }
              } else if (isRim || gloss > 0.25) {
                const rimL = isRim ? 0.85 : 0.0;
                const l = clamp01(Math.max(rimL, gloss * 0.85) * surpriseAmt);
                this.setPixel(idx, l, th.starWarm);
              } else {
                // Keep glass interior very dark so the mini tree & snow stand out sharply
                this.setPixel(idx, 0.05 * surpriseAmt, th.starAccent);
              }
            }
          }
        }
        // Star on top of the mini tree inside globe
        const [sr, scCell] = this.cell(0.0, cy - domeR * 0.62);
        this.put(sr, scCell, "✦", th.rayGold, 0.98 * surpriseAmt);
        // Swirling snowflakes inside globe
        for (let i = 0; i < 12; i++) {
          const sx = Math.sin(t * 1.8 + i * 1.9) * domeR * 0.66;
          const sy = cy + (((t * 0.25 + i * 0.17) % 1) - 0.5) * domeR * 1.1;
          if (Math.hypot(sx, sy - cy) < domeR * 0.84) {
            const [rr, cc] = this.cell(sx, sy);
            this.put(rr, cc, "*", th.starWarm, 0.92 * surpriseAmt);
          }
        }
      } else {
        // Surprise 3: Sharp 5-Pointed Rotating Starburst Crystal
        const reg = this.regionBounds(0.0, cy, 0.48, 0.48);
        if (reg) {
          const [r0, r1, c0, c1] = reg;
          const rot = t * 0.35;
          for (let r = r0; r < r1; r++) {
            const dy = this.ys[r] - cy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const dx = this.xs[c];
              const rad = Math.hypot(dx, dy);
              if (rad > 0.44 * sc) continue;
              const ang = Math.atan2(dy, dx) - rot;
              const sp = 0.5 + 0.5 * Math.cos(ang * 5);
              const starR = (0.11 + 0.30 * (sp ** 3.2)) * sc;
              if (rad <= starR) {
                const depth = clamp01(1 - rad / (starR + 1e-6));
                const lum = clamp01((0.52 + 0.48 * depth) * surpriseAmt);
                const col = [
                  lerp(th.rayGold[0], th.starWarm[0], depth),
                  lerp(th.rayGold[1], th.starWarm[1], depth),
                  lerp(th.rayGold[2], th.starWarm[2], depth),
                ];
                this.setPixel(rowOff + c, lum, col, depth > 0.72 ? this.charIndex["✦"] : -1);
              }
            }
          }
        }
        for (let i = 0; i < 8; i++) {
          const ang = t * 0.8 + (i * Math.PI * 2) / 8;
          const dist = (0.42 + 0.05 * Math.sin(t * 3 + i)) * sc;
          const [rr, cc] = this.cell(Math.cos(ang) * dist, cy + Math.sin(ang) * dist);
          this.put(rr, cc, i % 2 === 0 ? "✦" : "*", th.surpriseLight, 0.92 * surpriseAmt);
        }
      }
    }

    drawGiftBox(t, boxYCenter, riseAmt, untieAmt, openAmt, dropAmt) {
      if (riseAmt <= 0.01) return;
      const th = this.theme;
      this.lastBoxY = boxYCenter;

      const wobble = untieAmt > 0.05 && openAmt < 0.3
        ? Math.sin(t * 24) * 0.015 * Math.sin(Math.PI * clamp01(untieAmt))
        : 0;

      const tauTilt = t - this.tiltStart;
      const clickTilt = tauTilt >= 0 && tauTilt < 1.6
        ? this.tiltDir * 0.22 * Math.exp(-5.0 * tauTilt) * Math.sin(18.0 * tauTilt)
        : 0;
      const tCa = Math.cos(clickTilt);
      const tSa = Math.sin(clickTilt);

      // Box scales slightly smaller & dims subtly as it drops to the bottom after opening
      const boxScale = lerp(1.0, 0.84, dropAmt);
      const boxAlpha = riseAmt * lerp(1.0, 0.76, dropAmt);
      const bw = 0.40 * boxScale;
      const bh = 0.25 * boxScale;
      const boxTop = boxYCenter - bh;
      const boxBot = boxYCenter + bh;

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
                const glow = (1 - Math.abs(x) / bw) * openAmt * 0.72 * lerp(1.0, 0.6, dropAmt);
                this.setPixel(rowOff + c, glow, th.rayGold);
              }
            }
          }
        }
      }

      const bodyReg = this.regionBounds(wobble, boxYCenter, bw + 0.14, bh + 0.14);
      if (bodyReg) {
        const [r0, r1, c0, c1] = bodyReg;
        for (let r = r0; r < r1; r++) {
          const dy = this.ys[r] - boxYCenter;
          const rowOff = r * this.C;
          for (let c = c0; c < c1; c++) {
            const dx = this.xs[c] - wobble;
            const x = dx * tCa + dy * tSa;
            const ly = -dx * tSa + dy * tCa;
            const y = boxYCenter + ly;
            if (y < boxTop || y > boxBot || Math.abs(x) > bw) continue;
            const idx = rowOff + c;
            const vRibbon = Math.abs(x) < 0.056 * boxScale;
            const hRibbon = Math.abs(ly - 0.015 * boxScale) < 0.044 * boxScale;
            const edge = Math.min(bw - Math.abs(x), boxBot - y, y - boxTop);
            if (vRibbon || hRibbon) {
              const sheen = 1 - Math.abs(x) / (0.056 * boxScale);
              const l = clamp01((0.70 + 0.26 * sheen - 0.12 * (x / bw)) * boxAlpha);
              const col = [
                lerp(th.ribbonDark[0], th.ribbonLight[0], clamp01(0.55 + 0.45 * sheen)),
                lerp(th.ribbonDark[1], th.ribbonLight[1], clamp01(0.55 + 0.45 * sheen)),
                lerp(th.ribbonDark[2], th.ribbonLight[2], clamp01(0.55 + 0.45 * sheen)),
              ];
              this.setPixel(idx, l, col);
            } else {
              let l = 0.44 + (x < 0 ? 0.14 : -0.06) + 0.03 * this.noise[idx];
              if (edge < 0.018) l += 0.26;
              const mix = clamp01(0.45 + (x < 0 ? 0.22 : -0.15));
              const col = [
                lerp(th.boxDark[0], th.boxMid[0], mix),
                lerp(th.boxDark[1], th.boxMid[1], mix),
                lerp(th.boxDark[2], th.boxMid[2], mix),
              ];
              this.setPixel(idx, clamp01(l * boxAlpha), col);
            }
          }
        }
      }

      const openEase = easeInOut(openAmt);
      const lidLift = 0.26 * boxScale * openEase;
      const lidShiftX = -0.12 * boxScale * openEase;
      const lidAngle = -0.38 * openEase + clickTilt;
      const lidCa = Math.cos(lidAngle);
      const lidSa = Math.sin(lidAngle);
      const lidW = bw + 0.032 * boxScale;
      const lidH = 0.064 * boxScale;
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
            const isRib = Math.abs(lx) < 0.058 * boxScale;
            const edge = Math.min(lidW - Math.abs(lx), lidH - Math.abs(ly));
            if (isRib) {
              this.setPixel(idx, clamp01(0.88 * boxAlpha), th.ribbonLight);
            } else {
              let l = 0.56 - 0.14 * (lx / lidW) + 0.12 * (-ly / lidH);
              if (edge < 0.016) l += 0.22;
              const col = [
                lerp(th.boxMid[0], th.boxLight[0], clamp01(0.35 + 0.25 * (-ly / lidH))),
                lerp(th.boxMid[1], th.boxLight[1], clamp01(0.35 + 0.25 * (-ly / lidH))),
                lerp(th.boxMid[2], th.boxLight[2], clamp01(0.35 + 0.25 * (-ly / lidH))),
              ];
              this.setPixel(idx, clamp01(l * boxAlpha), col);
            }
          }
        }
      }

      const untie = easeOut(untieAmt);
      const bowSpread = (0.14 + 0.22 * untie) * boxScale;
      const bowDrop = 0.06 * boxScale * untie;
      const bowAlpha = clamp01(boxAlpha * (1 - 0.55 * openEase));
      if (bowAlpha > 0.05) {
        const bowCx = lidCx;
        const bowCy = lidCy - lidH - 0.04 * boxScale + bowDrop;
        const bowReg = this.regionBounds(bowCx, bowCy, 0.50, 0.20);
        if (bowReg) {
          const [r0, r1, c0, c1] = bowReg;
          for (let r = r0; r < r1; r++) {
            const dy = this.ys[r] - bowCy;
            const rowOff = r * this.C;
            for (let c = c0; c < c1; c++) {
              const dx = this.xs[c] - bowCx;
              const idx = rowOff + c;
              const leftLoop = Math.hypot((dx + bowSpread) / (0.13 * boxScale), dy / (0.075 * boxScale));
              const rightLoop = Math.hypot((dx - bowSpread) / (0.13 * boxScale), dy / (0.075 * boxScale));
              const knot = Math.hypot(dx / (0.055 * boxScale), (dy - 0.02 * boxScale) / (0.045 * boxScale));
              const inLeft = leftLoop < 1.0 && leftLoop > 0.40;
              const inRight = rightLoop < 1.0 && rightLoop > 0.40;
              const inKnot = knot < 1.0 && untie < 0.7;
              if (inLeft || inRight || inKnot) {
                const l = clamp01((0.78 + 0.20 * (1 - Math.abs(dy) / 0.08)) * bowAlpha);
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
        let local = ((t - T_RISE[0]) / s.P + s.off) % 1.0;
        if (local < 0) local += 1.0;
        const a = Math.sin(Math.PI * local) * amt * 0.72;
        if (a < 0.08) continue;
        const x = s.x0 + 0.09 * Math.sin(6.2831853 * local * 1.4 + s.ph);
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
      const riseAmt = easeInOut(prog(t, T_RISE[0], T_RISE[1]));
      const untieAmt = smooth(prog(t, T_UNTIE[0], T_UNTIE[1]));
      const openAmt = smooth(prog(t, T_OPEN[0], T_OPEN[1]));
      const dropAmt = easeInOut(prog(t, T_DROP[0], T_DROP[1]));
      const surpriseAmt = smooth(prog(t, T_SURPRISE[0], T_SURPRISE[1]));
      const shine = smooth(prog(t, T_SHINE[0], T_SHINE[1]));

      // Rises from inside envelope to center (0.24), then sinks down to floor (0.62) after opening
      const baseBoxY = lerp(ey0 + 0.56, 0.24, riseAmt);
      const boxYCenter = lerp(baseBoxY, 0.62, dropAmt);
      const boxTop = boxYCenter - 0.25 * lerp(1.0, 0.84, dropAmt);

      this.drawStars(t);
      this.drawRays(t, 0.0, -0.14, shine, 0.44);
      this.drawGiftBeam(boxTop, openAmt, dropAmt, t);
      this.drawEnvBack(ey0, cFlap);
      if (t >= T_RISE[0]) {
        this.drawGiftBox(t, boxYCenter, riseAmt, untieAmt, openAmt, dropAmt);
        this.drawSurprise(t, boxTop, surpriseAmt, dropAmt);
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
      this.drawFireworks(t, shine);
      this.drawSnow(t, riseAmt * 0.85 + 0.15);
      this.drawFloaters(t, ey0, shine, lerp(ey0 - 0.02, -0.14, hide));
      this.drawBurst(t, heart[0], heart[1]);
      this.drawRipple(t, target[0], target[1]);
      this.drawSparkles(t, 0.0, -0.14, shine, 0.46);
      this.drawUserBursts(t);
      if (cursor) this.drawCursor(cursor[0], cursor[1], cursor[2]);

      this.finalizeFrame(t, shine, displayCtx);
    }
  }

  let activeSurprise = Math.floor(Math.random() * SURPRISE_NAMES.length);

  runApp({
    themes: THEMES,
    createScene: (W, H, themeIdx, message, params, prevScene) => {
      if (!prevScene) {
        const rawGift = Number.parseInt(params.get("gift") || "", 10);
        if (Number.isInteger(rawGift) && rawGift >= 1 && rawGift <= SURPRISE_NAMES.length) {
          activeSurprise = rawGift - 1;
        }
      }
      const next = new GiftScene(W, H, themeIdx, message, activeSurprise);
      if (prevScene) {
        next.surpriseIdx = prevScene.surpriseIdx;
      }
      return next;
    },
    onReplay: (scene) => {
      activeSurprise = (scene.surpriseIdx + 1) % SURPRISE_NAMES.length;
      scene.surpriseIdx = activeSurprise;
      scene.tiltStart = -10;
    },
    onPointerDown: (wx, wy, t, scene) => {
      scene.onPointerDown(wx, wy, t);
    },
    getDebugExtra: (scene) => SURPRISE_NAMES[scene.surpriseIdx] || "Gift",
  });
})();

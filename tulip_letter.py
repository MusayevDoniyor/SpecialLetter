import ctypes
import math
import sys
import time
import tkinter as tk
from dataclasses import dataclass

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageTk

MESSAGE = "for you"
FONT_SIZE = 12
FPS = 60

RAMP = " .,:;-~=+*ox%#&@"
EXTRA = "♥*+·-|_✦~"

SPEED = 1.5


def _beat(*ts):
    v = tuple(x / SPEED for x in ts)
    return v if len(v) > 1 else v[0]


T_SLIDE_IN = _beat(0.0, 1.9)
T_TYPE = _beat(1.4)
T_CUR_IN = _beat(2.5, 4.2)
T_CLICK = _beat(4.6)
T_DRAG = _beat(5.05, 6.5)
T_CUR_OUT = _beat(6.6, 7.4)
T_SLIDE = _beat(6.7, 8.1)
T_RISE = _beat(7.1, 9.9)
T_BLOOM = _beat(9.0, 11.9)
T_SHINE = _beat(10.9, 12.6)
T_HIDE = _beat(10.1, 11.9)
TYPE_STEP = 0.075 / SPEED

ENV_HW = 0.80
ENV_H = 0.88
ENV_Y0_START = -0.40
ENV_Y0_FINAL = 0.13
FLAP_DEPTH = 0.56 * ENV_H
HEART_SIZE = 0.15
TULIP_R = 0.38
TULIP_Y = -0.58
TULIP_GROW = 1.38
TULIP_Y_FINAL = -0.34
PIVOT_FINAL = 0.95

WHITE = np.array([1.0, 1.0, 1.0], np.float32)
BLACK = np.array([0.0, 0.0, 0.0], np.float32)
CURSOR_PTS = [(0, 0), (0, 16), (3.8, 12.4), (6.6, 18.6), (9.0, 17.6), (6.3, 11.6), (11.4, 11.4)]


@dataclass(frozen=True)
class Theme:
    name: str
    paper: np.ndarray
    paper_flap: np.ndarray
    lining: np.ndarray
    interior: np.ndarray
    ray_gold: np.ndarray
    tulip_dark: np.ndarray
    tulip_mid: np.ndarray
    tulip_light: np.ndarray
    leaf_dark: np.ndarray
    leaf_light: np.ndarray
    star_accent: np.ndarray
    star_warm: np.ndarray
    text_col: np.ndarray
    petal_col: np.ndarray


THEMES = [
    Theme(
        name="Classic Tulip",
        paper=np.array([1.00, 0.78, 0.70], np.float32),
        paper_flap=np.array([1.00, 0.84, 0.76], np.float32),
        lining=np.array([0.70, 0.30, 0.40], np.float32),
        interior=np.array([0.55, 0.20, 0.24], np.float32),
        ray_gold=np.array([1.00, 0.72, 0.32], np.float32),
        tulip_dark=np.array([0.42, 0.02, 0.08], np.float32),
        tulip_mid=np.array([1.00, 0.22, 0.28], np.float32),
        tulip_light=np.array([1.00, 0.88, 0.68], np.float32),
        leaf_dark=np.array([0.04, 0.30, 0.12], np.float32),
        leaf_light=np.array([0.42, 0.90, 0.46], np.float32),
        star_accent=np.array([0.78, 0.62, 1.00], np.float32),
        star_warm=np.array([1.00, 0.86, 0.65], np.float32),
        text_col=np.array([1.00, 0.28, 0.38], np.float32),
        petal_col=np.array([1.00, 0.32, 0.38], np.float32),
    ),
    Theme(
        name="Sakura Blush",
        paper=np.array([1.00, 0.88, 0.92], np.float32),
        paper_flap=np.array([1.00, 0.93, 0.96], np.float32),
        lining=np.array([0.82, 0.44, 0.60], np.float32),
        interior=np.array([0.62, 0.26, 0.42], np.float32),
        ray_gold=np.array([1.00, 0.82, 0.74], np.float32),
        tulip_dark=np.array([0.52, 0.10, 0.30], np.float32),
        tulip_mid=np.array([1.00, 0.46, 0.68], np.float32),
        tulip_light=np.array([1.00, 0.93, 0.86], np.float32),
        leaf_dark=np.array([0.06, 0.34, 0.22], np.float32),
        leaf_light=np.array([0.52, 0.92, 0.68], np.float32),
        star_accent=np.array([0.74, 0.84, 1.00], np.float32),
        star_warm=np.array([1.00, 0.86, 0.90], np.float32),
        text_col=np.array([1.00, 0.46, 0.68], np.float32),
        petal_col=np.array([1.00, 0.56, 0.74], np.float32),
    ),
    Theme(
        name="Midnight Violet",
        paper=np.array([0.90, 0.82, 1.00], np.float32),
        paper_flap=np.array([0.95, 0.89, 1.00], np.float32),
        lining=np.array([0.54, 0.30, 0.76], np.float32),
        interior=np.array([0.36, 0.16, 0.54], np.float32),
        ray_gold=np.array([1.00, 0.80, 0.46], np.float32),
        tulip_dark=np.array([0.28, 0.03, 0.44], np.float32),
        tulip_mid=np.array([0.80, 0.22, 0.92], np.float32),
        tulip_light=np.array([1.00, 0.84, 0.98], np.float32),
        leaf_dark=np.array([0.05, 0.28, 0.26], np.float32),
        leaf_light=np.array([0.42, 0.90, 0.78], np.float32),
        star_accent=np.array([0.72, 0.62, 1.00], np.float32),
        star_warm=np.array([1.00, 0.88, 0.62], np.float32),
        text_col=np.array([0.88, 0.42, 1.00], np.float32),
        petal_col=np.array([0.85, 0.40, 0.96], np.float32),
    ),
    Theme(
        name="Golden Velvet",
        paper=np.array([1.00, 0.90, 0.74], np.float32),
        paper_flap=np.array([1.00, 0.94, 0.82], np.float32),
        lining=np.array([0.74, 0.44, 0.18], np.float32),
        interior=np.array([0.52, 0.26, 0.10], np.float32),
        ray_gold=np.array([1.00, 0.84, 0.40], np.float32),
        tulip_dark=np.array([0.48, 0.14, 0.02], np.float32),
        tulip_mid=np.array([1.00, 0.62, 0.14], np.float32),
        tulip_light=np.array([1.00, 0.96, 0.74], np.float32),
        leaf_dark=np.array([0.08, 0.32, 0.10], np.float32),
        leaf_light=np.array([0.58, 0.92, 0.36], np.float32),
        star_accent=np.array([1.00, 0.86, 0.52], np.float32),
        star_warm=np.array([1.00, 0.95, 0.82], np.float32),
        text_col=np.array([1.00, 0.74, 0.28], np.float32),
        petal_col=np.array([1.00, 0.70, 0.30], np.float32),
    ),
]


def clamp01(x):
    return 0.0 if x < 0 else 1.0 if x > 1 else x


def prog(t, a, b):
    return clamp01((t - a) / (b - a))


def smooth(x):
    return x * x * (3 - 2 * x)


def ease_out(x):
    return 1 - (1 - x) ** 3


def ease_in_out(x):
    return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2


def lerp(a, b, x):
    return a + (b - a) * x


def sstep(e0, e1, x):
    k = np.clip((x - e0) / (e1 - e0), 0.0, 1.0)
    return k * k * (3 - 2 * k)


def bezier(p0, p1, p2, p3, s):
    u = 1 - s
    return tuple(
        u ** 3 * a + 3 * u * u * s * b + 3 * u * s * s * c + s ** 3 * d
        for a, b, c, d in zip(p0, p1, p2, p3)
    )


def heartbeat(t):
    ph = t % 1.05
    return math.exp(-((ph - 0.15) / 0.06) ** 2) + 0.6 * math.exp(-((ph - 0.38) / 0.06) ** 2)


def sd_polygon(px, py, pts):
    d = (px - pts[0][0]) ** 2 + (py - pts[0][1]) ** 2
    s = np.ones_like(px)
    j = len(pts) - 1
    for i in range(len(pts)):
        ex, ey = pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]
        wx, wy = px - pts[i][0], py - pts[i][1]
        h = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1)
        bx, by = wx - ex * h, wy - ey * h
        d = np.minimum(d, bx * bx + by * by)
        c1 = py >= pts[i][1]
        c2 = py < pts[j][1]
        c3 = ex * wy > ey * wx
        flip = (c1 & c2 & c3) | (~c1 & ~c2 & ~c3)
        s = np.where(flip, -s, s)
        j = i
    return s * np.sqrt(d)


def load_font(size):
    for path, idx in [
        ("/System/Library/Fonts/Menlo.ttc", 1),
        ("/System/Library/Fonts/Menlo.ttc", 0),
        ("/System/Library/Fonts/Monaco.ttf", 0),
        ("DejaVuSansMono-Bold.ttf", 0),
        ("DejaVuSansMono.ttf", 0),
        ("consolab.ttf", 0),
        ("consola.ttf", 0),
        ("cour.ttf", 0),
    ]:
        try:
            return ImageFont.truetype(path, size, index=idx)
        except Exception:
            pass
    sys.exit("No monospace TrueType font found (tried Menlo, DejaVu Sans Mono, Consolas, Courier).")


class Atlas:
    def __init__(self, size):
        font = load_font(size)
        asc, desc = font.getmetrics()
        self.cw = max(4, int(round(font.getlength("M"))))
        self.ch = asc + desc
        chars = []
        for c in RAMP + EXTRA + MESSAGE:
            if c not in chars:
                chars.append(c)
        self.index = {c: i for i, c in enumerate(chars)}
        self.n_ramp = len(RAMP)
        g = np.zeros((len(chars), self.ch, self.cw), np.float32)
        for i, c in enumerate(chars):
            im = Image.new("L", (self.cw, self.ch), 0)
            ImageDraw.Draw(im).text((0, 0), c, font=font, fill=255)
            g[i] = np.asarray(im, np.float32) / 255.0
        self.glyphs8 = (g * 255).astype(np.uint8)
        im_bad = Image.new("L", (self.cw, self.ch), 0)
        ImageDraw.Draw(im_bad).text((0, 0), "\uffff", font=font, fill=255)
        bad_glyph = np.asarray(im_bad, np.uint8)
        star_i = self.index.get("✦")
        self.star_char = "*" if (star_i is not None and np.array_equal(self.glyphs8[star_i], bad_glyph)) else "✦"


class Scene:
    def __init__(self, W, H, atlas, seed=7, theme=None):
        self.W, self.H, self.atlas = W, H, atlas
        self.theme = theme or THEMES[0]
        cw, chh = atlas.cw, atlas.ch
        self.C, self.R = max(8, W // cw), max(8, H // chh)
        R, C = self.R, self.C
        self.ox, self.oy = (W - C * cw) // 2, (H - R * chh) // 2
        self.S = min(W / 2.0, H / 2.15)
        xs = ((np.arange(C) + 0.5) * cw + self.ox - W / 2) / self.S
        ys = ((np.arange(R) + 0.5) * chh + self.oy - H / 2) / self.S
        self.U = np.broadcast_to(xs[None, :], (R, C)).astype(np.float32)
        self.V = np.broadcast_to(ys[:, None], (R, C)).astype(np.float32)
        self.umax, self.vmax = W / 2 / self.S, H / 2 / self.S

        self.lum = np.zeros((R, C), np.float32)
        self.col = np.zeros((R, C, 3), np.float32)
        self.chr = np.full((R, C), -1, np.int32)

        self.au = np.abs(self.U) / ENV_HW
        self.inx = self.au <= 1
        rad_norm = (self.U / max(self.umax, 1e-3)) ** 2 + (self.V / max(self.vmax, 1e-3)) ** 2
        self.vignette = np.clip(1.0 - 0.14 * rad_norm, 0.72, 1.0).astype(np.float32)

        rng = np.random.default_rng(seed)
        self.noise_u = rng.random((R, C)).astype(np.float32)
        self.noise = self.noise_u - 0.5
        self.env_keep = np.ones((R, C), bool)
        self.env_none = np.zeros((R, C), bool)
        self.env_edge = self.env_none
        self.flick = rng.random((R, C)).astype(np.float32) * 6.283
        rows = np.arange(R)[:, None] / R
        self.reveal = ((0.15 + 1.25 * (0.55 * rng.random((R, C)) + 0.45 * rows)) / SPEED).astype(np.float32)
        self.scramble = rng.integers(5, atlas.n_ramp, (64, R, C))
        rr, cc = np.mgrid[0:R, 0:C]
        self.lining_pat = (rr % 4 == 1) & (((rr // 4) % 2 * 5 + cc) % 10 == 0)

        n = max(24, R * C // 75)
        self.stars = (
            rng.integers(0, R, n),
            rng.integers(0, C, n),
            rng.random(n) * 6.283,
            0.6 + rng.random(n) * 1.8,
            rng.random(n),
        )
        k = 52
        self.burst = list(
            zip(
                rng.uniform(0, 6.283, k),
                rng.uniform(0.25, 1.0, k),
                rng.uniform(0.7, 1.6, k),
                rng.choice(list("♥♥*+·"), k),
                rng.random(k),
            )
        )
        self.sparkles = list(zip(rng.uniform(1.1, 2.8, 40), rng.random(40)))
        self._sparkle_cache = {}
        self.floaters = list(
            zip(
                rng.uniform(0.42, 0.85, 14) * rng.choice([-1, 1], 14),
                rng.random(14),
                rng.uniform(3.5, 5.5, 14),
                rng.random(14) * 6.283,
            )
        )
        self.petals = list(
            zip(
                rng.uniform(-0.95, 0.95, 12),
                rng.random(12),
                rng.uniform(5.2, 8.5, 12),
                rng.random(12) * 6.283,
                rng.choice(["*", "~", "·", "♥"], 12),
            )
        )
        self.user_bursts = []
        self._lut_cache = {}

    def add_click_burst(self, px_x, px_y, t_now):
        x = (px_x - self.W / 2) / self.S
        y = (px_y - self.H / 2) / self.S
        rng = np.random.default_rng()
        star_ch = self.atlas.star_char
        particles = list(
            zip(
                rng.uniform(0, 6.283, 28),
                rng.uniform(0.18, 0.72, 28),
                rng.uniform(0.55, 1.25, 28),
                rng.choice(["♥", "♥", star_ch, "*", "+"], 28),
                rng.random(28),
            )
        )
        self.user_bursts.append((t_now, x, y, particles))

    def paint(self, m, lum, col, reg=None):
        if not m.any():
            return
        if reg is None:
            L, K, Q = self.lum, self.col, self.chr
        else:
            L, K, Q = self.lum[reg], self.col[reg], self.chr[reg]
        L[m] = lum[m] if np.ndim(lum) == 2 else lum
        K[m] = col[m] if np.ndim(col) == 3 else col
        Q[m] = -1

    def paint_env(self, m, lum, col):
        self.paint(m & self.env_keep, lum, col)
        edge = m & self.env_edge
        if edge.any():
            self.paint(edge, 0.95, self.theme.ray_gold)

    def region(self, x, y, rx, ry):
        r0, c0 = self.cell(x - rx, y - ry)
        r1, c1 = self.cell(x + rx, y + ry)
        r0, r1 = max(0, r0), min(self.R, r1 + 1)
        c0, c1 = max(0, c0), min(self.C, c1 + 1)
        if r0 >= r1 or c0 >= c1:
            return None
        return (slice(r0, r1), slice(c0, c1))

    def cell(self, x, y):
        c = int((x * self.S + self.W / 2 - self.ox) // self.atlas.cw)
        r = int((y * self.S + self.H / 2 - self.oy) // self.atlas.ch)
        return r, c

    def put(self, r, c, ch, col, lum=1.0):
        if 0 <= r < self.R and 0 <= c < self.C:
            self.chr[r, c] = self.atlas.index[ch]
            self.col[r, c] = col
            self.lum[r, c] = lum

    def draw_stars(self, t):
        r, c, ph, sp, tint = self.stars
        fade = smooth(prog(t, 0.3, 2.2))
        b = (0.5 + 0.5 * np.sin(t * sp + ph)) ** 3 * 0.58 * fade
        th = self.theme
        for i in np.nonzero(b > 0.06)[0]:
            ch = self.atlas.star_char if b[i] > 0.50 else "+" if b[i] > 0.36 else "·" if b[i] > 0.18 else "."
            col = th.star_warm if tint[i] < 0.35 else WHITE if tint[i] < 0.55 else th.star_accent
            self.put(r[i], c[i], ch, col, float(b[i]))

    def draw_rays(self, t, hx, hy, amt, Rr=TULIP_R):
        if amt <= 0:
            return
        reg = self.region(hx, hy, Rr + 1.15, Rr + 1.15)
        if reg is None:
            return
        dx, dy = self.U[reg] - hx, self.V[reg] - hy
        r = np.sqrt(dx * dx + dy * dy)
        phi = np.arctan2(dy, dx)
        ray = (0.5 + 0.5 * np.cos(12 * phi + 0.35 * t)) ** 12 + 0.7 * (
            0.5 + 0.5 * np.cos(7 * phi - 0.22 * t + 1.3)
        ) ** 16
        fall = sstep(Rr * 0.95, Rr * 1.3, r) * np.exp(-(r - Rr) / 0.32)
        lum = 0.34 * ray * fall * amt
        self.paint(lum > 0.06, lum, self.theme.ray_gold, reg)

    def draw_env_back(self, ey0, c):
        V = self.V
        au, inx = self.au, self.inx
        th = self.theme
        if c < 0:
            k = -c
            tip = ey0 + FLAP_DEPTH * c
            line = ey0 + (tip - ey0) * (1 - au)
            m = inx & (V <= ey0) & (V >= line)
            depth = np.clip((ey0 - V) / (FLAP_DEPTH * k + 1e-6), 0, 1)
            lum = 0.08 + 0.08 * k + 0.06 * depth + 0.02 * self.noise
            edge = (V - line) < 0.03
            lum = np.where(edge, lum + 0.22, lum)
            self.paint_env(m, lum, th.lining)
            if k > 0.35:
                rr, cc = np.nonzero(m & self.lining_pat & ~edge & self.env_keep)
                self.chr[rr, cc] = self.atlas.index["♥"]
                self.col[rr, cc] = th.tulip_mid * 0.78
                self.lum[rr, cc] = 0.45 * k
        ym = ey0 + 0.52 * ENV_H
        top_line = ey0 + (ym - ey0) * (1 - au)
        m = inx & (V >= ey0) & (V < top_line)
        depth = np.clip((V - ey0) / (ym - ey0), 0, 1)
        self.paint_env(m, 0.18 + 0.14 * (1 - depth), th.interior)

    def draw_env_front(self, ey0, c):
        U, V = self.U, self.V
        ey1 = ey0 + ENV_H
        ym = ey0 + 0.52 * ENV_H
        au, inx = self.au, self.inx
        th = self.theme
        top_line = ey0 + (ym - ey0) * (1 - au)
        bot_line = ey1 - (ey1 - ym) * (1 - au)
        pocket = inx & (V >= top_line) & (V <= ey1)
        bottom = pocket & (V >= bot_line)
        side = pocket & ~bottom
        lum = np.where(bottom, 0.50 + 0.08 * (V - ym) / (ey1 - ym), np.where(U < 0, 0.30, 0.38))
        dsh = bot_line - V
        lum = np.where(side & (dsh < 0.06), lum * (0.45 + 0.55 * np.clip(dsh / 0.06, 0, 1)), lum)
        lum = np.where(bottom & (V - bot_line < 0.03), 0.78, lum)
        lum = np.where(pocket & (V - top_line < 0.03), 0.75, lum)
        border = np.minimum(np.minimum(ENV_HW - np.abs(U), V - ey0), ey1 - V)
        lum = np.where(border < 0.02, 0.72, lum)
        self.paint_env(pocket, lum + 0.03 * self.noise, th.paper)

        if c > 0:
            tip = ey0 + FLAP_DEPTH * c
            line = ey0 + (tip - ey0) * (1 - au)
            sh = pocket & (V > line) & (V - line < 0.06 * c) & self.env_keep
            self.lum = np.where(sh, self.lum * 0.45, self.lum)
            m = inx & (V >= ey0) & (V <= line)
            depth = np.clip((V - ey0) / (tip - ey0 + 1e-6), 0, 1)
            lum = 0.42 + 0.18 * c - 0.08 * depth
            lum = np.where((line - V) < 0.03, 0.8, lum)
            self.paint_env(m, lum + 0.03 * self.noise, th.paper_flap)

    def draw_heart(self, cx, cy, size, alpha):
        reg = self.region(cx, cy, size * 1.55, size * 1.55)
        if reg is None:
            return
        x = (self.U[reg] - cx) / size
        y = -(self.V[reg] - cy) / size + 0.12
        F = (x * x + y * y - 1) ** 3 - x * x * y ** 3
        xo, yo = x / 1.22, (y - 0.12) / 1.22 + 0.12
        ring = ((xo * xo + yo * yo - 1) ** 3 - xo * xo * yo ** 3 <= 0) & (F > 0)
        if alpha > 0.5:
            self.paint(ring, 0.0, BLACK, reg)
        m = F <= 0
        hl = np.exp(-((x + 0.42) ** 2 + (y - 0.45) ** 2) / 0.12)
        depth = np.clip(-F * 4, 0, 1)
        lum = np.clip((0.62 + 0.3 * depth + 0.4 * hl) * alpha, 0, 1)
        base_col = self.theme.tulip_mid
        hi_col = self.theme.tulip_light
        col = base_col + (hi_col - base_col) * hl[..., None]
        self.paint(m, lum, col, reg)

    def draw_text(self, t, ey0):
        spaced = " ".join(MESSAGE)
        n = len(spaced)
        r, c_mid = self.cell(0.0, ey0 + 0.80 * ENV_H)
        c0 = c_mid - n // 2
        lab = np.zeros((self.R, self.C), bool)
        lab[max(0, r - 1) : r + 2, max(0, c0 - 3) : max(0, c0 + n + 3)] = True
        self.paint(lab & self.env_keep, 0.0, BLACK)
        if t < T_TYPE:
            return
        th = self.theme
        shown = int((t - T_TYPE) / TYPE_STEP)
        shimmer_pos = ((t - T_TYPE) * 3.0) % max(n + 6, 1)
        for i, ch in enumerate(spaced[:shown]):
            if ch != " " and 0 <= r < self.R and 0 <= c0 + i < self.C and self.env_keep[r, c0 + i]:
                dist = abs(i - shimmer_pos)
                boost = max(0.0, 1.0 - dist / 2.2) if shown > n else 0.0
                col = th.text_col + (WHITE - th.text_col) * (0.45 * boost)
                self.put(r, c0 + i, ch, col, 1.0)
        if shown <= n + 8 and int(t * 4) % 2 == 0:
            self.put(r, c0 + min(shown, n), "_", th.tulip_light, 1.0)
        if shown > n:
            pulse = 0.55 + 0.45 * math.sin((t - T_TYPE) * 4.5)
            for dc, glyph in ((-2, "♥"), (n + 1, "♥")):
                cc = c0 + dc
                if 0 <= r < self.R and 0 <= cc < self.C and self.env_keep[r, cc]:
                    self.put(r, cc, glyph, th.tulip_light, pulse)

    def tulip_leaf(self, Ur, Vr, bx, by, theta, L, Wd, curl=0.25, reg=None):
        """Long sweeping sword-shaped tulip basal leaf with central longitudinal ridge."""
        dx, dy = Ur - bx, Vr - by
        cs, sn = math.cos(theta), math.sin(theta)
        al = dx * cs + dy * sn
        ac = -dx * sn + dy * cs
        q = al / max(L, 1e-4)
        qc = np.clip(q, 0, 1)
        ac = ac - curl * Wd * (qc ** 1.8)
        # Taper cleanly at base and sharp tip, widest around q=0.38
        hw = Wd * (np.maximum(np.sin(np.pi * qc), 0.0) ** 0.72) * (1.12 - 0.35 * qc) + 1e-6
        m = (q > 0) & (q < 1) & (np.abs(ac) < hw)
        if not m.any():
            return
        qm = q[m]
        side = ac[m] / hw[m]
        ridge = np.exp(-((side / 0.14) ** 2))
        rib = np.abs(np.sin(side * 9.0)) * 0.08
        lum_m = 0.34 + 0.24 * (side < 0) + 0.24 * (1 - np.abs(side)) + 0.18 * qm - rib
        lum_m = np.where(np.abs(side) < 0.12, 0.20 + 0.15 * ridge, lum_m)
        lum_m = np.where(np.abs(side) > 0.88, 0.16, lum_m)
        th = self.theme
        col_m = th.leaf_dark + (th.leaf_light - th.leaf_dark) * np.clip(lum_m, 0, 1)[..., None]
        if reg is None:
            L_dst, K_dst, Q_dst = self.lum, self.col, self.chr
        else:
            L_dst, K_dst, Q_dst = self.lum[reg], self.col[reg], self.chr[reg]
        L_dst[m] = lum_m
        K_dst[m] = col_m
        Q_dst[m] = -1

    def draw_tulip(self, t, px, pv, hv, bloom, grow, sway, shine, Rh=TULIP_R):
        k = Rh / TULIP_R
        ca, sa = math.cos(sway), math.sin(sway)
        th = self.theme

        # Smooth, thornless upright stem + sweeping basal tulip leaves
        stem_reg = self.region(px, (pv + hv) * 0.5, Rh * 1.9, abs(pv - hv) * 0.5 + Rh * 1.1)
        if stem_reg is not None:
            du, dv = self.U[stem_reg] - px, self.V[stem_reg] - pv
            Ur_s = px + du * ca + dv * sa
            Vr_s = pv - du * sa + dv * ca
            length = pv - hv

            bend = 0.032 * k
            half = 0.040 * k
            s = (pv - Vr_s) / max(length, 1e-3)
            xs = px + bend * np.sin(np.pi * s)
            d = (Ur_s - xs) / half
            m = (s >= -0.05) & (s <= 1.02) & (np.abs(d) < 1)
            if m.any():
                dm = d[m]
                lum_m = 0.44 + 0.38 * (1 - dm * dm) - 0.16 * dm
                lum_m = np.where(np.abs(dm) > 0.78, 0.22, lum_m)
                col_s = th.leaf_dark + (th.leaf_light - th.leaf_dark) * np.clip(lum_m, 0, 1)[..., None]
                L_s, K_s, Q_s = self.lum[stem_reg], self.col[stem_reg], self.chr[stem_reg]
                L_s[m] = lum_m
                K_s[m] = col_s
                Q_s[m] = -1

            # Two long, embracing tulip leaves sweeping upward from near the stem base
            if grow > 0:
                for sl, ang_l, l_scale, w_scale, curl_s in [
                    (0.08, -1.16, 0.88, 0.135, 0.38),
                    (0.14, -math.pi + 1.16, 0.80, 0.125, -0.38),
                ]:
                    bx = px + bend * math.sin(math.pi * sl)
                    by = pv - sl * length
                    l_len = l_scale * k * (0.30 + 0.70 * grow)
                    l_wd = w_scale * k * (0.45 + 0.55 * grow)
                    cx_l = bx + 0.5 * l_len * math.cos(ang_l)
                    cy_l = by + 0.5 * l_len * math.sin(ang_l)
                    wx_l = px + ca * (cx_l - px) - sa * (cy_l - pv)
                    wy_l = pv + sa * (cx_l - px) + ca * (cy_l - pv)
                    l_reg = self.region(wx_l, wy_l, l_len * 0.70, l_len * 0.70)
                    if l_reg is not None:
                        du_l, dv_l = self.U[l_reg] - px, self.V[l_reg] - pv
                        self.tulip_leaf(
                            px + du_l * ca + dv_l * sa,
                            pv - du_l * sa + dv_l * ca,
                            bx,
                            by,
                            ang_l,
                            l_len,
                            l_wd,
                            curl_s,
                            l_reg,
                        )

        # Tulip goblet head
        o = smooth(bloom)
        hx_s = px - sa * (hv - pv)
        hy_s = pv + ca * (hv - pv)
        reg = self.region(hx_s, hy_s, Rh * 1.45, Rh * 1.45)
        if reg is None:
            return
        du_r, dv_r = self.U[reg] - px, self.V[reg] - pv
        Ur = px + du_r * ca + dv_r * sa
        Vr = pv - du_r * sa + dv_r * ca
        x = (Ur - px) / Rh
        y = (Vr - hv) / Rh
        sweep = ((t * 0.3) % 1.0) * 3.6 - 1.8
        glint = np.exp(-(((x + y) * 0.707 - sweep) / 0.12) ** 2) * shine
        pulse = 1 + 0.10 * shine * (0.5 + 0.5 * math.sin(2 * math.pi * t / 2.4))
        pid = np.full(x.shape, -1, np.int32)
        order = [0]

        def tepal(cx, cy, rx, ry, rot=0.0, taper=0.22, tip_pinch=0.14):
            """Pointed teardrop tulip tepal rotated by `rot`."""
            dx, dy = x - cx, y - cy
            c_, s_ = math.cos(rot), math.sin(rot)
            rx_l = dx * c_ + dy * s_
            ry_l = -dx * s_ + dy * c_
            qy = ry_l / ry
            # Wider belly below mid-height, gracefully pointed tip at top
            w_mod = np.clip(1.0 + taper * qy - tip_pinch * np.exp(-((qy + 0.85) / 0.35) ** 2), 0.38, 1.4)
            qx = rx_l / (rx * w_mod)
            e = qx * qx + qy * qy
            return qx, qy, e

        def paint_tepal(m, lum, tone=1.0, rim_boost=0.0):
            if not m.any():
                return
            rb = rim_boost[m] if np.ndim(rim_boost) == 2 else rim_boost
            lum_m = np.clip((lum[m] + rb + 0.30 * glint[m]) * pulse, 0, 1)
            lc = np.clip(lum_m * 1.22 * tone, 0, 1)[..., None]
            col_m = th.tulip_dark + (th.tulip_mid - th.tulip_dark) * lc
            # Cream / warm gold-kissed highlights along upper rims & sheen
            hi = np.clip((lum_m - 0.68) * 2.4, 0, 1)[..., None]
            col_m = col_m + (th.tulip_light - col_m) * hi
            L_r, K_r, Q_r = self.lum[reg], self.col[reg], self.chr[reg]
            L_r[m] = lum_m
            K_r[m] = col_m
            Q_r[m] = -1
            order[0] += 1
            pid[m] = order[0]

        # 1. Back center petal (tallest central crest inside the chalice)
        qx, qy, e = tepal(0.0, lerp(-0.08, -0.14, o), lerp(0.24, 0.36, o), 0.66, 0.0, 0.16, 0.16)
        vein = 0.06 * np.cos(qx * 8.0)
        lum = 0.34 + 0.38 * np.clip(0.55 - qy * 0.65, 0, 1) - 0.14 * (qx * qx) + vein
        rim = 0.36 * sstep(0.62, 0.94, np.sqrt(e)) * (qy < 0.15)
        paint_tepal(e < 1, lum, 0.86, rim)

        # 2. Inner mid-layer side petals (creating the lush overlapping goblet walls)
        for sgn in (-1, 1):
            qx, qy, e = tepal(
                sgn * lerp(0.08, 0.28, o),
                lerp(-0.04, -0.09, o),
                lerp(0.22, 0.34, o),
                0.62,
                sgn * lerp(0.06, 0.28, o),
                0.20,
                0.15,
            )
            vein = 0.05 * np.cos(qx * 7.5)
            lum = 0.42 + 0.36 * np.clip(0.50 - qy * 0.65, 0, 1) + 0.08 * (sgn * qx < 0) + vein
            rim = 0.38 * sstep(0.60, 0.92, np.sqrt(e)) * (qy < 0.25)
            paint_tepal(e < 1, lum, 0.94, rim)

        # 3. Outer sweeping wing petals (flare gracefully as bloom opens)
        for sgn in (-1, 1):
            qx, qy, e = tepal(
                sgn * lerp(0.11, 0.35, o),
                lerp(0.04, 0.01, o),
                lerp(0.21, 0.33, o),
                0.59,
                sgn * lerp(0.07, 0.38, o),
                0.24,
                0.14,
            )
            vein = 0.05 * np.cos(qx * 7.0)
            lum = 0.48 + 0.34 * np.clip(0.45 - qy * 0.60, 0, 1) + 0.10 * (1 - np.abs(qx)) + vein
            rim = 0.42 * sstep(0.58, 0.92, np.sqrt(e)) * (qy < 0.30)
            paint_tepal(e < 1, lum, 1.0, rim)

        # 4. Front center overlapping keel petal (hero rounded belly + bright top edge)
        qx, qy, e = tepal(0.0, lerp(0.08, 0.08, o), lerp(0.23, 0.36, o), 0.56, 0.0, 0.25, 0.18)
        vein = 0.06 * np.cos(qx * 7.5)
        lum = 0.50 + 0.34 * np.clip(0.42 - qy * 0.65, 0, 1) + 0.14 * np.clip(1 - np.abs(qx + 0.22), 0, 1) + vein
        rim = 0.45 * sstep(0.60, 0.93, np.sqrt(e)) * (qy < 0.22)
        paint_tepal(e < 1, lum, 1.08, rim)

        # Crisp dark silhouette edges between overlapping tulip tepals
        P = np.pad(pid, 1, constant_values=-1)
        c = P[1:-1, 1:-1]
        edge = (c >= 0) & (
            (P[:-2, 1:-1] < c) | (P[2:, 1:-1] < c) | (P[1:-1, :-2] < c) | (P[1:-1, 2:] < c)
        )
        L, K, Q = self.lum[reg], self.col[reg], self.chr[reg]
        L[edge] = 0.15
        K[edge] = th.tulip_dark
        Q[edge] = -1

        # Small smooth green receptacle cup where the stem meets the tulip base
        rec_rx = lerp(0.10, 0.14, o)
        rec_e = (x / rec_rx) ** 2 + ((y - 0.56) / 0.11) ** 2
        rec_m = rec_e < 1
        if rec_m.any():
            rl = 0.38 + 0.30 * (1 - np.abs(x[rec_m] / rec_rx))
            col_rec = th.leaf_dark + (th.leaf_light - th.leaf_dark) * np.clip(rl, 0, 1)[..., None]
            L[rec_m] = rl
            K[rec_m] = col_rec
            Q[rec_m] = -1

    def draw_sparkles(self, t, hx, hy, amt, Rr=TULIP_R):
        if amt <= 0:
            return
        varm_ratio = self.atlas.cw / self.atlas.ch
        col = self.theme.star_warm
        for k, (P, ph) in enumerate(self.sparkles):
            pos = t / P + ph
            cyc = math.floor(pos)
            b = math.sin(math.pi * (pos - cyc)) ** 4 * amt
            if b < 0.08:
                continue
            key = (k, cyc)
            cached = self._sparkle_cache.get(key)
            if cached is None:
                rnd = np.random.default_rng(k * 7919 + cyc)
                cached = (float(rnd.uniform(0, 6.283)), float(rnd.uniform(1.15, 2.2)))
                if len(self._sparkle_cache) > 1024:
                    self._sparkle_cache.clear()
                self._sparkle_cache[key] = cached
            ang, rad_f = cached
            rad = Rr * rad_f
            r, c = self.cell(hx + rad * math.cos(ang), hy + rad * math.sin(ang) * 0.9)
            arm = int(round(b * 3.5))
            varm = int(round(arm * varm_ratio * 1.2))
            for j in range(1, arm + 1):
                self.put(r, c - j, "-", col, b * (1 - j / (arm + 1)))
                self.put(r, c + j, "-", col, b * (1 - j / (arm + 1)))
            for j in range(1, varm + 1):
                self.put(r - j, c, "|", col, b * (1 - j / (varm + 1)))
                self.put(r + j, c, "|", col, b * (1 - j / (varm + 1)))
            self.put(r, c, self.atlas.star_char if b > 0.55 else "+" if b > 0.25 else "·", col, b)

    def draw_floaters(self, t, ey0, amt, base=None):
        if amt <= 0:
            return
        th = self.theme
        for x0, off, P, ph in self.floaters:
            local = ((t - T_SHINE[0]) / P + off) % 1.0
            a = math.sin(math.pi * local) * amt
            if a < 0.1:
                continue
            x = x0 + 0.06 * math.sin(6.283 * local * 1.3 + ph)
            y = (ey0 - 0.02 if base is None else base) - local * 1.3
            r, c = self.cell(x, y)
            col = th.tulip_mid + (th.tulip_light - th.tulip_mid) * (0.5 + 0.5 * math.sin(ph))
            self.put(r, c, "♥", col, a)

    def draw_falling_petals(self, t, amt):
        if amt <= 0:
            return
        th = self.theme
        span = max(self.vmax * 2.1, 1.8)
        for x0, off, P, ph, glyph in self.petals:
            local = ((t - T_BLOOM[1]) / P + off) % 1.0
            a = math.sin(math.pi * local) * amt * 0.72
            if a < 0.08:
                continue
            x = x0 + 0.14 * math.sin(6.283 * local * 1.6 + ph)
            y = -self.vmax + local * span
            r, c = self.cell(x, y)
            col = th.petal_col + (th.tulip_light - th.petal_col) * (0.35 + 0.35 * math.cos(ph + local * 6.283))
            self.put(r, c, glyph, col, a)

    def draw_burst(self, t, hx, hy):
        tau = t - (T_CLICK + 0.08)
        if tau <= 0 or tau > 1.8:
            return
        th = self.theme
        for ang, spd, life, ch, hue in self.burst:
            if tau > life:
                continue
            x = hx + math.cos(ang) * spd * tau
            y = hy + math.sin(ang) * spd * tau * 0.9 + 0.55 * tau * tau
            fade = 1 - tau / life
            col = th.tulip_mid + (th.ray_gold - th.tulip_mid) * hue
            self.put(*self.cell(x, y), ch, col, fade)

    def draw_user_bursts(self, t):
        if not self.user_bursts:
            return
        th = self.theme
        alive = []
        for t_click, cx, cy, particles in self.user_bursts:
            tau = t - t_click
            if tau < 0 or tau > 1.5:
                continue
            alive.append((t_click, cx, cy, particles))
            if tau < 0.55:
                reg = self.region(cx, cy, 0.65, 0.65)
                if reg is not None:
                    dist = np.sqrt((self.U[reg] - cx) ** 2 + (self.V[reg] - cy) ** 2)
                    rad = 0.03 + 0.45 * ease_out(tau / 0.55)
                    ring = np.exp(-((dist - rad) / 0.022) ** 2) * (1 - tau / 0.55)
                    self.paint(ring > 0.22, ring, th.tulip_light, reg)
            for ang, spd, life, ch, hue in particles:
                if tau > life:
                    continue
                x = cx + math.cos(ang) * spd * tau
                y = cy + math.sin(ang) * spd * tau * 0.9 + 0.45 * tau * tau
                fade = 1 - tau / life
                col = th.tulip_mid + (th.ray_gold - th.tulip_mid) * hue
                self.put(*self.cell(x, y), ch, col, fade)
        self.user_bursts = alive

    def draw_ripple(self, t, cx, cy):
        if not (T_CLICK < t < T_CLICK + 0.72):
            return
        reg = self.region(cx, cy, 0.72, 0.72)
        if reg is None:
            return
        dist = np.sqrt((self.U[reg] - cx) ** 2 + (self.V[reg] - cy) ** 2)
        for delay in (0.0, 0.12):
            tau = t - T_CLICK - delay
            if 0 < tau < 0.6:
                rad = 0.04 + 0.6 * ease_out(tau / 0.6)
                ring = np.exp(-((dist - rad) / 0.022) ** 2) * (1 - tau / 0.6)
                self.paint(ring > 0.25, ring, self.theme.tulip_light, reg)

    def draw_cursor(self, x, y, scale):
        k = 0.023 * scale
        reg = self.region(x + 6.0 * k, y + 9.5 * k, 9.0 * k + 0.05, 11.5 * k + 0.05)
        if reg is None:
            return
        pts = [(x + px * k, y + py * k) for px, py in CURSOR_PTS]
        d = sd_polygon(self.U[reg], self.V[reg], pts)
        self.paint((d >= 0) & (d < 0.032), 0.0, BLACK, reg)
        self.paint(d < 0, 0.85 + 0.15 * np.clip(-d / 0.03, 0, 1), WHITE, reg)

    def render(self, t):
        self.lum.fill(0.0)
        self.col.fill(0.0)
        self.chr.fill(-1)

        hide = ease_in_out(prog(t, *T_HIDE))
        ey0 = lerp(ENV_Y0_START, ENV_Y0_FINAL, ease_in_out(prog(t, *T_SLIDE))) + 0.25 * hide
        th_ = hide * 1.1
        self.env_keep = self.noise_u >= th_
        self.env_edge = (self.noise_u < th_) & (self.noise_u > th_ - 0.08) if hide > 0 else self.env_none
        pd = prog(t, *T_DRAG)
        if t < T_DRAG[0]:
            c = 1.0
        elif pd < 1:
            c = math.cos(math.pi * ease_in_out(pd))
        else:
            tau = t - T_DRAG[1]
            c = -1 + 0.1 * math.exp(-5 * tau) * abs(math.sin(11 * tau))
        tip = ey0 + FLAP_DEPTH * c
        heart = (0.0, ey0 + FLAP_DEPTH - 0.07)

        rise = ease_in_out(prog(t, *T_RISE))
        px = 0.0
        pv = lerp(ey0 + 0.78, PIVOT_FINAL, hide)
        hv = lerp(lerp(ey0 + 0.62, TULIP_Y, rise), TULIP_Y_FINAL, hide)
        Rr = TULIP_R * lerp(1.0, TULIP_GROW, hide)
        bloom = prog(t, *T_BLOOM)
        shine = smooth(prog(t, *T_SHINE))
        grow = smooth(prog(t, T_RISE[0] + 1.0 / SPEED, T_RISE[1] + 0.6 / SPEED))
        sway = (0.032 * math.sin(6.283 * t / 4.2) + 0.010 * math.sin(6.283 * t / 1.7)) * smooth(
            prog(t, T_RISE[1] - 0.8 / SPEED, T_RISE[1] + 1.5 / SPEED)
        )
        hx_s = px - math.sin(sway) * (hv - pv)
        hy_s = pv + math.cos(sway) * (hv - pv)

        cursor = None
        target = (heart[0] + 0.03, heart[1] + 0.01)
        if T_CUR_IN[0] <= t <= T_CUR_OUT[1]:
            start = (self.umax + 0.2, target[1] + 0.9)
            press = 1 - 0.2 * math.exp(-((t - T_CLICK) / 0.07) ** 2)
            if t <= T_CUR_IN[1]:
                s = ease_in_out(prog(t, *T_CUR_IN))
                pos = bezier(
                    start,
                    (start[0] - 0.15, start[1] - 0.35),
                    (target[0] + 0.45, target[1] + 0.3),
                    target,
                    s,
                )
            elif t < T_DRAG[0]:
                pos = target
            elif t <= T_DRAG[1] or t < T_CUR_OUT[0]:
                pos = (target[0] + 0.05 * math.sin(math.pi * pd), tip + (target[1] - (ey0 + FLAP_DEPTH)))
                press = 0.92 if t <= T_DRAG[1] else 1.0
            else:
                end = (target[0], ey0 - FLAP_DEPTH + (target[1] - (ey0 + FLAP_DEPTH)))
                s = prog(t, *T_CUR_OUT) ** 2
                pos = (lerp(end[0], self.umax + 0.3, s), lerp(end[1], end[1] - 0.25, s))
            cursor = (pos[0], pos[1], press)

        self.draw_stars(t)
        self.draw_rays(t, hx_s, hy_s, shine, Rr)
        self.draw_env_back(ey0, c)
        if t >= T_RISE[0]:
            self.draw_tulip(t, px, pv, hv, bloom, grow, sway, shine, Rr)
        self.draw_env_front(ey0, c)
        self.draw_text(t, ey0)
        if t < T_CLICK + 0.25:
            hover = smooth(prog(t, T_CUR_IN[1] - 0.2, T_CUR_IN[1] + 0.15))
            pop = prog(t, T_CLICK + 0.05, T_CLICK + 0.25)
            size = HEART_SIZE * (1 + 0.08 * heartbeat(t) + 0.08 * hover) * (1 + 0.45 * pop)
            self.draw_heart(heart[0], heart[1], size, 1 - pop)
        self.draw_floaters(t, ey0, shine, lerp(ey0 - 0.02, pv, hide))
        self.draw_falling_petals(t, shine)
        self.draw_burst(t, *heart)
        self.draw_ripple(t, *target)
        self.draw_sparkles(t, hx_s, hy_s, shine, Rr)
        self.draw_user_bursts(t)
        if cursor:
            self.draw_cursor(*cursor)

        self.lum *= self.vignette
        self.lum = self.lum + np.where(self.lum > 0.05, 0.035 * np.sin(t * 3.1 + self.flick), 0)

        if t < T_SLIDE_IN[1] + 0.4 / SPEED:
            occ = (self.lum > 0.03) | (self.chr >= 0)
            hidden = occ & (t < self.reveal - 0.3)
            scr = occ & (t >= self.reveal - 0.3) & (t < self.reveal)
            self.lum[hidden] = 0
            self.chr[hidden] = -1
            self.chr[scr] = self.scramble[int(t * 24) % 64][scr]
            self.col[scr] = (1.0, 0.95, 0.95)
            self.lum[scr] = 0.9

        bloom_amt = 0.45 + 0.35 * shine * (0.6 + 0.4 * math.sin(6.283 * t / 2.4))
        return self.compose(bloom_amt)

    def _gain_lut(self, gain):
        key = int(round(gain * 200))
        lut = self._lut_cache.get(key)
        if lut is None:
            g = key / 200.0
            ch_lut = [min(255, int(v * g)) for v in range(256)]
            lut = ch_lut * 3
            self._lut_cache[key] = lut
        return lut

    def compose(self, bloom_amt):
        a = self.atlas
        R, C, ch, cw, W, H = self.R, self.C, a.ch, a.cw, self.W, self.H
        lum = np.clip(self.lum, 0, 1)
        idx = np.clip((lum * (a.n_ramp - 1) + 0.5).astype(np.int32), 0, a.n_ramp - 1)
        idx = np.where(self.chr >= 0, self.chr, idx)
        rgb = np.clip(self.col * (0.3 + 0.7 * lum)[..., None] * 1.15 * 255, 0, 255).astype(np.uint8)
        mask = Image.fromarray(np.ascontiguousarray(a.glyphs8[idx].transpose(0, 2, 1, 3).reshape(R * ch, C * cw)))
        color = Image.fromarray(rgb).resize((C * cw, R * ch), Image.NEAREST)
        text = ImageChops.multiply(color, mask.convert("RGB"))
        if self.ox == 0 and self.oy == 0 and C * cw == W and R * ch == H:
            base = text
        else:
            base = Image.new("RGB", (W, H))
            base.paste(text, (self.ox, self.oy))
        sw, sh = max(1, W // 4), max(1, H // 4)
        g1 = base.resize((sw, sh), Image.BILINEAR).filter(ImageFilter.GaussianBlur(2.5))
        g2 = (
            base.resize((max(1, W // 12), max(1, H // 12)), Image.BILINEAR)
            .filter(ImageFilter.GaussianBlur(2.5))
            .resize((sw, sh), Image.BILINEAR)
        )
        glow = ImageChops.add(
            g1.point(self._gain_lut(0.8 * bloom_amt)),
            g2.point(self._gain_lut(1.5 * bloom_amt)),
        )
        return ImageChops.add(base, glow.resize((W, H), Image.BILINEAR))


class App:
    def __init__(self):
        if sys.platform == "win32":
            try:
                ctypes.windll.shcore.SetProcessDpiAwareness(1)
            except Exception:
                pass
        self.root = tk.Tk()
        self.root.title("for you ♥")
        self.root.configure(bg="black")
        sw, sh = self.root.winfo_screenwidth(), self.root.winfo_screenheight()
        H = min(980, int(sh * 0.88))
        W = min(int(H * 0.86), sw)
        self.root.geometry("%dx%d+%d+%d" % (W, H, (sw - W) // 2, max(0, (sh - H) // 2 - 20)))
        self.label = tk.Label(self.root, bg="black", bd=0, highlightthickness=0)
        self.label.pack(fill="both", expand=True)
        self.atlas = Atlas(FONT_SIZE)
        self.theme_idx = 0
        self.scene = Scene(W, H, self.atlas, theme=THEMES[self.theme_idx])
        self.photo = None
        self.pending = None
        self.fullscreen = False
        self.paused = False
        self.pause_t = 0.0
        self.show_debug = False
        self._last_ms = 0.0

        for key in ("<space>", "r", "R"):
            self.root.bind(key, lambda e: self.restart())
        for key in ("<Escape>", "q", "Q"):
            self.root.bind(key, lambda e: self.root.destroy())
        self.root.bind("f", self.toggle_fullscreen)
        self.root.bind("F", self.toggle_fullscreen)
        self.root.bind("p", self.toggle_pause)
        self.root.bind("P", self.toggle_pause)
        self.root.bind("d", self.toggle_debug)
        self.root.bind("D", self.toggle_debug)
        self.root.bind("<Left>", lambda e: self.scrub(-0.5))
        self.root.bind("<Right>", lambda e: self.scrub(0.5))
        for idx in range(len(THEMES)):
            self.root.bind(str(idx + 1), lambda e, i=idx: self.set_theme(i))
        self.label.bind("<Button-1>", self.on_click)
        self.root.bind("<Configure>", self.on_configure)

        self.t0 = time.perf_counter()
        self.root.after(50, self.tick)
        self.root.mainloop()

    def current_t(self, now=None):
        if self.paused:
            return self.pause_t
        return (time.perf_counter() if now is None else now) - self.t0

    def restart(self):
        self.t0 = time.perf_counter()
        self.pause_t = 0.0
        self.scene.user_bursts.clear()

    def toggle_fullscreen(self, _=None):
        self.fullscreen = not self.fullscreen
        self.root.attributes("-fullscreen", self.fullscreen)

    def toggle_pause(self, _=None):
        now = time.perf_counter()
        if self.paused:
            self.t0 = now - self.pause_t
            self.paused = False
        else:
            self.pause_t = now - self.t0
            self.paused = True

    def toggle_debug(self, _=None):
        self.show_debug = not self.show_debug

    def scrub(self, delta):
        now = time.perf_counter()
        t_new = max(0.0, self.current_t(now) + delta)
        if self.paused:
            self.pause_t = t_new
        else:
            self.t0 = now - t_new

    def set_theme(self, idx):
        self.theme_idx = idx % len(THEMES)
        self.scene.theme = THEMES[self.theme_idx]

    def on_click(self, e):
        self.scene.add_click_burst(e.x, e.y, self.current_t())

    def on_configure(self, e):
        if e.widget is not self.root or e.width < 300 or e.height < 300:
            return
        if abs(e.width - self.scene.W) > 4 or abs(e.height - self.scene.H) > 4:
            if self.pending:
                self.root.after_cancel(self.pending)
            self.pending = self.root.after(200, self.rebuild)

    def rebuild(self):
        self.pending = None
        w, h = self.root.winfo_width(), self.root.winfo_height()
        if w < 300 or h < 300 or (abs(w - self.scene.W) <= 4 and abs(h - self.scene.H) <= 4):
            return
        self.scene = Scene(w, h, self.atlas, theme=THEMES[self.theme_idx])
        self.photo = None

    def tick(self):
        start = time.perf_counter()
        t = self.current_t(start)
        img = self.scene.render(t)
        if self.show_debug:
            fps = 1000.0 / max(self._last_ms, 1.0)
            hud = f"t={t:5.2f}s | {self._last_ms:4.1f}ms ({fps:4.1f} fps) | [{self.theme_idx + 1}] {self.scene.theme.name}"
            if self.paused:
                hud += " [PAUSED]"
            ImageDraw.Draw(img).text((12, 10), hud, fill=(235, 220, 230))
        if self.photo is None or self.photo.width() != img.width or self.photo.height() != img.height:
            self.photo = ImageTk.PhotoImage(img)
            self.label.configure(image=self.photo)
        else:
            self.photo.paste(img)
        spent = (time.perf_counter() - start) * 1000
        self._last_ms = spent
        self.root.after(max(1, int(1000 / FPS - spent)), self.tick)


def snapshots(times, W=840, H=980):
    sc = Scene(W, H, Atlas(FONT_SIZE))
    for t in times:
        t0 = time.perf_counter()
        sc.render(t).save("tulip_snap_%05.2f.png" % t)
        print("t=%.2f  %.0f ms" % (t, (time.perf_counter() - t0) * 1000))


if __name__ == "__main__":
    if tk.TkVersion < 8.6:
        import os

        venv_py = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".venv", "bin", "python")
        if os.path.exists(venv_py) and os.path.realpath(sys.executable) != os.path.realpath(venv_py):
            os.execv(venv_py, [venv_py] + sys.argv)
        sys.exit(
            "This Python has Tk %s, which draws a blank window on macOS. Run it with a Python "
            "that has Tk 8.6+ (e.g. Homebrew python3.14 with numpy + pillow)." % tk.TkVersion
        )
    if len(sys.argv) > 2 and sys.argv[1] == "--snap":
        snapshots([float(x) for x in sys.argv[2].split(",")])
    else:
        App()

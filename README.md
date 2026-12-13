<div align="center">

# ♥ &nbsp;S p e c i a l &nbsp; L e t t e r&nbsp; ♥

<sub>✦ &nbsp; a little love letter, written entirely in characters — live on the web & desktop &nbsp; ✦</sub>

<br>

**English** · [O'zbekcha](README.uz.md)

<br>

[![Live Demo](https://img.shields.io/badge/Live%20on%20Vercel-special--letter--opal.vercel.app-ff2d55?style=for-the-badge&logo=vercel&labelColor=1a0a0f)](https://special-letter-opal.vercel.app)
[![GitHub](https://img.shields.io/badge/Maintained%20by-MusayevDoniyor-c94f6d?style=for-the-badge&logo=github&labelColor=1a0a0f)](https://github.com/MusayevDoniyor/SpecialLetter)
![Python](https://img.shields.io/badge/python-3.10%2B-ffb38a?style=for-the-badge&labelColor=1a0a0f)

<br>

<img src="assets/preview.gif" alt="An ASCII envelope opens and a rose blooms out of it" width="420">

<br>
<br>

*Some things are too soft for words,*<br>
*so this one is made of letters instead.*

<br>

</div>

---

## 🌐 &nbsp;Open Live (No Setup Needed)

- ✨ **Collection Hub:** **[special-letter-opal.vercel.app](https://special-letter-opal.vercel.app)** — pick any flower letter from the list
- 🌹 **Rose Edition:** **[special-letter-opal.vercel.app/rose](https://special-letter-opal.vercel.app/rose)**
- 🌷 **Tulip Edition:** **[special-letter-opal.vercel.app/tulip](https://special-letter-opal.vercel.app/tulip)**
- 🎁 **Gift Box Edition (Web):** **[special-letter-opal.vercel.app/gift](https://special-letter-opal.vercel.app/gift)** *(rotating surprise each replay)*
- 🎄 **Pine Tree Edition (Web):** **[special-letter-opal.vercel.app/tree](https://special-letter-opal.vercel.app/tree)** *(blinking ornaments & snow)*
- 🌸 **Sakura Branch (Web):** **[special-letter-opal.vercel.app/sakura](https://special-letter-opal.vercel.app/sakura)** *(5-petal cherry blossoms & wind petals)*
- 🌺 **Orchid (Web):** **[special-letter-opal.vercel.app/orchid](https://special-letter-opal.vercel.app/orchid)** *(a graceful spray of detailed orchids)*

Every edition runs directly in any desktop or mobile browser at **60 FPS** on HTML5 Canvas with GPU-accelerated bloom glow, **3D gyroscope / pointer parallax**, interactive click/tap bursts, and instant theme switching.

---

## 🌹 &nbsp;The Story It Tells

<table>
<tr>
<td width="55%" valign="top">

| &nbsp; | Moment |
|:--:|:--|
| ✉️ | An envelope drifts in from the stars |
| ⌨️ | The words **f o r &nbsp; y o u** are typed inside with a soft shimmer |
| 🖱️ | A cursor comes to unseal the heart |
| 💗 | The flap lifts, hearts burst & float upward |
| 🌹 / 🌷 / 🌺 | A layered **rose** (`love_letter.py` / `/rose`), sweeping **tulip** (`tulip_letter.py` / `/tulip`), or graceful **orchid** (`/orchid`) rises and blooms |
| ✨ | Golden rays, sparkles, and drifting petals fill the night |

</td>
<td width="45%" align="center" valign="middle">

<img src="assets/final.png" alt="The fully bloomed ASCII rose" width="290">

</td>
</tr>
</table>

---

## 🎮 &nbsp;Controls & Themes

Works in both the **Web Version** and the **Python Desktop Version**:

| Key / Action | Effect |
|:---:|:---|
| <kbd>Space</kbd> / <kbd>R</kbd> | Replay the letter from the start |
| <kbd>P</kbd> | Pause / resume |
| <kbd>←</kbd> / <kbd>→</kbd> | Scrub backward / forward `0.5s` |
| <kbd>1</kbd> – <kbd>4</kbd> | Switch color theme live (**Classic Crimson**, **Sakura Blush**, **Midnight Violet**, **Golden Velvet**) |
| <kbd>D</kbd> | Toggle debug HUD (`t`, frame time, FPS, active theme) |
| <kbd>F</kbd> | Toggle fullscreen |
| <kbd>H</kbd> | Toggle HUD toolbar visibility *(Web)* |
| **Click / Tap** | Spawn a ripple and burst of `♥ ✦ *` particles anywhere |
| <kbd>Esc</kbd> / <kbd>Q</kbd> | Close desktop window *(Python)* |

---

## 🖥️ &nbsp;Run the Desktop Python Version Locally

```bash
# 1. Clone this repository
git clone https://github.com/MusayevDoniyor/SpecialLetter.git
cd SpecialLetter

# 2. Create a virtual environment and install dependencies
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install numpy pillow

# 3. Launch the window ♥
python love_letter.py    # 🌹 Rose edition
python tulip_letter.py   # 🌷 Tulip edition
```

Export still PNG frames at exact timestamps:

```bash
python love_letter.py --snap 3.5,8.0
python tulip_letter.py --snap 3.5,8.0
```

> [!TIP]
> You can also preview the web versions locally with `python -m http.server 4173` and visit `http://localhost:4173` (Collection), `/rose.html`, `/tulip.html`, `/gift.html`, `/tree.html`, `/sakura.html`, or `/orchid.html`. Clean URLs (`/rose`, `/tulip`, `/gift`, `/tree`, `/sakura`, `/orchid`) work automatically on Vercel via [vercel.json](vercel.json).
>
> To add a new flower edition to `/` later, create its `.html` + `.js` files and append one entry to `FLOWERS` in [gallery.js](gallery.js).

---

## 🖋️ &nbsp;Customization

In [app.js](app.js), [tulip.js](tulip.js), [love_letter.py](love_letter.py), and [tulip_letter.py](tulip_letter.py), `"for you"` stays at the heart of the envelope:

```python
MESSAGE = "for you"   # kept intact as the signature message
SPEED   = 1.5         # higher = faster, lower = slower and dreamier
FPS     = 60          # target frame rate
```

- **4 Built-in Palettes** in `THEMES`: `Classic Crimson` / `Classic Tulip`, `Sakura Blush`, `Midnight Violet`, and `Golden Velvet`.
- **Shareable URL Parameters (Web)**: Pass `?msg=your+text` (or `?to=Name` for `"for Name"`, max 24 chars), `?from=YourName` (defaults to `anonym`), and the optional `?note=your+letter+text` (up to 72 chars), plus `?theme=1..4`. Or use **✦ Customize link** on `/` to set the recipient/greeting, sender, optional letter note, flower, and theme in one link.
- **Built-in Web Audio Music Box**: Sound is enabled by default in each web edition. Click **Sound** (or press <kbd>M</kbd>) to toggle synthesized chimes synchronized with envelope opening, blooming, and interactive taps. Browsers may wait for the first tap/click before playing audio.

---

## 🙏 &nbsp;Credits & Attribution

- Customized, enhanced (60 FPS HTML5 Canvas web port, 4 live themes, falling petals, interactive click bursts, pause/scrub/debug controls, Windows DPI support, and Vercel deployment) and maintained by **[MusayevDoniyor](https://github.com/MusayevDoniyor)**.
- Based on the original ASCII love letter project **[arditbe/SpecialLetter](https://github.com/arditbe/SpecialLetter)** by **arditbe**.

<div align="center">

**✦ &nbsp; made with ♥ &nbsp; ✦**

</div>

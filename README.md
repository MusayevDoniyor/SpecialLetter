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

👉 **[special-letter-opal.vercel.app](https://special-letter-opal.vercel.app)**

Runs directly in any desktop or mobile browser at **60 FPS** on HTML5 Canvas with GPU-accelerated bloom glow, interactive click/tap heart bursts, and instant theme switching.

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
| 🌹 | A layered rose rises and blooms |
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
python love_letter.py
```

Export still PNG frames at exact timestamps:

```bash
python love_letter.py --snap 3.5,8.0
```

> [!TIP]
> You can also preview the web version locally with `python -m http.server 4173` and visit `http://localhost:4173`.

---

## 🖋️ &nbsp;Customization

In both [app.js](app.js) and [love_letter.py](love_letter.py), `"for you"` stays at the heart of the envelope:

```python
MESSAGE = "for you"   # kept intact as the signature message
SPEED   = 1.5         # higher = faster, lower = slower and dreamier
FPS     = 60          # target frame rate
```

- **4 Built-in Palettes** in `THEMES`: `Classic Crimson`, `Sakura Blush`, `Midnight Violet`, and `Golden Velvet`.

---

## 🙏 &nbsp;Credits & Attribution

- Customized, enhanced (60 FPS HTML5 Canvas web port, 4 live themes, falling petals, interactive click bursts, pause/scrub/debug controls, Windows DPI support, and Vercel deployment) and maintained by **[MusayevDoniyor](https://github.com/MusayevDoniyor)**.
- Based on the original ASCII love letter project **[arditbe/SpecialLetter](https://github.com/arditbe/SpecialLetter)** by **arditbe**.

<div align="center">

**✦ &nbsp; made with ♥ &nbsp; ✦**

</div>

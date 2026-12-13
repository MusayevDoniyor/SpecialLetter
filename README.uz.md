<div align="center">

# ♥ &nbsp;S p e c i a l &nbsp; L e t t e r&nbsp; ♥

<sub>✦ &nbsp; faqat belgilardan yozilgan kichkina muhabbat maktubi — vebda ham, kompyuterda ham &nbsp; ✦</sub>

<br>

[English](README.md) · **O'zbekcha**

<br>

[![Live Demo](https://img.shields.io/badge/Vercel%20Sayt-special--letter--opal.vercel.app-ff2d55?style=for-the-badge&logo=vercel&labelColor=1a0a0f)](https://special-letter-opal.vercel.app)
[![GitHub](https://img.shields.io/badge/Muallif-MusayevDoniyor-c94f6d?style=for-the-badge&logo=github&labelColor=1a0a0f)](https://github.com/MusayevDoniyor/SpecialLetter)
![Python](https://img.shields.io/badge/python-3.10%2B-ffb38a?style=for-the-badge&labelColor=1a0a0f)

<br>

<img src="assets/preview.gif" alt="ASCII konvert ochilib ichidan atirgul gullab chiqadi" width="420">

<br>
<br>

*Ba'zi tuyg'ularga oddiy so'zlar kamlik qiladi,*<br>
*shuning uchun bu maktub harf va belgilardan chizilgan.*

<br>

</div>

---

## 🌐 &nbsp;Onlayn ko'rish (hech narsa o'rnatmasdan)

- ✨ **Asosiy ro'yxat (Collection):** **[special-letter-opal.vercel.app](https://special-letter-opal.vercel.app)** — istalgan gulni tanlab oching
- 🌹 **Atirgul (Rose) versiyasi:** **[special-letter-opal.vercel.app/rose](https://special-letter-opal.vercel.app/rose)**
- 🌷 **Lola (Tulip) versiyasi:** **[special-letter-opal.vercel.app/tulip](https://special-letter-opal.vercel.app/tulip)**
- 🎁 **Sovg'a qutisi (Gift Box, Web):** **[special-letter-opal.vercel.app/gift](https://special-letter-opal.vercel.app/gift)** *(har safar har xil syurpriz)*
- 🎄 **Archa (Pine Tree, Web):** **[special-letter-opal.vercel.app/tree](https://special-letter-opal.vercel.app/tree)** *(yonib turuvchi o'yinchoqlar va qor)*
- 🌸 **Sakura shoxchasi (Web):** **[special-letter-opal.vercel.app/sakura](https://special-letter-opal.vercel.app/sakura)** *(5 bargli sakura gullari va shamoldagi gulbarglar)*
- 🌺 **Orxideya (Web):** **[special-letter-opal.vercel.app/orchid](https://special-letter-opal.vercel.app/orchid)** *(nozik, mayda detallarga ega orxideyalar)*

Barcha versiyalar istalgan telefon yoki kompyuter brauzerida **60 FPS** da silliq ishlaydi: GPU-tezlashtirilgan nur (*bloom*), **3D gyroscope / kursor parallax**, ekranga bosganda chiqadigan uchqunlar va 4 ta rang temasi mavjud.

---

## 🌹 &nbsp;Animatsiya syujeti

<table>
<tr>
<td width="55%" valign="top">

| &nbsp; | Bosqich |
|:--:|:--|
| ✉️ | Yulduzlar orasidan konvert uchib chiqadi |
| ⌨️ | Ichida **f o r &nbsp; y o u** so'zlari mayin jilva bilan yoziladi |
| 🖱️ | Kichkina kursor kelib yurakchani bosadi |
| 💗 | Konvert ochilib, yurakchalar uchib chiqadi |
| 🌹 / 🌷 / 🌺 | Qavat-qavat **atirgul** (`love_letter.py` / `/rose`), nafis **lola** (`tulip_letter.py` / `/tulip`) yoki nozik **orxideya** (`/orchid`) ko'tarilib gullaydi |
| ✨ | Oltin nurlar, yulduzchalar va tushayotgan gulbarglar tunni bezaydi |

</td>
<td width="45%" align="center" valign="middle">

<img src="assets/final.png" alt="To'liq ochilgan ASCII atirgul" width="290">

</td>
</tr>
</table>

---

## 🎮 &nbsp;Boshqaruv tugmalari va Temalar

**Web versiyada** ham, **Python desktop versiyada** ham ishlaydi:

| Tugma / Harakat | Vazifasi |
|:---:|:---|
| <kbd>Space</kbd> / <kbd>R</kbd> | Animatsiyani boshidan qayta qo'yish |
| <kbd>P</kbd> | Pauza / davom ettirish |
| <kbd>←</kbd> / <kbd>→</kbd> | Vaqtni `0.5s` orqaga / oldinga surish |
| <kbd>1</kbd> – <kbd>4</kbd> | Rang temasini jonli almashtirish (**Classic Crimson**, **Sakura Blush**, **Midnight Violet**, **Golden Velvet**) |
| <kbd>D</kbd> | Debug ma'lumoti (`t`, kadr vaqti, FPS, faol tema) |
| <kbd>F</kbd> | To'liq ekran (*Fullscreen*) |
| <kbd>H</kbd> | Pastki boshqaruv panelini yashirish/ko'rsatish *(Web)* |
| **Bosish / Tap** | Bosilgan joydan to'lqin va `♥ ✦ *` uchqunlari chiqarish |
| <kbd>Esc</kbd> / <kbd>Q</kbd> | Oynani yopish *(Python)* |

---

## 🖥️ &nbsp;Python desktop versiyasini ishga tushirish

```bash
# 1. Repozitoriyni yuklab olish
git clone https://github.com/MusayevDoniyor/SpecialLetter.git
cd SpecialLetter

# 2. Virtual muhit yaratib, kutubxonalarni o'rnatish
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install numpy pillow

# 3. Ishga tushirish ♥
python love_letter.py    # 🌹 Atirgul (Rose) versiyasi
python tulip_letter.py   # 🌷 Lola (Tulip) versiyasi
```

Istalgan sekunddan PNG rasm saqlab olish uchun:

```bash
python love_letter.py --snap 3.5,8.0
python tulip_letter.py --snap 3.5,8.0
```

> [!TIP]
> Veb versiyalarini lokalda ochish uchun: `python -m http.server 4173` va brauzerda `http://localhost:4173` (Ro'yxat), `/rose.html`, `/tulip.html`, `/gift.html`, `/tree.html`, `/sakura.html` yoki `/orchid.html`. `/rose`, `/tulip`, `/gift`, `/tree`, `/sakura`, `/orchid` ko'rinishidagi qisqa URL'lar Vercel'da [vercel.json](vercel.json) orqali avtomatik ishlaydi.
>
> Kelajakda asosiy sahifaga yangi gul qo'shish uchun uning `.html` / `.js` faylini yaratib, [gallery.js](gallery.js) ichidagi `FLOWERS` ro'yxatiga 1 ta obyekt qo'shish kifoya.

---

## 🖋️ &nbsp;Sozlash

[app.js](app.js), [tulip.js](tulip.js), [love_letter.py](love_letter.py) va [tulip_letter.py](tulip_letter.py) ichida asosiy `"for you"` matni o'zgarishsiz saqlangan:

```python
MESSAGE = "for you"   # asosiy imzo matni
SPEED   = 1.5         # tezlik (katta = tezroq, kichik = sekinroq)
FPS     = 60          # kadr chastotasi
```

- `THEMES` ro'yxatida 4 ta tayyor rang palitrasi bor: `Classic Crimson` / `Classic Tulip`, `Sakura Blush`, `Midnight Violet`, `Golden Velvet`.
- **Shaxsiylashtirilgan URL parametrlar (Web)**: Linkka qabul qiluvchi/salomlashuv uchun `?msg=matn` (yoki `?to=Ism`, maks. 24 belgi), yuboruvchi uchun `?from=Ism` va ixtiyoriy xat matni uchun `?note=matn` (maks. 72 belgi) qo‘shish mumkin. Bularni gul, tema va yuboruvchi bilan birga `/` sahifasidagi **✦ Customize link** orqali bitta linkka sozlash mumkin; bo‘sh qoldirilgan xat matni linkka qo‘shilmaydi.
- **Musiqa qutisi ovozi (Web Audio Music Box)**: Ovoz veb sahifalarda sukut bo‘yicha yoqilgan. **Sound** tugmasi (yoki <kbd>M</kbd>) orqali o‘chirib-yoqish mumkin. Brauzer autoplayni cheklasa, ovoz ilk bosish yoki tegishdan keyin boshlanadi.

---

## 🙏 &nbsp;Minnatdorchilik va mualliflik

- **[MusayevDoniyor](https://github.com/MusayevDoniyor)** tomonidan shaxsiylashtirilgan va kengaytirilgan (60 FPS HTML5 Canvas veb versiyasi, 4 ta tema, tushayotgan gulbarglar, sichqoncha uchqunlari, pauza/surish/FPS boshqaruvi, Windows DPI tiniqligi va Vercel deploy).
- Asl g'oya va boshlang'ich Python animatsiyasi **[arditbe/SpecialLetter](https://github.com/arditbe/SpecialLetter)** (`arditbe`) loyihasiga asoslangan.

<div align="center">

**✦ &nbsp; ♥ bilan tayyorlandi &nbsp; ✦**

</div>

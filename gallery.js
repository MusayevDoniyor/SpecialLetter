(() => {
  "use strict";

  /**
   * Collection registry — append a new object here whenever you add a new
   * HTML/Canvas flower page (for example, "/lily" backed by lily.html).
   */
  const FLOWERS = [
    {
      index: "01",
      title: "Rose",
      tag: "/rose",
      href: "/rose",
      description: "Layered crimson petals blooming out of \"for you\"",
      accent: "#ff1433",
      glow: "rgba(255, 20, 51, 0.28)",
      themes: [
        { name: "Classic Crimson", color: "#ff1433" },
        { name: "Sakura Blush", color: "#ff6ba8" },
        { name: "Midnight Violet", color: "#c72eeb" },
        { name: "Golden Velvet", color: "#ff8f1f" }
      ],
      asciiFrames: [
        [
          "    .",
          "   (♥)",
          "    |",
          "   \\|/",
          "    |"
        ].join("\n"),
        [
          "  . - .",
          " ( @♥@ )",
          "  `-.-´",
          "   \\|/",
          "    |"
        ].join("\n"),
        [
          "✦ .-.",
          " (@♥@)",
          "  `-´ ✦",
          "  \\|/",
          "   |"
        ].join("\n"),
        [
          " *.-.",
          " (@♥@)*",
          "  `-´",
          "  \\|/",
          "   |"
        ].join("\n")
      ]
    },
    {
      index: "02",
      title: "Tulip",
      tag: "/tulip",
      href: "/tulip",
      description: "Pointed goblet petals & sweeping leaves blooming out of \"for you\"",
      accent: "#ff3847",
      glow: "rgba(255, 56, 71, 0.28)",
      themes: [
        { name: "Classic Tulip", color: "#ff3847" },
        { name: "Sakura Blush", color: "#ff75ad" },
        { name: "Midnight Violet", color: "#cc38eb" },
        { name: "Golden Velvet", color: "#ff9e24" }
      ],
      asciiFrames: [
        [
          "   .",
          "  /|\\",
          "  \\|/",
          "  \\ /",
          "  \\|/"
        ].join("\n"),
        [
          "  /|\\",
          " ( ♥ )",
          "  \\_/",
          "  \\ /",
          "  \\|/"
        ].join("\n"),
        [
          "✦/\\|/\\",
          "(  ♥  )",
          " \\___/✦",
          "  \\ /",
          "  \\|/"
        ].join("\n"),
        [
          " */\\|/\\",
          "(  ♥  )*",
          " \\___/",
          "  \\ /",
          "  \\|/"
        ].join("\n")
      ]
    },
    {
      index: "03",
      title: "Gift Box",
      tag: "/gift",
      href: "/gift",
      description: "Untying ribbons, popping lid & a rotating surprise inside each replay",
      accent: "#e62238",
      glow: "rgba(230, 34, 56, 0.28)",
      themes: [
        { name: "Classic Noel", color: "#e62238" },
        { name: "Winter Frost", color: "#479cff" },
        { name: "Velvet Emerald", color: "#1fb86a" },
        { name: "Midnight Gala", color: "#a84dff" }
      ],
      asciiFrames: [
        [
          "  _\\|/_",
          " |==|==|",
          " |  |  |",
          " |__|__|"
        ].join("\n"),
        [
          " ~\\ | /~",
          "  _____",
          " |  |  |",
          " |__|__|"
        ].join("\n"),
        [
          "  ✦ ♥ ✦",
          " /_____/",
          " |  |  |",
          " |__|__|"
        ].join("\n"),
        [
          "  * ♦ *",
          " /_____/",
          " |  |  |",
          " |__|__|"
        ].join("\n")
      ]
    },
    {
      index: "04",
      title: "Pine Tree",
      tag: "/tree",
      href: "/tree",
      description: "Decorated New Year tree with blinking ornaments, star & snowfall",
      accent: "#24b85e",
      glow: "rgba(36, 184, 94, 0.28)",
      themes: [
        { name: "Classic Pine", color: "#24b85e" },
        { name: "Frosted Winter", color: "#5cc8ff" },
        { name: "Golden Gala", color: "#ffaa2b" },
        { name: "Northern Aurora", color: "#b85cff" }
      ],
      asciiFrames: [
        [
          "    .",
          "   /^\\",
          "  /   \\",
          "   | |"
        ].join("\n"),
        [
          "    *",
          "   /^\\",
          "  /*o \\",
          " /o @ *\\",
          "   | |"
        ].join("\n"),
        [
          "   ✦*✦",
          "   /^o\\",
          "  /*✦ @\\",
          " /@ * ♥\\",
          "   | |"
        ].join("\n"),
        [
          "   *✦*",
          "   /@^\\",
          "  /o* ✦\\",
          " /✦ @ o\\",
          "   | |"
        ].join("\n")
      ]
    },
    {
      index: "05",
      title: "Sakura",
      tag: "/sakura",
      href: "/sakura",
      description: "Sweeping cherry blossom branch with 5-petal blooms & drifting wind petals",
      accent: "#ff85b3",
      glow: "rgba(255, 133, 179, 0.28)",
      themes: [
        { name: "Spring Sakura", color: "#ff85b3" },
        { name: "Moonlight Blossom", color: "#d6b8ff" },
        { name: "Sunset Peach", color: "#ff8a66" },
        { name: "Midnight Neon", color: "#ff3dc2" }
      ],
      asciiFrames: [
        [
          "     .",
          "   .-/",
          "  /  ·",
          " /"
        ].join("\n"),
        [
          "   ✿ .",
          "  .-/✿",
          " / ✿",
          "/"
        ].join("\n"),
        [
          "  ✦✿ ❀",
          " ✿-/✿",
          " / ✿ ✦",
          "/   ·"
        ].join("\n"),
        [
          "  *✿ ✿",
          " ❀-/❀*",
          " / ✿ ·",
          "/  ✿"
        ].join("\n")
      ]
    },
    {
      index: "06",
      title: "Orchid",
      tag: "/orchid",
      href: "/orchid",
      description: "A graceful spray of porcelain orchids with a bright, detailed lip",
      accent: "#e8cbd9",
      glow: "rgba(232, 203, 217, 0.28)",
      themes: [
        { name: "Porcelain Orchid", color: "#f5e9ef" },
        { name: "Blush Orchid", color: "#f3a9c3" },
        { name: "Moonlit Orchid", color: "#b9a5e8" },
        { name: "Golden Orchid", color: "#e7bf62" }
      ],
      asciiFrames: [
        [
          "   ✿",
          "  /|\\",
          "   |",
          "  / \\",
          "   |"
        ].join("\n"),
        [
          " ✿ ❀",
          "  \\|/",
          "   |",
          "  / \\",
          "   |"
        ].join("\n"),
        [
          "✿ ✦ ❀",
          "  \\|/",
          "   |",
          "  / \\",
          "   |"
        ].join("\n"),
        [
          "*✿ ✦ ❀*",
          "  \\|/",
          "   |",
          "  / \\",
          "   |"
        ].join("\n")
      ]
    }
  ];

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderFlowerList() {
    const list = document.getElementById("flowerList");
    const count = document.getElementById("collectionCount");
    if (!list) return;

    if (count) {
      const label = FLOWERS.length === 1 ? "1 letter" : `${FLOWERS.length} letters`;
      count.textContent = label;
    }

    const reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fragment = document.createDocumentFragment();
    const cardAnimators = [];

    FLOWERS.forEach((flower, idx) => {
      const card = createEl("a", "letter-card");
      card.href = flower.href;
      card.style.setProperty("--card-accent", flower.accent);
      card.style.setProperty("--card-glow", flower.glow);
      card.style.setProperty("--enter-delay", `${idx * 70}ms`);

      const preview = createEl("div", "letter-preview");
      preview.setAttribute("aria-hidden", "true");
      const frames = flower.asciiFrames;
      const pre = createEl("pre", "letter-ascii", frames[2] || frames[0]);
      preview.appendChild(pre);

      const body = createEl("div", "letter-body");

      const topRow = createEl("div", "letter-top");
      const titleWrap = createEl("div", "letter-title-wrap");
      titleWrap.appendChild(createEl("span", "letter-index", flower.index));
      titleWrap.appendChild(createEl("h2", "letter-title", flower.title));
      topRow.appendChild(titleWrap);
      topRow.appendChild(createEl("span", "letter-route", flower.tag));

      const desc = createEl("p", "letter-desc", flower.description);

      const meta = createEl("div", "letter-meta");
      const dots = createEl("div", "letter-dots");
      dots.setAttribute("aria-label", `${flower.title} color themes`);
      flower.themes.forEach((theme) => {
        const dot = createEl("span", "letter-dot");
        dot.style.setProperty("--dot", theme.color);
        dot.title = theme.name;
        dots.appendChild(dot);
      });
      meta.appendChild(dots);

      const action = createEl("span", "letter-open", "Open →");
      meta.appendChild(action);

      body.appendChild(topRow);
      body.appendChild(desc);
      body.appendChild(meta);

      card.appendChild(preview);
      card.appendChild(body);
      fragment.appendChild(card);

      if (!reduceMotion && frames.length > 1) {
        let hoverTimer = null;
        let idleTick = idx % 2;

        const showFrame = (fIdx) => {
          pre.textContent = frames[fIdx % frames.length];
        };

        const startHoverBloom = () => {
          clearInterval(hoverTimer);
          let step = 0;
          showFrame(0);
          hoverTimer = setInterval(() => {
            step += 1;
            if (step < frames.length) {
              showFrame(step);
            } else {
              // Alternate gently between the last two bloomed sparkle frames
              const tail = frames.length >= 2 ? (step % 2 === 0 ? frames.length - 2 : frames.length - 1) : 0;
              showFrame(tail);
            }
          }, 240);
        };

        const stopHoverBloom = () => {
          clearInterval(hoverTimer);
          hoverTimer = null;
          showFrame(frames.length >= 2 ? frames.length - 2 : 0);
        };

        card.addEventListener("pointerenter", startHoverBloom);
        card.addEventListener("focus", startHoverBloom);
        card.addEventListener("pointerleave", stopHoverBloom);
        card.addEventListener("blur", stopHoverBloom);

        cardAnimators.push(() => {
          if (hoverTimer !== null) return;
          idleTick = 1 - idleTick;
          const tail = frames.length >= 2 ? (idleTick === 0 ? frames.length - 2 : frames.length - 1) : 0;
          showFrame(tail);
        });
      }
    });

    list.replaceChildren(fragment);

    if (!reduceMotion && cardAnimators.length > 0) {
      setInterval(() => {
        if (document.hidden) return;
        cardAnimators.forEach((fn) => fn());
      }, 1050);
    }
  }

  function initLinkCustomizer() {
    const btnToggle = document.getElementById("btnToggleCustomizer");
    const panel = document.getElementById("customizerPanel");
    const flowerGroup = document.getElementById("customFlowerGroup");
    const themeGroup = document.getElementById("customThemeGroup");
    const themeNameEl = document.getElementById("customThemeName");
    const msgInput = document.getElementById("customMessageInput");
    const fromInput = document.getElementById("customFromInput");
    const noteInput = document.getElementById("customNoteInput");
    const urlPreview = document.getElementById("customUrlPreview");
    const btnCopy = document.getElementById("btnCopyCustomLink");
    const btnOpen = document.getElementById("btnOpenCustomLink");

    if (!btnToggle || !panel || !flowerGroup || !themeGroup || !msgInput || !urlPreview || !btnCopy || !btnOpen) {
      return;
    }

    let selectedFlowerIdx = 0;
    let selectedThemeIdx = 0;
    let copyTimer = null;

    function buildRelativeUrl() {
      const flower = FLOWERS[selectedFlowerIdx] || FLOWERS[0];
      const params = new URLSearchParams();
      if (selectedThemeIdx > 0) {
        params.set("theme", String(selectedThemeIdx + 1));
      }
      const cleanMsg = msgInput.value.replace(/[\r\n\t]+/g, " ").trim().slice(0, 24);
      if (cleanMsg && cleanMsg !== "for you") {
        params.set("msg", cleanMsg);
      }
      if (fromInput) {
        const cleanFrom = fromInput.value.replace(/[\r\n\t]+/g, " ").trim().slice(0, 20);
        if (cleanFrom && cleanFrom.toLowerCase() !== "anonym") {
          params.set("from", cleanFrom);
        }
      }
      if (noteInput) {
        const note = noteInput.value.replace(/[\r\n\t]+/g, " ").trim().slice(0, 72);
        if (note) params.set("note", note);
      }
      const qs = params.toString();
      return qs ? `${flower.href}?${qs}` : flower.href;
    }

    function syncPreview() {
      const flower = FLOWERS[selectedFlowerIdx] || FLOWERS[0];
      const theme = flower.themes[selectedThemeIdx] || flower.themes[0];
      const relUrl = buildRelativeUrl();

      panel.style.setProperty("--panel-accent", theme.color);
      if (themeNameEl) {
        themeNameEl.textContent = `· ${theme.name}`;
      }

      urlPreview.textContent = relUrl;
      btnOpen.href = relUrl;
    }

    function renderThemeDots() {
      const flower = FLOWERS[selectedFlowerIdx] || FLOWERS[0];
      const frag = document.createDocumentFragment();
      flower.themes.forEach((theme, idx) => {
        const dot = createEl("button", "theme-dot");
        dot.type = "button";
        dot.style.setProperty("--dot", theme.color);
        dot.title = `${idx + 1}: ${theme.name}`;
        dot.setAttribute("aria-label", `${idx + 1}: ${theme.name}`);
        dot.classList.toggle("active", idx === selectedThemeIdx);
        dot.addEventListener("click", () => {
          selectedThemeIdx = idx;
          Array.from(themeGroup.children).forEach((el, i) => {
            el.classList.toggle("active", i === selectedThemeIdx);
          });
          syncPreview();
        });
        frag.appendChild(dot);
      });
      themeGroup.replaceChildren(frag);
    }

    function renderFlowerButtons() {
      const frag = document.createDocumentFragment();
      FLOWERS.forEach((flower, idx) => {
        const btn = createEl("button", "ctrl-btn", flower.title);
        btn.type = "button";
        btn.classList.toggle("is-active", idx === selectedFlowerIdx);
        btn.addEventListener("click", () => {
          selectedFlowerIdx = idx;
          Array.from(flowerGroup.children).forEach((el, i) => {
            el.classList.toggle("is-active", i === selectedFlowerIdx);
          });
          renderThemeDots();
          syncPreview();
        });
        frag.appendChild(btn);
      });
      flowerGroup.replaceChildren(frag);
    }

    btnToggle.addEventListener("click", () => {
      const nextOpen = panel.hidden;
      panel.hidden = !nextOpen;
      btnToggle.setAttribute("aria-expanded", String(nextOpen));
      btnToggle.classList.toggle("is-active", nextOpen);
      if (nextOpen) {
        msgInput.focus();
      }
    });

    msgInput.addEventListener("input", syncPreview);
    if (fromInput) fromInput.addEventListener("input", syncPreview);
    if (noteInput) noteInput.addEventListener("input", syncPreview);

    btnCopy.addEventListener("click", async () => {
      const relUrl = buildRelativeUrl();
      const fullUrl = new URL(relUrl, window.location.origin).href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(fullUrl);
        } else {
          const tmp = document.createElement("textarea");
          tmp.value = fullUrl;
          tmp.setAttribute("readonly", "");
          tmp.style.position = "fixed";
          tmp.style.opacity = "0";
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        btnCopy.textContent = "Copied ✓";
        btnCopy.classList.add("is-active");
      } catch {
        btnCopy.textContent = "Copy failed";
      }
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        btnCopy.textContent = "Copy link";
        btnCopy.classList.remove("is-active");
      }, 1800);
    });

    renderFlowerButtons();
    renderThemeDots();
    syncPreview();
  }

  function initAmbientBackground() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let embers = [];
    let bursts = [];
    let rafId = 0;
    let lastTime = performance.now();

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function seedScene() {
      const area = width * height;
      const starCount = Math.min(90, Math.max(32, Math.floor(area / 16000)));
      const emberCount = Math.min(18, Math.max(8, Math.floor(area / 80000)));

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        glyph: Math.random() < 0.2 ? "✦" : (Math.random() < 0.5 ? "*" : "·"),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.6, 1.8),
        size: rand(10, 14),
        baseAlpha: rand(0.12, 0.36)
      }));

      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: rand(8, 22),
        vx: rand(-5, 5),
        phase: Math.random() * Math.PI * 2,
        glyph: Math.random() < 0.7 ? "♥" : "✦",
        color: Math.random() < 0.5 ? "255, 60, 100" : "255, 130, 170",
        size: rand(10, 13),
        alpha: rand(0.16, 0.38)
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene();
      if (reduceMotion) drawFrame(0, 0);
    }

    function spawnBurst(x, y) {
      if (reduceMotion) return;
      const glyphs = ["♥", "✦", "*"];
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + rand(-0.2, 0.2);
        const speed = rand(36, 105);
        bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          life: 0,
          maxLife: rand(0.8, 1.4),
          glyph: glyphs[i % glyphs.length],
          color: i % 2 === 0 ? "255, 65, 108" : "255, 185, 205"
        });
      }
      if (bursts.length > 96) {
        bursts.splice(0, bursts.length - 96);
      }
    }

    function drawFrame(now, dt) {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const t = now * 0.001;

      stars.forEach((s) => {
        const pulse = reduceMotion ? 1 : (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
        ctx.font = `${s.size}px ui-monospace, "Cascadia Mono", Consolas, monospace`;
        ctx.fillStyle = `rgba(255, 218, 228, ${(s.baseAlpha * pulse).toFixed(3)})`;
        ctx.fillText(s.glyph, s.x, s.y);
      });

      embers.forEach((e) => {
        if (!reduceMotion) {
          e.y -= e.vy * dt;
          e.x += (e.vx + Math.sin(t * 0.9 + e.phase) * 7) * dt;
          if (e.y < -20) {
            e.y = height + 20;
            e.x = Math.random() * width;
          }
          if (e.x < -20) e.x = width + 20;
          if (e.x > width + 20) e.x = -20;
        }
        ctx.font = `${e.size}px ui-monospace, "Cascadia Mono", Consolas, monospace`;
        ctx.fillStyle = `rgba(${e.color}, ${e.alpha.toFixed(3)})`;
        ctx.fillText(e.glyph, e.x, e.y);
      });

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 42 * dt;
        const alpha = (1 - b.life / b.maxLife) * 0.85;
        ctx.font = `13px ui-monospace, "Cascadia Mono", Consolas, monospace`;
        ctx.fillStyle = `rgba(${b.color}, ${alpha.toFixed(3)})`;
        ctx.fillText(b.glyph, b.x, b.y);
      }
    }

    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      drawFrame(now, dt);
      rafId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);

    document.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a, button, input, label, .customizer-panel")) return;
      spawnBurst(e.clientX, e.clientY);
    });

    if (!reduceMotion) {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          cancelAnimationFrame(rafId);
        } else {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      });
      rafId = requestAnimationFrame(tick);
    }
  }

  renderFlowerList();
  initLinkCustomizer();
  initAmbientBackground();
})();

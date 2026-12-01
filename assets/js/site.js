/**
 * BuildMath.site Global Site Behaviors
 * - Accessible mobile navigation toggle
 * - Active nav link marking
 * - Homepage quick tool search redirection
 * - Contact form validation & honeypot guard
 */
(function () {
  function initMobileNav() {
    const toggle = document.getElementById("mn-nav-toggle");
    const nav = document.getElementById("mn-primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", () => {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setOpen(false);
      }
    });
  }

  function highlightCurrentNav() {
    const rootAttr = document.body.getAttribute("data-root") || ".";
    const rootUrl = new URL(rootAttr + "/index.html", window.location.href).href.replace(/\/index\.html$/, "/");
    const current = window.location.href.split(/[?#]/)[0].replace(/\/index\.html$/, "/");

    document.querySelectorAll("#mn-primary-nav a").forEach((link) => {
      if (!link.href) return;
      const target = link.href.split(/[?#]/)[0].replace(/\/index\.html$/, "/");
      if (target === rootUrl && current === rootUrl) {
        link.setAttribute("aria-current", "page");
      } else if (target !== rootUrl && current.startsWith(target)) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initHeroSearch() {
    const form = document.getElementById("mn-hero-search-form");
    const input = document.getElementById("mn-hero-search-input");
    const resultsEl = document.getElementById("mn-hero-search-results");
    if (!form || !input) return;

    const toolItems = Array.from(document.querySelectorAll(".tool-matrix .tool-tile")).map((a) => ({
      titleEl: a.querySelector(".tool-tile-title"),
      subEl: a.querySelector(".tool-tile-sub"),
      href: a.getAttribute("href"),
      search: (a.getAttribute("data-search") || "").toLowerCase()
    }));

    let activeIdx = -1;

    function closeResults() {
      if (resultsEl) {
        resultsEl.hidden = true;
        resultsEl.innerHTML = "";
      }
      activeIdx = -1;
    }

    function renderResults(query) {
      if (!resultsEl || toolItems.length === 0) return;
      const q = query.trim().toLowerCase();
      if (!q) {
        closeResults();
        return;
      }
      const matches = toolItems
        .filter((item) => {
          const title = (item.titleEl ? item.titleEl.textContent : "").toLowerCase();
          return title.includes(q) || item.search.includes(q);
        })
        .slice(0, 6);

      if (matches.length === 0) {
        closeResults();
        return;
      }

      resultsEl.innerHTML = "";
      matches.forEach((m, idx) => {
        const a = document.createElement("a");
        a.className = "hero-search-item";
        a.setAttribute("role", "option");
        a.setAttribute("aria-selected", idx === activeIdx ? "true" : "false");
        a.href = m.href;
        const t = document.createElement("strong");
        t.textContent = m.titleEl ? m.titleEl.textContent : "";
        const s = document.createElement("span");
        s.textContent = m.subEl ? m.subEl.textContent : "";
        a.appendChild(t);
        a.appendChild(s);
        resultsEl.appendChild(a);
      });
      resultsEl.hidden = false;
    }

    if (resultsEl) {
      input.addEventListener("input", () => {
        activeIdx = -1;
        renderResults(input.value);
      });
      input.addEventListener("focus", () => {
        if (input.value.trim()) renderResults(input.value);
      });
      input.addEventListener("keydown", (e) => {
        const items = Array.from(resultsEl.querySelectorAll(".hero-search-item"));
        if (e.key === "Escape") {
          closeResults();
          return;
        }
        if (resultsEl.hidden || items.length === 0) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % items.length;
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + items.length) % items.length;
        } else if (e.key === "Enter" && activeIdx >= 0 && items[activeIdx]) {
          e.preventDefault();
          window.location.href = items[activeIdx].href;
          return;
        } else {
          return;
        }
        items.forEach((el, idx) => {
          el.classList.toggle("is-active", idx === activeIdx);
          el.setAttribute("aria-selected", idx === activeIdx ? "true" : "false");
        });
      });
      document.addEventListener("click", (e) => {
        if (!form.contains(e.target) && !resultsEl.contains(e.target)) closeResults();
      });
      window.addEventListener("bm:lang-changed", () => {
        if (!resultsEl.hidden && input.value.trim()) renderResults(input.value);
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      const rootAttr = document.body.getAttribute("data-root") || ".";
      const base = `${rootAttr}/calculators/index.html`;
      const target = q ? `${base}?q=${encodeURIComponent(q)}` : base;
      window.location.href = target;
    });
  }

  function initContactForm() {
    const form = document.getElementById("mn-contact-form");
    if (!form) return;

    const statusEl = document.getElementById("mn-contact-status");
    const cfg = window.BuildMathConfig || {};

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const honeypot = form.querySelector("input[name='website_url']");
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      const name = form.querySelector("#contact-name").value.trim();
      const email = form.querySelector("#contact-email").value.trim();
      const topic = form.querySelector("#contact-topic").value.trim();
      const message = form.querySelector("#contact-message").value.trim();

      function trDyn(text) {
        return window.BuildMathI18n ? window.BuildMathI18n.translateDynamic(text) : text;
      }

      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.className = "callout callout--amber";
        statusEl.hidden = false;
        statusEl.textContent = trDyn("Please enter your name, a valid email address, and your message before sending.");
        return;
      }

      if (cfg.contactEndpoint) {
        try {
          const res = await fetch(cfg.contactEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, topic, message })
          });
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          statusEl.className = "callout callout--emerald";
          statusEl.hidden = false;
          statusEl.textContent = trDyn("Thank you. Your message has been submitted to the BuildMath.site team.");
        } catch {
          statusEl.className = "callout callout--amber";
          statusEl.hidden = false;
          statusEl.textContent =
            trDyn("We could not reach the configured form endpoint. Please email") +
            " " +
            (cfg.contactEmail || "hello@buildmath.site") +
            " " +
            trDyn("directly.");
        }
        return;
      }

      const contactAddr = cfg.contactEmail && typeof cfg.contactEmail === "string" ? cfg.contactEmail.trim() : "hello@buildmath.site";
      const subject = encodeURIComponent(`[BuildMath.site] ${topic} from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
      const mailto = `mailto:${encodeURIComponent(contactAddr)}?subject=${subject}&body=${body}`;
      statusEl.className = "callout callout--emerald";
      statusEl.hidden = false;
      statusEl.textContent = "";

      const pMsg = document.createElement("p");
      pMsg.style.marginBottom = "0";
      pMsg.append(trDyn("Your message is ready to send via your email client.") + " ");
      const aDraft = document.createElement("a");
      aDraft.href = mailto;
      aDraft.textContent = trDyn("Click here to open your email draft");
      pMsg.append(aDraft, " " + trDyn("or write directly to") + " ");
      const strongEmail = document.createElement("strong");
      strongEmail.textContent = contactAddr;
      pMsg.append(strongEmail, ".");
      statusEl.appendChild(pMsg);
    });
  }

  function initHeroQuickTakeoff() {
    const widget = document.getElementById("bm-hero-estimator");
    if (!widget) return;

    const lenEl = document.getElementById("bm-hero-len");
    const widEl = document.getElementById("bm-hero-wid");
    const unitBtns = Array.from(widget.querySelectorAll("[data-hero-unit]"));
    const primaryEl = document.getElementById("bm-hero-area-primary");
    const altEl = document.getElementById("bm-hero-area-alt");
    const svgBox = document.getElementById("bm-hero-svg");
    const launchTile = document.getElementById("bm-launch-tile");
    const launchFloor = document.getElementById("bm-launch-flooring");
    const launchConcrete = document.getElementById("bm-launch-concrete");
    const launchPaint = document.getElementById("bm-launch-paint");

    const UNIT_STORAGE_KEY = "bm_unit_v1";
    let heroUnit = "imperial";
    try {
      const savedUnit = window.localStorage.getItem(UNIT_STORAGE_KEY);
      if (savedUnit === "metric" || savedUnit === "imperial") heroUnit = savedUnit;
    } catch {}
    if (heroUnit === "metric") {
      if (lenEl) lenEl.value = "4.2";
      if (widEl) widEl.value = "3.6";
      unitBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-hero-unit") === "metric" ? "true" : "false"));
    }
    const presetBtns = Array.from(widget.querySelectorAll(".hero-preset-btn"));

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const useMetric = heroUnit === "metric";
        const lVal = useMetric ? btn.getAttribute("data-hero-preset-ml") : btn.getAttribute("data-hero-preset-l");
        const wVal = useMetric ? btn.getAttribute("data-hero-preset-mw") : btn.getAttribute("data-hero-preset-w");
        if (lenEl && lVal) lenEl.value = lVal;
        if (widEl && wVal) widEl.value = wVal;
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        updateQuickTakeoff();
      });
    });

    function updateQuickTakeoff() {
      const l = Math.max(0.5, Number(lenEl?.value) || 0);
      const w = Math.max(0.5, Number(widEl?.value) || 0);
      const area = l * w;
      const u = heroUnit === "metric" ? "m" : "ft";

      if (heroUnit === "metric") {
        const sqFt = area * 10.76391;
        if (primaryEl) primaryEl.textContent = `${area.toFixed(1)} m\u00B2`;
        if (altEl) altEl.textContent = `${sqFt.toFixed(1)} sq ft`;
      } else {
        const sqM = area * 0.092903;
        if (primaryEl) primaryEl.textContent = `${area.toFixed(1)} sq ft`;
        if (altEl) altEl.textContent = `${sqM.toFixed(1)} m\u00B2`;
      }

      const sqFtTotal = heroUnit === "metric" ? area * 10.76391 : area;
      const pillsEl = document.getElementById("bm-hero-est-pills");
      if (pillsEl) {
        const floorBoxes = Math.ceil((sqFtTotal * 1.1) / 20);
        const concrete80 = Math.ceil(((sqFtTotal * (4 / 12)) * 1.05) / 0.6);
        const tile12x12 = Math.ceil((sqFtTotal * 1.1) / 15);
        const lang = window.BuildMathI18n ? window.BuildMathI18n.getLang() : "en";
        const labels =
          lang === "fr"
            ? [`Parquet (~20 pi²/boîte) : ~${floorBoxes} boîtes`, `Carrelage (~15 pi²/boîte) : ~${tile12x12} boîtes`, `Dalle 4" : ~${concrete80} sacs (80 lb)`]
            : lang === "es"
              ? [`Piso (~20 pies²/caja): ~${floorBoxes} cajas`, `Cerámica (~15 pies²/caja): ~${tile12x12} cajas`, `Losa 4": ~${concrete80} bolsas (80 lb)`]
              : lang === "ar"
                ? [`أرضيات (~20 قدم²/صندوق): ~${floorBoxes} صندوق`, `بلاط (~15 قدم²/صندوق): ~${tile12x12} صندوق`, `بلاطة خرسانة 4 بوصة: ~${concrete80} كيس (80 رطل)`]
                : [`Flooring (~20 ft²/box): ~${floorBoxes} boxes`, `Tile (~15 ft²/box): ~${tile12x12} boxes`, `4″ Concrete Slab: ~${concrete80} (80 lb bags)`];
        pillsEl.innerHTML = labels.map((txt) => `<span class="hero-est-pill">${txt}</span>`).join("");
      }

      if (svgBox) {
        const ratio = Math.max(0.45, Math.min(2.6, l / w));
        let boxW = 196;
        let boxH = Math.round(boxW / ratio);
        if (boxH > 84) {
          boxH = 84;
          boxW = Math.round(boxH * ratio);
        }
        const x0 = Math.round((320 - boxW) / 2);
        const y0 = 24 + Math.round((84 - boxH) / 2);
        svgBox.innerHTML = `<svg viewBox="0 0 320 128" width="320" height="128" role="img" aria-label="Live room plan preview ${l} by ${w} ${u}">
          <rect x="${x0}" y="${y0}" width="${boxW}" height="${boxH}" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6" rx="2"/>
          <text x="${x0 + boxW / 2}" y="${y0 - 8}" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${l} ${u}</text>
          <text x="${x0 - 8}" y="${y0 + boxH / 2 + 4}" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="end">${w} ${u}</text>
        </svg>`;
      }

      const lVal = encodeURIComponent(String(l));
      const wVal = encodeURIComponent(String(w));
      const uVal = encodeURIComponent(heroUnit);
      const lang = window.BuildMathI18n ? window.BuildMathI18n.getLang() : "en";
      const langQ = lang !== "en" ? `&lang=${encodeURIComponent(lang)}` : "";
      if (launchTile) launchTile.href = `calculators/tile-calculator/index.html?unit=${uVal}&area-length=${lVal}&area-width=${wVal}${langQ}`;
      if (launchFloor) launchFloor.href = `calculators/flooring-calculator/index.html?unit=${uVal}&room-length=${lVal}&room-width=${wVal}${langQ}`;
      if (launchConcrete) launchConcrete.href = `calculators/concrete-calculator/index.html?unit=${uVal}&length=${lVal}&width=${wVal}${langQ}`;
      if (launchPaint) launchPaint.href = `calculators/paint-calculator/index.html?unit=${uVal}&room-length=${lVal}&room-width=${wVal}${langQ}`;
    }

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-hero-unit");
        if (!next || next === heroUnit) return;
        const currL = Number(lenEl?.value) || 12;
        const currW = Number(widEl?.value) || 10;
        if (next === "metric") {
          if (lenEl) lenEl.value = (currL * 0.3048).toFixed(1);
          if (widEl) widEl.value = (currW * 0.3048).toFixed(1);
        } else {
          if (lenEl) lenEl.value = (currL / 0.3048).toFixed(1);
          if (widEl) widEl.value = (currW / 0.3048).toFixed(1);
        }
        heroUnit = next;
        try { window.localStorage.setItem(UNIT_STORAGE_KEY, heroUnit); } catch {}
        unitBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-hero-unit") === heroUnit ? "true" : "false"));
        updateQuickTakeoff();
      });
    });

    lenEl?.addEventListener("input", updateQuickTakeoff);
    widEl?.addEventListener("input", updateQuickTakeoff);
    window.addEventListener("bm:lang-changed", updateQuickTakeoff);
    updateQuickTakeoff();
  }

  function initReadingProgress() {
    const bar = document.getElementById("bm-read-progress");
    if (!bar) return;
    let ticking = false;

    function updateBar() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateBar);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateBar();
  }

  function updateYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initHomeJobTakeoffBanner() {
    const banner = document.getElementById("bm-home-takeoff-banner");
    const countEl = document.getElementById("bm-home-takeoff-count");
    const copyBtn = document.getElementById("bm-home-copy-takeoff");
    const clearBtn = document.getElementById("bm-home-clear-takeoff");
    if (!banner || !countEl) return;

    const JOB_KEY = "bm_job_takeoff_v1";

    function readItems() {
      try {
        const raw = window.localStorage.getItem(JOB_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    }

    function trDyn(text) {
      return window.BuildMathI18n ? window.BuildMathI18n.translateDynamic(text) : text;
    }

    function renderBanner() {
      const items = readItems();
      if (items.length === 0) {
        banner.hidden = true;
        return;
      }
      const lang = window.BuildMathI18n ? window.BuildMathI18n.getLang() : "en";
      const n = items.length;
      if (lang === "fr") {
        countEl.textContent = `${n} élément(s) enregistré(s) dans votre liste de projet`;
      } else if (lang === "es") {
        countEl.textContent = `${n} elemento(s) guardado(s) en su lista de proyecto`;
      } else if (lang === "ar") {
        countEl.textContent = `لديك ${n} عنصر محفوظ في قائمة كميات المشروع`;
      } else {
        countEl.textContent = `${n} saved ${n === 1 ? "item" : "items"} in your Job Takeoff List`;
      }
      if (copyBtn) {
        copyBtn.textContent = trDyn("Copy All Items");
      }
      if (clearBtn) {
        clearBtn.textContent = trDyn("Clear List");
      }
      banner.hidden = false;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const items = readItems();
        if (!items.length) return;
        const lines = items.map((it, idx) => {
          const tool = trDyn(it.tool);
          const summary = trDyn(it.summary || it.heroValue || "");
          const subRaw = it.inputs || it.sub;
          const sub = subRaw ? ` (${trDyn(subRaw)})` : "";
          return `${idx + 1}. ${tool}: ${summary}${sub}`;
        });
        const header = trDyn("BuildMath.site Job Takeoff List");
        const text = `${header}:\n` + lines.join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch {}
          document.body.removeChild(ta);
        }
        copyBtn.textContent = trDyn("Copied All!");
        setTimeout(() => {
          copyBtn.textContent = trDyn("Copy All Items");
        }, 1600);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        try { window.localStorage.removeItem(JOB_KEY); } catch {}
        renderBanner();
      });
    }

    window.addEventListener("bm:lang-changed", renderBanner);
    window.addEventListener("storage", (e) => {
      if (e.key === JOB_KEY) renderBanner();
    });
    renderBanner();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    highlightCurrentNav();
    initHeroSearch();
    initHeroQuickTakeoff();
    initHomeJobTakeoffBanner();
    initReadingProgress();
    initContactForm();
    updateYear();
  });
})();

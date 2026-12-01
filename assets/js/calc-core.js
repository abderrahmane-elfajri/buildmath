/**
 * BuildMath.site Shared Calculator Workbench Controller
 * Handles unit toggling, validation highlights, instant calculations, and reset controls.
 */
(function () {
  "use strict";

  function formatNumber(n, decimals = 2) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "—";
    return n.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    });
  }

  async function copyTextWithFallback(text) {
    if (!text) return false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below for restricted contexts or file://
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function bindWorkbench(options) {
    const form = document.getElementById("mn-calc-form");
    if (!form) return;

    const unitButtons = Array.from(document.querySelectorAll("[data-unit-btn]"));
    const errorBox = document.getElementById("mn-calc-error");
    const heroValEl = document.getElementById("mn-result-hero");
    const heroSubEl = document.getElementById("mn-result-sub");
    const metricsEl = document.getElementById("mn-result-metrics");
    const noteEl = document.getElementById("mn-result-note");
    const resetBtn = document.getElementById("mn-calc-reset");
    const copyBtn = document.getElementById("mn-copy-result");
    const printBtn = document.getElementById("mn-print-result");
    const shareBtn = document.getElementById("mn-share-result");
    const saveJobBtn = document.getElementById("mn-save-job");
    const unitPriceEl = document.getElementById("mn-unit-price");
    const currencyEl = document.getElementById("mn-unit-currency");
    const budgetTotalEl = document.getElementById("mn-budget-total");
    const calcSlug = form.getAttribute("data-calc-slug") || (window.location.pathname.match(/calculators\/([^/]+)/)?.[1] || "");

    const UNIT_STORAGE_KEY = "bm_unit_v1";
    function readSavedUnit() {
      try {
        const saved = window.localStorage.getItem(UNIT_STORAGE_KEY);
        return saved === "imperial" || saved === "metric" ? saved : null;
      } catch {
        return null;
      }
    }
    function writeSavedUnit(u) {
      try {
        window.localStorage.setItem(UNIT_STORAGE_KEY, u);
      } catch {
        // Ignore storage restrictions
      }
    }

    let unitSystem = readSavedUnit() || options.defaultUnit || "imperial";
    let lastSummaryText = "";
    let lastHeroQty = 0;

    function updateBudgetTotal() {
      if (!unitPriceEl || !budgetTotalEl) return;
      const currencySymbol = currencyEl ? currencyEl.value : "$";
      const rate = Number(unitPriceEl.value);
      if (Number.isFinite(rate) && rate > 0 && lastHeroQty > 0) {
        budgetTotalEl.textContent = `${currencySymbol}${formatNumber(lastHeroQty * rate, 2)}`;
      } else {
        budgetTotalEl.textContent = `${currencySymbol}0.00`;
      }
    }

    function numVal(id) {
      const el = form.querySelector(`#${id}`);
      if (!el) return NaN;
      if (el.value.trim() === "") return NaN;
      return Number(el.value);
    }

    function strVal(id) {
      const el = form.querySelector(`#${id}`);
      return el ? el.value : "";
    }

    function boolVal(id) {
      const el = form.querySelector(`#${id}`);
      return el ? Boolean(el.checked) : false;
    }

    function clearFieldErrors() {
      form.querySelectorAll(".input-group.is-invalid").forEach((g) => g.classList.remove("is-invalid"));
      form.querySelectorAll("[aria-invalid='true']").forEach((el) => {
        el.removeAttribute("aria-invalid");
        if (el.getAttribute("aria-describedby") === "mn-calc-error") {
          el.removeAttribute("aria-describedby");
        }
      });
    }

    function markInvalid(ids = []) {
      ids.forEach((id) => {
        const el = form.querySelector(`#${id}`);
        if (el) {
          el.setAttribute("aria-invalid", "true");
          if (!el.getAttribute("aria-describedby")) {
            el.setAttribute("aria-describedby", "mn-calc-error");
          }
        }
        const group = el ? el.closest(".input-group") : null;
        if (group) group.classList.add("is-invalid");
      });
    }

    function applyUnitLabels() {
      const map = options.unitLabels ? options.unitLabels[unitSystem] : null;
      if (!map) return;
      Object.entries(map).forEach(([key, label]) => {
        document.querySelectorAll(`[data-unit-label="${key}"]`).forEach((el) => {
          el.textContent = label;
        });
      });
    }

    function applyDefaults(system, forceValues = true) {
      const defs = options.defaults ? options.defaults[system] : null;
      if (!defs || !forceValues) return;
      Object.entries(defs).forEach(([id, val]) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        if (el.type === "checkbox") {
          el.checked = Boolean(val);
        } else {
          el.value = String(val);
        }
      });
    }

    function trDyn(text) {
      return window.BuildMathI18n ? window.BuildMathI18n.translateDynamic(text) : text;
    }

    function renderMetrics(items) {
      if (!metricsEl) return;
      metricsEl.innerHTML = items
        .map(
          (item) => `<div class="result-metric">
  <span class="result-metric-label">${trDyn(item.label)}</span>
  <span class="result-metric-val">${trDyn(item.value)}</span>
</div>`
        )
        .join("");
    }

    function runCalculation() {
      clearFieldErrors();
      if (options.onBeforeCompute) {
        options.onBeforeCompute({ form, unitSystem, numVal, strVal, boolVal });
      }

      const out = options.compute({ form, unitSystem, numVal, strVal, boolVal, formatNumber });
      if (!out || out.error) {
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.textContent = trDyn((out && out.error) || "Please verify your measurement inputs.");
        }
        if (out && Array.isArray(out.invalidIds)) {
          markInvalid(out.invalidIds);
        }
        if (heroValEl) heroValEl.textContent = trDyn("Check Inputs");
        if (heroSubEl) heroSubEl.textContent = trDyn("Enter valid positive measurements to update your estimate.");
        renderMetrics([]);
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = "";
      }
      if (heroValEl) heroValEl.textContent = trDyn(out.heroValue);
      if (heroSubEl) heroSubEl.textContent = trDyn(out.heroSub);
      renderMetrics(out.metrics || []);
      if (noteEl && out.note) {
        noteEl.textContent = trDyn(out.note);
      }

      const qtyMatch = String(out.heroValue || "").replace(/,/g, "").match(/[\d.]+/);
      lastHeroQty = qtyMatch ? Number(qtyMatch[0]) || 0 : 0;
      updateBudgetTotal();

      if (window.BuildMathDiagrams && calcSlug) {
        window.BuildMathDiagrams.render({
          slug: calcSlug,
          unitSystem,
          numVal,
          strVal,
          boolVal,
          out,
          formatNumber
        });
      }

      syncPresetStates();

      const title = document.querySelector("h1")?.textContent || trDyn("Estimate");
      const resLabel = trDyn("Result");
      const unitLabel = trDyn(unitSystem);
      const lines = [
        `${title} (${unitLabel})`,
        `${resLabel}: ${trDyn(out.heroValue)}`,
        trDyn(out.heroSub),
        ...(out.metrics || []).map((m) => `- ${trDyn(m.label)}: ${trDyn(m.value)}`)
      ];
      lastSummaryText = lines.join("\n");
    }

    const presetChips = Array.from(form.querySelectorAll(".preset-chip[data-set-target]"));

    function getPresetValue(chip) {
      const imp = chip.getAttribute("data-set-imperial");
      const met = chip.getAttribute("data-set-metric");
      if (unitSystem === "metric" && met !== null) return met;
      if (unitSystem === "imperial" && imp !== null) return imp;
      return chip.getAttribute("data-set-val") || "";
    }

    function syncPresetStates() {
      presetChips.forEach((chip) => {
        const targetId = chip.getAttribute("data-set-target");
        const targetEl = targetId ? form.querySelector(`#${targetId}`) : null;
        const val = getPresetValue(chip);
        const pressed = targetEl && String(targetEl.value).trim() === String(val).trim();
        chip.setAttribute("aria-pressed", pressed ? "true" : "false");
      });
    }

    presetChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const targetId = chip.getAttribute("data-set-target");
        const targetEl = targetId ? form.querySelector(`#${targetId}`) : null;
        if (!targetEl) return;
        targetEl.value = getPresetValue(chip);
        runCalculation();
      });
    });

    if (unitPriceEl && budgetTotalEl) {
      unitPriceEl.addEventListener("input", updateBudgetTotal);
    }
    if (currencyEl && budgetTotalEl) {
      currencyEl.addEventListener("change", updateBudgetTotal);
    }

    function setUnitButtonsState() {
      unitButtons.forEach((b) => {
        b.setAttribute("aria-pressed", b.getAttribute("data-unit-btn") === unitSystem ? "true" : "false");
      });
    }

    unitButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.getAttribute("data-unit-btn");
        if (!nextUnit || nextUnit === unitSystem) return;
        unitSystem = nextUnit;
        writeSavedUnit(unitSystem);
        setUnitButtonsState();
        applyUnitLabels();
        if (options.onUnitChange) {
          options.onUnitChange({ form, unitSystem, applyDefaults });
        } else {
          applyDefaults(unitSystem, true);
        }
        runCalculation();
      });
    });

    form.addEventListener("input", runCalculation);
    form.addEventListener("change", runCalculation);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runCalculation();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (options.onReset) {
          options.onReset({ form, unitSystem, applyDefaults });
        } else {
          applyDefaults(unitSystem, true);
        }
        runCalculation();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!lastSummaryText) return;
        const ok = await copyTextWithFallback(lastSummaryText);
        copyBtn.textContent = trDyn(ok ? "Copied!" : "Select & Copy");
        setTimeout(() => {
          copyBtn.textContent = trDyn("Copy Summary");
        }, 1800);
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const url = new URL(window.location.href);
        url.search = "";
        url.searchParams.set("unit", unitSystem);
        const lang = window.BuildMathI18n ? window.BuildMathI18n.getLang() : "en";
        if (lang && lang !== "en") {
          url.searchParams.set("lang", lang);
        }
        form.querySelectorAll("input[id], select[id]").forEach((el) => {
          if (el.type === "checkbox") {
            url.searchParams.set(el.id, el.checked ? "1" : "0");
          } else if (el.value !== "") {
            url.searchParams.set(el.id, el.value);
          }
        });
        const ok = await copyTextWithFallback(url.toString());
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", url.pathname + url.search);
        }
        shareBtn.textContent = trDyn(ok ? "Link Copied!" : "URL Updated");
        setTimeout(() => {
          shareBtn.textContent = trDyn("Share Link");
        }, 1800);
      });
    }

    function initFtInHelper() {
      const ftEl = document.getElementById("mn-ftin-ft");
      const inEl = document.getElementById("mn-ftin-in");
      const outEl = document.getElementById("mn-ftin-out");
      const copyFtBtn = document.getElementById("mn-ftin-copy");
      if (!ftEl || !inEl || !outEl) return;

      let latestDecimal = "12.5";
      function updateFtIn() {
        const ft = Number(ftEl.value) || 0;
        const inches = Number(inEl.value) || 0;
        const decimal = Math.max(0, ft + inches / 12);
        const rounded = Number(decimal.toFixed(4));
        latestDecimal = String(rounded);
        outEl.textContent = `${latestDecimal} ft`;
      }
      ftEl.addEventListener("input", updateFtIn);
      inEl.addEventListener("input", updateFtIn);
      if (copyFtBtn) {
        copyFtBtn.addEventListener("click", async () => {
          const ok = await copyTextWithFallback(latestDecimal);
          copyFtBtn.textContent = ok ? trDyn("Copied!") : latestDecimal;
          setTimeout(() => {
            copyFtBtn.textContent = trDyn("Copy ft");
          }, 1500);
        });
      }
      updateFtIn();
    }

    function applyQueryParams() {
      if (!window.location.search) return;
      const params = new URLSearchParams(window.location.search);
      const qUnit = params.get("unit");
      if (qUnit === "imperial" || qUnit === "metric") {
        unitSystem = qUnit;
        setUnitButtonsState();
        applyUnitLabels();
        applyDefaults(unitSystem, true);
      }
      params.forEach((val, key) => {
        if (key === "unit" || !/^[a-zA-Z0-9_-]+$/.test(key)) return;
        const el = form.querySelector(`#${key}`);
        if (!el) return;
        if (el.type === "checkbox") {
          el.checked = val === "1" || val === "true";
        } else {
          el.value = val;
        }
      });
    }

    function initJobTakeoffList() {
      const listEl = document.getElementById("mn-job-list");
      const countEl = document.getElementById("mn-job-count");
      const copyAllBtn = document.getElementById("mn-job-copy-all");
      const exportCsvBtn = document.getElementById("mn-job-export-csv");
      const clearBtn = document.getElementById("mn-job-clear");
      if (!listEl || !countEl) return;

      const STORAGE_KEY = "bm_job_takeoff_v1";

      function readItems() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }

      function writeItems(items) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 12)));
        } catch {
          // Ignore storage restrictions
        }
      }

      function escHtml(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }

      function renderList() {
        const items = readItems();
        countEl.textContent = String(items.length);
        if (items.length === 0) {
          const emptyMsg = trDyn("No pinned items yet. Click \"+ Save to Job\" on any calculator to build a multi-room list.");
          listEl.innerHTML = `<li class="small" style="color:#94a3b8;">${escHtml(emptyMsg)}</li>`;
          return;
        }
        listEl.innerHTML = items
          .map(
            (item, idx) => `<li class="job-takeoff-item">
          <div>
            <strong>${escHtml(trDyn(item.tool))}: ${escHtml(trDyn(item.heroValue || item.summary || ""))}</strong>
            <span style="color:#cbd5e1;">${escHtml(trDyn(item.sub || item.inputs || ""))}</span>
          </div>
          <button type="button" class="job-takeoff-remove" data-remove-idx="${idx}" aria-label="${escHtml(trDyn("Remove saved item"))}">&times;</button>
        </li>`
          )
          .join("");
      }

      listEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-remove-idx]");
        if (!btn) return;
        const idx = Number(btn.getAttribute("data-remove-idx"));
        const items = readItems();
        items.splice(idx, 1);
        writeItems(items);
        renderList();
      });

      if (saveJobBtn) {
        saveJobBtn.addEventListener("click", () => {
          const heroText = heroValEl ? heroValEl.textContent.trim() : "";
          const subText = heroSubEl ? heroSubEl.textContent.trim() : "";
          const toolName = (document.querySelector("h1")?.textContent || "Calculator").replace(/\s+Calculator$/i, "");
          if (!heroText || heroText === "Check Inputs" || heroText === "—") return;
          const items = readItems();
          items.unshift({
            tool: toolName,
            heroValue: heroText,
            sub: subText,
            summary: heroText,
            inputs: subText
          });
          writeItems(items);
          renderList();
          saveJobBtn.textContent = trDyn("Saved!");
          setTimeout(() => {
            saveJobBtn.textContent = trDyn("+ Save to Job");
          }, 1500);
        });
      }

      if (copyAllBtn) {
        copyAllBtn.addEventListener("click", async () => {
          const items = readItems();
          if (items.length === 0) return;
          const text = items
            .map((it, i) => `${i + 1}. ${trDyn(it.tool)}: ${trDyn(it.heroValue || it.summary || "")} (${trDyn(it.sub || it.inputs || "")})`)
            .join("\n");
          const heading = trDyn("BuildMath.site Job Takeoff List");
          const ok = await copyTextWithFallback(`${heading}:\n${text}`);
          copyAllBtn.textContent = trDyn(ok ? "Copied All!" : "Copy Failed");
          setTimeout(() => {
            copyAllBtn.textContent = trDyn("Copy All Items");
          }, 1600);
        });
      }

      if (exportCsvBtn) {
        exportCsvBtn.addEventListener("click", () => {
          const items = readItems();
          if (items.length === 0) return;
          const csvCell = (val) => `"${String(val || "").replace(/"/g, '""')}"`;
          const rows = [
            ["#", "Tool", "Estimate", "Details"].map(csvCell).join(","),
            ...items.map((it, i) =>
              [i + 1, trDyn(it.tool), trDyn(it.heroValue || it.summary || ""), trDyn(it.sub || it.inputs || "")]
                .map(csvCell)
                .join(",")
            )
          ];
          const blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "buildmath-job-takeoff.csv";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          exportCsvBtn.textContent = trDyn("Exported!");
          setTimeout(() => {
            exportCsvBtn.textContent = trDyn("Export CSV");
          }, 1600);
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          writeItems([]);
          renderList();
        });
      }

      window.addEventListener("bm:lang-changed", renderList);

      renderList();
    }

    setUnitButtonsState();
    applyUnitLabels();
    applyDefaults(unitSystem, true);
    applyQueryParams();
    initFtInHelper();
    initJobTakeoffList();
    window.addEventListener("bm:lang-changed", runCalculation);
    if (options.onInit) {
      options.onInit({ form, unitSystem, runCalculation });
    }
    runCalculation();
  }

  window.BuildMathCalc = {
    bindWorkbench,
    formatNumber
  };
})();

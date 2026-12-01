/**
 * BuildMath.site Live Technical Blueprint SVG Renderer
 * Renders dynamically dimensioned SVG schematics inside #mn-calc-schematic for every calculator.
 */
(function () {
  "use strict";

  function esc(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function tr(text) {
    return typeof window !== "undefined" && window.BuildMathI18n && window.BuildMathI18n.translateDynamic
      ? window.BuildMathI18n.translateDynamic(text)
      : text;
  }

  function unitShort(unitSystem) {
    return unitSystem === "metric" ? "m" : "ft";
  }

  function depthShort(unitSystem) {
    return unitSystem === "metric" ? "cm" : "in";
  }

  function drawPlanGrid({ len, wid, unit, mode, wastePct }) {
    const safeL = Math.max(0.1, Number(len) || 12);
    const safeW = Math.max(0.1, Number(wid) || 10);
    const ratio = safeL / safeW;
    let boxW = 210;
    let boxH = Math.round(boxW / Math.max(0.45, Math.min(2.6, ratio)));
    if (boxH > 92) {
      boxH = 92;
      boxW = Math.round(boxH * Math.max(0.45, Math.min(2.6, ratio)));
    }
    const x0 = Math.round((360 - boxW) / 2);
    const y0 = 28 + Math.round((92 - boxH) / 2);

    let patternLines = "";
    if (mode === "tile") {
      for (let gx = x0 + 26; gx < x0 + boxW; gx += 26) {
        patternLines += `<line x1="${gx}" y1="${y0}" x2="${gx}" y2="${y0 + boxH}" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`;
      }
      for (let gy = y0 + 22; gy < y0 + boxH; gy += 22) {
        patternLines += `<line x1="${x0}" y1="${gy}" x2="${x0 + boxW}" y2="${gy}" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`;
      }
    } else if (mode === "flooring") {
      for (let gy = y0 + 16; gy < y0 + boxH; gy += 16) {
        patternLines += `<line x1="${x0}" y1="${gy}" x2="${x0 + boxW}" y2="${gy}" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>`;
      }
    }

    const wasteStrip = wastePct > 0
      ? `<rect x="${x0 + boxW - 14}" y="${y0}" width="14" height="${boxH}" fill="rgba(245,158,11,0.2)" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3 2"/>`
      : "";

    return `<svg viewBox="0 0 360 148" width="360" height="148" role="img" aria-label="Scaled blueprint showing ${esc(safeL)} by ${esc(safeW)} ${unit}">
      <rect x="${x0}" y="${y0}" width="${boxW}" height="${boxH}" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6" rx="2"/>
      ${patternLines}
      ${wasteStrip}
      <line x1="${x0}" y1="${y0 - 10}" x2="${x0 + boxW}" y2="${y0 - 10}" stroke="#94a3b8" stroke-width="1"/>
      <line x1="${x0}" y1="${y0 - 14}" x2="${x0}" y2="${y0 - 6}" stroke="#94a3b8" stroke-width="1"/>
      <line x1="${x0 + boxW}" y1="${y0 - 14}" x2="${x0 + boxW}" y2="${y0 - 6}" stroke="#94a3b8" stroke-width="1"/>
      <text x="${x0 + boxW / 2}" y="${y0 - 14}" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${esc(safeL)} ${unit}</text>
      <text x="${x0 - 10}" y="${y0 + boxH / 2 + 4}" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="end">${esc(safeW)} ${unit}</text>
      ${wastePct > 0 ? `<text x="348" y="138" fill="#fbbf24" font-size="10" text-anchor="end">${esc(tr(`+${wastePct}% cut buffer`))}</text>` : ""}
    </svg>`;
  }

  function drawSlabOrCylinder({ shape, len, wid, diam, depth, depthUnit, dimUnit, qty, labelMode }) {
    if (shape === "cylinder") {
      return `<svg viewBox="0 0 360 148" width="360" height="148" role="img" aria-label="Cylinder footing diagram">
        <ellipse cx="180" cy="40" rx="58" ry="16" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
        <path d="M122 40v68c0 9 26 16 58 16s58-7 58-16V40" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.6"/>
        <ellipse cx="180" cy="108" rx="58" ry="16" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="122" y1="40" x2="238" y2="40" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3 2"/>
        <text x="180" y="20" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${esc(tr(`Diameter: ${diam} ${depthUnit}`))}</text>
        <text x="252" y="78" fill="#fbbf24" font-size="11" font-weight="700">${esc(tr(`Height: ${depth} ${dimUnit}`))}</text>
        ${qty > 1 ? `<text x="348" y="138" fill="#cbd5e1" font-size="10" text-anchor="end">${esc(tr(`× ${qty} columns`))}</text>` : ""}
      </svg>`;
    }
    return `<svg viewBox="0 0 360 148" width="360" height="148" role="img" aria-label="3D ${esc(labelMode)} volume cross-section">
      <polygon points="90,52 225,52 270,32 135,32" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
      <polygon points="90,52 225,52 225,98 90,98" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.5"/>
      <polygon points="225,52 270,32 270,78 225,98" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="157" y="118" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${esc(len)} ${dimUnit}</text>
      <text x="262" y="54" fill="#cbd5e1" font-size="11" font-weight="600">${esc(wid)} ${dimUnit}</text>
      <text x="78" y="80" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="end">${esc(depth)} ${depthUnit}</text>
      ${qty > 1 ? `<text x="348" y="138" fill="#cbd5e1" font-size="10" text-anchor="end">${esc(tr(`× ${qty} sections`))}</text>` : ""}
    </svg>`;
  }

  function drawWallElevation({ width, height, unit, doors, windows, gables, strips, studs }) {
    let extras = "";
    if (gables > 0) {
      extras += `<polygon points="85,48 180,14 275,48" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" stroke-width="1.4"/>`;
    }
    if (strips) {
      for (let sx = 110; sx < 270; sx += 24) {
        extras += `<line x1="${sx}" y1="48" x2="${sx}" y2="122" stroke="rgba(148,163,184,0.35)" stroke-width="1" stroke-dasharray="3 2"/>`;
      }
    }
    if (studs) {
      const gap = studs === 24 || studs === 600 ? 28 : 20;
      for (let sx = 85 + gap; sx < 275; sx += gap) {
        extras += `<line x1="${sx}" y1="48" x2="${sx}" y2="122" stroke="#fbbf24" stroke-width="1.4" stroke-opacity="0.7"/>`;
      }
    }
    if (doors > 0) {
      extras += `<rect x="108" y="76" width="24" height="46" fill="rgba(15,23,42,0.55)" stroke="#94a3b8" stroke-width="1.2"/>`;
    }
    if (windows > 0) {
      extras += `<rect x="195" y="64" width="38" height="28" fill="rgba(15,23,42,0.55)" stroke="#94a3b8" stroke-width="1.2"/>`;
    }
    return `<svg viewBox="0 0 360 148" width="360" height="148" role="img" aria-label="Wall elevation schematic">
      <rect x="85" y="48" width="190" height="74" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6"/>
      ${extras}
      <text x="180" y="139" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${esc(tr(`${width} ${unit} span`))}</text>
      <text x="74" y="90" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="end">${esc(height)} ${unit}</text>
      ${gables > 0 ? `<text x="348" y="24" fill="#fbbf24" font-size="10" text-anchor="end">${esc(tr(`${gables} gable(s)`))}</text>` : ""}
    </svg>`;
  }

  function render(ctx) {
    const container = document.getElementById("mn-calc-schematic");
    if (!container) return;

    const { slug, unitSystem, numVal, strVal } = ctx;
    const u = unitShort(unitSystem);
    const dU = depthShort(unitSystem);

    let svgHtml = "";
    if (slug === "tile-calculator") {
      svgHtml = drawPlanGrid({
        len: numVal("area-length") || 10,
        wid: numVal("area-width") || 8,
        unit: u,
        mode: "tile",
        wastePct: numVal("waste-pct") || 0
      });
    } else if (slug === "flooring-calculator") {
      svgHtml = drawPlanGrid({
        len: numVal("room-length") || 14,
        wid: numVal("room-width") || 12,
        unit: u,
        mode: "flooring",
        wastePct: numVal("waste-pct") || 0
      });
    } else if (slug === "room-area-calculator") {
      const zLen = document.querySelector("[data-zone-len]")?.value || 12;
      const zWid = document.querySelector("[data-zone-wid]")?.value || 10;
      svgHtml = drawPlanGrid({ len: zLen, wid: zWid, unit: u, mode: "room", wastePct: 0 });
    } else if (slug === "concrete-calculator" || slug === "cubic-yard-calculator") {
      const shape = strVal("shape") || "slab";
      const depthVal = slug === "concrete-calculator" ? numVal("thickness") : numVal("depth");
      const colH = slug === "concrete-calculator" ? numVal("height") : numVal("depth");
      svgHtml = drawSlabOrCylinder({
        shape: shape === "cylinder" ? "cylinder" : "slab",
        len: numVal("length") || 10,
        wid: numVal("width") || 8,
        diam: numVal("diameter") || 12,
        depth: shape === "cylinder" ? (colH || 4) : (depthVal || 4),
        depthUnit: slug === "cubic-yard-calculator" && strVal("depth-unit") ? strVal("depth-unit") : dU,
        dimUnit: u,
        qty: numVal("quantity") || 1,
        labelMode: "concrete slab"
      });
    } else if (slug === "gravel-calculator" || slug === "mulch-calculator") {
      svgHtml = drawSlabOrCylinder({
        shape: "slab",
        len: numVal("length") || 20,
        wid: numVal("width") || 10,
        depth: numVal("depth") || 3,
        depthUnit: dU,
        dimUnit: u,
        qty: 1,
        labelMode: slug.replace("-calculator", "")
      });
    } else if (slug === "paint-calculator") {
      const perim = ((numVal("room-length") || 12) + (numVal("room-width") || 12)) * 2;
      svgHtml = drawWallElevation({
        width: Number(perim.toFixed(1)),
        height: numVal("wall-height") || 9,
        unit: u,
        doors: numVal("doors") || 0,
        windows: numVal("windows") || 0
      });
    } else if (slug === "wallpaper-calculator") {
      svgHtml = drawWallElevation({
        width: numVal("wall-width") || 12,
        height: numVal("wall-height") || 9,
        unit: u,
        strips: true
      });
    } else if (slug === "siding-calculator") {
      svgHtml = drawWallElevation({
        width: numVal("wall-width") || 60,
        height: numVal("wall-height") || 9,
        unit: u,
        doors: numVal("doors") || 0,
        windows: numVal("windows") || 0,
        gables: numVal("gable-count") || 0
      });
    } else if (slug === "insulation-calculator") {
      svgHtml = drawWallElevation({
        width: numVal("area-length") || 40,
        height: numVal("area-width") || 24,
        unit: u,
        studs: numVal("stud-spacing") || 16
      });
    } else if (slug === "square-feet-to-square-meters") {
      const val = Math.max(0, numVal("area-value") || 100);
      const fromUnit = unitSystem === "metric" ? "m²" : "sq ft";
      const toVal = unitSystem === "metric" ? (val * 10.7639).toFixed(2) : (val * 0.092903).toFixed(2);
      const toUnit = unitSystem === "metric" ? "sq ft" : "m²";
      svgHtml = `<svg viewBox="0 0 360 148" width="360" height="148" role="img" aria-label="Area conversion diagram">
        <rect x="40" y="34" width="84" height="84" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.6" rx="4"/>
        <text x="82" y="72" fill="#f8fafc" font-size="13" font-weight="800" text-anchor="middle">${esc(val)}</text>
        <text x="82" y="90" fill="#94a3b8" font-size="11" text-anchor="middle">${fromUnit}</text>
        <path d="M148 76h58m-8-7l8 7-8 7" stroke="#fbbf24" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="228" y="34" width="92" height="84" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" stroke-width="1.6" rx="4"/>
        <text x="274" y="72" fill="#fbbf24" font-size="13" font-weight="800" text-anchor="middle">${esc(toVal)}</text>
        <text x="274" y="90" fill="#cbd5e1" font-size="11" text-anchor="middle">${toUnit}</text>
      </svg>`;
    }

    container.innerHTML = svgHtml;
  }

  window.BuildMathDiagrams = { render };
})();

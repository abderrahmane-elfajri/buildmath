(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", area: "sq ft" },
        metric: { len: "m", area: "m²" }
      },
      defaults: {
        imperial: {
          "area-length": 40,
          "area-width": 24,
          "stud-spacing": "16in",
          "deduct-pct": 0,
          "waste-pct": 5,
          "pack-coverage": 40
        },
        metric: {
          "area-length": 12,
          "area-width": 7.5,
          "stud-spacing": "16in",
          "deduct-pct": 0,
          "waste-pct": 5,
          "pack-coverage": 3.72
        }
      },
      compute({ unitSystem, numVal, strVal, formatNumber }) {
        const res = F.calcInsulation({
          unitSystem,
          areaLength: numVal("area-length"),
          areaWidth: numVal("area-width"),
          studSpacing: strVal("stud-spacing"),
          deductPct: numVal("deduct-pct"),
          wastePct: numVal("waste-pct"),
          packCoverage: numVal("pack-coverage")
        });
        if (res.error) return res;
        return {
          heroValue: `${res.packsNeeded} packs / rolls`,
          heroSub: `Covers ${formatNumber(res.totalSqFt, 1)} sq ft (${formatNumber(res.totalSqM, 2)} m²) with waste allowance`,
          metrics: [
            { label: "Net Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Total With Margin", value: `${formatNumber(res.totalSqFt, 1)} sq ft / ${formatNumber(res.totalSqM, 2)} m²` },
            { label: "Packs / Rolls Needed", value: `${res.packsNeeded} units` },
            { label: "Est. Framing Bays", value: `~${res.estimatedBays} bays` }
          ]
        };
      }
    });
  });
})();

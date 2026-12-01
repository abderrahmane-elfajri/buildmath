(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", area: "sq ft", spread: "sq ft/gal" },
        metric: { len: "m", area: "m²", spread: "m²/L" }
      },
      defaults: {
        imperial: {
          "room-length": 14,
          "room-width": 12,
          "wall-height": 8,
          "include-ceiling": false,
          coats: 2,
          doors: 1,
          windows: 2,
          "custom-deduct": 0,
          "coverage-rate": 350
        },
        metric: {
          "room-length": 4.2,
          "room-width": 3.6,
          "wall-height": 2.4,
          "include-ceiling": false,
          coats: 2,
          doors: 1,
          windows: 2,
          "custom-deduct": 0,
          "coverage-rate": 8.6
        }
      },
      compute({ unitSystem, numVal, boolVal, formatNumber }) {
        const res = F.calcPaint({
          unitSystem,
          roomLength: numVal("room-length"),
          roomWidth: numVal("room-width"),
          wallHeight: numVal("wall-height"),
          includeCeiling: boolVal("include-ceiling"),
          coats: numVal("coats"),
          doors: numVal("doors"),
          windows: numVal("windows"),
          customDeduction: numVal("custom-deduct"),
          coverageRate: numVal("coverage-rate")
        });
        if (res.error) return res;
        const primary =
          unitSystem === "metric"
            ? `${formatNumber(res.litersExact, 1)} L (buy ${res.litersBuy} L)`
            : `${formatNumber(res.gallonsExact, 2)} gal (buy ${res.gallonsBuy} gal)`;
        return {
          heroValue: primary,
          heroSub: `Equivalent to ${formatNumber(res.gallonsExact, 2)} US gal / ${formatNumber(res.litersExact, 1)} L across all coats`,
          metrics: [
            { label: "Gross Surface Area", value: `${formatNumber(res.grossSqFt, 1)} sq ft / ${formatNumber(res.grossSqM, 2)} m²` },
            { label: "Opening Deductions", value: `${formatNumber(res.deductSqFt, 1)} sq ft / ${formatNumber(res.deductSqM, 2)} m²` },
            { label: "Net Paintable Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Total Area (All Coats)", value: `${formatNumber(res.totalCoatSqFt, 1)} sq ft / ${formatNumber(res.totalCoatSqM, 2)} m²` }
          ]
        };
      }
    });
  });
})();

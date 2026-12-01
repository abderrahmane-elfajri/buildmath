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
          "wall-width": 40,
          "wall-height": 9,
          "gable-count": 2,
          "gable-width": 24,
          "gable-height": 6,
          doors: 1,
          windows: 4,
          "waste-pct": 10,
          "box-coverage": 100
        },
        metric: {
          "wall-width": 12,
          "wall-height": 2.7,
          "gable-count": 2,
          "gable-width": 7.3,
          "gable-height": 1.8,
          doors: 1,
          windows: 4,
          "waste-pct": 10,
          "box-coverage": 9.29
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcSiding({
          unitSystem,
          wallWidth: numVal("wall-width"),
          wallHeight: numVal("wall-height"),
          gableCount: numVal("gable-count"),
          gableWidth: numVal("gable-width"),
          gableHeight: numVal("gable-height"),
          doors: numVal("doors"),
          windows: numVal("windows"),
          wastePct: numVal("waste-pct"),
          boxCoverage: numVal("box-coverage")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.sidingSquares, 2)} squares (${res.boxesNeeded} boxes)`,
          heroSub: `Total ${formatNumber(res.totalSqFt, 1)} sq ft (${formatNumber(res.totalSqM, 2)} m²) including waste margin`,
          metrics: [
            { label: "Gross Wall + Gables", value: `${formatNumber(res.grossSqFt, 1)} sq ft` },
            { label: "Opening Deductions", value: `${formatNumber(res.deductSqFt, 1)} sq ft` },
            { label: "Net Siding Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Total With Waste", value: `${formatNumber(res.totalSqFt, 1)} sq ft / ${formatNumber(res.totalSqM, 2)} m²` }
          ]
        };
      }
    });
  });
})();

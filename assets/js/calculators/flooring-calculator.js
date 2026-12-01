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
          "room-length": 16,
          "room-width": 12,
          "waste-pct": 10,
          "box-coverage": 20
        },
        metric: {
          "room-length": 5,
          "room-width": 3.6,
          "waste-pct": 10,
          "box-coverage": 1.86
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcFlooring({
          unitSystem,
          roomLength: numVal("room-length"),
          roomWidth: numVal("room-width"),
          wastePct: numVal("waste-pct"),
          boxCoverage: numVal("box-coverage")
        });
        if (res.error) return res;
        return {
          heroValue: `${res.boxesNeeded} cartons / boxes`,
          heroSub: `Need ${formatNumber(res.totalSqFt, 1)} sq ft (${formatNumber(res.totalSqM, 2)} m²) including waste allowance`,
          metrics: [
            { label: "Net Floor Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Area With Waste", value: `${formatNumber(res.totalSqFt, 1)} sq ft / ${formatNumber(res.totalSqM, 2)} m²` },
            { label: "Cartons to Order", value: `${res.boxesNeeded} boxes` },
            { label: "Purchased Coverage", value: `${formatNumber(res.purchasedSqFt, 1)} sq ft / ${formatNumber(res.purchasedSqM, 2)} m²` }
          ]
        };
      }
    });
  });
})();

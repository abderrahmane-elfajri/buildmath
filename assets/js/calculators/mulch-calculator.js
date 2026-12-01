(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", depth: "in" },
        metric: { len: "m", depth: "cm" }
      },
      defaults: {
        imperial: {
          length: 20,
          width: 6,
          depth: 3,
          "bag-liters": 56.633693
        },
        metric: {
          length: 6,
          width: 2,
          depth: 7.5,
          "bag-liters": 50
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcMulch({
          unitSystem,
          length: numVal("length"),
          width: numVal("width"),
          depth: numVal("depth"),
          bagLiters: numVal("bag-liters")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.cuYd, 2)} yd³ (${res.bagsNeeded} bags)`,
          heroSub: `Covers ${formatNumber(res.areaSqFt, 1)} sq ft (${formatNumber(res.areaSqM, 2)} m²) at chosen depth`,
          metrics: [
            { label: "Bulk Volume (yd³ / ft³)", value: `${formatNumber(res.cuYd, 2)} yd³ / ${formatNumber(res.cuFt, 1)} ft³` },
            { label: "Metric Volume", value: `${formatNumber(res.cuM, 2)} m³ (${formatNumber(res.liters, 0)} L)` },
            { label: "Bags Required", value: `${res.bagsNeeded} bags` },
            { label: "Garden Bed Area", value: `${formatNumber(res.areaSqFt, 1)} sq ft / ${formatNumber(res.areaSqM, 2)} m²` }
          ]
        };
      }
    });
  });
})();

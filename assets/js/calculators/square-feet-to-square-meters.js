(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { conv: "sq ft" },
        metric: { conv: "m²" }
      },
      defaults: {
        imperial: { "area-value": 250 },
        metric: { "area-value": 25 }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const direction = unitSystem === "metric" ? "sqm-to-sqft" : "sqft-to-sqm";
        const res = F.calcSqFtToSqM({
          value: numVal("area-value"),
          direction
        });
        if (res.error) return res;
        const hero =
          direction === "sqft-to-sqm"
            ? `${formatNumber(res.sqM, 2)} m²`
            : `${formatNumber(res.sqFt, 2)} sq ft`;
        const sub =
          direction === "sqft-to-sqm"
            ? `${formatNumber(res.sqFt, 2)} sq ft equals ${formatNumber(res.sqM, 4)} square meters`
            : `${formatNumber(res.sqM, 2)} m² equals ${formatNumber(res.sqFt, 4)} square feet`;
        return {
          heroValue: hero,
          heroSub: sub,
          metrics: [
            { label: "Square Feet", value: `${formatNumber(res.sqFt, 2)} sq ft` },
            { label: "Square Meters", value: `${formatNumber(res.sqM, 3)} m²` },
            { label: "Square Yards", value: `${formatNumber(res.sqYd, 2)} sq yd` },
            { label: "Square Inches / Acres", value: `${formatNumber(res.sqIn, 0)} in² (${formatNumber(res.acres, 5)} ac)` }
          ]
        };
      }
    });
  });
})();

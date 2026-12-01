(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", small: "in" },
        metric: { len: "m", small: "cm" }
      },
      defaults: {
        imperial: {
          "wall-width": 44,
          "wall-height": 8,
          "roll-width": 20.5,
          "roll-length": 33,
          "pattern-repeat": 12,
          "deduct-width": 3,
          "trim-allowance": 4
        },
        metric: {
          "wall-width": 13.4,
          "wall-height": 2.45,
          "roll-width": 52,
          "roll-length": 10.05,
          "pattern-repeat": 30,
          "deduct-width": 0.9,
          "trim-allowance": 10
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcWallpaper({
          unitSystem,
          wallWidth: numVal("wall-width"),
          wallHeight: numVal("wall-height"),
          rollWidth: numVal("roll-width"),
          rollLength: numVal("roll-length"),
          patternRepeat: numVal("pattern-repeat"),
          deductWidth: numVal("deduct-width"),
          trimAllowance: numVal("trim-allowance")
        });
        if (res.error) return res;
        return {
          heroValue: `${res.rollsNeeded} ${res.rollsNeeded === 1 ? "roll" : "rolls"}`,
          heroSub: `${res.stripsNeeded} vertical strips needed (${res.dropsPerRoll} usable drops per roll)`,
          metrics: [
            { label: "Vertical Strips Needed", value: `${res.stripsNeeded} drops` },
            { label: "Drops Per Roll", value: `${res.dropsPerRoll} drops` },
            { label: "Net Wall Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Recommended Extra", value: `Order ${res.rollsNeeded + 1} rolls for batch safety` }
          ]
        };
      }
    });
  });
})();

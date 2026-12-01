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
          length: 24,
          width: 12,
          depth: 4,
          "compaction-pct": 10,
          "stone-density": 1660
        },
        metric: {
          length: 7.5,
          width: 3.6,
          depth: 10,
          "compaction-pct": 10,
          "stone-density": 1660
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcGravel({
          unitSystem,
          length: numVal("length"),
          width: numVal("width"),
          depth: numVal("depth"),
          compactionPct: numVal("compaction-pct"),
          densityKgPerCuM: numVal("stone-density")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.totalCuYd, 2)} yd³ (${formatNumber(res.shortTons, 2)} tons)`,
          heroSub: `${formatNumber(res.totalCuM, 2)} m³ / ${formatNumber(res.tonnes, 2)} metric tonnes including compaction margin`,
          metrics: [
            { label: "Volume (Cubic Yards)", value: `${formatNumber(res.totalCuYd, 2)} yd³ (${formatNumber(res.totalCuFt, 1)} ft³)` },
            { label: "Volume (Metric)", value: `${formatNumber(res.totalCuM, 2)} m³` },
            { label: "Weight (US Tons)", value: `${formatNumber(res.shortTons, 2)} tons (${formatNumber(res.lbs, 0)} lb)` },
            { label: "Weight (Metric)", value: `${formatNumber(res.tonnes, 2)} t (${formatNumber(res.kg, 0)} kg)` }
          ]
        };
      }
    });
  });
})();

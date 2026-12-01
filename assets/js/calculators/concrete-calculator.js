(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", thick: "in", diam: "in" },
        metric: { len: "m", thick: "cm", diam: "cm" }
      },
      defaults: {
        imperial: {
          shape: "slab",
          length: 10,
          width: 10,
          thickness: 4,
          diameter: 12,
          height: 4,
          quantity: 1,
          "waste-pct": 5,
          "bag-size": "80lb"
        },
        metric: {
          shape: "slab",
          length: 3,
          width: 3,
          thickness: 10,
          diameter: 30,
          height: 1.2,
          quantity: 1,
          "waste-pct": 5,
          "bag-size": "25kg"
        }
      },
      onBeforeCompute({ form, strVal }) {
        const shape = strVal("shape");
        const slabFields = form.querySelector("[data-shape-group='slab']");
        const colFields = form.querySelector("[data-shape-group='column']");
        if (slabFields) slabFields.hidden = shape === "column";
        if (colFields) colFields.hidden = shape !== "column";
      },
      compute({ unitSystem, numVal, strVal, formatNumber }) {
        const res = F.calcConcrete({
          unitSystem,
          shape: strVal("shape"),
          length: numVal("length"),
          width: numVal("width"),
          thickness: numVal("thickness"),
          diameter: numVal("diameter"),
          height: numVal("height"),
          quantity: numVal("quantity"),
          wastePct: numVal("waste-pct"),
          bagYieldKey: strVal("bag-size")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.totalCuYd, 2)} yd³ (${res.bagsNeeded} bags)`,
          heroSub: `Equal to ${formatNumber(res.totalCuM, 2)} m³ or ${formatNumber(res.totalCuFt, 1)} cu ft including ${numVal("waste-pct")}% margin`,
          metrics: [
            { label: "Net Volume", value: `${formatNumber(res.netCuYd, 2)} yd³ / ${formatNumber(res.netCuM, 2)} m³` },
            { label: "Total With Margin", value: `${formatNumber(res.totalCuYd, 2)} yd³ / ${formatNumber(res.totalCuM, 2)} m³` },
            { label: "Pre-Mixed Bags", value: `${res.bagsNeeded} bags` },
            { label: "Delivery Guidance", value: res.recommendReadyMix ? "Consider ready-mix truck" : "Practical for bagged mixing" }
          ]
        };
      }
    });
  });
})();

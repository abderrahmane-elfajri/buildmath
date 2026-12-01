(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft" },
        metric: { len: "m" }
      },
      defaults: {
        imperial: {
          shape: "rect",
          length: 12,
          width: 10,
          diameter: 8,
          depth: 4,
          "depth-unit": "in",
          quantity: 1,
          "waste-pct": 0
        },
        metric: {
          shape: "rect",
          length: 4,
          width: 3,
          diameter: 2.5,
          depth: 10,
          "depth-unit": "cm",
          quantity: 1,
          "waste-pct": 0
        }
      },
      onBeforeCompute({ form, strVal }) {
        const shape = strVal("shape");
        const rectFields = form.querySelector("[data-shape-group='rect']");
        const cylFields = form.querySelector("[data-shape-group='cylinder']");
        if (rectFields) rectFields.hidden = shape === "cylinder";
        if (cylFields) cylFields.hidden = shape !== "cylinder";
      },
      compute({ unitSystem, numVal, strVal, formatNumber }) {
        const res = F.calcCubicYard({
          unitSystem,
          shape: strVal("shape"),
          length: numVal("length"),
          width: numVal("width"),
          diameter: numVal("diameter"),
          depth: numVal("depth"),
          depthUnit: strVal("depth-unit"),
          quantity: numVal("quantity"),
          wastePct: numVal("waste-pct")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.totalCuYd, 2)} yd³ (${formatNumber(res.totalCuM, 2)} m³)`,
          heroSub: `Equal to ${formatNumber(res.totalCuFt, 1)} cubic feet or ${formatNumber(res.liters, 0)} liters`,
          metrics: [
            { label: "Cubic Yards", value: `${formatNumber(res.totalCuYd, 2)} yd³` },
            { label: "Cubic Feet", value: `${formatNumber(res.totalCuFt, 2)} ft³` },
            { label: "Cubic Meters", value: `${formatNumber(res.totalCuM, 2)} m³` },
            { label: "Volume in Liters", value: `${formatNumber(res.liters, 0)} L` }
          ]
        };
      }
    });
  });
})();

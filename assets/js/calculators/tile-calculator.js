(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", tile: "in", grout: "in" },
        metric: { len: "m", tile: "cm", grout: "mm" }
      },
      defaults: {
        imperial: {
          "area-length": 12,
          "area-width": 10,
          "tile-length": 12,
          "tile-width": 12,
          "grout-gap": 0.125,
          "tiles-per-box": 10,
          "waste-pct": 10
        },
        metric: {
          "area-length": 4,
          "area-width": 3,
          "tile-length": 30,
          "tile-width": 30,
          "grout-gap": 3,
          "tiles-per-box": 10,
          "waste-pct": 10
        }
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const res = F.calcTile({
          unitSystem,
          areaLength: numVal("area-length"),
          areaWidth: numVal("area-width"),
          tileLength: numVal("tile-length"),
          tileWidth: numVal("tile-width"),
          groutGap: numVal("grout-gap"),
          tilesPerBox: numVal("tiles-per-box"),
          wastePct: numVal("waste-pct")
        });
        if (res.error) return res;
        return {
          heroValue: `${formatNumber(res.tilesNeeded, 0)} tiles (${res.boxesNeeded} boxes)`,
          heroSub: `Covers ${formatNumber(res.totalSqFt, 1)} sq ft (${formatNumber(res.totalSqM, 2)} m²) including waste margin`,
          metrics: [
            { label: "Net Surface Area", value: `${formatNumber(res.netSqFt, 1)} sq ft / ${formatNumber(res.netSqM, 2)} m²` },
            { label: "Area With Waste", value: `${formatNumber(res.totalSqFt, 1)} sq ft / ${formatNumber(res.totalSqM, 2)} m²` },
            { label: "Boxes Required", value: `${res.boxesNeeded} cartons` },
            { label: "Extra Tiles in Cartons", value: `${res.spareTiles} tiles` }
          ]
        };
      }
    });
  });
})();

import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const F = require("c:/Users/abdoa/OneDrive/Desktop/randem/ads web site (calculate)/assets/js/calc-formulas.js");

// 1. Tile Calculator
{
  const r = F.calcTile({
    unitSystem: "imperial",
    areaLength: 10,
    areaWidth: 10,
    tileLength: 12,
    tileWidth: 12,
    groutGap: 0,
    tilesPerBox: 10,
    wastePct: 10
  });
  assert.equal(r.netSqFt, 100);
  assert.equal(r.totalSqFt, 110);
  assert.equal(r.tilesNeeded, 110);
  assert.equal(r.boxesNeeded, 11);
  assert.equal(r.spareTiles, 0);

  const m = F.calcTile({
    unitSystem: "metric",
    areaLength: 4,
    areaWidth: 3,
    tileLength: 30,
    tileWidth: 30,
    groutGap: 0,
    tilesPerBox: 10,
    wastePct: 0
  });
  assert.equal(m.netSqM, 12);
  assert.equal(m.tilesNeeded, 134); // 12 / 0.09 = 133.33 -> 134
  assert.equal(m.boxesNeeded, 14);
}

// 2. Paint Calculator
{
  const r = F.calcPaint({
    unitSystem: "imperial",
    roomLength: 12,
    roomWidth: 10,
    wallHeight: 8,
    includeCeiling: false,
    coats: 2,
    doors: 1,
    windows: 1,
    customDeduction: 0,
    coverageRate: 350
  });
  // Perimeter = 44 ft * 8 = 352 gross - (21 + 15 = 36) = 316 net * 2 coats = 632 sq ft -> 632/350 = 1.81 gal -> buy 2
  assert.equal(r.grossSqFt, 352);
  assert.equal(r.deductSqFt, 36);
  assert.equal(r.netSqFt, 316);
  assert.equal(r.totalCoatSqFt, 632);
  assert.equal(r.gallonsBuy, 2);

  const err = F.calcPaint({
    unitSystem: "imperial",
    roomLength: 5,
    roomWidth: 5,
    wallHeight: 8,
    doors: 10,
    windows: 0,
    coverageRate: 350
  });
  assert.ok(err.error);
}

// 3. Flooring Calculator
{
  const r = F.calcFlooring({
    unitSystem: "imperial",
    roomLength: 16,
    roomWidth: 10,
    wastePct: 10,
    boxCoverage: 20
  });
  assert.equal(r.netSqFt, 160);
  assert.equal(r.totalSqFt, 176);
  assert.equal(r.boxesNeeded, 9);
}

// 4. Concrete Calculator
{
  const r = F.calcConcrete({
    unitSystem: "imperial",
    shape: "slab",
    length: 10,
    width: 10,
    thickness: 4,
    quantity: 1,
    wastePct: 0,
    bagYieldKey: "80lb"
  });
  // 10 * 10 * (4/12) = 33.333 cu ft = 1.2345 cu yd -> / 0.6 = 55.55 -> 56 bags
  assert.equal(r.netCuFt, 33.33);
  assert.equal(r.netCuYd, 1.23);
  assert.equal(r.bagsNeeded, 56);
}

// 5. Wallpaper Calculator
{
  const r = F.calcWallpaper({
    unitSystem: "imperial",
    wallWidth: 20,
    wallHeight: 8,
    rollWidth: 20,
    rollLength: 33,
    patternRepeat: 0,
    deductWidth: 0,
    trimAllowance: 0
  });
  // wallWidth 20ft = 240 in / 20 in = 12 strips; drops per roll = floor(33/8) = 4; rolls = 12/4 = 3
  assert.equal(r.stripsNeeded, 12);
  assert.equal(r.dropsPerRoll, 4);
  assert.equal(r.rollsNeeded, 3);
}

// 6. Gravel Calculator
{
  const r = F.calcGravel({
    unitSystem: "imperial",
    length: 27,
    width: 12,
    depth: 3,
    compactionPct: 0,
    densityKgPerCuM: 1660
  });
  // 27 * 12 * 0.25 = 81 cu ft = 3.00 cu yd
  assert.equal(r.totalCuFt, 81);
  assert.equal(r.totalCuYd, 3);
}

// 7. Mulch Calculator
{
  const r = F.calcMulch({
    unitSystem: "imperial",
    length: 18,
    width: 12,
    depth: 3,
    bagLiters: 56.633693
  });
  // 18 * 12 * 0.25 = 54 cu ft = 2.00 cu yd = 27 bags of 2 cu ft
  assert.equal(r.cuFt, 54);
  assert.equal(r.cuYd, 2);
  assert.equal(r.bagsNeeded, 27);
}

// 8. Room Area Calculator
{
  const r = F.calcRoomArea({
    unitSystem: "imperial",
    zones: [
      { length: 14, width: 12 },
      { length: 8, width: 6 }
    ],
    deductArea: 16
  });
  assert.equal(r.netSqFt, 200);
}

// 9. Sq Ft to Sq M Converter
{
  const r = F.calcSqFtToSqM({ value: 100, direction: "sqft-to-sqm" });
  assert.equal(r.sqM, 9.2903);
  const back = F.calcSqFtToSqM({ value: 9.290304, direction: "sqm-to-sqft" });
  assert.equal(back.sqFt, 100);
}

// 10. Cubic Yard Calculator
{
  const r = F.calcCubicYard({
    unitSystem: "imperial",
    shape: "rect",
    length: 9,
    width: 9,
    depth: 4,
    depthUnit: "ft",
    quantity: 1,
    wastePct: 0
  });
  // 9 * 9 * 4 = 324 cu ft = 12 cu yd
  assert.equal(r.totalCuFt, 324);
  assert.equal(r.totalCuYd, 12);
}

// 11. Siding Calculator
{
  const r = F.calcSiding({
    unitSystem: "imperial",
    wallWidth: 30,
    wallHeight: 10,
    gableCount: 1,
    gableWidth: 20,
    gableHeight: 5,
    doors: 1,
    windows: 2,
    wastePct: 0,
    boxCoverage: 100
  });
  // 300 + (0.5*20*5 = 50) = 350 - (20 + 30 = 50) = 300 sq ft = 3 squares = 3 boxes
  assert.equal(r.grossSqFt, 350);
  assert.equal(r.deductSqFt, 50);
  assert.equal(r.netSqFt, 300);
  assert.equal(r.sidingSquares, 3);
  assert.equal(r.boxesNeeded, 3);
}

// 12. Insulation Calculator
{
  const r = F.calcInsulation({
    unitSystem: "imperial",
    areaLength: 40,
    areaWidth: 10,
    studSpacing: "16in",
    deductPct: 0,
    wastePct: 0,
    packCoverage: 40
  });
  assert.equal(r.netSqFt, 400);
  assert.equal(r.packsNeeded, 10);
  assert.equal(r.estimatedBays, 30);
}

console.log("All 12 calculator formula test suites passed.");

/**
 * BuildMath.site Pure Mathematical Formulas & Unit Conversions
 * Shared between browser calculators and Node.js verification tests.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.BuildMathFormulas = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Exact international conversion constants
  const SQFT_PER_SQM = 10.763910416709722; // 1 / (0.3048^2)
  const SQM_PER_SQFT = 0.09290304;
  const FT_PER_M = 3.280839895013123;
  const M_PER_FT = 0.3048;
  const IN_PER_CM = 0.3937007874015748;
  const CM_PER_IN = 2.54;
  const CUFT_PER_CUYD = 27;
  const CUM_PER_CUYD = 0.764554857984; // 0.9144^3
  const CUYD_PER_CUM = 1.3079506193143922;
  const LITERS_PER_GALLON = 3.785411784; // US liquid gallon
  const GALLONS_PER_LITER = 1 / LITERS_PER_GALLON;
  const LITERS_PER_CUM = 1000;
  const LITERS_PER_CUFT = 28.316846592;
  const KG_PER_SHORT_TON = 907.18474;
  const LBS_PER_SHORT_TON = 2000;

  function round(val, decimals = 2) {
    const factor = Math.pow(10, decimals);
    return Math.round((val + Number.EPSILON) * factor) / factor;
  }

  function safeCeil(val) {
    return Math.ceil(val - 1e-6);
  }

  function isPositive(n) {
    return typeof n === "number" && Number.isFinite(n) && n > 0;
  }

  function isNonNegative(n) {
    return typeof n === "number" && Number.isFinite(n) && n >= 0;
  }

  function calcTile(input) {
    const { unitSystem, areaLength, areaWidth, tileLength, tileWidth, groutGap = 0, tilesPerBox = 10, wastePct = 10 } = input;
    if (!isPositive(areaLength) || !isPositive(areaWidth)) {
      return { error: "Area length and width must both be greater than 0." };
    }
    if (!isPositive(tileLength) || !isPositive(tileWidth)) {
      return { error: "Tile length and width must both be greater than 0." };
    }
    if (!isNonNegative(groutGap) || !isPositive(tilesPerBox) || !isNonNegative(wastePct) || wastePct > 100) {
      return { error: "Check grout gap, tiles per box, and waste percentage (0–100%)." };
    }

    let netSqFt, netSqM, effTileAreaSqFt;
    if (unitSystem === "metric") {
      // area in m, tile in cm, grout in mm
      netSqM = areaLength * areaWidth;
      netSqFt = netSqM * SQFT_PER_SQM;
      const effTileL_m = (tileLength + groutGap / 10) / 100;
      const effTileW_m = (tileWidth + groutGap / 10) / 100;
      effTileAreaSqFt = effTileL_m * effTileW_m * SQFT_PER_SQM;
    } else {
      // area in ft, tile in in, grout in in
      netSqFt = areaLength * areaWidth;
      netSqM = netSqFt * SQM_PER_SQFT;
      effTileAreaSqFt = ((tileLength + groutGap) / 12) * ((tileWidth + groutGap) / 12);
    }

    const totalSqFt = netSqFt * (1 + wastePct / 100);
    const totalSqM = netSqM * (1 + wastePct / 100);
    const exactTiles = totalSqFt / effTileAreaSqFt;
    const tilesNeeded = safeCeil(exactTiles);
    const boxesNeeded = safeCeil(tilesNeeded / Math.floor(tilesPerBox));
    const totalTilesInBoxes = boxesNeeded * Math.floor(tilesPerBox);
    const spareTiles = totalTilesInBoxes - tilesNeeded;

    return {
      netSqFt: round(netSqFt, 2),
      netSqM: round(netSqM, 2),
      totalSqFt: round(totalSqFt, 2),
      totalSqM: round(totalSqM, 2),
      tilesNeeded,
      boxesNeeded,
      spareTiles
    };
  }

  function calcPaint(input) {
    const {
      unitSystem,
      roomLength,
      roomWidth,
      wallHeight,
      includeCeiling = false,
      coats = 2,
      doors = 0,
      windows = 0,
      customDeduction = 0,
      coverageRate
    } = input;

    if (!isPositive(roomLength) || !isPositive(roomWidth) || !isPositive(wallHeight)) {
      return { error: "Room length, width, and wall height must all be greater than 0." };
    }
    if (!isPositive(coats) || coats > 10) {
      return { error: "Number of coats must be between 1 and 10." };
    }
    if (!isNonNegative(doors) || !isNonNegative(windows) || !isNonNegative(customDeduction)) {
      return { error: "Door, window, and custom deduction values cannot be negative." };
    }
    if (!isPositive(coverageRate)) {
      return { error: "Paint coverage rate must be greater than 0." };
    }

    const perim = 2 * (roomLength + roomWidth);
    const grossWall = perim * wallHeight;
    const ceilingArea = includeCeiling ? roomLength * roomWidth : 0;

    let grossSqFt, deductSqFt, spreadSqFtPerGal;
    if (unitSystem === "metric") {
      const doorM2 = 1.95;
      const winM2 = 1.4;
      const grossM2 = grossWall + ceilingArea;
      const deductM2 = doors * doorM2 + windows * winM2 + customDeduction;
      if (deductM2 >= grossM2) {
        return { error: "Deductions exceed or equal total wall and ceiling area. Check opening counts." };
      }
      grossSqFt = grossM2 * SQFT_PER_SQM;
      deductSqFt = deductM2 * SQFT_PER_SQM;
      // coverageRate is m²/L -> convert to sq ft/gal
      spreadSqFtPerGal = coverageRate * SQFT_PER_SQM * LITERS_PER_GALLON;
    } else {
      const doorSqFt = 21;
      const winSqFt = 15;
      grossSqFt = grossWall + ceilingArea;
      deductSqFt = doors * doorSqFt + windows * winSqFt + customDeduction;
      if (deductSqFt >= grossSqFt) {
        return { error: "Deductions exceed or equal total wall and ceiling area. Check opening counts." };
      }
      spreadSqFtPerGal = coverageRate;
    }

    const netSqFt = grossSqFt - deductSqFt;
    const netSqM = netSqFt * SQM_PER_SQFT;
    const totalCoatSqFt = netSqFt * coats;
    const totalCoatSqM = netSqM * coats;
    const gallonsExact = totalCoatSqFt / spreadSqFtPerGal;
    const litersExact = gallonsExact * LITERS_PER_GALLON;

    return {
      grossSqFt: round(grossSqFt, 1),
      grossSqM: round(grossSqFt * SQM_PER_SQFT, 2),
      deductSqFt: round(deductSqFt, 1),
      deductSqM: round(deductSqFt * SQM_PER_SQFT, 2),
      netSqFt: round(netSqFt, 1),
      netSqM: round(netSqM, 2),
      totalCoatSqFt: round(totalCoatSqFt, 1),
      totalCoatSqM: round(totalCoatSqM, 2),
      gallonsExact: round(gallonsExact, 2),
      gallonsBuy: safeCeil(gallonsExact),
      litersExact: round(litersExact, 2),
      litersBuy: safeCeil(litersExact)
    };
  }

  function calcFlooring(input) {
    const { unitSystem, roomLength, roomWidth, wastePct = 10, boxCoverage } = input;
    if (!isPositive(roomLength) || !isPositive(roomWidth)) {
      return { error: "Room length and width must both be greater than 0." };
    }
    if (!isNonNegative(wastePct) || wastePct > 100 || !isPositive(boxCoverage)) {
      return { error: "Check waste percentage (0–100%) and carton coverage." };
    }

    const netArea = roomLength * roomWidth;
    const netSqFt = unitSystem === "metric" ? netArea * SQFT_PER_SQM : netArea;
    const netSqM = unitSystem === "metric" ? netArea : netArea * SQM_PER_SQFT;
    const totalSqFt = netSqFt * (1 + wastePct / 100);
    const totalSqM = netSqM * (1 + wastePct / 100);

    const boxSqFt = unitSystem === "metric" ? boxCoverage * SQFT_PER_SQM : boxCoverage;
    const boxesNeeded = safeCeil(totalSqFt / boxSqFt);
    const purchasedSqFt = boxesNeeded * boxSqFt;
    const purchasedSqM = purchasedSqFt * SQM_PER_SQFT;

    return {
      netSqFt: round(netSqFt, 2),
      netSqM: round(netSqM, 2),
      totalSqFt: round(totalSqFt, 2),
      totalSqM: round(totalSqM, 2),
      boxesNeeded,
      purchasedSqFt: round(purchasedSqFt, 2),
      purchasedSqM: round(purchasedSqM, 2)
    };
  }

  function calcConcrete(input) {
    const {
      unitSystem,
      shape = "slab",
      length = 0,
      width = 0,
      thickness = 0,
      diameter = 0,
      height = 0,
      quantity = 1,
      wastePct = 5,
      bagYieldKey = "80lb"
    } = input;

    if (!isPositive(quantity) || !isNonNegative(wastePct) || wastePct > 50) {
      return { error: "Quantity must be at least 1 and waste margin between 0% and 50%." };
    }

    let netCuFt = 0;
    if (shape === "column") {
      if (!isPositive(diameter) || !isPositive(height)) {
        return { error: "Column diameter and height must both be greater than 0." };
      }
      if (unitSystem === "metric") {
        // diameter in cm, height in m
        const radiusM = diameter / 200;
        const volM3 = Math.PI * radiusM * radiusM * height * quantity;
        netCuFt = volM3 * CUYD_PER_CUM * CUFT_PER_CUYD;
      } else {
        // diameter in in, height in ft
        const radiusFt = diameter / 24;
        netCuFt = Math.PI * radiusFt * radiusFt * height * quantity;
      }
    } else {
      if (!isPositive(length) || !isPositive(width) || !isPositive(thickness)) {
        return { error: "Length, width, and slab thickness must all be greater than 0." };
      }
      if (unitSystem === "metric") {
        // length, width in m; thickness in cm
        const volM3 = length * width * (thickness / 100) * quantity;
        netCuFt = volM3 * CUYD_PER_CUM * CUFT_PER_CUYD;
      } else {
        // length, width in ft; thickness in in
        netCuFt = length * width * (thickness / 12) * quantity;
      }
    }

    const totalCuFt = netCuFt * (1 + wastePct / 100);
    const netCuYd = netCuFt / CUFT_PER_CUYD;
    const totalCuYd = totalCuFt / CUFT_PER_CUYD;
    const netCuM = netCuYd * CUM_PER_CUYD;
    const totalCuM = totalCuYd * CUM_PER_CUYD;

    // Standard manufacturer yields in cubic feet
    const yieldsCuFt = {
      "40lb": 0.3,
      "50lb": 0.375,
      "60lb": 0.45,
      "80lb": 0.6,
      "20kg": 0.01 * CUYD_PER_CUM * CUFT_PER_CUYD, // ~0.353 cu ft
      "25kg": 0.0125 * CUYD_PER_CUM * CUFT_PER_CUYD // ~0.441 cu ft
    };

    const bagCuFt = yieldsCuFt[bagYieldKey] || 0.6;
    const bagsNeeded = safeCeil(totalCuFt / bagCuFt);

    return {
      netCuFt: round(netCuFt, 2),
      totalCuFt: round(totalCuFt, 2),
      netCuYd: round(netCuYd, 2),
      totalCuYd: round(totalCuYd, 2),
      netCuM: round(netCuM, 2),
      totalCuM: round(totalCuM, 2),
      bagsNeeded,
      recommendReadyMix: totalCuYd >= 1.5
    };
  }

  function calcWallpaper(input) {
    const {
      unitSystem,
      wallWidth,
      wallHeight,
      rollWidth,
      rollLength,
      patternRepeat = 0,
      deductWidth = 0,
      trimAllowance = 0
    } = input;

    if (!isPositive(wallWidth) || !isPositive(wallHeight) || !isPositive(rollWidth) || !isPositive(rollLength)) {
      return { error: "Wall width, wall height, roll width, and roll length must all be greater than 0." };
    }
    if (!isNonNegative(patternRepeat) || !isNonNegative(deductWidth) || !isNonNegative(trimAllowance)) {
      return { error: "Pattern repeat, deductions, and trim allowance cannot be negative." };
    }
    if (deductWidth >= wallWidth) {
      return { error: "Deducted opening width cannot equal or exceed total wall width." };
    }

    let netWallW_m, wallH_m, rollW_m, rollL_m, repeat_m, trim_m;
    if (unitSystem === "metric") {
      // wallWidth/wallHeight/rollLength in m; rollWidth/patternRepeat/trim in cm
      netWallW_m = wallWidth - deductWidth;
      wallH_m = wallHeight;
      rollW_m = rollWidth / 100;
      rollL_m = rollLength;
      repeat_m = patternRepeat / 100;
      trim_m = trimAllowance / 100;
    } else {
      // wallWidth/wallHeight/rollLength in ft; rollWidth/patternRepeat/trim in in
      netWallW_m = (wallWidth - deductWidth) * M_PER_FT;
      wallH_m = wallHeight * M_PER_FT;
      rollW_m = (rollWidth / 12) * M_PER_FT;
      rollL_m = rollLength * M_PER_FT;
      repeat_m = (patternRepeat / 12) * M_PER_FT;
      trim_m = (trimAllowance / 12) * M_PER_FT;
    }

    const effectiveDrop_m = wallH_m + trim_m + repeat_m;
    if (effectiveDrop_m > rollL_m) {
      return { error: "A single drop (wall height + trim + pattern repeat) exceeds the roll length." };
    }

    const stripsNeeded = safeCeil(netWallW_m / rollW_m);
    const dropsPerRoll = Math.floor(rollL_m / effectiveDrop_m);
    const rollsNeeded = safeCeil(stripsNeeded / dropsPerRoll);
    const netSqM = netWallW_m * wallH_m;
    const netSqFt = netSqM * SQFT_PER_SQM;

    return {
      stripsNeeded,
      dropsPerRoll,
      rollsNeeded,
      netSqFt: round(netSqFt, 1),
      netSqM: round(netSqM, 2)
    };
  }

  function calcGravel(input) {
    const { unitSystem, length, width, depth, compactionPct = 10, densityKgPerCuM = 1660 } = input;
    if (!isPositive(length) || !isPositive(width) || !isPositive(depth)) {
      return { error: "Length, width, and gravel depth must all be greater than 0." };
    }
    if (!isNonNegative(compactionPct) || compactionPct > 50 || !isPositive(densityKgPerCuM)) {
      return { error: "Compaction margin must be 0–50% and stone density must be positive." };
    }

    let netCuM;
    if (unitSystem === "metric") {
      netCuM = length * width * (depth / 100);
    } else {
      const cuFt = length * width * (depth / 12);
      netCuM = (cuFt / CUFT_PER_CUYD) * CUM_PER_CUYD;
    }

    const totalCuM = netCuM * (1 + compactionPct / 100);
    const totalCuYd = totalCuM * CUYD_PER_CUM;
    const totalCuFt = totalCuYd * CUFT_PER_CUYD;
    const kg = totalCuM * densityKgPerCuM;
    const tonnes = kg / 1000;
    const shortTons = kg / KG_PER_SHORT_TON;
    const lbs = shortTons * LBS_PER_SHORT_TON;

    return {
      areaSqFt: round((netCuM / (unitSystem === "metric" ? depth / 100 : (depth / 12) * M_PER_FT)) * SQFT_PER_SQM, 1),
      totalCuYd: round(totalCuYd, 2),
      totalCuFt: round(totalCuFt, 1),
      totalCuM: round(totalCuM, 2),
      shortTons: round(shortTons, 2),
      lbs: Math.round(lbs),
      tonnes: round(tonnes, 2),
      kg: Math.round(kg)
    };
  }

  function calcMulch(input) {
    const { unitSystem, length, width, depth, bagLiters = 56.633693 } = input;
    if (!isPositive(length) || !isPositive(width) || !isPositive(depth)) {
      return { error: "Bed length, width, and mulch depth must all be greater than 0." };
    }
    if (!isPositive(bagLiters)) {
      return { error: "Bag size must be greater than 0." };
    }

    let cuM;
    if (unitSystem === "metric") {
      cuM = length * width * (depth / 100);
    } else {
      const cuFt = length * width * (depth / 12);
      cuM = (cuFt / CUFT_PER_CUYD) * CUM_PER_CUYD;
    }

    const cuYd = cuM * CUYD_PER_CUM;
    const cuFt = cuYd * CUFT_PER_CUYD;
    const liters = cuM * LITERS_PER_CUM;
    const bagsNeeded = safeCeil(liters / bagLiters);
    const areaSqFt = unitSystem === "metric" ? length * width * SQFT_PER_SQM : length * width;
    const areaSqM = areaSqFt * SQM_PER_SQFT;

    return {
      areaSqFt: round(areaSqFt, 1),
      areaSqM: round(areaSqM, 2),
      cuYd: round(cuYd, 2),
      cuFt: round(cuFt, 1),
      cuM: round(cuM, 2),
      liters: Math.round(liters),
      bagsNeeded
    };
  }

  function calcRoomArea(input) {
    const { unitSystem, zones = [], deductArea = 0 } = input;
    if (!Array.isArray(zones) || zones.length === 0) {
      return { error: "Add at least one room zone with positive length and width." };
    }
    if (!isNonNegative(deductArea)) {
      return { error: "Deduction area cannot be negative." };
    }

    let grossArea = 0;
    const zoneAreas = [];
    for (let i = 0; i < zones.length; i += 1) {
      const z = zones[i];
      if (!isPositive(z.length) || !isPositive(z.width)) {
        return { error: `Zone ${i + 1} length and width must both be greater than 0.` };
      }
      const a = z.length * z.width;
      grossArea += a;
      zoneAreas.push(round(a, 2));
    }

    if (deductArea >= grossArea) {
      return { error: "Deducted area cannot equal or exceed total zone area." };
    }

    const netArea = grossArea - deductArea;
    const netSqFt = unitSystem === "metric" ? netArea * SQFT_PER_SQM : netArea;
    const netSqM = unitSystem === "metric" ? netArea : netArea * SQM_PER_SQFT;

    return {
      zoneAreas,
      netSqFt: round(netSqFt, 2),
      netSqM: round(netSqM, 2),
      netSqYd: round(netSqFt / 9, 2)
    };
  }

  function calcSqFtToSqM(input) {
    const { value, direction = "sqft-to-sqm" } = input;
    if (!isNonNegative(value)) {
      return { error: "Area value must be 0 or greater." };
    }

    const sqFt = direction === "sqm-to-sqft" ? value * SQFT_PER_SQM : value;
    const sqM = direction === "sqm-to-sqft" ? value : value * SQM_PER_SQFT;

    return {
      sqFt: round(sqFt, 4),
      sqM: round(sqM, 4),
      sqYd: round(sqFt / 9, 4),
      sqIn: round(sqFt * 144, 2),
      acres: round(sqFt / 43560, 6)
    };
  }

  function calcCubicYard(input) {
    const { unitSystem, shape = "rect", length = 0, width = 0, diameter = 0, depth = 0, depthUnit = "in", quantity = 1, wastePct = 0 } = input;
    if (!isPositive(depth) || !isPositive(quantity) || !isNonNegative(wastePct) || wastePct > 50) {
      return { error: "Depth and quantity must be positive, and waste margin 0–50%." };
    }

    let depthM;
    if (depthUnit === "in") depthM = (depth / 12) * M_PER_FT;
    else if (depthUnit === "ft") depthM = depth * M_PER_FT;
    else if (depthUnit === "cm") depthM = depth / 100;
    else depthM = depth; // meters

    let areaM2;
    if (shape === "cylinder") {
      if (!isPositive(diameter)) return { error: "Diameter must be greater than 0." };
      const diamM = unitSystem === "metric" ? diameter : diameter * M_PER_FT;
      const r = diamM / 2;
      areaM2 = Math.PI * r * r;
    } else {
      if (!isPositive(length) || !isPositive(width)) return { error: "Length and width must both be greater than 0." };
      const lM = unitSystem === "metric" ? length : length * M_PER_FT;
      const wM = unitSystem === "metric" ? width : width * M_PER_FT;
      areaM2 = lM * wM;
    }

    const netCuM = areaM2 * depthM * quantity;
    const totalCuM = netCuM * (1 + wastePct / 100);
    const totalCuYd = totalCuM * CUYD_PER_CUM;
    const totalCuFt = totalCuYd * CUFT_PER_CUYD;

    return {
      netCuYd: round(netCuM * CUYD_PER_CUM, 2),
      totalCuYd: round(totalCuYd, 2),
      totalCuFt: round(totalCuFt, 2),
      totalCuM: round(totalCuM, 2),
      liters: Math.round(totalCuM * LITERS_PER_CUM)
    };
  }

  function calcSiding(input) {
    const {
      unitSystem,
      wallWidth,
      wallHeight,
      gableCount = 0,
      gableWidth = 0,
      gableHeight = 0,
      doors = 0,
      windows = 0,
      wastePct = 10,
      boxCoverage
    } = input;

    if (!isPositive(wallWidth) || !isPositive(wallHeight)) {
      return { error: "Wall width and wall height must both be greater than 0." };
    }
    if (!isNonNegative(gableCount) || !isNonNegative(gableWidth) || !isNonNegative(gableHeight)) {
      return { error: "Gable inputs cannot be negative." };
    }
    if (!isNonNegative(doors) || !isNonNegative(windows) || !isNonNegative(wastePct) || wastePct > 50 || !isPositive(boxCoverage)) {
      return { error: "Check opening counts, waste margin (0–50%), and box coverage." };
    }

    const rectArea = wallWidth * wallHeight;
    const gableArea = gableCount * 0.5 * gableWidth * gableHeight;
    const gross = rectArea + gableArea;

    let grossSqFt, deductSqFt, boxSqFt;
    if (unitSystem === "metric") {
      grossSqFt = gross * SQFT_PER_SQM;
      deductSqFt = (doors * 1.86 + windows * 1.39) * SQFT_PER_SQM;
      boxSqFt = boxCoverage * SQFT_PER_SQM;
    } else {
      grossSqFt = gross;
      deductSqFt = doors * 20 + windows * 15;
      boxSqFt = boxCoverage;
    }

    if (deductSqFt >= grossSqFt) {
      return { error: "Door and window deductions exceed gross wall area." };
    }

    const netSqFt = grossSqFt - deductSqFt;
    const totalSqFt = netSqFt * (1 + wastePct / 100);
    const totalSqM = totalSqFt * SQM_PER_SQFT;
    const squares = totalSqFt / 100;
    const boxesNeeded = safeCeil(totalSqFt / boxSqFt);

    return {
      grossSqFt: round(grossSqFt, 1),
      deductSqFt: round(deductSqFt, 1),
      netSqFt: round(netSqFt, 1),
      netSqM: round(netSqFt * SQM_PER_SQFT, 2),
      totalSqFt: round(totalSqFt, 1),
      totalSqM: round(totalSqM, 2),
      sidingSquares: round(squares, 2),
      boxesNeeded
    };
  }

  function calcInsulation(input) {
    const {
      unitSystem,
      areaLength,
      areaWidth,
      studSpacing = "16in",
      deductPct = 0,
      wastePct = 5,
      packCoverage
    } = input;

    if (!isPositive(areaLength) || !isPositive(areaWidth) || !isPositive(packCoverage)) {
      return { error: "Area length, width, and pack coverage must all be greater than 0." };
    }
    if (!isNonNegative(deductPct) || deductPct >= 100 || !isNonNegative(wastePct) || wastePct > 50) {
      return { error: "Deduction must be 0–99% and waste margin 0–50%." };
    }

    const gross = areaLength * areaWidth;
    const grossSqFt = unitSystem === "metric" ? gross * SQFT_PER_SQM : gross;
    const netSqFt = grossSqFt * (1 - deductPct / 100);
    const totalSqFt = netSqFt * (1 + wastePct / 100);
    const totalSqM = totalSqFt * SQM_PER_SQFT;
    const packSqFt = unitSystem === "metric" ? packCoverage * SQFT_PER_SQM : packCoverage;
    const packsNeeded = safeCeil(totalSqFt / packSqFt);

    const widthM = unitSystem === "metric" ? areaLength : areaLength * M_PER_FT;
    const spacingM = studSpacing === "24in" ? 0.6096 : 0.4064;
    const estimatedBays = safeCeil(widthM / spacingM);

    return {
      netSqFt: round(netSqFt, 1),
      netSqM: round(netSqFt * SQM_PER_SQFT, 2),
      totalSqFt: round(totalSqFt, 1),
      totalSqM: round(totalSqM, 2),
      packsNeeded,
      estimatedBays
    };
  }

  return {
    constants: {
      SQFT_PER_SQM,
      SQM_PER_SQFT,
      FT_PER_M,
      M_PER_FT,
      CUFT_PER_CUYD,
      CUM_PER_CUYD,
      CUYD_PER_CUM,
      LITERS_PER_GALLON
    },
    calcTile,
    calcPaint,
    calcFlooring,
    calcConcrete,
    calcWallpaper,
    calcGravel,
    calcMulch,
    calcRoomArea,
    calcSqFtToSqM,
    calcCubicYard,
    calcSiding,
    calcInsulation
  };
});

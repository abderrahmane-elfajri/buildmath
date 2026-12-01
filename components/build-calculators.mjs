import { escapeHtml, loadData, renderAdSlot, renderDocument, writePage } from "./layout.mjs";
import { calculatorExtras } from "./calculator-extras.mjs";

const calculators = loadData("calculators");
const guides = loadData("guides");
const calcMap = Object.fromEntries(calculators.map((c) => [c.slug, c]));
const guideMap = Object.fromEntries(guides.map((g) => [g.slug, g]));

const calculatorSpecs = {
  "tile-calculator": {
    seoTitle: "Tile Calculator (Imperial & Metric) — Boxes, Tiles & Waste | BuildMath.site",
    seoDesc:
      "Calculate exact tiles, cartons needed, and waste margins for floors, walls, and backsplashes in feet/inches or meters/centimeters.",
    h1: "Tile Calculator",
    subtitle: "Estimate total tiles, boxes to buy, and spare pieces with grout-joint and pattern waste allowances.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="area-length">Area Length</label>
          <div class="input-group">
            <input id="area-length" type="number" step="any" min="0.01" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="area-width">Area Width</label>
          <div class="input-group">
            <input id="area-width" type="number" step="any" min="0.01" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="tile-length">Tile Length</label>
          <div class="input-group">
            <input id="tile-length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="tile">in</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="tile-width">Tile Width</label>
          <div class="input-group">
            <input id="tile-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="tile">in</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="grout-gap">Grout Joint</label>
          <div class="input-group">
            <input id="grout-gap" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="grout">in</span>
          </div>
          <div class="field-hint">Typical: 1/8" (0.125) or 3 mm</div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="tiles-per-box">Tiles per Box / Carton</label>
          <div class="input-group">
            <input id="tiles-per-box" type="number" step="1" min="1" required>
            <span class="input-unit">tiles</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Waste Margin</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="100" required>
            <span class="input-unit">%</span>
          </div>
          <div class="field-hint">10% grid, 15% diagonal/herringbone</div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Net Area = Area Length &times; Area Width
Total Area = Net Area &times; (1 + Waste% / 100)
Effective Tile Area = (Tile Length + Grout Gap) &times; (Tile Width + Grout Gap)
Tiles Needed = ceil(Total Area / Effective Tile Area)
Boxes Needed = ceil(Tiles Needed / Tiles per Box)</div>
    `,
    exampleHtml: `
      <p>Suppose you are tiling a <strong>12 ft &times; 10 ft</strong> bathroom floor (<code>120 sq ft</code>) with <strong>12 &times; 12 in</strong> porcelain tiles, a <strong>0.125 in</strong> grout gap, <strong>10 tiles per box</strong>, and a <strong>10% waste margin</strong>:</p>
      <ol>
        <li>Total area with waste: <code>120 &times; 1.10 = 132 sq ft</code>.</li>
        <li>Effective single-tile footprint: <code>(12.125 / 12) &times; (12.125 / 12) = 1.021 sq ft</code>.</li>
        <li>Tiles required: <code>ceil(132 / 1.021) = 130 tiles</code>.</li>
        <li>Cartons to buy: <code>ceil(130 / 10) = 13 boxes</code>.</li>
      </ol>
    `,
    tips: [
      "Always buy an extra box or keep spare tiles from the same dye lot for future repairs.",
      "Large-format planks (such as 24 &times; 48 in) create larger offcuts in narrow rooms—consider 15% waste."
    ]
  },

  "paint-calculator": {
    seoTitle: "Paint Calculator (Gallons & Liters) with Door & Window Deductions | BuildMath.site",
    seoDesc:
      "Calculate how many gallons or liters of paint you need for interior walls and ceilings, with customizable coats and door/window deductions.",
    h1: "Paint Calculator",
    subtitle: "Estimate paint volume in US gallons and liters across multiple coats while subtracting doors and windows.",
    formHtml: `
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="room-length">Room Length</label>
          <div class="input-group">
            <input id="room-length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="room-width">Room Width</label>
          <div class="input-group">
            <input id="room-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="wall-height">Wall Height</label>
          <div class="input-group">
            <input id="wall-height" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="coats">Number of Coats</label>
          <div class="input-group">
            <input id="coats" type="number" step="1" min="1" max="10" required>
            <span class="input-unit">coats</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="coverage-rate">Spread Rate per Container</label>
          <div class="input-group">
            <input id="coverage-rate" type="number" step="any" min="1" required>
            <span class="input-unit" data-unit-label="spread">sq ft/gal</span>
          </div>
          <div class="field-hint">Typical interior latex: 350 sq ft/gal (8.6 m²/L)</div>
        </div>
      </div>
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="doors">Standard Doors</label>
          <div class="input-group">
            <input id="doors" type="number" step="1" min="0" required>
            <span class="input-unit">qty</span>
          </div>
          <div class="field-hint">Deducts 21 sq ft (1.95 m²) each</div>
        </div>
        <div class="calc-field">
          <label for="windows">Standard Windows</label>
          <div class="input-group">
            <input id="windows" type="number" step="1" min="0" required>
            <span class="input-unit">qty</span>
          </div>
          <div class="field-hint">Deducts 15 sq ft (1.40 m²) each</div>
        </div>
        <div class="calc-field">
          <label for="custom-deduct">Other Deduction</label>
          <div class="input-group">
            <input id="custom-deduct" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="area">sq ft</span>
          </div>
        </div>
      </div>
      <div class="calc-field">
        <label for="include-ceiling" style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
          <input id="include-ceiling" type="checkbox" style="width: 18px; height: 18px;">
          <span>Include ceiling area in paint calculation</span>
        </label>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Gross Wall Area = 2 &times; (Length + Width) &times; Wall Height
Net Paintable Area = Gross Wall Area (+ Ceiling if checked) &minus; Openings
Paint Required = (Net Paintable Area &times; Coats) / Spread Rate</div>
    `,
    exampleHtml: `
      <p>For a <strong>14 ft &times; 12 ft</strong> bedroom with <strong>8 ft</strong> walls, <strong>1 door</strong> (21 sq ft), <strong>2 windows</strong> (30 sq ft), and <strong>2 coats</strong> at <strong>350 sq ft/gal</strong>:</p>
      <ol>
        <li>Gross wall area: <code>2 &times; (14 + 12) &times; 8 = 416 sq ft</code>.</li>
        <li>Net area after deductions: <code>416 &minus; (21 + 30) = 365 sq ft</code>.</li>
        <li>Two-coat coverage area: <code>365 &times; 2 = 730 sq ft</code>.</li>
        <li>Paint volume: <code>730 / 350 = 2.09 gallons</code> (about 7.9 L), so plan for <strong>3 gallons</strong> or 2 gallons + 1 quart.</li>
      </ol>
    `,
    tips: [
      "Bare drywall, plaster, or textured masonry absorbs more paint—use dedicated primer first so finish coats hit label spread rates.",
      "Deep accent colors or drastic light-to-dark shifts often need an extra coat."
    ]
  },

  "flooring-calculator": {
    seoTitle: "Flooring Calculator — Hardwood, Laminate & Vinyl Plank Boxes | BuildMath.site",
    seoDesc:
      "Calculate floor square footage or square meters, cut-waste allowance, and whole cartons needed for LVP, laminate, and hardwood.",
    h1: "Flooring Calculator",
    subtitle: "Estimate net floor area, wastage margin, and total cartons needed for hardwood, laminate, or vinyl plank.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="room-length">Room Length</label>
          <div class="input-group">
            <input id="room-length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="room-width">Room Width</label>
          <div class="input-group">
            <input id="room-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="box-coverage">Coverage per Carton / Box</label>
          <div class="input-group">
            <input id="box-coverage" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="area">sq ft</span>
          </div>
          <div class="field-hint">Printed on packaging (often 18–25 sq ft / 1.7–2.3 m²)</div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Waste Allowance</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="100" required>
            <span class="input-unit">%</span>
          </div>
          <div class="field-hint">10% standard rooms, 15% angled layouts</div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Net Area = Room Length &times; Room Width
Total Material Area = Net Area &times; (1 + Waste% / 100)
Cartons Needed = ceil(Total Material Area / Coverage per Carton)</div>
    `,
    exampleHtml: `
      <p>For a <strong>16 ft &times; 12 ft</strong> living room (<code>192 sq ft</code>) with <strong>10% waste</strong> and cartons covering <strong>20 sq ft</strong>:</p>
      <ol>
        <li>Total area with waste: <code>192 &times; 1.10 = 211.2 sq ft</code>.</li>
        <li>Cartons required: <code>ceil(211.2 / 20) = 11 cartons</code> (<code>220 sq ft</code> purchased).</li>
      </ol>
    `,
    tips: [
      "Include closets and hallway transitions when measuring length and width.",
      "Do not forget underlayment rolls and perimeter transition molding if your planks do not include attached pad."
    ]
  },

  "concrete-calculator": {
    seoTitle: "Concrete Calculator — Slabs, Footings, Columns & Bag Counts | BuildMath.site",
    seoDesc:
      "Calculate cubic yards, cubic meters, and pre-mixed concrete bag counts (40, 50, 60, 80 lb and 20, 25 kg) for slabs and post holes.",
    h1: "Concrete Calculator",
    subtitle: "Estimate concrete volume in cubic yards or cubic meters and see exact bag counts for slabs, footings, and columns.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="shape">Pour Shape</label>
          <div class="input-group">
            <select id="shape">
              <option value="slab">Rectangular Slab / Footing</option>
              <option value="column">Round Column / Post Hole</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="quantity">Quantity</label>
          <div class="input-group">
            <input id="quantity" type="number" step="1" min="1" required>
            <span class="input-unit">units</span>
          </div>
        </div>
      </div>

      <div data-shape-group="slab" class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="length">Length</label>
          <div class="input-group">
            <input id="length" type="number" step="any" min="0.01">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="width">Width</label>
          <div class="input-group">
            <input id="width" type="number" step="any" min="0.01">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="thickness">Slab Depth / Thickness</label>
          <div class="input-group">
            <input id="thickness" type="number" step="any" min="0.1">
            <span class="input-unit" data-unit-label="thick">in</span>
          </div>
        </div>
      </div>

      <div data-shape-group="column" class="calc-row calc-row--2" hidden>
        <div class="calc-field">
          <label for="diameter">Column Diameter</label>
          <div class="input-group">
            <input id="diameter" type="number" step="any" min="0.1">
            <span class="input-unit" data-unit-label="diam">in</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="height">Column Height / Depth</label>
          <div class="input-group">
            <input id="height" type="number" step="any" min="0.1">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>

      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="bag-size">Pre-Mixed Bag Size</label>
          <div class="input-group">
            <select id="bag-size">
              <option value="80lb">80 lb bag (0.60 cu ft)</option>
              <option value="60lb">60 lb bag (0.45 cu ft)</option>
              <option value="50lb">50 lb bag (0.375 cu ft)</option>
              <option value="40lb">40 lb bag (0.30 cu ft)</option>
              <option value="25kg">25 kg bag (~0.0125 m³)</option>
              <option value="20kg">20 kg bag (~0.010 m³)</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Spillage / Subgrade Margin</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="50" required>
            <span class="input-unit">%</span>
          </div>
          <div class="field-hint">5%–10% recommended for uneven grade</div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Slab Volume (ft³) = Length (ft) &times; Width (ft) &times; (Thickness (in) / 12) &times; Qty
Column Volume (ft³) = &pi; &times; (Diameter (in) / 24)&sup2; &times; Height (ft) &times; Qty
Cubic Yards = Volume (ft³) / 27  |  Cubic Meters = Cubic Yards &times; 0.764555</div>
    `,
    exampleHtml: `
      <p>Pouring a <strong>10 ft &times; 10 ft</strong> patio slab at <strong>4 in</strong> thickness with a <strong>5%</strong> margin using <strong>80 lb bags</strong> (<code>0.60 cu ft</code> yield):</p>
      <ol>
        <li>Net volume: <code>10 &times; 10 &times; (4 / 12) = 33.33 cu ft</code> (<code>1.23 yd³</code> or <code>0.94 m³</code>).</li>
        <li>With 5% margin: <code>33.33 &times; 1.05 = 35.0 cu ft</code> (<code>1.30 yd³</code>).</li>
        <li>80 lb bags required: <code>ceil(35.0 / 0.60) = 59 bags</code>.</li>
      </ol>
    `,
    tips: [
      "Once a pour exceeds roughly 1.5 cubic yards (about 68+ eighty-pound bags), ready-mix delivery is usually faster and more uniform than hand mixing.",
      "Always verify structural slab thickness and reinforcement requirements with local building codes."
    ]
  },

  "wallpaper-calculator": {
    seoTitle: "Wallpaper Calculator — Rolls Needed & Pattern Repeat | BuildMath.site",
    seoDesc:
      "Calculate how many rolls of wallpaper you need based on total wall width, ceiling height, roll dimensions, and pattern repeat.",
    h1: "Wallpaper Calculator",
    subtitle: "Compute vertical drops and whole wallpaper rolls while factoring in pattern repeats and trimming margins.",
    formHtml: `
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="wall-width">Total Wall Width</label>
          <div class="input-group">
            <input id="wall-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
          <div class="field-hint">Sum of wall lengths to paper</div>
        </div>
        <div class="calc-field">
          <label for="wall-height">Wall Height</label>
          <div class="input-group">
            <input id="wall-height" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="deduct-width">Door / Window Width Deduction</label>
          <div class="input-group">
            <input id="deduct-width" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="roll-width">Roll Width</label>
          <div class="input-group">
            <input id="roll-width" type="number" step="any" min="1" required>
            <span class="input-unit" data-unit-label="small">in</span>
          </div>
          <div class="field-hint">Standard US/Euro: 20.5 in (52 cm)</div>
        </div>
        <div class="calc-field">
          <label for="roll-length">Roll Length</label>
          <div class="input-group">
            <input id="roll-length" type="number" step="any" min="1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
          <div class="field-hint">Standard double roll: 33 ft (10.05 m)</div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="pattern-repeat">Pattern Repeat</label>
          <div class="input-group">
            <input id="pattern-repeat" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="small">in</span>
          </div>
          <div class="field-hint">0 for solid/random match; check roll label</div>
        </div>
        <div class="calc-field">
          <label for="trim-allowance">Top &amp; Bottom Trim Allowance</label>
          <div class="input-group">
            <input id="trim-allowance" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="small">in</span>
          </div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Vertical Strips Needed = ceil((Wall Width &minus; Deducted Width) / Roll Width)
Effective Drop Length = Wall Height + Trim Allowance + Pattern Repeat
Drops per Roll = floor(Roll Length / Effective Drop Length)
Rolls Needed = ceil(Vertical Strips Needed / Drops per Roll)</div>
    `,
    exampleHtml: `
      <p>For <strong>41 ft</strong> of net wall width at <strong>8 ft</strong> height, using a <strong>20.5 in &times; 33 ft</strong> roll with a <strong>12 in pattern repeat</strong> and <strong>4 in trim</strong>:</p>
      <ol>
        <li>Vertical strips needed: <code>ceil((41 &times; 12) / 20.5) = 24 strips</code>.</li>
        <li>Effective drop length: <code>8 ft + 4 in + 12 in = 9.33 ft</code>.</li>
        <li>Usable drops per roll: <code>floor(33 / 9.33) = 3 drops</code>.</li>
        <li>Rolls needed: <code>ceil(24 / 3) = 8 rolls</code> (plus 1 spare roll recommended).</li>
      </ol>
    `,
    tips: [
      "Order all wallpaper rolls at the same time from the same batch/run number to avoid subtle shade shifts.",
      "Do not deduct small windows aggressively—partial strips above and below frames still consume length."
    ]
  },

  "gravel-calculator": {
    seoTitle: "Gravel Calculator — Crushed Stone Volume & Weight (Tons/Tonnes) | BuildMath.site",
    seoDesc:
      "Estimate cubic yards, cubic meters, short tons, and metric tonnes of crushed stone, driveway gravel, or pea gravel by length, width, and depth.",
    h1: "Gravel Calculator",
    subtitle: "Calculate loose volume and approximate weight in US tons and metric tonnes for driveways, patios, and drainage trenches.",
    formHtml: `
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="length">Area Length</label>
          <div class="input-group">
            <input id="length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="width">Area Width</label>
          <div class="input-group">
            <input id="width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="depth">Layer Depth</label>
          <div class="input-group">
            <input id="depth" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="depth">in</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="stone-density">Aggregate Type (Bulk Density)</label>
          <div class="input-group">
            <select id="stone-density">
              <option value="1660">Crushed Limestone / Driveway Base (~1.40 tons/yd³)</option>
              <option value="1600">Pea Gravel / River Rock (~1.35 tons/yd³)</option>
              <option value="1780">Decomposed Granite / Dense Fines (~1.50 tons/yd³)</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="compaction-pct">Compaction &amp; Grade Margin</label>
          <div class="input-group">
            <input id="compaction-pct" type="number" step="1" min="0" max="50" required>
            <span class="input-unit">%</span>
          </div>
          <div class="field-hint">10%–15% for plate-compacted subbases</div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Net Volume (m³) = Length (m) &times; Width (m) &times; (Depth (cm) / 100)
Total Volume = Net Volume &times; (1 + Compaction% / 100)
Estimated Weight (kg) = Total Volume (m³) &times; Bulk Density (kg/m³)</div>
    `,
    exampleHtml: `
      <p>A <strong>24 ft &times; 12 ft</strong> driveway pad at <strong>4 in</strong> depth with <strong>10% compaction margin</strong> using crushed limestone (<code>1,660 kg/m³</code>):</p>
      <ol>
        <li>Net volume: <code>24 &times; 12 &times; (4 / 12) = 96 cu ft = 3.56 yd³</code>.</li>
        <li>With 10% compaction margin: <code>3.91 yd³</code> (<code>2.99 m³</code>).</li>
        <li>Estimated weight: <code>2.99 &times; 1,660 = 4,963 kg</code> (<code>5.47 US short tons</code>).</li>
      </ol>
    `,
    tips: [
      "Moisture content and stone size change bulk weight; ask your quarry for the exact ton-per-yard conversion of the specific aggregate.",
      "Always place geotextile fabric under driveway subbases over clay soil to prevent stone migration."
    ]
  },

  "mulch-calculator": {
    seoTitle: "Mulch Calculator — Cubic Yards, Cubic Meters & Bag Counts | BuildMath.site",
    seoDesc:
      "Calculate how many cubic yards, cubic meters, or 2 cu ft / 50 L bags of mulch your garden beds need at any depth.",
    h1: "Mulch Calculator",
    subtitle: "Estimate bulk cubic yards, cubic meters, and individual bags needed to refresh landscaping beds.",
    formHtml: `
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="length">Bed Length</label>
          <div class="input-group">
            <input id="length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="width">Bed Width</label>
          <div class="input-group">
            <input id="width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="depth">Mulch Depth</label>
          <div class="input-group">
            <input id="depth" type="number" step="any" min="0.5" required>
            <span class="input-unit" data-unit-label="depth">in</span>
          </div>
          <div class="field-hint">2–3 in (5–7.5 cm) typical</div>
        </div>
      </div>
      <div class="calc-field">
        <label for="bag-liters">Bag Size (for bagged orders)</label>
        <div class="input-group">
          <select id="bag-liters">
            <option value="56.633693">2 cu ft bag (56.6 L)</option>
            <option value="84.95054">3 cu ft bag (85.0 L)</option>
            <option value="50">50 L bag</option>
            <option value="70">70 L bag</option>
          </select>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Volume (ft³) = Length (ft) &times; Width (ft) &times; (Depth (in) / 12)
Cubic Yards = Volume (ft³) / 27  (1 yd³ = 13.5 bags of 2 cu ft)
Cubic Meters = Cubic Yards &times; 0.764555</div>
    `,
    exampleHtml: `
      <p>For a <strong>20 ft &times; 6 ft</strong> garden border (<code>120 sq ft</code>) covered <strong>3 in</strong> deep:</p>
      <ol>
        <li>Volume in cubic feet: <code>120 &times; (3 / 12) = 30 cu ft</code>.</li>
        <li>Bulk volume: <code>30 / 27 = 1.11 cubic yards</code> (<code>0.85 m³</code>).</li>
        <li>Bagged count (2 cu ft bags): <code>ceil(30 / 2) = 15 bags</code>.</li>
      </ol>
    `,
    tips: [
      "Keep mulch 2–3 inches back from tree trunks and house siding to avoid rot and pest bridging.",
      "Once a project reaches 2+ cubic yards (27+ bags of 2 cu ft), bulk delivery is usually noticeably cheaper."
    ]
  },

  "room-area-calculator": {
    seoTitle: "Room Area Calculator — Multi-Zone & L-Shaped Square Footage | BuildMath.site",
    seoDesc:
      "Calculate total square footage and square meters for rectangular, L-shaped, or multi-zone rooms with closets and obstructions.",
    h1: "Room Area Calculator",
    subtitle: "Add multiple rectangular zones for L-shaped rooms, alcoves, and hallways, plus optional area deductions.",
    formHtml: `
      <div class="sublist-box">
        <div class="sublist-head">
          <strong>Room Zones</strong>
          <button id="mn-add-zone" type="button" class="btn btn--ghost btn--sm">+ Add Zone</button>
        </div>
        <div id="mn-room-zones"></div>
      </div>
      <div class="calc-field">
        <label for="deduct-area">Deduction Area (Islands, Hearths, Cutouts)</label>
        <div class="input-group">
          <input id="deduct-area" type="number" step="any" min="0" required>
          <span class="input-unit" data-unit-label="area">sq ft</span>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Net Room Area = &Sigma; (Zone Length &times; Zone Width) &minus; Deducted Area
1 sq ft = 0.092903 m²  |  1 sq yd = 9 sq ft</div>
    `,
    exampleHtml: `
      <p>An L-shaped living/dining room split into <strong>Zone 1 (14 &times; 12 ft)</strong> and <strong>Zone 2 (8 &times; 6 ft)</strong> with a <strong>16 sq ft</strong> fireplace hearth deduction:</p>
      <ol>
        <li>Zone 1: <code>14 &times; 12 = 168 sq ft</code>.</li>
        <li>Zone 2: <code>8 &times; 6 = 48 sq ft</code>.</li>
        <li>Net area: <code>168 + 48 &minus; 16 = 200 sq ft</code> (<code>18.58 m²</code>).</li>
      </ol>
    `,
    tips: [
      "Sketch your floor plan on paper first and label each rectangle so nothing is counted twice.",
      "Keep kitchen islands as deductions only if flooring will not run underneath them."
    ]
  },

  "square-feet-to-square-meters": {
    seoTitle: "Square Feet to Square Meters Converter (sq ft ↔ m²) | BuildMath.site",
    seoDesc:
      "Convert accurately between square feet (sq ft) and square meters (m²), plus square yards and square inches for home projects.",
    h1: "Square Feet to Square Meters Converter",
    subtitle: "Instant bidirectional conversion between square feet (sq ft) and square meters (m²) using the exact international standard.",
    formHtml: `
      <div class="calc-field">
        <label for="area-value">Area Value to Convert</label>
        <div class="input-group">
          <input id="area-value" type="number" step="any" min="0" required>
          <span class="input-unit" data-unit-label="conv">sq ft</span>
        </div>
        <div class="field-hint">Switch between Imperial (sq ft &rarr; m²) and Metric (m² &rarr; sq ft) above.</div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">1 international foot = 0.3048 meters (exact)
1 square foot = 0.3048&sup2; = 0.09290304 square meters
1 square meter = 10.76391042 square feet</div>
    `,
    exampleHtml: `
      <p>Converting a <strong>250 sq ft</strong> living room or a <strong>25 m²</strong> tile order:</p>
      <ul>
        <li><code>250 sq ft &times; 0.09290304 = 23.23 m²</code></li>
        <li><code>25 m² &times; 10.76391042 = 269.10 sq ft</code></li>
      </ul>
    `,
    tips: [
      "Quick mental check: divide square feet by 10.76 (or roughly 10.8) to estimate square meters.",
      "Always verify whether product prices are quoted per square foot, per square meter, or per full box."
    ]
  },

  "cubic-yard-calculator": {
    seoTitle: "Cubic Yard Calculator — yd³, ft³, m³ & Liters Volume | BuildMath.site",
    seoDesc:
      "Calculate bulk volume in cubic yards, cubic feet, cubic meters, and liters for topsoil, sand, concrete, and excavations.",
    h1: "Cubic Yard Calculator",
    subtitle: "Convert length, width, and depth (or circular diameter) into cubic yards, cubic feet, and cubic meters.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="shape">Shape</label>
          <div class="input-group">
            <select id="shape">
              <option value="rect">Rectangular Box / Bed</option>
              <option value="cylinder">Circular Area / Cylinder</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="quantity">Quantity</label>
          <div class="input-group">
            <input id="quantity" type="number" step="1" min="1" required>
            <span class="input-unit">units</span>
          </div>
        </div>
      </div>

      <div data-shape-group="rect" class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="length">Length</label>
          <div class="input-group">
            <input id="length" type="number" step="any" min="0.01">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="width">Width</label>
          <div class="input-group">
            <input id="width" type="number" step="any" min="0.01">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>

      <div data-shape-group="cylinder" class="calc-field" hidden>
        <label for="diameter">Diameter</label>
        <div class="input-group">
          <input id="diameter" type="number" step="any" min="0.01">
          <span class="input-unit" data-unit-label="len">ft</span>
        </div>
      </div>

      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="depth">Depth / Height</label>
          <div class="input-group">
            <input id="depth" type="number" step="any" min="0.01" required>
          </div>
        </div>
        <div class="calc-field">
          <label for="depth-unit">Depth Unit</label>
          <div class="input-group">
            <select id="depth-unit">
              <option value="in">Inches (in)</option>
              <option value="ft">Feet (ft)</option>
              <option value="cm">Centimeters (cm)</option>
              <option value="m">Meters (m)</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Buffer / Margin</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="50" required>
            <span class="input-unit">%</span>
          </div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Rectangular Volume = Length &times; Width &times; Depth
Cylinder Volume = &pi; &times; (Diameter / 2)&sup2; &times; Depth
1 cubic yard = 27 cubic feet = 0.764555 cubic meters</div>
    `,
    exampleHtml: `
      <p>Filling a <strong>12 ft &times; 10 ft</strong> raised bed with <strong>6 in</strong> (<code>0.5 ft</code>) of topsoil:</p>
      <ol>
        <li>Cubic feet: <code>12 &times; 10 &times; 0.5 = 60 cu ft</code>.</li>
        <li>Cubic yards: <code>60 / 27 = 2.22 yd³</code> (<code>1.70 m³</code>).</li>
      </ol>
    `,
    tips: [
      "Remember that loose bulk soil and mulch settle slightly after watering—adding a 5%–10% buffer helps maintain finished height.",
      "Always double-check whether your depth was measured in inches or feet before dividing by 27."
    ]
  },

  "siding-calculator": {
    seoTitle: "Siding Calculator — Wall Area, Gables & Siding Squares | BuildMath.site",
    seoDesc:
      "Estimate exterior house siding in squares (100 sq ft), square meters, and cartons with triangular gable walls and window deductions.",
    h1: "Siding Calculator",
    subtitle: "Calculate net exterior facade area including triangular gable peaks, door/window deductions, and siding squares.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="wall-width">Total Rectangular Wall Width</label>
          <div class="input-group">
            <input id="wall-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="wall-height">Wall Height (Eave Height)</label>
          <div class="input-group">
            <input id="wall-height" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--3">
        <div class="calc-field">
          <label for="gable-count">Number of Gables</label>
          <div class="input-group">
            <input id="gable-count" type="number" step="1" min="0" required>
            <span class="input-unit">qty</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="gable-width">Gable Base Width</label>
          <div class="input-group">
            <input id="gable-width" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="gable-height">Gable Peak Height</label>
          <div class="input-group">
            <input id="gable-height" type="number" step="any" min="0" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="doors">Exterior Doors</label>
          <div class="input-group">
            <input id="doors" type="number" step="1" min="0" required>
            <span class="input-unit">qty</span>
          </div>
          <div class="field-hint">Deducts 20 sq ft (1.86 m²) each</div>
        </div>
        <div class="calc-field">
          <label for="windows">Windows</label>
          <div class="input-group">
            <input id="windows" type="number" step="1" min="0" required>
            <span class="input-unit">qty</span>
          </div>
          <div class="field-hint">Deducts 15 sq ft (1.39 m²) each</div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="box-coverage">Coverage per Box / Carton</label>
          <div class="input-group">
            <input id="box-coverage" type="number" step="any" min="1" required>
            <span class="input-unit" data-unit-label="area">sq ft</span>
          </div>
          <div class="field-hint">100 sq ft = 1 siding square (9.29 m²)</div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Cut Waste Margin</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="50" required>
            <span class="input-unit">%</span>
          </div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Gross Area = (Wall Width &times; Wall Height) + (Gable Count &times; 0.5 &times; Gable Width &times; Gable Height)
Net Area = Gross Area &minus; Opening Deductions
Total With Waste = Net Area &times; (1 + Waste% / 100)
Siding Squares = Total With Waste (sq ft) / 100</div>
    `,
    exampleHtml: `
      <p>For <strong>40 ft</strong> of <strong>9 ft</strong> wall plus <strong>2 gables</strong> (<code>24 ft wide &times; 6 ft high</code>), <strong>1 door</strong>, <strong>4 windows</strong>, and <strong>10% waste</strong>:</p>
      <ol>
        <li>Wall rectangle: <code>40 &times; 9 = 360 sq ft</code>; two gables: <code>2 &times; 0.5 &times; 24 &times; 6 = 144 sq ft</code> (<code>504 sq ft</code> gross).</li>
        <li>Deductions: <code>20 + (4 &times; 15) = 80 sq ft</code> &rarr; <code>424 sq ft</code> net.</li>
        <li>With 10% waste: <code>466.4 sq ft = 4.66 siding squares</code> (5 cartons of 100 sq ft).</li>
      </ol>
    `,
    tips: [
      "Account separately for starter strips, J-channels around windows/doors, inside/outside corners, and soffit panels.",
      "Diagonal gable cuts generate higher scrap—use 12%–15% waste on homes with multiple steep dormers."
    ]
  },

  "insulation-calculator": {
    seoTitle: "Insulation Calculator — Batts, Rolls & Attic Area Coverage | BuildMath.site",
    seoDesc:
      "Calculate insulation packs or rolls needed for walls, floors, and attics by square footage, framing spacing (16 in / 24 in OC), and waste margin.",
    h1: "Insulation Calculator",
    subtitle: "Estimate fiberglass or mineral wool batts, rolls, and framing bays for walls, ceilings, and attics.",
    formHtml: `
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="area-length">Wall or Attic Length</label>
          <div class="input-group">
            <input id="area-length" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="area-width">Wall Height or Attic Width</label>
          <div class="input-group">
            <input id="area-width" type="number" step="any" min="0.1" required>
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="stud-spacing">Stud / Joist Spacing</label>
          <div class="input-group">
            <select id="stud-spacing">
              <option value="16in">16 in on center (~400 mm)</option>
              <option value="24in">24 in on center (~600 mm)</option>
            </select>
          </div>
        </div>
        <div class="calc-field">
          <label for="pack-coverage">Coverage per Pack / Roll</label>
          <div class="input-group">
            <input id="pack-coverage" type="number" step="any" min="1" required>
            <span class="input-unit" data-unit-label="area">sq ft</span>
          </div>
          <div class="field-hint">Check bag label (commonly 32–49 sq ft / 3–4.5 m²)</div>
        </div>
      </div>
      <div class="calc-row calc-row--2">
        <div class="calc-field">
          <label for="deduct-pct">Openings / Framing Deduction</label>
          <div class="input-group">
            <input id="deduct-pct" type="number" step="1" min="0" max="90" required>
            <span class="input-unit">%</span>
          </div>
          <div class="field-hint">0% for open attics; ~10%–15% for windowed walls</div>
        </div>
        <div class="calc-field">
          <label for="waste-pct">Cut &amp; Fit Margin</label>
          <div class="input-group">
            <input id="waste-pct" type="number" step="1" min="0" max="50" required>
            <span class="input-unit">%</span>
          </div>
        </div>
      </div>
    `,
    formulaHtml: `
      <div class="formula-box">Net Area = (Length &times; Width) &times; (1 &minus; Deduction% / 100)
Total Area = Net Area &times; (1 + Waste% / 100)
Packs / Rolls Needed = ceil(Total Area / Coverage per Pack)</div>
    `,
    exampleHtml: `
      <p>Insulating a <strong>40 ft &times; 24 ft</strong> attic floor (<code>960 sq ft</code>) with <strong>5% fit margin</strong> using rolls covering <strong>40 sq ft</strong> each:</p>
      <ol>
        <li>Total required coverage: <code>960 &times; 1.05 = 1,008 sq ft</code>.</li>
        <li>Packs or rolls needed: <code>ceil(1,008 / 40) = 26 packs</code>.</li>
      </ol>
    `,
    tips: [
      "Never compress fiberglass or mineral wool batts into shallow cavities—crushing reduces effective R-value.",
      "Verify required R-value and vapor-retarder orientation (faced vs. unfaced) for your climate zone before ordering."
    ]
  }
};

function enrichFormWithPresets(formHtml, slug) {
  const specs = [
    {
      id: "waste-pct",
      chips: [
        { label: "0%", val: "0" },
        { label: "10% Straight", val: "10" },
        { label: "15% Diagonal", val: "15" },
        { label: "20% Pattern", val: "20" }
      ]
    },
    {
      id: "coats",
      chips: [
        { label: "1 Coat", val: "1" },
        { label: "2 Coats", val: "2" },
        { label: "3 Coats", val: "3" }
      ]
    },
    {
      id: "compaction-pct",
      chips: [
        { label: "10% Standard", val: "10" },
        { label: "15% Heavy Base", val: "15" }
      ]
    }
  ];

  if (slug === "concrete-calculator") {
    specs.push({
      id: "thickness",
      chips: [
        { label: '4" / 10cm Patio', imp: "4", met: "10" },
        { label: '5" / 12.5cm Slab', imp: "5", met: "12.5" },
        { label: '6" / 15cm Drive', imp: "6", met: "15" }
      ]
    });
  }

  if (slug === "mulch-calculator" || slug === "gravel-calculator") {
    specs.push({
      id: "depth",
      chips: [
        { label: '2" / 5cm', imp: "2", met: "5" },
        { label: '3" / 7.5cm', imp: "3", met: "7.5" },
        { label: '4" / 10cm', imp: "4", met: "10" }
      ]
    });
  }

  let html = formHtml.replace(/type="number"/g, 'type="number" inputmode="decimal"');
  for (const spec of specs) {
    const chipsHtml = `<div class="preset-row" role="group" aria-label="Quick presets for ${spec.id}">${spec.chips
      .map((c) => {
        if (c.imp !== undefined) {
          return `<button type="button" class="preset-chip" data-set-target="${spec.id}" data-set-imperial="${c.imp}" data-set-metric="${c.met}" aria-pressed="false">${c.label}</button>`;
        }
        return `<button type="button" class="preset-chip" data-set-target="${spec.id}" data-set-val="${c.val}" aria-pressed="false">${c.label}</button>`;
      })
      .join("")}</div>`;
    const re = new RegExp(`(<div class="input-group">[\\s\\S]*?id="${spec.id}"[\\s\\S]*?<\\/div>)`);
    html = html.replace(re, `$1\n          ${chipsHtml}`);
  }
  return html;
}

calculators.forEach((calc) => {
  const spec = calculatorSpecs[calc.slug];
  const extra = calculatorExtras[calc.slug] || {};
  if (!spec) throw new Error(`Missing spec for ${calc.slug}`);

  const relatedCalcsHtml = (calc.relatedCalculators || [])
    .map((slug) => calcMap[slug])
    .filter(Boolean)
    .map((c) => `<li><a href="${c.url}">${escapeHtml(c.name)}</a></li>`)
    .join("\n            ");

  const relatedGuidesHtml = (calc.relatedGuides || [])
    .map((slug) => guideMap[slug])
    .filter(Boolean)
    .map((g) => `<li><a href="${g.url}">${escapeHtml(g.title)}</a></li>`)
    .join("\n            ");

  const roomHandoffHtml =
    calc.slug === "room-area-calculator"
      ? `<div class="room-handoff-bar">
          <span class="room-handoff-title">Use Area In Another Calculator</span>
          <div class="room-handoff-links">
            <a id="bm-handoff-tile" class="btn btn--ghost btn--sm" href="/calculators/tile-calculator/">Apply to Tile</a>
            <a id="bm-handoff-flooring" class="btn btn--ghost btn--sm" href="/calculators/flooring-calculator/">Apply to Flooring</a>
            <a id="bm-handoff-insulation" class="btn btn--ghost btn--sm" href="/calculators/insulation-calculator/">Apply to Insulation</a>
          </div>
        </div>`
      : "";

  const chartSectionHtml = extra.chartHtml
    ? `<h2>Quick-Reference Material Chart</h2>
        <p>${escapeHtml(extra.chartTitle || "Reference specifications")}</p>
        ${extra.chartHtml}`
    : "";

  const mistakesSectionHtml =
    extra.mistakes && extra.mistakes.length
      ? `<h2>Common Estimating Mistakes</h2>
        <ul>
          ${extra.mistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("\n          ")}
        </ul>`
      : "";

  const faqsSectionHtml =
    extra.faqs && extra.faqs.length
      ? `<h2>Frequently Asked Questions</h2>
        <div class="faq-list">
          ${extra.faqs
            .map(
              (item) => `<details class="faq-item">
            <summary>${escapeHtml(item.q)}</summary>
            <div class="faq-answer">
              <p>${escapeHtml(item.a)}</p>
            </div>
          </details>`
            )
            .join("\n          ")}
        </div>`
      : "";

  const scenariosSectionHtml =
    extra.scenarios && extra.scenarios.length
      ? `<div class="sidebar-panel scenario-box" style="margin-top: 1.5rem; margin-bottom: 1.5rem; background: var(--color-surface-muted);">
          <strong class="scenario-box-title" style="display: block; margin-bottom: 0.55rem; font-size: var(--text-sm); color: var(--color-navy-950);">Popular Project Size Presets</strong>
          <div class="cat-chip-links" aria-label="Popular project presets">
            ${extra.scenarios.map((s) => `<a class="cat-chip" href="index.html?${s.query}">${escapeHtml(s.label)}</a>`).join("\n            ")}
          </div>
        </div>`
      : "";

  const bodyHtml = `
<section class="page-header page-header--compact">
  <div class="container">
    <span class="pill" style="margin-bottom: 0.45rem;">${escapeHtml(calc.categoryName)}</span>
    <h1>${escapeHtml(spec.h1)}</h1>
    <p class="hero-lead">${escapeHtml(spec.subtitle)}</p>
  </div>
</section>

<section class="section section--tight">
  <div class="container">
    <div class="calc-workbench">
      <div class="calc-panel">
        <div class="calc-toolbar">
          <div class="unit-switch" role="group" aria-label="Measurement unit system">
            <button type="button" data-unit-btn="imperial" aria-pressed="true">${calc.slug === "square-feet-to-square-meters" ? "Imperial (sq ft &rarr; m&sup2;)" : "Imperial (ft / in)"}</button>
            <button type="button" data-unit-btn="metric" aria-pressed="false">${calc.slug === "square-feet-to-square-meters" ? "Metric (m&sup2; &rarr; sq ft)" : "Metric (m / cm)"}</button>
          </div>
          <button id="mn-calc-reset" type="button" class="btn btn--ghost btn--sm">Reset Defaults</button>
        </div>

        <form id="mn-calc-form" data-calc-slug="${calc.slug}" class="calc-fields" novalidate autocomplete="off">
          ${enrichFormWithPresets(spec.formHtml, calc.slug)}
          <div id="mn-calc-error" class="calc-error-summary" role="alert" hidden></div>
          <div class="calc-actions">
            <button type="submit" class="btn btn--primary">Calculate Estimate</button>
          </div>
        </form>

        ${roomHandoffHtml}

        ${
          calc.slug === "square-feet-to-square-meters"
            ? ""
            : `<details class="ft-in-helper">
          <summary>Feet &amp; Inches Quick Decimal Helper (ft' in&quot; &rarr; Decimal ft)</summary>
          <div class="ft-in-grid">
            <div class="calc-field">
              <label for="mn-ftin-ft">Feet</label>
              <input id="mn-ftin-ft" type="number" inputmode="decimal" min="0" value="12" aria-label="Whole feet">
            </div>
            <div class="calc-field">
              <label for="mn-ftin-in">Inches</label>
              <input id="mn-ftin-in" type="number" inputmode="decimal" min="0" max="11.99" step="0.25" value="6" aria-label="Remaining inches">
            </div>
            <div class="calc-field">
              <span class="small muted">Decimal Feet</span>
              <strong id="mn-ftin-out" style="display:block;padding-block:0.45rem;color:var(--color-navy-950);">12.5 ft</strong>
            </div>
            <div>
              <button id="mn-ftin-copy" type="button" class="btn btn--ghost btn--sm">Copy ft</button>
            </div>
          </div>
        </details>`
        }
      </div>

      <aside class="calc-results" aria-live="polite" aria-label="Calculation Results">
        <div class="calc-results-head">
          <h2>Estimated Materials</h2>
          <div class="calc-result-actions">
            <button id="mn-save-job" type="button" class="btn-copy-result">+ Save to Job</button>
            <button id="mn-copy-result" type="button" class="btn-copy-result">Copy Summary</button>
            <button id="mn-share-result" type="button" class="btn-share-result">Share Link</button>
            <button id="mn-print-result" type="button" class="btn-print-result">Print Report</button>
          </div>
        </div>
        <div class="result-hero">
          <div class="result-hero-label">Recommended Quantity</div>
          <div id="mn-result-hero" class="result-hero-value">—</div>
          <div id="mn-result-sub" class="result-hero-sub">Adjust measurements to update live.</div>
        </div>
        <div id="mn-calc-schematic" class="calc-schematic-box"></div>
        <div id="mn-result-metrics" class="result-metrics"></div>
        <details class="result-budget">
          <summary>Optional Material Cost Estimator</summary>
          <div class="result-budget-body">
            <div>
              <label for="mn-unit-currency">Currency</label>
              <select id="mn-unit-currency">
                <option value="$" selected>USD $</option>
                <option value="€">EUR €</option>
                <option value="£">GBP £</option>
                <option value="CAD $">CAD $</option>
                <option value="MAD ">MAD</option>
              </select>
            </div>
            <div>
              <label for="mn-unit-price">Unit Price per Recommended Unit</label>
              <input id="mn-unit-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 42.50">
            </div>
            <div class="result-budget-total">
              <span>Estimated Material Cost</span>
              <strong id="mn-budget-total">$0.00</strong>
            </div>
          </div>
        </details>
        <details class="job-takeoff-box">
          <summary class="job-takeoff-head"><span><span class="job-takeoff-title">Saved Job Takeoff List</span> (<span id="mn-job-count">0</span>)</span></summary>
          <ul id="mn-job-list" class="job-takeoff-items"></ul>
          <div class="job-takeoff-footer">
            <button id="mn-job-copy-all" type="button" class="btn-copy-result">Copy All Items</button>
            <button id="mn-job-export-csv" type="button" class="btn-share-result">Export CSV</button>
            <button id="mn-job-clear" type="button" class="btn-print-result">Clear List</button>
          </div>
        </details>
        <p id="mn-result-note" class="result-note">
          Planning estimate only: actual quantities vary with site conditions, cut patterns, and product packaging. Verify manufacturer coverage before purchasing.
        </p>
      </aside>
    </div>

    ${renderAdSlot("calculatorBottom", "mn-ad-zone--inarticle")}

    <div class="article-layout" style="margin-top: 2rem;">
      <article class="prose">
        <h2>Formula &amp; Calculation Method</h2>
        ${spec.formulaHtml}

        <h2>Worked Practical Example</h2>
        ${spec.exampleHtml}

        ${chartSectionHtml}

        <h2>Practical Tips Before You Buy</h2>
        <ul>
          ${spec.tips.map((t) => `<li>${t}</li>`).join("\n          ")}
        </ul>

        ${mistakesSectionHtml}

        ${faqsSectionHtml}

        ${scenariosSectionHtml}

        <div class="callout callout--amber">
          <strong>Approximate Estimate Notice:</strong> All calculations assume standard rectangular/cylindrical geometry and uniform site conditions. Read our <a href="/legal/disclaimer/">Estimate Disclaimer</a> for full details.
        </div>

        ${renderAdSlot("calculatorEnd", "mn-ad-zone--inarticle")}
      </article>

      <aside>
        <div class="sidebar-panel">
          <h3>Related Calculators</h3>
          <ul class="sidebar-links">
            ${relatedCalcsHtml}
          </ul>
        </div>
        <div class="sidebar-panel">
          <h3>Related Guides</h3>
          <ul class="sidebar-links">
            ${relatedGuidesHtml}
          </ul>
        </div>
        ${renderAdSlot("calculatorSidebar", "mn-ad-zone--sidebar")}
      </aside>
    </div>
  </div>
</section>
`;

  const seoTitle = extra.seoTitle || spec.seoTitle;
  const seoDesc = extra.seoDesc || spec.seoDesc;
  const screenshotUrl = extra.ogImage
    ? `https://buildmath.site${extra.ogImage}`
    : "https://buildmath.site/assets/images/hero-blueprint.webp";

  const webAppSchema = {
    "@type": "WebApplication",
    "@id": `https://buildmath.site${calc.url}#webapp`,
    name: `${calc.name} — BuildMath.site`,
    url: `https://buildmath.site${calc.url}`,
    description: seoDesc,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    dateModified: `${new Date().toISOString().slice(0, 10)}T08:00:00Z`,
    browserRequirements: "Requires JavaScript. Works in modern desktop and mobile browsers.",
    screenshot: screenshotUrl,
    featureList: [
      "Dual Imperial (ft/in) and Metric (m/cm) calculation engine",
      "Dynamic blueprint schematic diagram preview",
      "Waste, compaction, and box/bag yield breakdown",
      "Multi-item saved Job Takeoff list with CSV export",
      "Optional unit cost estimator in USD, EUR, GBP, CAD, and MAD"
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    creator: { "@id": "https://buildmath.site/#organization" },
    publisher: { "@id": "https://buildmath.site/#organization" }
  };

  writePage(
    `calculators/${calc.slug}/index.html`,
    renderDocument({
      title: seoTitle,
      description: seoDesc,
      canonicalPath: calc.url,
      ogImage: extra.ogImage || "/assets/images/hero-blueprint.webp",
      ogImageWidth: extra.ogWidth || 760,
      ogImageHeight: extra.ogHeight || 540,
      ogImageAlt: extra.ogImageAlt || `${calc.name} diagram and estimator`,
      stylesheets: ["/assets/css/calculator.css"],
      scripts: [
        "/assets/js/calc-formulas.js",
        "/assets/js/calc-diagrams.js",
        "/assets/js/calc-core.js",
        `/assets/js/calculators/${calc.slug}.js`
      ],
      schemaGraph: [webAppSchema],
      faqItems: extra.faqs || [],
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Calculators", url: "/calculators/" },
        { name: calc.categoryName, url: `/categories/${calc.category}/` },
        { name: calc.name, url: calc.url }
      ],
      bodyHtml
    })
  );
});

console.log(`Built all ${calculators.length} calculator pages.`);

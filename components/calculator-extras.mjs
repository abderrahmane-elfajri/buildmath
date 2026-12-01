export const calculatorExtras = {
  "tile-calculator": {
    seoTitle: "Tile Calculator — Tiles, Boxes & Waste | BuildMath",
    seoDesc:
      "Calculate exact tile counts, carton quantities, grout-joint allowances, and pattern waste percentages for floors, walls, and backsplashes.",
    chartTitle: "Common Tile Sizes & Typical Carton Coverage",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Nominal Tile Size</th><th>Metric Equivalent</th><th>Approx. Area / Tile</th><th>Suggested Waste %</th></tr></thead>
      <tbody>
        <tr><td><strong>12 &times; 12 in</strong></td><td>30 &times; 30 cm</td><td>1.00 sq ft (0.09 m²)</td><td>10% straight / 15% diagonal</td></tr>
        <tr><td><strong>12 &times; 24 in</strong></td><td>30 &times; 60 cm</td><td>2.00 sq ft (0.18 m²)</td><td>10%–15% staggered brick</td></tr>
        <tr><td><strong>18 &times; 18 in</strong></td><td>45 &times; 45 cm</td><td>2.25 sq ft (0.20 m²)</td><td>12%–15%</td></tr>
        <tr><td><strong>24 &times; 24 in</strong></td><td>60 &times; 60 cm</td><td>4.00 sq ft (0.36 m²)</td><td>15% large-format rooms</td></tr>
        <tr><td><strong>3 &times; 6 in Subway</strong></td><td>7.5 &times; 15 cm</td><td>0.125 sq ft (0.011 m²)</td><td>10% grid / 15%–20% herringbone</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Ordering exact net area without adding perimeter cut waste (even square rooms waste 5%–10% on edge rips).",
      "Assuming a nominal '12×24 in' box contains exactly 2.00 sq ft per tile—European metric molds often pack 15.5 sq ft per box rather than 16 sq ft.",
      "Mixing boxes from different production dye lots or caliber batches, which creates visible shade lines across wide floors."
    ],
    faqs: [
      {
        q: "How much extra tile should I order for waste and spares?",
        a: "Order 10% extra for standard straight grid layouts, 12% for running-bond staggered rows, and 15%–20% for diagonal, herringbone, or large-format 24×48 inch planks."
      },
      {
        q: "Does grout line width change the tile count significantly?",
        a: "Yes for small formats like 3×6 inch subway or mosaic sheets, where a 1/8 inch (3 mm) joint adds 4%–8% spacing; on large 24×24 inch tiles the difference is minor."
      },
      {
        q: "Should I check square footage or piece count on tile cartons?",
        a: "Always verify both printed square footage/meters and piece count on the actual carton label before checkout, then round up to full cartons."
      }
    ]
  },

  "paint-calculator": {
    seoTitle: "Paint Calculator — Gallons, Liters & Coats | BuildMath",
    seoDesc:
      "Calculate gallons and liters of interior or exterior paint for walls and ceilings with custom coats, spread rates, and opening deductions.",
    chartTitle: "Typical Paint Spread Rates by Surface Texture",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Wall / Substrate Type</th><th>Imperial Spread Rate</th><th>Metric Spread Rate</th><th>Primer Guidance</th></tr></thead>
      <tbody>
        <tr><td><strong>Previously Painted Smooth Drywall</strong></td><td>350–400 sq ft / gal</td><td>8.6–9.8 m² / L</td><td>Spot prime repairs only</td></tr>
        <tr><td><strong>New Bare Drywall / Skim Coat</strong></td><td>250–300 sq ft / gal</td><td>6.1–7.4 m² / L</td><td>1 coat PVA drywall primer required</td></tr>
        <tr><td><strong>Light Textured / Orange Peel</strong></td><td>300–350 sq ft / gal</td><td>7.4–8.6 m² / L</td><td>Use 3/8"–1/2" nap roller</td></tr>
        <tr><td><strong>Rough Masonry / Brick / Stucco</strong></td><td>150–250 sq ft / gal</td><td>3.7–6.1 m² / L</td><td>Block filler + elastomer recommended</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Counting paint-and-primer-in-one cans at full 400 sq ft/gal rates over fresh drywall mud—unprimed gypsum absorbs up to 30% more coating.",
      "Forgetting to keep ceiling paint separate (flat ceiling white usually comes in its own dedicated buckets rather than wall eggshell or satin).",
      "Underestimating coverage jumps when switching from dark navy/red walls to bright off-white."
    ],
    faqs: [
      {
        q: "How many coats of paint should I budget for?",
        a: "Plan 2 full finish coats for uniform color richness, sheen consistency, and washability. Dramatic color changes or bare drywall often need 1 dedicated primer coat plus 2 finish coats."
      },
      {
        q: "How much area do standard interior doors and windows deduct?",
        a: "A standard interior door deducts roughly 21 sq ft (1.95 m²) and an average residential window deducts about 15 sq ft (1.40 m²)."
      },
      {
        q: "Should I round up partial gallons or buy a 5-gallon pail?",
        a: "If you need 2.2 gallons, buy 3 single gallons or 2 gallons plus 1 quart. Projects exceeding 4 gallons of the exact same wall sheen usually save money with a 5-gallon (18.9 L) bucket."
      }
    ]
  },

  "flooring-calculator": {
    seoTitle: "Flooring Calculator — Planks, Boxes & Waste | BuildMath",
    seoDesc:
      "Estimate square footage, square meters, cut-waste margins, and whole cartons needed for hardwood, laminate, or luxury vinyl plank.",
    chartTitle: "Recommended Flooring Waste by Installation Layout",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Layout / Room Shape</th><th>Waste Margin</th><th>Typical Causes of Scrap</th></tr></thead>
      <tbody>
        <tr><td><strong>Straight Plank in Rectangular Room</strong></td><td>10%</td><td>Starter/end row rips and narrow doorway cuts</td></tr>
        <tr><td><strong>Multiple Alcoves / Closets / Bay Windows</strong></td><td>12%</td><td>Frequent irregular edge cuts and end-joint staggers</td></tr>
        <tr><td><strong>Diagonal (45&deg;) Plank / Parquet Pattern</strong></td><td>15%–20%</td><td>Angled corner offcuts cannot be flipped cleanly</td></tr>
        <tr><td><strong>Long Wide Planks (7&times;60 in+)</strong></td><td>12%–15%</td><td>Strict minimum stagger rules create longer offcuts</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Subtracting perimeter expansion gaps (1/4 to 3/8 inch) from room dimensions—baseboards cover expansion space so full wall-to-wall dimensions apply.",
      "Using starter offcuts shorter than 8–12 inches (20–30 cm) on click-lock LVP, which weakens locking tongues.",
      "Forgetting closets, pantry floors, and stairway landing strips that match the main floor SKU."
    ],
    faqs: [
      {
        q: "Should I subtract the 1/4 inch expansion gap from my floor measurement?",
        a: "No. Expansion clearances sit under baseboards and shoe molding, so measure cleanly between finished wall surfaces without deducting the gap."
      },
      {
        q: "How many boxes of vinyl plank or laminate are typically in a room?",
        a: "Most LVP and laminate boxes cover 18–25 sq ft (1.7–2.3 m²). A 160 sq ft bedroom with 10% waste (176 sq ft) requires 9 boxes at 20 sq ft per box."
      },
      {
        q: "Do I need extra underlayment beyond the flooring total?",
        a: "Yes—order underlayment equal to 100% of net area plus roughly 5% for seam trims unless your planks have pre-attached acoustic backing."
      }
    ]
  },

  "concrete-calculator": {
    seoTitle: "Concrete Calculator — Yards, m³ & Bags | BuildMath",
    seoDesc:
      "Estimate cubic yards, cubic meters, and pre-mixed concrete bag counts (40, 50, 60, 80 lb or 20, 25 kg) for slabs, footings, and columns.",
    chartTitle: "Pre-Mixed Concrete Bag Yields & Yard Equivalents",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Bag Weight</th><th>Yield per Bag</th><th>Bags per 1 yd³</th><th>Bags per 1 m³</th></tr></thead>
      <tbody>
        <tr><td><strong>80 lb (36.3 kg)</strong></td><td>0.60 cu ft (17.0 L)</td><td>45 bags</td><td>~59 bags</td></tr>
        <tr><td><strong>60 lb (27.2 kg)</strong></td><td>0.45 cu ft (12.7 L)</td><td>60 bags</td><td>~79 bags</td></tr>
        <tr><td><strong>50 lb (22.7 kg)</strong></td><td>0.375 cu ft (10.6 L)</td><td>72 bags</td><td>~94 bags</td></tr>
        <tr><td><strong>40 lb (18.1 kg)</strong></td><td>0.30 cu ft (8.5 L)</td><td>90 bags</td><td>~118 bags</td></tr>
        <tr><td><strong>25 kg Metric</strong></td><td>0.0125 m³ (12.5 L)</td><td>~61 bags</td><td>80 bags</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Entering slab thickness in inches while forgetting to divide by 12 (or entering 4 in instead of 0.333 ft), inflating volume twelve-fold.",
      "Pouring over ungraded dirt without a 5%–10% subgrade dip margin—running 4 bags short mid-pour causes weak cold joints.",
      "Hauling 80+ heavy bags by pickup when ready-mix truck delivery costs roughly the same with zero manual mixing fatigue."
    ],
    faqs: [
      {
        q: "How many 80 lb concrete bags make 1 cubic yard?",
        a: "Approximately 45 eighty-pound bags equal 1 cubic yard (27 cubic feet / 0.60 cu ft per bag). Add 5%–10% extra for uneven formwork."
      },
      {
        q: "How thick should a concrete patio or shed slab be?",
        a: "Most walkways, patios, and light shed pads are poured 4 inches (10 cm) thick over compacted crushed gravel; driveways supporting heavy vehicles typically use 5–6 inches."
      },
      {
        q: "When should I order a ready-mix truck instead of mixing bags?",
        a: "Around 1.5 to 2 cubic yards (68–90 eighty-pound bags), a ready-mix delivery truck eliminates hours of mixing and avoids cold joints."
      }
    ]
  },

  "wallpaper-calculator": {
    seoTitle: "Wallpaper Calculator — Rolls & Repeat Math | BuildMath",
    seoDesc:
      "Calculate exact wallpaper rolls, vertical strips, and drop-match allowances by total wall width, ceiling height, and pattern repeat.",
    chartTitle: "Standard Wallpaper Bolt Dimensions & Pattern Match Losses",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Roll Format</th><th>Typical Width</th><th>Roll Length</th><th>Drop Strategy</th></tr></thead>
      <tbody>
        <tr><td><strong>US Double Roll (Bolt)</strong></td><td>20.5 in (52 cm)</td><td>33 ft (10.05 m)</td><td>Usually 3 drops on 8 ft walls</td></tr>
        <tr><td><strong>European Standard Roll</strong></td><td>20.8 in (53 cm)</td><td>32.9 ft (10.05 m)</td><td>Always match batch/run numbers</td></tr>
        <tr><td><strong>Wide Commercial Vinyl</strong></td><td>27 in (68.6 cm)</td><td>27 ft (8.2 m)</td><td>Confirm pattern repeat drop offset</td></tr>
        <tr><td><strong>Random / Solid Texture</strong></td><td>Any</td><td>Any</td><td>0 repeat waste; add 4 in top/bottom trim</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Dividing wall area by roll area—vertical strip alignment with an 18–24 inch pattern repeat often lowers yield from 4 strips per roll to just 2.",
      "Deducting small windows completely; you still hang full ceiling-to-baseboard drops and trim around window openings.",
      "Buying rolls from two separate store orders without verifying identical dye-lot batch numbers."
    ],
    faqs: [
      {
        q: "How does pattern repeat change how many wallpaper rolls I need?",
        a: "Each patterned vertical drop must add up to one full pattern repeat plus 4 inches of top/bottom trim allowance so motifs align horizontally across seams."
      },
      {
        q: "What is the difference between a single roll and a double roll?",
        a: "Wallpaper is often priced per single roll (~16.5 ft long) but packaged and sold in continuous double bolts (33 ft / 10.05 m) so you cut 8–9 ft walls without short waste."
      },
      {
        q: "Should I subtract doors and windows before ordering?",
        a: "Only deduct wide floor-to-ceiling openings or full door widths conservatively; keeping standard windows as safety margin protects against drop mis-cuts."
      }
    ]
  },

  "gravel-calculator": {
    seoTitle: "Gravel Calculator — Volume, Tons & Tonnes | BuildMath",
    seoDesc:
      "Calculate crushed stone, pea gravel, and driveway subbase volume in cubic yards, cubic meters, short tons, and metric tonnes with ease.",
    chartTitle: "Recommended Crushed Stone Depths & Bulk Weights",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Project Application</th><th>Recommended Depth</th><th>Compaction Margin</th><th>Typical Density</th></tr></thead>
      <tbody>
        <tr><td><strong>Walkways & Garden Paths</strong></td><td>2–3 in (5–7.5 cm)</td><td>10%</td><td>~1.35 tons/yd³ (1,600 kg/m³)</td></tr>
        <tr><td><strong>Patio / Paver Subbase</strong></td><td>4–6 in (10–15 cm)</td><td>12%–15%</td><td>~1.40 tons/yd³ (1,660 kg/m³)</td></tr>
        <tr><td><strong>Residential Driveway Base</strong></td><td>6–8 in (15–20 cm)</td><td>15%</td><td>~1.45–1.50 tons/yd³ (1,780 kg/m³)</td></tr>
        <tr><td><strong>French Drain Stone Trench</strong></td><td>12+ in (30+ cm)</td><td>5%–10%</td><td>Open-graded #57 stone</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Ordering loose gravel volume equal to excavated depth—vibratory plate compaction compresses crushed base stone by 10%–15%.",
      "Using smooth round pea gravel for driveways or paver bases; rounded stones roll under load instead of locking like angular crushed rock.",
      "Skipping geotextile filter fabric over wet clay soil, allowing mud to pump upward into the gravel over time."
    ],
    faqs: [
      {
        q: "How much does 1 cubic yard of gravel weigh?",
        a: "Dry-to-damp crushed limestone or granite averages 1.35 to 1.50 US short tons (2,700–3,000 lb) per cubic yard, or roughly 1,600–1,780 kg per cubic meter."
      },
      {
        q: "How much area does 1 ton of gravel cover at 3 inches deep?",
        a: "At 1.40 tons per cubic yard, 1 ton (~0.71 yd³) covers roughly 77 sq ft at 3 inches deep, or about 58 sq ft at 4 inches deep."
      },
      {
        q: "Why include a compaction percentage?",
        a: "Plate compactors settle loose crushed aggregate by 10%–15% to achieve load-bearing density, so ordering exact net depth leaves the surface low."
      }
    ]
  },

  "mulch-calculator": {
    seoTitle: "Mulch Calculator — Cubic Yards, m³ & Bags | BuildMath",
    seoDesc:
      "Estimate cubic yards, cubic meters, and 2 cu ft / 50 L bags of mulch needed for landscaping and garden beds by length, width, and depth.",
    chartTitle: "Mulch Coverage per Cubic Yard & Bag Breakdown",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Layer Depth</th><th>Coverage / 1 yd³</th><th>Coverage / 1 m³</th><th>2 cu ft Bags / 1 yd³</th></tr></thead>
      <tbody>
        <tr><td><strong>1 inch (2.5 cm) Top-Up</strong></td><td>324 sq ft</td><td>40 m²</td><td>13.5 bags</td></tr>
        <tr><td><strong>2 inches (5 cm) Maintenance</strong></td><td>162 sq ft</td><td>20 m²</td><td>13.5 bags</td></tr>
        <tr><td><strong>3 inches (7.5 cm) New Beds</strong></td><td>108 sq ft</td><td>13.3 m²</td><td>13.5 bags</td></tr>
        <tr><td><strong>4 inches (10 cm) Playground / Deep</strong></td><td>81 sq ft</td><td>10 m²</td><td>13.5 bags</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Piling mulch into deep 'volcano' mounds against tree bark, which traps moisture, invites borers, and suffocates shallow roots.",
      "Buying 40+ individual bags at retail markup when 3 cubic yards delivered in bulk saves both lifting time and money.",
      "Spreading mulch thinner than 2 inches over bare soil, allowing weed seeds enough sunlight to germinate."
    ],
    faqs: [
      {
        q: "How many 2 cu ft bags equal 1 cubic yard of mulch?",
        a: "Exactly 13.5 standard 2-cubic-foot bags equal 1 cubic yard (27 cu ft). In metric, 20 bags of 50 liters equal 1 cubic meter (1,000 L)."
      },
      {
        q: "How deep should I spread mulch in flower beds?",
        a: "Aim for 2 to 3 inches (5 to 7.5 cm) over bare soil, and apply only 1 to 2 inches when refreshing beds that already hold settled mulch."
      },
      {
        q: "When is bulk mulch delivery cheaper than bagged mulch?",
        a: "Above roughly 2 to 2.5 cubic yards (27–34 bags), dump delivery from a local landscape yard is typically much faster and lower cost per yard."
      }
    ]
  },

  "room-area-calculator": {
    seoTitle: "Room Area Calculator — L-Shape & Zones | BuildMath",
    seoDesc:
      "Calculate total net square footage and square meters for rectangular, L-shaped, alcove, and multi-zone rooms with island deductions.",
    chartTitle: "Common Residential Room Footprints & Metric Equivalents",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Typical Space</th><th>Common Dimensions</th><th>Imperial Area</th><th>Metric Area</th></tr></thead>
      <tbody>
        <tr><td><strong>Powder Room / Half Bath</strong></td><td>5 &times; 8 ft</td><td>40 sq ft</td><td>3.72 m²</td></tr>
        <tr><td><strong>Standard Bedroom</strong></td><td>12 &times; 10 ft</td><td>120 sq ft</td><td>11.15 m²</td></tr>
        <tr><td><strong>Primary Suite + Alcove</strong></td><td>(14 &times; 12) + (6 &times; 5) ft</td><td>210 sq ft</td><td>19.51 m²</td></tr>
        <tr><td><strong>Two-Car Garage</strong></td><td>20 &times; 22 ft</td><td>440 sq ft</td><td>40.88 m²</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Overlapping Zone 1 and Zone 2 rectangles at inside L-corners—mark masking tape on the floor so shared corners aren't counted twice.",
      "Deducting built-in islands or vanities when installers actually plan to run continuous flooring or tile underneath.",
      "Entering inches directly after a decimal point (e.g., typing 12.6 for 12 ft 6 in instead of 12.5 ft)."
    ],
    faqs: [
      {
        q: "How do I measure an L-shaped room cleanly?",
        a: "Split the floor plan along an imaginary straight line into two separate non-overlapping rectangles (Zone 1 and Zone 2), enter both into the Room Area Calculator, and add closets as Zone 3."
      },
      {
        q: "Should kitchen islands be entered as deductions?",
        a: "Only deduct fixed cabinets, islands, or fireplace hearths if flooring/tile stops cleanly at their perimeter trim rather than running underneath."
      },
      {
        q: "Can I add extra waste percentage on top of room area?",
        a: "Keep your Room Area Calculator output strictly net, then pass that net area into our Tile, Flooring, or Insulation calculators where trade waste percentages are applied once."
      }
    ]
  },

  "square-feet-to-square-meters": {
    seoTitle: "Sq Ft to Sq Meters Converter (ft² ↔ m²) | BuildMath",
    seoDesc:
      "Convert accurately between square feet (sq ft) and square meters (m²), square yards, square inches, and acres with reference tables.",
    chartTitle: "Quick Field Conversion Chart (sq ft ↔ m²)",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Square Feet (sq ft)</th><th>Square Meters (m²)</th><th>Square Yards (sq yd)</th></tr></thead>
      <tbody>
        <tr><td><strong>10 sq ft</strong></td><td>0.929 m²</td><td>1.11 sq yd</td></tr>
        <tr><td><strong>50 sq ft</strong></td><td>4.645 m²</td><td>5.56 sq yd</td></tr>
        <tr><td><strong>100 sq ft</strong></td><td>9.290 m²</td><td>11.11 sq yd</td></tr>
        <tr><td><strong>250 sq ft</strong></td><td>23.226 m²</td><td>27.78 sq yd</td></tr>
        <tr><td><strong>500 sq ft</strong></td><td>46.452 m²</td><td>55.56 sq yd</td></tr>
        <tr><td><strong>1,000 sq ft</strong></td><td>92.903 m²</td><td>111.11 sq yd</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Dividing square feet by 3.2808 (the linear conversion factor for feet-to-meters) instead of 10.76391—area scales by length squared (3.2808²).",
      "Confusing price-per-square-meter imported tile quotes with price-per-square-foot domestic quotes.",
      "Rounding conversion factors early before multiplying across multi-box orders."
    ],
    faqs: [
      {
        q: "How many square feet are in 1 square meter?",
        a: "One square meter equals 10.76391 square feet (based on the exact international foot of 0.3048 meters)."
      },
      {
        q: "How do I convert square feet to square meters quickly?",
        a: "Multiply square feet by 0.092903 (or divide by 10.764). For a quick rough estimate on a jobsite, divide square feet by 11."
      },
      {
        q: "Why do European flooring and tile boxes list m² instead of sq ft?",
        a: "International porcelain tile and engineered wood cartons print net metric coverage (such as 1.44 m²). Multiplying m² × 10.764 converts carton coverage into sq ft."
      }
    ]
  },

  "cubic-yard-calculator": {
    seoTitle: "Cubic Yard Calculator — yd³, m³ & Liters | BuildMath",
    seoDesc:
      "Calculate bulk volume in cubic yards, cubic feet, cubic meters, and liters for topsoil, sand, concrete, mulch, and trench excavations.",
    chartTitle: "Cubic Yard & Cubic Meter Volume Reference",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Area Size</th><th>At 3 in (7.5 cm)</th><th>At 4 in (10 cm)</th><th>At 6 in (15 cm)</th></tr></thead>
      <tbody>
        <tr><td><strong>100 sq ft (9.29 m²)</strong></td><td>0.93 yd³ (0.71 m³)</td><td>1.23 yd³ (0.94 m³)</td><td>1.85 yd³ (1.42 m³)</td></tr>
        <tr><td><strong>200 sq ft (18.58 m²)</strong></td><td>1.85 yd³ (1.42 m³)</td><td>2.47 yd³ (1.89 m³)</td><td>3.70 yd³ (2.83 m³)</td></tr>
        <tr><td><strong>400 sq ft (37.16 m²)</strong></td><td>3.70 yd³ (2.83 m³)</td><td>4.94 yd³ (3.78 m³)</td><td>7.41 yd³ (5.66 m³)</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Multiplying feet × feet × inches directly without converting depth into feet first.",
      "Using loose cubic yard totals for compacted fill or clay soil haul-away without accounting for compaction (-12%) or excavation swell (+20%).",
      "Forgetting to switch Circular/Cylinder mode when estimating tree rings or post footings."
    ],
    faqs: [
      {
        q: "How many cubic feet are in 1 cubic yard?",
        a: "There are 27 cubic feet (3 ft × 3 ft × 3 ft) in 1 cubic yard, which equals 0.764555 cubic meters or 764.55 liters."
      },
      {
        q: "How many square feet does 1 cubic yard cover?",
        a: "One cubic yard covers 162 sq ft at 2 inches deep, 108 sq ft at 3 inches deep, 81 sq ft at 4 inches deep, and 54 sq ft at 6 inches deep."
      },
      {
        q: "How do I estimate circular planters or column footings?",
        a: "Choose Circular Area / Cylinder in the Shape dropdown and enter Diameter and Depth; the tool computes π × r² × depth automatically."
      }
    ]
  },

  "siding-calculator": {
    seoTitle: "Siding Calculator — Wall Area & Squares | BuildMath",
    seoDesc:
      "Calculate exterior siding squares (100 sq ft), square meters, and cartons with triangular gable peaks, doors, windows, and waste margin.",
    chartTitle: "Siding Coverage Units & Cut-Waste Benchmarks",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Facade Style</th><th>Suggested Waste %</th><th>Unit Reference</th></tr></thead>
      <tbody>
        <tr><td><strong>Simple Rectangular Ranch</strong></td><td>10%</td><td>1 square = 100 sq ft (9.29 m²)</td></tr>
        <tr><td><strong>Gable Roofs &amp; Dormers</strong></td><td>12%–15%</td><td>Gable area = 0.5 &times; base &times; rise</td></tr>
        <tr><td><strong>Multi-Story / Many Windows</strong></td><td>15%</td><td>Order J-channel &amp; corners separately</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Forgetting triangular gable peaks (0.5 × Base × Height) when ordering vinyl or fiber-cement lap panels.",
      "Applying only 5% waste on homes with steep roof slopes—diagonal rake cuts create triangular offcuts that cannot be reused cleanly.",
      "Assuming lap siding boxes include starter strips, undersill trim, J-channel around windows, and inside/outside corner posts."
    ],
    faqs: [
      {
        q: "What is 1 siding square?",
        a: "In North American estimating, 1 siding square equals 100 square feet (9.29 m²) of exterior wall area. Most vinyl siding cartons contain 2 squares (200 sq ft) or 1 square (100 sq ft)."
      },
      {
        q: "How do I measure triangular gable walls?",
        a: "Measure the horizontal base width at the top eave line and the vertical peak height from that base to the ridge. Multiply base × height × 0.5 per gable."
      },
      {
        q: "Does this calculator include trim accessories like J-channel?",
        a: "Panel square footage covers wall cladding; separately total door/window perimeters for J-channel, wall base linear feet for starter strips, and corner heights for corner posts."
      }
    ]
  },

  "insulation-calculator": {
    seoTitle: "Insulation Calculator — Batts, Rolls & Bays | BuildMath",
    seoDesc:
      "Calculate fiberglass or mineral wool batt packs, attic rolls, and stud bays for 16 in / 24 in OC (400 / 600 mm) framing with cut margins.",
    chartTitle: "Framing Spacing & Typical Insulation Pack Coverage",
    chartHtml: `<div class="table-wrap"><table>
      <thead><tr><th>Framing Spacing</th><th>Metric OC</th><th>Standard Batt Width</th><th>Typical Pack Coverage</th></tr></thead>
      <tbody>
        <tr><td><strong>16 in On Center</strong></td><td>~400 mm</td><td>15 in (380 mm)</td><td>32–40 sq ft (R-13 / R-15 / R-19)</td></tr>
        <tr><td><strong>24 in On Center</strong></td><td>~600 mm</td><td>23 in (585 mm)</td><td>48–75 sq ft (R-19 / R-30 attic)</td></tr>
        <tr><td><strong>Open Attic Cross-Layer</strong></td><td>Joist Tops</td><td>15 in or 24 in Rolls</td><td>Verify bag TDS per desired R-value</td></tr>
      </tbody>
    </table></div>`,
    mistakes: [
      "Forcing 23-inch batts into 14.5-inch cavities or squashing R-30 batts into shallow 2×4 walls—compressed insulation loses significant thermal R-value.",
      "Ordering 16 in OC batts for 24 in OC roof trusses, leaving wide thermal gaps along every bay.",
      "Skipping air-sealing around rim joists, electrical boxes, and top plates prior to laying batts."
    ],
    faqs: [
      {
        q: "Should I buy 15-inch or 23-inch wide insulation batts?",
        a: "Measure center-to-center stud spacing first: 16 in (400 mm) OC cavities take ~15 in wide batts, while 24 in (600 mm) OC framing takes ~23 in wide batts."
      },
      {
        q: "Should kraft-faced vapor barrier paper face inside or out?",
        a: "In cold climates where heat moves outward during winter, kraft facing generally faces the warm conditioned interior living space. Confirm local building code rules for your climate zone."
      },
      {
        q: "How much should I deduct for windows and framing studs?",
        a: "Use 0% deduction on open attic floors, and 10%–15% on exterior walls with doors and windows. Standard batt pack labels already account for typical stud thickness."
      }
    ]
  }
};

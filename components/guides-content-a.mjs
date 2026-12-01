export const guidesContentA = {
  "how-to-measure-a-room-accurately": {
    image: {
      src: "/assets/images/guide-room-measure.webp",
      alt: "Floor plan diagram showing an L-shaped room split into Zone 1 and Zone 2 rectangles",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Why Accurate Room Measuring Prevents Costly Over- and Under-Orders</h2>
      <p>Most renovation shortages happen before anyone opens a calculator—they start with a rushed tape measurement or an L-shaped room estimated by eye. Taking five extra minutes to sketch the space and split it into clean rectangles ensures your flooring, tile, and paint estimates stay accurate.</p>

      <h2>Step-by-Step Measuring Checklist</h2>
      <ol>
        <li><strong>Sketch the perimeter first:</strong> Draw a rough top-down outline on paper, marking doorways, closets, bay windows, and fixed islands.</li>
        <li><strong>Split irregular shapes into rectangles:</strong> Divide L-shaped living rooms, alcoves, and hallways into non-overlapping rectangular zones (Zone 1, Zone 2, Zone 3).</li>
        <li><strong>Measure along the baseboards at two points:</strong> Older homes rarely have perfectly square walls. Measure length and width twice and record the larger reading.</li>
        <li><strong>Include closets and doorway transitions:</strong> If flooring or tile will run into a closet or across a threshold, measure that rectangle separately and add it.</li>
        <li><strong>Record wall height separately for vertical surfaces:</strong> Measure floor-to-ceiling height in at least two corners if you are ordering paint, wallpaper, or wainscoting.</li>
      </ol>

      <h2>Formula for Multi-Zone Rooms</h2>
      <div class="formula-box">Total Net Area = (L1 &times; W1) + (L2 &times; W2) + &hellip; &minus; Excluded Cutouts</div>

      <h2>Worked Example (Imperial &amp; Metric)</h2>
      <p>Consider a primary bedroom (<strong>14 ft &times; 12 ft</strong> / <code>4.27 m &times; 3.66 m</code>) with a walk-in closet (<strong>6 ft &times; 5 ft</strong> / <code>1.83 m &times; 1.52 m</code>) and an alcove (<strong>4 ft &times; 3 ft</strong> / <code>1.22 m &times; 0.91 m</code>):</p>
      <ul>
        <li>Zone 1 (Main Bedroom): <code>14 &times; 12 = 168 sq ft</code> (<code>15.61 m²</code>)</li>
        <li>Zone 2 (Walk-In Closet): <code>6 &times; 5 = 30 sq ft</code> (<code>2.79 m²</code>)</li>
        <li>Zone 3 (Entry Alcove): <code>4 &times; 3 = 12 sq ft</code> (<code>1.11 m²</code>)</li>
        <li><strong>Total Net Area:</strong> <code>168 + 30 + 12 = 210 sq ft</code> (<code>19.51 m²</code>)</li>
      </ul>
      <p>Use our <a href="/calculators/room-area-calculator/">Room Area Calculator</a> to add up to 8 zones automatically, or convert existing blueprints with the <a href="/calculators/square-feet-to-square-meters/">Square Feet to Square Meters Converter</a>.</p>
    `,
    sources: [
      "Standard geometric area decomposition (sum of non-overlapping rectangles).",
      "International yard and pound agreement (1959): 1 international foot = 0.3048 meters exact."
    ],
    faqs: [
      {
        q: "Should I measure wall-to-wall or include baseboards?",
        a: "Measure cleanly along the baseboard perimeter between finished walls. Trim molding is installed over expansion gaps and does not reduce carpet, tile, or plank ordering length."
      },
      {
        q: "How do I enter inches on a decimal foot calculator?",
        a: "Divide remaining inches by 12 (for example, 6 inches = 0.5 ft, 3 inches = 0.25 ft), or use the built-in Feet & Inches Decimal Helper inside every BuildMath calculator."
      }
    ]
  },

  "understanding-tile-waste-factors": {
    image: {
      src: "/assets/images/guide-tile-patterns.webp",
      alt: "Comparison diagram of straight grid tile at 10% waste, running bond at 10-12% waste, and diagonal or herringbone at 15-20% waste",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Why You Should Never Order Exact Net Tile Area</h2>
      <p>Even in a perfectly rectangular bathroom, perimeter tiles almost always have to be trimmed to fit walls, vanity bases, or shower drains. Once a tile is cut on a wet saw or snap cutter, the offcut rarely fits another edge with matching factory bevels. Add occasional breakage during cutting or shipping, and ordering exact net area almost guarantees a shortage.</p>

      <h2>Recommended Waste Margins by Layout Pattern</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tile Layout Pattern</th>
              <th>Suggested Waste %</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Straight Grid (90&deg;)</strong></td>
              <td>10%</td>
              <td>Predictable square edge cuts; some offcuts can be reused on opposite walls.</td>
            </tr>
            <tr>
              <td><strong>Running Bond / Brick</strong></td>
              <td>10% – 12%</td>
              <td>Half-tile offsets at alternating rows generate extra end cuts.</td>
            </tr>
            <tr>
              <td><strong>Diagonal (45&deg;)</strong></td>
              <td>15%</td>
              <td>Every perimeter tile is cut on an angle, creating triangular scrap.</td>
            </tr>
            <tr>
              <td><strong>Herringbone / Chevron / Large Format</strong></td>
              <td>15% – 20%</td>
              <td>Complex angled intersections and large-format planks (24&times;48 in+) yield higher unusable scrap.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Formula &amp; Worked Example</h2>
      <div class="formula-box">Total Tile Area = Net Area &times; (1 + Waste% / 100)
Effective Tile Footprint = (Tile Length + Grout Gap) &times; (Tile Width + Grout Gap)
Cartons = ceil((Total Tile Area / Effective Tile Footprint) / Tiles per Carton)</div>
      <p>For a <strong>80 sq ft</strong> (<code>7.43 m²</code>) kitchen backsplash tiled diagonally at <strong>15% waste</strong> with <strong>3 &times; 6 in</strong> subway tiles and <strong>1/8 in</strong> grout joints: <code>80 &times; 1.15 = 92 sq ft</code> required before dividing by effective tile footprint in our <a href="/calculators/tile-calculator/">Tile Calculator</a>.</p>
      <p><strong>Pro Tip:</strong> Save at least 2 to 4 unopened spare tiles from the same dye-lot batch in dry storage for future plumbing or floor repairs.</p>
    `,
    sources: [
      "Industry installation practice for ceramic and porcelain tile layouts; always verify manufacturer carton square footage."
    ],
    faqs: [
      {
        q: "Does grout joint width change how many tiles I need?",
        a: "Slightly, yes. Wider 1/4-inch joints increase the effective footprint of small mosaic or subway tiles, whereas rectified large-format tiles use minimal 1/16–1/8 inch joints."
      },
      {
        q: "Should extra spare tiles be counted inside or on top of waste?",
        a: "Keep 2 to 4 uncut spare tiles from the same dye-lot box after tiling is done. Selecting 12%–15% waste on rectangular floors usually leaves a few intact spares."
      }
    ]
  },

  "how-much-paint-do-i-need": {
    image: {
      src: "/assets/images/cat-paint.webp",
      alt: "Wall elevation diagram showing door and window cutouts subtracted from gross wall area",
      width: 640,
      height: 400
    },
    sections: `
      <h2>Understanding Paint Coverage Rates</h2>
      <p>Most interior latex wall paints carry a label spread rate between <strong>350 and 400 sq ft per US gallon</strong> (roughly <strong>8.5 to 10 m² per liter</strong>) for a single coat on smooth, previously painted drywall. However, real-world coverage changes quickly depending on texture, color contrast, and primer.</p>

      <h2>Step-by-Step Wall &amp; Ceiling Paint Calculation</h2>
      <ol>
        <li><strong>Compute wall perimeter:</strong> Add all wall lengths (or <code>2 &times; (Length + Width)</code> for rectangular rooms).</li>
        <li><strong>Multiply by ceiling height:</strong> This gives gross wall area.</li>
        <li><strong>Subtract openings:</strong> Deduct roughly <code>21 sq ft</code> (<code>1.95 m²</code>) per standard door and <code>15 sq ft</code> (<code>1.40 m²</code>) per standard window.</li>
        <li><strong>Add the ceiling if painting it:</strong> Ceiling area equals <code>Length &times; Width</code> (usually painted with flat ceiling paint, estimated separately).</li>
        <li><strong>Multiply by number of coats:</strong> Plan on <strong>2 finish coats</strong> for uniform sheen and true color depth.</li>
      </ol>

      <h2>Formula &amp; Worked Example</h2>
      <div class="formula-box">Net Wall Area = (2 &times; (L + W) &times; H) &minus; Openings
Paint Volume = (Net Wall Area &times; Coats) / Spread Rate</div>
      <p>In a <strong>12 ft &times; 12 ft</strong> room with <strong>9 ft</strong> ceilings, <strong>1 door</strong>, and <strong>2 windows</strong> painted with <strong>2 coats</strong> at <strong>350 sq ft/gal</strong>:</p>
      <ul>
        <li>Gross wall area: <code>2 &times; (12 + 12) &times; 9 = 432 sq ft</code></li>
        <li>Openings: <code>21 + (2 &times; 15) = 51 sq ft</code> &rarr; Net = <code>381 sq ft</code></li>
        <li>Two coats: <code>381 &times; 2 = 762 sq ft</code> &rarr; <code>762 / 350 = 2.18 gallons</code> (<code>8.25 L</code>).</li>
      </ul>
      <p>Test your own room dimensions instantly with the <a href="/calculators/paint-calculator/">Paint Calculator</a>.</p>
    `,
    sources: [
      "Standard interior architectural coating spread rates (350–400 sq ft/gal); verify exact TDS/can label for specialty primers or masonry coatings."
    ],
    faqs: [
      {
        q: "Do I count primer separately from finish paint?",
        a: "Yes. Bare drywall, patched plaster, or drastic dark-to-light color changes need 1 dedicated coat of primer (counted at its own spread rate) followed by 2 coats of finish paint."
      },
      {
        q: "Why round up to whole gallons when I only need 2.2 gallons?",
        a: "Ordering 2 one-gallon cans plus 1 quart can often works for touch-ups, whereas buying only 2 gallons leaves bare patches on the final wall."
      }
    ]
  },

  "calculating-concrete-bags-for-a-slab": {
    image: {
      src: "/assets/images/guide-concrete-bags.webp",
      alt: "Diagram comparing 40 lb, 60 lb, 80 lb, and 25 kg pre-mixed concrete bag yields alongside a 4-inch slab cross-section",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Volume Math Before Bag Counts</h2>
      <p>Concrete is ordered by volume—cubic yards in the US/Canada or cubic meters internationally—and small thickness errors multiply across wide slabs. Always convert slab thickness from inches to feet (divide by 12) or from centimeters to meters (divide by 100) before multiplying.</p>

      <h2>Typical Pre-Mixed Concrete Bag Yields</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bag Weight</th>
              <th>Approximate Yield (Volume)</th>
              <th>Bags per Cubic Yard / Cubic Meter</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>40 lb bag</strong></td><td>0.30 cu ft (8.5 L)</td><td>90 bags / yd³</td></tr>
            <tr><td><strong>50 lb bag</strong></td><td>0.375 cu ft (10.6 L)</td><td>72 bags / yd³</td></tr>
            <tr><td><strong>60 lb bag</strong></td><td>0.45 cu ft (12.7 L)</td><td>60 bags / yd³</td></tr>
            <tr><td><strong>80 lb bag</strong></td><td>0.60 cu ft (17.0 L)</td><td>45 bags / yd³</td></tr>
            <tr><td><strong>20 kg bag</strong></td><td>0.010 m³ (10 L)</td><td>100 bags / m³</td></tr>
            <tr><td><strong>25 kg bag</strong></td><td>0.0125 m³ (12.5 L)</td><td>80 bags / m³</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Worked Example: 8 ft &times; 10 ft Shed Pad</h2>
      <p>At <strong>4 inches</strong> (<code>0.333 ft</code>) thick with a <strong>5% subgrade/spillage margin</strong>:</p>
      <ol>
        <li>Net volume: <code>8 &times; 10 &times; (4 / 12) = 26.67 cu ft</code> (<code>0.99 yd³</code> or <code>0.76 m³</code>).</li>
        <li>With 5% margin: <code>26.67 &times; 1.05 = 28.0 cu ft</code>.</li>
        <li>Using 80 lb bags: <code>ceil(28.0 / 0.60) = 47 bags</code>.</li>
      </ol>
      <p>Run your slab or column post-hole dimensions through our <a href="/calculators/concrete-calculator/">Concrete Calculator</a> or <a href="/calculators/cubic-yard-calculator/">Cubic Yard Calculator</a>.</p>
    `,
    sources: [
      "Typical dry pre-blended concrete bag yields per standard North American and European bagged-mix packaging."
    ],
    faqs: [
      {
        q: "At what slab size does ready-mix truck delivery make more sense than bags?",
        a: "Around 1.5 to 2 cubic yards (roughly 68 to 90 eighty-pound bags), ready-mix delivery eliminates continuous heavy mixing and ensures a single monolithic pour without cold joints."
      },
      {
        q: "How thick should a walkway or shed pad slab be?",
        a: "Sidewalks and light shed pads are typically poured at 4 inches thick over compacted gravel, while residential driveways are usually 4 to 6 inches thick with thickened edges."
      }
    ]
  },

  "wallpaper-pattern-repeat-explained": {
    image: {
      src: "/assets/images/guide-wallpaper-repeat.webp",
      alt: "Diagram illustrating wallpaper straight-match vs half-drop pattern repeat offsets and trim allowance waste per drop",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Why Area Alone Underestimates Patterned Wallpaper</h2>
      <p>Unlike paint, wallpaper cannot be applied from leftover corner scraps in random orientation. When a roll carries a printed motif, every vertical strip must align horizontally at eye level with the strip beside it. That alignment creates unused length at the top or bottom of each cut, known as <strong>pattern repeat waste</strong>.</p>

      <h2>Straight Match vs. Half-Drop Match</h2>
      <ul>
        <li><strong>Random / Free Match (0 in / 0 cm repeat):</strong> Solid textures or grasscloth where strips do not need vertical alignment.</li>
        <li><strong>Straight Match:</strong> The motif repeats horizontally at the exact same height across every strip. Each cut needs up to one full repeat added to wall height.</li>
        <li><strong>Half-Drop Match:</strong> Every second strip shifts downward by half the pattern repeat—typically requiring extra margin and careful roll numbering.</li>
      </ul>

      <h2>Step-by-Step Strip &amp; Roll Formula</h2>
      <div class="formula-box">Strips Needed = ceil(Net Wall Width / Roll Width)
Effective Drop = Wall Height + Trim Allowance + Pattern Repeat
Drops per Roll = floor(Roll Length / Effective Drop)
Rolls Required = ceil(Strips Needed / Drops per Roll)</div>
      <p>Try your roll label dimensions in our <a href="/calculators/wallpaper-calculator/">Wallpaper Calculator</a> and always order one spare roll from the same dye lot.</p>
    `,
    sources: [
      "Standard wallcovering drop-yield calculation methodology."
    ],
    faqs: [
      {
        q: "Can a standard single roll hang tall ceilings with large pattern repeats?",
        a: "Sometimes only 2 usable strips come out of a 33 ft single roll when walls are 9–10 ft high with an 18–24 inch repeat. Buying double or triple rolls increases usable drops per bolt."
      },
      {
        q: "What happens if dye lots do not match?",
        a: "Slight ink or gloss shifts appear cleanly along wall seams if rolls come from different batch runs. Always inspect dye-lot numbers before opening packaging."
      }
    ]
  },

  "gravel-depth-and-compaction-guide": {
    image: {
      src: "/assets/images/cat-concrete.webp",
      alt: "Cross-section diagram showing concrete slab, compacted gravel subbase, and landscape soil layers",
      width: 640,
      height: 400
    },
    sections: `
      <h2>Recommended Gravel Depths by Project</h2>
      <ul>
        <li><strong>Garden paths &amp; decorative borders:</strong> 2 to 3 inches (5 to 7.5 cm)</li>
        <li><strong>Patio &amp; paver compacted base:</strong> 4 to 6 inches (10 to 15 cm)</li>
        <li><strong>Residential driveways:</strong> 6 to 8 inches (15 to 20 cm) installed in compacted lifts</li>
      </ul>

      <h2>Why Loose Volume Differs From Compacted Depth</h2>
      <p>Crushed angular stone settles by roughly <strong>10% to 15%</strong> when tamped with a vibratory plate compactor. If you excavate 4 inches deep and order exact 4-inch loose volume, your finished surface will sit noticeably low after compaction. Adding a 10%–15% compaction allowance prevents a second quarry delivery fee.</p>

      <h2>Volume-to-Weight Conversion</h2>
      <div class="formula-box">Volume (yd³) = (Length (ft) &times; Width (ft) &times; Depth (in) / 12) / 27
Weight (US Tons) &approx; Volume (yd³) &times; 1.35 to 1.50 (depending on stone &amp; moisture)</div>
      <p>Calculate volume and approximate tonnage for your driveway or patio subbase with the <a href="/calculators/gravel-calculator/">Gravel Calculator</a>.</p>
    `,
    sources: [
      "Typical dry-to-damp crushed aggregate bulk densities (~1,600–1,780 kg/m³); confirm quarry scale weights before hauling."
    ],
    faqs: [
      {
        q: "Which gravel size compacts best for a patio base?",
        a: "Angular crushed limestone or trap rock with fines (such as #57 open-graded stone or Class 5 / crusher-run road base depending on drainage design) locks tightly unlike smooth river pea gravel."
      },
      {
        q: "How many inches of stone fit in one ton?",
        a: "At 1.45 tons per cubic yard, 1 ton covers roughly 74 sq ft at 3 inches deep or 55 sq ft at 4 inches deep before compaction."
      }
    ]
  },

  "how-deep-should-mulch-be": {
    image: {
      src: "/assets/images/guide-mulch-depth.webp",
      alt: "Landscape cross-section showing 2 to 3 inch mulch layer kept 3 inches back from a tree trunk with no volcano mounding",
      width: 720,
      height: 420
    },
    sections: `
      <h2>The 2-to-3 Inch Rule for Healthy Beds</h2>
      <p>Applying mulch too thinly (under 1.5 inches / 4 cm) lets sunlight trigger weed germination, while piling mulch 5+ inches deep—especially in "volcano" mounds against tree trunks—suffocates feeder roots and traps bark moisture.</p>
      <ul>
        <li><strong>New beds over bare soil:</strong> 3 inches (7.5 cm)</li>
        <li><strong>Annual top-up over existing settled mulch:</strong> 1 to 2 inches (2.5 to 5 cm)</li>
      </ul>

      <h2>Worked Mulch Volume &amp; Bag Example</h2>
      <div class="formula-box">Volume (cu ft) = Area (sq ft) &times; (Depth (in) / 12)
Cubic Yards = Volume (cu ft) / 27
Bags Needed = ceil(Volume (cu ft) / Bag Size)</div>
      <p>For <strong>324 sq ft</strong> of garden beds covered <strong>3 inches</strong> deep: <code>324 &times; (3 / 12) = 81 cu ft</code>, which equals <strong>3.0 cubic yards</strong> or <strong>41 two-cubic-foot bags</strong>.</p>

      <h2>Bagged vs. Bulk Cubic Yard Break-Even</h2>
      <p>One cubic yard equals <strong>27 cubic feet</strong>, which equals <strong>13.5 standard 2 cu ft bags</strong> (or <strong>9 bags of 3 cu ft</strong>). In metric regions, <code>1 m³ = 1,000 liters</code>, equal to <strong>20 bags of 50 L</strong>. Once your bed needs more than 25–30 bags, bulk landscape delivery is usually both faster and less expensive.</p>
      <p>Compare exact bag counts and bulk cubic yards with our <a href="/calculators/mulch-calculator/">Mulch Calculator</a>.</p>
    `,
    sources: [
      "Standard horticultural mulching depth guidance (2–3 in / 5–7.5 cm) and cubic conversion (1 yd³ = 27 ft³)."
    ],
    faqs: [
      {
        q: "How much area does 1 cubic yard of mulch cover?",
        a: "One cubic yard covers about 162 sq ft at 2 inches deep, or 108 sq ft at 3 inches deep."
      },
      {
        q: "Does shredded bark settle over time?",
        a: "Yes. Fluffy shredded hardwood settles slightly after the first heavy rain; adding a small 5%–10% margin ensures beds hold uniform depth."
      }
    ]
  },

  "flooring-expansion-gaps-and-waste": {
    image: {
      src: "/assets/images/cat-flooring.webp",
      alt: "Diagram comparing straight tile grids and staggered flooring planks with waste percentages",
      width: 640,
      height: 400
    },
    sections: `
      <h2>Do Expansion Gaps Change Your Material Order?</h2>
      <p>Floating laminate, engineered wood, and luxury vinyl plank (LVP) require a <strong>1/4 to 3/8 inch (6 to 10 mm) expansion gap</strong> along walls and fixed cabinets so seasonal humidity changes do not buckle the floor. Because that gap is tiny compared to room dimensions—and covered by baseboards—you should still measure wall-to-wall area without subtracting it.</p>

      <h2>Choosing the Right Flooring Waste Margin</h2>
      <ul>
        <li><strong>10% Waste:</strong> Rectangular rooms laid parallel to the longest wall.</li>
        <li><strong>12%–15% Waste:</strong> Rooms with angled bay walls, multiple closets, diagonal plank layouts, or strict plank-end stagger patterns.</li>
      </ul>

      <h2>Worked Carton Example</h2>
      <p>A <strong>15 ft &times; 14 ft</strong> family room equals <code>210 sq ft</code> (<code>19.51 m²</code>). At <strong>10% waste</strong>, you need <code>231 sq ft</code>. If each LVP box covers <code>22.5 sq ft</code>, <code>231 / 22.5 = 10.27</code>, so you must round up to <strong>11 boxes</strong>.</p>
      <p>Compute your exact carton count in the <a href="/calculators/flooring-calculator/">Flooring Calculator</a>.</p>
    `,
    sources: [
      "Standard floating-floor perimeter clearance and carton rounding principles; check product installation sheet for exact expansion gap."
    ],
    faqs: [
      {
        q: "How much underlayment should I order compared to planks?",
        a: "Order underlayment for 100% of net square footage (plus 5% seam trim margin). Avoid overlapping foam pads unless the manufacturer specifies overlapping vapor barriers."
      },
      {
        q: "Why should planks acclimate before measuring cuts?",
        a: "Solid hardwood and laminate acclimate in the conditioned room for 48–72 hours (per product instructions) so boards stabilize to indoor humidity before tight cuts are made."
      }
    ]
  }
};

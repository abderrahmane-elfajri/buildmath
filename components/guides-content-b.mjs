export const guidesContentB = {
  "estimating-siding-with-gable-walls": {
    image: {
      src: "/assets/images/guide-gable-wall.webp",
      alt: "House elevation diagram showing rectangular wall area, triangular gable peak formula, and door/window deductions",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Understanding Siding Squares</h2>
      <p>In North America, exterior vinyl, fiber-cement, and engineered wood siding are commonly sold or quoted by the <strong>square</strong>, where <code>1 siding square = 100 sq ft</code> (<code>9.29 m²</code>). Elsewhere, cladding is sold directly by square meter or plank count.</p>

      <h2>Measuring Walls and Gable Triangles</h2>
      <ol>
        <li><strong>Rectangular Elevations:</strong> Multiply wall width by eave height for each side of the house.</li>
        <li><strong>Triangular Gables:</strong> Measure the horizontal base width at the top wall plate and the vertical rise from that line to the roof ridge peak.</li>
        <li><strong>Apply Triangle Formula:</strong> <code>Gable Area = 0.5 &times; Base Width &times; Peak Height</code>.</li>
        <li><strong>Deduct Large Openings:</strong> Subtract doors (<code>~20 sq ft</code> / <code>1.86 m²</code>) and windows (<code>~15 sq ft</code> / <code>1.39 m²</code>), then add <strong>10%–15% cut waste</strong> for angled gable rakes.</li>
      </ol>

      <h2>Worked Example</h2>
      <p>Two rectangular walls totaling <code>60 ft &times; 9 ft = 540 sq ft</code> plus two gables (<code>24 ft wide &times; 6 ft high</code> each): <code>2 &times; 0.5 &times; 24 &times; 6 = 144 sq ft</code>. Gross area = <code>684 sq ft</code>. After subtracting <code>1 door (20)</code> and <code>4 windows (60)</code>, net area = <code>604 sq ft</code>. Adding 10% waste gives <code>664.4 sq ft</code>, or <strong>6.64 siding squares</strong> (7 cartons).</p>
      <p>Run your house elevations in the <a href="/calculators/siding-calculator/">Siding Calculator</a>.</p>
    `,
    sources: [
      "Standard Euclidean rectangle/triangle geometry and 100 sq ft siding square convention."
    ],
    faqs: [
      {
        q: "Should soffits and fascia trim be included in the siding square total?",
        a: "No. Measure fascia linear feet and soffit overhang width separately because they use dedicated trim profiles rather than wall lap panels."
      },
      {
        q: "Why use 15% waste on steep gable walls?",
        a: "Every piece meeting a sloped rake cut produces diagonal offcuts; shallower offcuts rarely invert cleanly onto the opposite roof slope."
      }
    ]
  },

  "home-insulation-coverage-and-r-value-basics": {
    image: {
      src: "/assets/images/guide-insulation-spacing.webp",
      alt: "Framing diagram showing 16-inch and 24-inch on-center stud bay insulation widths vs 400mm and 600mm metric spacing",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Matching Batt Width to Framing Spacing</h2>
      <p>Before ordering fiberglass or mineral wool batts, inspect your wall studs or attic joists. Standard framing is spaced either <strong>16 inches on center</strong> (<code>~400 mm</code>) or <strong>24 inches on center</strong> (<code>~600 mm</code>). Buying 15-inch batts for 24-inch bays leaves wide air gaps; forcing 23-inch batts into 14.5-inch cavities compresses fibers and lowers thermal performance.</p>

      <h2>R-Value &amp; Air Sealing Notes</h2>
      <ul>
        <li>R-value measures thermal resistance—higher numbers resist heat flow better, though local building codes dictate minimum R-values by climate zone.</li>
        <li>Air-seal electrical boxes, top plates, and plumbing penetrations with caulk or foam before laying batts so convective drafts do not bypass the insulation.</li>
      </ul>

      <h2>Calculation Formula</h2>
      <div class="formula-box">Total Coverage = (Length &times; Width) &times; (1 &minus; Openings%) &times; (1 + Waste%)
Packs Needed = ceil(Total Coverage / Pack Label Coverage)</div>
      <p>Estimate packs and stud bay counts with the <a href="/calculators/insulation-calculator/">Insulation Calculator</a>.</p>
    `,
    sources: [
      "Standard North American 16 in / 24 in on-center and metric 400 mm / 600 mm framing cavity conventions."
    ],
    faqs: [
      {
        q: "Do wall studs reduce net insulation square footage?",
        a: "Slightly, yes—framing studs occupy roughly 10%–15% of wall area, though fiberglass batt packs list gross framed-wall coverage rates based on cavity spacing."
      },
      {
        q: "Should vapor-barrier kraft facing face inside or outside?",
        a: "In cold heating climates, kraft or foil vapor retarders generally face the warm-in-winter interior living side. Always confirm with local building codes."
      }
    ]
  },

  "imperial-vs-metric-home-improvement-conversions": {
    image: {
      src: "/assets/images/guide-room-measure.webp",
      alt: "Floor plan diagram illustrating multi-zone dimensions convertible between square feet and square meters",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Exact Reference Factors for Renovators</h2>
      <p>International fixtures, European porcelain tiles, and North American lumber frequently mix Imperial and Metric specs on the same job site. Keep these exact factors handy—never round halfway through multi-step volume math.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Measurement Type</th>
              <th>Imperial &rarr; Metric</th>
              <th>Metric &rarr; Imperial</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Length</strong></td><td>1 ft = 0.3048 m (1 in = 2.54 cm)</td><td>1 m = 3.28084 ft</td></tr>
            <tr><td><strong>Area</strong></td><td>1 sq ft = 0.092903 m²</td><td>1 m² = 10.76391 sq ft</td></tr>
            <tr><td><strong>Volume</strong></td><td>1 yd³ = 0.764555 m³ (1 ft³ = 28.3168 L)</td><td>1 m³ = 1.30795 yd³</td></tr>
            <tr><td><strong>Liquid (US Gal)</strong></td><td>1 US gal = 3.78541 L</td><td>1 L = 0.26417 US gal</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Quick Field Examples</h2>
      <ul>
        <li><code>200 sq ft</code> flooring = <code>200 &times; 0.092903 = 18.58 m²</code></li>
        <li><code>3.5 m³</code> concrete = <code>3.5 &times; 1.30795 = 4.58 yd³</code></li>
      </ul>

      <h2>Common Unit Conversion Traps</h2>
      <ul>
        <li>Do not divide square meters by <code>3.28</code> instead of <code>10.76391</code> (area scales by length squared).</li>
        <li>Imperial (UK) gallons equal <code>4.546 L</code>, while US liquid gallons equal <code>3.785 L</code>—check your paint can region.</li>
      </ul>
      <p>Convert areas instantly with our <a href="/calculators/square-feet-to-square-meters/">Square Feet to Square Meters Converter</a> or volume with the <a href="/calculators/cubic-yard-calculator/">Cubic Yard Calculator</a>.</p>
    `,
    sources: [
      "NIST Special Publication 811 / International System of Units (SI) exact conversion factors."
    ],
    faqs: [
      {
        q: "How do I convert square feet to square meters quickly in my head?",
        a: "Divide square feet by 10.764 for precision, or divide by 11 for a quick field check (slightly underestimating metric area by about 2%)."
      },
      {
        q: "Are metric floor tiles measured identically to Imperial inches?",
        a: "Most nominally named '12x24' tiles are actually manufactured in metric molds (300x600 mm or slightly smaller with grout allowances). Check actual caliper or carton coverage specs."
      }
    ]
  },

  "how-to-deduct-doors-and-windows-accurately": {
    image: {
      src: "/assets/images/cat-paint.webp",
      alt: "Wall elevation diagram showing door and window cutouts subtracted from gross wall area",
      width: 640,
      height: 400
    },
    sections: `
      <h2>When Deductions Save Money—and When They Cause Shortages</h2>
      <p>Subtracting openings is not one-size-fits-all across trades:</p>
      <ul>
        <li><strong>Paint:</strong> Subtract full doors (<code>~21 sq ft</code> / <code>1.95 m²</code>) and large windows (<code>~15 sq ft</code> / <code>1.4 m²</code>) accurately because paint flows around trim with minimal waste.</li>
        <li><strong>Exterior Siding:</strong> Deduct doors and windows, then add 10% cut waste back because you still trim panels to fit around J-channel frames.</li>
        <li><strong>Patterned Wallpaper:</strong> Be conservative. Small windows still require full-height cuts above and below the sill, so only deduct full-height doors or wide picture windows.</li>
      </ul>

      <h2>Standard Opening Benchmarks &amp; Worked Subtraction</h2>
      <div class="formula-box">Net Wall Area = Gross Wall Area &minus; (Doors &times; 21 sq ft) &minus; (Windows &times; 15 sq ft)</div>
      <p>A <code>14 ft &times; 9 ft</code> bedroom wall (<code>126 sq ft</code>) containing one door (<code>21 sq ft</code>) and one double window (<code>24 sq ft</code>) drops to <code>81 sq ft</code> net—saving nearly a quart of finish coat per coat.</p>
      <p>Put this rule into practice on our <a href="/calculators/paint-calculator/">Paint Calculator</a>, <a href="/calculators/wallpaper-calculator/">Wallpaper Calculator</a>, and <a href="/calculators/siding-calculator/">Siding Calculator</a>.</p>
    `,
    sources: [
      "Standard interior finishing and exterior cladding estimating practices."
    ],
    faqs: [
      {
        q: "Should I subtract small narrow bathroom windows when ordering wallpaper?",
        a: "Usually no. Unless a window spans nearly an entire roll width from floor to ceiling, you still hang full strips and trim out the frame opening."
      },
      {
        q: "Do door casings and baseboards count toward wall paint area?",
        a: "Trim boards are normally painted with a separate semi-gloss enamel. Keep door/window deductions intact for wall paint and budget 1 quart per room for trim."
      }
    ]
  },

  "bulk-materials-vs-bagged-materials": {
    image: {
      src: "/assets/images/guide-concrete-bags.webp",
      alt: "Diagram comparing pre-mixed bag quantities against bulk cubic yard volume requirements",
      width: 720,
      height: 420
    },
    sections: `
      <h2>Volume Break-Even Points</h2>
      <p>Hauling forty 80 lb concrete bags or thirty 2 cu ft mulch bags in a passenger car quickly exceeds safe payload limits and takes hours of lifting. Knowing exact cubic yard and cubic meter thresholds tells you when bulk delivery pays off:</p>
      <ul>
        <li><strong>Mulch:</strong> <code>1 yd³ = 13.5 bags (2 cu ft)</code>; <code>1 m³ = 20 bags (50 L)</code>. Above ~2 yd³, bulk dump delivery is usually lower cost per yard.</li>
        <li><strong>Concrete:</strong> <code>1 yd³ = 45 bags (80 lb)</code> or <code>60 bags (60 lb)</code>. Beyond 1.5 yd³ (~68 eighty-pound bags), ready-mix trucks save substantial labor and ensure consistent cure.</li>
        <li><strong>Gravel:</strong> Bulk quarry delivery almost always beats bagged stone for any project larger than a small walkway or drain trench.</li>
      </ul>

      <h2>Handling, Access &amp; Storage Checklist</h2>
      <ul>
        <li><strong>Driveway clearance:</strong> Dump trucks require overhead wire clearance and a clean tarp drop zone before tipping bulk mulch or gravel.</li>
        <li><strong>Short-load fees:</strong> Ready-mix plants often add a short-load surcharge under 3 to 5 cubic yards—compare that surcharge to pallet delivery of bagged concrete.</li>
      </ul>
      <p>Compare totals cleanly using our <a href="/calculators/concrete-calculator/">Concrete Calculator</a>, <a href="/calculators/gravel-calculator/">Gravel Calculator</a>, and <a href="/calculators/mulch-calculator/">Mulch Calculator</a>.</p>
    `,
    sources: [
      "Exact cubic volume equivalents (1 yd³ = 27 ft³, 1 m³ = 1,000 L)."
    ],
    faqs: [
      {
        q: "How heavy is 1 cubic yard of gravel or wet concrete?",
        a: "Dry crushed gravel weighs roughly 2,700–3,000 lb (1.35–1.50 tons) per cubic yard, while wet concrete weighs roughly 4,000 lb per cubic yard."
      },
      {
        q: "When are bags still better than bulk delivery?",
        a: "Tight backyard access, small post-hole footings, or phased weekend gardening over several weeks favor sealed bags."
      }
    ]
  },

  "preparing-accurate-material-takeoffs-for-contractors": {
    image: {
      src: "/assets/images/hero-blueprint.webp",
      alt: "Architectural floor takeoff illustration showing multi-zone room area, metric and imperial dimensions, waste margin, and box estimate",
      width: 760,
      height: 540
    },
    sections: `
      <h2>A Repeatable Takeoff Workflow</h2>
      <p>Whether you are pricing a client remodel or scheduling weekend deliveries, separating <strong>net measured quantities</strong> from <strong>waste factors</strong> and <strong>package rounding</strong> prevents hidden compounding errors.</p>
      <ol>
        <li><strong>Label every room or elevation clearly</strong> (e.g., Kitchen Floor, Primary Bath Wall, North Gable).</li>
        <li><strong>Keep all dimensions in a single unit system</strong> (feet or meters) until the final summary.</li>
        <li><strong>Apply trade-specific waste percentages once</strong> at the end of each room group, never twice.</li>
        <li><strong>Round up to whole manufacturer cartons, rolls, or pallets</strong> on the purchase order.</li>
      </ol>

      <h2>Auditing Supplier Spec Sheets Before Ordering</h2>
      <p>Always verify carton square footage (e.g., <code>19.8 sq ft</code> vs. <code>22.5 sq ft</code> per LVP box), tile dye-lot consistency, and paint spread rates on the actual SKU tag before releasing a purchase order.</p>
      <p>Start every multi-room takeoff in our <a href="/calculators/room-area-calculator/">Room Area Calculator</a> and pass totals into the <a href="/calculators/flooring-calculator/">Flooring</a> or <a href="/calculators/tile-calculator/">Tile Calculator</a>.</p>
    `,
    sources: [
      "Standard construction estimating and bill-of-materials takeoff workflow."
    ],
    faqs: [
      {
        q: "Should waste be added per room or on the combined floor total?",
        a: "Add straight waste once to the summed net area of matching SKUs—unless individual rooms use different plank directions or patterns requiring higher cut allowances."
      },
      {
        q: "How can I share a filled BuildMath takeoff with a crew or client?",
        a: "Click Share Link in any BuildMath results panel to copy a URL with your exact dimensions, unit toggle, and waste inputs preserved."
      }
    ]
  },

  "common-diy-measurement-mistakes": {
    image: {
      src: "/assets/images/cat-flooring.webp",
      alt: "Diagram comparing straight tile grids and staggered flooring planks with waste percentages",
      width: 640,
      height: 400
    },
    sections: `
      <h2>7 Mistakes That Derail Weekend Projects</h2>
      <ol>
        <li><strong>Treating 10 ft 6 in as 10.6 ft:</strong> 6 inches is <code>0.5 ft</code>, not <code>0.6 ft</code>! Always divide inches by 12 before multiplying.</li>
        <li><strong>Forgetting depth units:</strong> Multiplying length in feet by slab thickness in inches without dividing by 12 inflates volume by 12&times;.</li>
        <li><strong>Skipping primer on bare drywall:</strong> Unsealed gypsum absorbs extra finish paint and shows patchy sheen.</li>
        <li><strong>Rounding down partial boxes:</strong> If you need 10.2 cartons of flooring, buying 10 cartons guarantees a shortage.</li>
        <li><strong>Ignoring compaction on gravel:</strong> Loose stone settles 10%–15% under a plate compactor.</li>
        <li><strong>Ordering different dye lots:</strong> Tile and wallpaper shades vary slightly across production batches.</li>
        <li><strong>Assuming rooms are square:</strong> Measure both ends of a room and use the larger dimension.</li>
      </ol>

      <h2>Quick Pre-Order Sanity Checks</h2>
      <p>Before checking out at the supply yard, ask: did I convert inches to decimal feet cleanly, apply one realistic waste factor, and print or save the summary sheet?</p>
      <p>Every BuildMath.site tool—including our <a href="/calculators/paint-calculator/">Paint</a>, <a href="/calculators/mulch-calculator/">Mulch</a>, and <a href="/calculators/insulation-calculator/">Insulation Calculators</a>—checks unit labels and rounds container counts upward for safety.</p>
    `,
    sources: [
      "Common dimensional and unit-conversion errors in residential DIY estimating."
    ],
    faqs: [
      {
        q: "What is the single most common tape-measure mistake?",
        a: "Confusing feet-and-inches notation (12 ft 6 in) with decimal feet (12.6 instead of 12.5). Use our built-in Feet & Inches Helper on any calculator."
      },
      {
        q: "How do I double-check slab or gravel volume quickly?",
        a: "Remember that a 4-inch-deep pour covers 81 sq ft per cubic yard (before waste). Dividing area by 81 gives an instant ballpark cubic yard check."
      }
    ]
  },

  "subbase-and-drainage-calculations-for-patios": {
    image: {
      src: "/assets/images/cat-concrete.webp",
      alt: "Cross-section diagram showing concrete slab, compacted gravel subbase, and landscape soil layers",
      width: 640,
      height: 400
    },
    sections: `
      <h2>Calculating Stacked Layers Separately</h2>
      <p>A durable patio or walkway relies on more than the top concrete slab or pavers—it sits on a compacted crushed-stone subbase that drains water and prevents frost heave. Treat each layer as its own volume calculation:</p>
      <ol>
        <li><strong>Excavation Volume:</strong> Total area &times; (Gravel Base Depth + Bedding/Slab Depth). This tells you how much soil must be hauled away.</li>
        <li><strong>Compacted Gravel Base:</strong> Usually 4–6 inches (10–15 cm) thick, calculated with a 10%–15% compaction margin in our <a href="/calculators/gravel-calculator/">Gravel Calculator</a>.</li>
        <li><strong>Top Concrete Slab or Bedding Sand:</strong> Calculated separately at finished slab thickness (commonly 4 in / 10 cm) using the <a href="/calculators/concrete-calculator/">Concrete Calculator</a> or <a href="/calculators/cubic-yard-calculator/">Cubic Yard Calculator</a>.</li>
      </ol>

      <h2>Example: 12 ft &times; 12 ft Patio</h2>
      <p>With a <strong>4-inch</strong> compacted gravel base and a <strong>4-inch</strong> concrete slab, each layer covers <code>144 sq ft</code> &times; <code>0.333 ft = 48 cu ft</code> (<code>1.78 yd³</code>) net—about <code>1.96 yd³</code> of gravel with 10% compaction and <code>1.87 yd³</code> of concrete with 5% pour margin.</p>

      <h2>Drainage Slope &amp; Soil Swell Tips</h2>
      <ul>
        <li>Grade finished patios away from house foundations at roughly <strong>1/8 to 1/4 inch per foot</strong> (1%–2% slope).</li>
        <li>Remember excavated clay soil expands 15%–25% in loose volume ("soil swell") when planning haul-away dumpsters or trailers.</li>
      </ul>
    `,
    sources: [
      "Standard residential patio subbase excavation and multi-layer volume calculations."
    ],
    faqs: [
      {
        q: "Should paver patios include bedding sand thickness in the concrete volume?",
        a: "No—concrete paver patios use 1 inch of compacted coarse bedding sand above the 4–6 inch crushed gravel base rather than poured concrete."
      },
      {
        q: "Should compacted geotextile fabric be subtracted from gravel depth?",
        a: "No, fabric thickness is negligible. Add fabric underneath open-graded base aggregate to separate soft clay subsoil from crushed stone."
      }
    ]
  }
};

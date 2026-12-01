import {
  ORG_SCHEMA,
  WEBSITE_SCHEMA,
  escapeHtml,
  loadData,
  renderAdSlot,
  renderDocument,
  writePage
} from "./layout.mjs";
import { CALC_ICONS, GUIDE_ICON, TRUST_ICONS } from "./icons.mjs";

const CALC_OUTPUT_SUMMARY = {
  "tile-calculator": "Tiles · Boxes · Waste %",
  "paint-calculator": "Gallons / L · Coats · Openings",
  "flooring-calculator": "Planks · Cartons · Allowance",
  "concrete-calculator": "yd³ / m³ · Pre-Mixed Bags",
  "wallpaper-calculator": "Rolls · Drops · Repeat Math",
  "gravel-calculator": "yd³ / m³ · US Tons / Tonnes",
  "mulch-calculator": "yd³ / m³ · 2 ft³ / 50 L Bags",
  "room-area-calculator": "Multi-Zone sq ft & m²",
  "square-feet-to-square-meters": "Exact sq ft ↔ m² · Acres",
  "cubic-yard-calculator": "yd³ · ft³ · m³ · Liters",
  "siding-calculator": "Wall + Gables · Squares",
  "insulation-calculator": "Batts / Rolls · Stud Bays"
};

const categories = loadData("categories");
const calculators = loadData("calculators");
const guides = loadData("guides");

const catImages = {
  "flooring-and-surfaces": {
    src: "/assets/images/cat-flooring.webp",
    alt: "Diagram comparing straight tile grids and staggered flooring planks with waste percentages"
  },
  "paint-and-walls": {
    src: "/assets/images/cat-paint.webp",
    alt: "Wall elevation diagram showing door and window cutouts subtracted from gross wall area"
  },
  "concrete-and-outdoor": {
    src: "/assets/images/cat-concrete.webp",
    alt: "Cross-section diagram showing concrete slab, compacted gravel subbase, and landscape soil layers"
  }
};

function renderCalcCard(calc) {
  const searchText = `${calc.name} ${calc.categoryName} ${calc.shortDesc} ${calc.keywords.join(" ")}`;
  const iconSvg = CALC_ICONS[calc.slug] || "";
  const outputSummary = CALC_OUTPUT_SUMMARY[calc.slug] || calc.units;
  return `<article class="card card--interactive" data-calc-card data-category="${calc.category}" data-search="${escapeHtml(searchText)}">
  <div class="card-top-row">
    <span class="card-icon-badge">${iconSvg}</span>
    <div class="card-meta" style="margin-bottom: 0;">
      <span class="pill">${escapeHtml(calc.categoryName)}</span>
      <span class="pill pill--amber">${escapeHtml(calc.units)}</span>
    </div>
  </div>
  <h3 class="card-title"><a href="${calc.url}">${escapeHtml(calc.name)}</a></h3>
  <p class="card-desc">${escapeHtml(calc.shortDesc)}</p>
  <p class="card-output-line">${escapeHtml(outputSummary)}</p>
  <div class="card-footer">
    <a href="${calc.url}">Open Calculator</a>
    <span aria-hidden="true">&rarr;</span>
  </div>
</article>`;
}

function renderCompactToolTile(calc) {
  const searchText = `${calc.name} ${calc.categoryName} ${calc.shortDesc} ${calc.keywords.join(" ")}`;
  const iconSvg = CALC_ICONS[calc.slug] || "";
  const outputSummary = CALC_OUTPUT_SUMMARY[calc.slug] || calc.units;
  return `<a class="tool-tile" href="${calc.url}" data-calc-card data-category="${calc.category}" data-search="${escapeHtml(searchText)}">
  <span class="card-icon-badge">${iconSvg}</span>
  <span class="tool-tile-body">
    <strong class="tool-tile-title">${escapeHtml(calc.name)}</strong>
    <span class="tool-tile-sub">${escapeHtml(outputSummary)}</span>
  </span>
  <span class="tool-tile-arrow" aria-hidden="true">&rarr;</span>
</a>`;
}

function renderGuideCard(guide) {
  const searchText = `${guide.title} ${guide.categoryName} ${guide.excerpt}`;
  return `<article class="card card--interactive" data-guide-card data-category="${guide.category}" data-search="${escapeHtml(searchText)}">
  <div class="card-top-row">
    <span class="card-icon-badge">${GUIDE_ICON}</span>
    <div class="card-meta" style="margin-bottom: 0;">
      <span class="pill">${escapeHtml(guide.categoryName)}</span>
      <span>${escapeHtml(guide.readTime)}</span>
    </div>
  </div>
  <h3 class="card-title"><a href="${guide.url}">${escapeHtml(guide.title)}</a></h3>
  <p class="card-desc">${escapeHtml(guide.excerpt)}</p>
  <div class="card-footer">
    <a href="${guide.url}">Read Tutorial</a>
    <span aria-hidden="true">&rarr;</span>
  </div>
</article>`;
}

const homeFaqs = [
  {
    q: "Are BuildMath calculators free to use for commercial contractors and DIY homeowners?",
    a: "Yes. Every calculator and measurement guide on BuildMath.site is completely free to use with no account, login, or subscription required."
  },
  {
    q: "Can I switch between feet/inches and metric meters/centimeters?",
    a: "Yes. Every tool includes an instant Imperial and Metric unit switcher at the top of the workbench, along with a collapsible feet-and-inches decimal helper for tape-measure conversions."
  },
  {
    q: "Why do the calculators include waste percentages and round up container counts?",
    a: "Real construction installs incur perimeter cuts, diagonal scrap, pattern repeats, and irregular subgrades. BuildMath lets you configure the waste percentage and rounds material units up to whole boxes, cans, bags, or bundles so you are less likely to run short mid-project."
  },
  {
    q: "Should I rely solely on these estimates when ordering structural materials?",
    a: "Use BuildMath results for practical planning and budgeting, then confirm final quantities against manufacturer coverage labels, structural drawings, and local building codes before placing bulk orders."
  }
];

// 1. Homepage
function buildHomepage() {
  const popularSlugs = [
    "tile-calculator",
    "paint-calculator",
    "concrete-calculator",
    "flooring-calculator"
  ];
  const popularCalcs = popularSlugs
    .map((slug) => calculators.find((c) => c.slug === slug))
    .filter(Boolean);
  const featuredGuides = guides.slice(0, 6);
  const categoryCards = categories
    .map((cat) => {
      const img = catImages[cat.slug];
      const catCalcs = calculators.filter((c) => c.category === cat.slug);
      return `<article class="card card--interactive cat-card">
  <div class="card-media">
    <img src="${img.src}" alt="${escapeHtml(img.alt)}" width="640" height="400" loading="lazy">
  </div>
  <div class="cat-card-head">
    <h3 class="card-title" style="margin-bottom: 0;"><a href="${cat.url}">${escapeHtml(cat.name)}</a></h3>
    <span class="pill">${catCalcs.length} tools</span>
  </div>
  <p class="card-desc">${escapeHtml(cat.description)}</p>
  <div class="cat-chip-links" aria-label="${escapeHtml(cat.name)} tools">
    ${catCalcs.map((c) => `<a class="cat-chip" href="${c.url}">${escapeHtml(c.shortName)}</a>`).join("\n    ")}
  </div>
  <div class="card-footer">
    <a href="${cat.url}">Explore ${escapeHtml(cat.name)}</a>
    <span aria-hidden="true">&rarr;</span>
  </div>
</article>`;
    })
    .join("\n");

  const bodyHtml = `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="hero-eyebrow">BuildMath &bull; Construction &amp; DIY Calculators</span>
      <h1>Construction Calculators That Make <span class="hero-accent">Every Project Easier.</span></h1>
      <p class="hero-lead">Calculate materials, estimate quantities and plan your construction projects with free, practical and easy-to-use tools.</p>

      <div class="hero-cta-group">
        <a class="btn btn--primary" href="/calculators/">Explore Calculators</a>
        <a class="btn btn--ghost" href="/guides/">Explore Guides</a>
      </div>

      <div class="hero-search-wrap">
        <form id="mn-hero-search-form" class="hero-search" role="search" aria-label="Find a calculator">
          <label class="sr-only" for="mn-hero-search-input">Search calculators</label>
          <input id="mn-hero-search-input" type="search" placeholder="Search calculators (e.g., tile, concrete, paint, cubic yard)..." autocomplete="off" aria-autocomplete="list" aria-controls="mn-hero-search-results">
          <button class="btn btn--secondary" type="submit">Find Tool</button>
        </form>
        <div id="mn-hero-search-results" class="hero-search-results" role="listbox" aria-label="Matching calculators" hidden></div>
      </div>

      <div class="hero-quick-links" aria-label="Popular calculators">
        <span class="small muted">Quick jump:</span>
        <a class="pill" href="/calculators/tile-calculator/">Tile</a>
        <a class="pill" href="/calculators/paint-calculator/">Paint</a>
        <a class="pill" href="/calculators/concrete-calculator/">Concrete</a>
        <a class="pill" href="/calculators/flooring-calculator/">Flooring</a>
        <a class="pill" href="/calculators/cubic-yard-calculator/">Cubic Yard</a>
      </div>
    </div>

    <aside class="hero-estimator" id="bm-hero-estimator" aria-label="Interactive Quick Room Takeoff Studio">
      <div class="hero-estimator-head">
        <span class="hero-estimator-badge">Live Quick Takeoff Studio</span>
        <div class="hero-unit-toggle" role="group" aria-label="Hero unit system">
          <button type="button" data-hero-unit="imperial" aria-pressed="true">Imperial (ft)</button>
          <button type="button" data-hero-unit="metric" aria-pressed="false">Metric (m)</button>
        </div>
      </div>

      <div class="hero-presets" role="group" aria-label="Quick room size presets">
        <button type="button" class="hero-preset-btn" data-hero-preset-l="8" data-hero-preset-w="6" data-hero-preset-ml="2.4" data-hero-preset-mw="1.8">8&times;6 Bath</button>
        <button type="button" class="hero-preset-btn" data-hero-preset-l="12" data-hero-preset-w="10" data-hero-preset-ml="3.6" data-hero-preset-mw="3.0">12&times;10 Room</button>
        <button type="button" class="hero-preset-btn" data-hero-preset-l="18" data-hero-preset-w="14" data-hero-preset-ml="5.5" data-hero-preset-mw="4.2">18&times;14 Living</button>
        <button type="button" class="hero-preset-btn" data-hero-preset-l="16" data-hero-preset-w="12" data-hero-preset-ml="4.8" data-hero-preset-mw="3.6">16&times;12 Patio</button>
      </div>

      <div id="bm-hero-svg" class="hero-blueprint-svg"></div>

      <div class="hero-est-inputs">
        <div class="hero-est-field">
          <label for="bm-hero-len">Length</label>
          <input id="bm-hero-len" type="number" inputmode="decimal" min="0.5" step="0.5" value="14">
        </div>
        <div class="hero-est-field">
          <label for="bm-hero-wid">Width</label>
          <input id="bm-hero-wid" type="number" inputmode="decimal" min="0.5" step="0.5" value="12">
        </div>
      </div>

      <div class="hero-est-readout">
        <strong id="bm-hero-area-primary">168.0 sq ft</strong>
        <span id="bm-hero-area-alt">15.6 m&sup2;</span>
      </div>

      <div id="bm-hero-est-pills" class="hero-est-pills">
        <span class="hero-est-pill">Flooring (~20 ft&sup2;/box): ~10 boxes</span>
        <span class="hero-est-pill">Tile (~15 ft&sup2;/box): ~13 boxes</span>
        <span class="hero-est-pill">4&Prime; Concrete Slab: ~98 (80 lb bags)</span>
      </div>

      <div class="hero-est-launch">
        <a id="bm-launch-tile" href="/calculators/tile-calculator/"><span>Tile Estimator</span><span aria-hidden="true">&rarr;</span></a>
        <a id="bm-launch-flooring" href="/calculators/flooring-calculator/"><span>Flooring Boxes</span><span aria-hidden="true">&rarr;</span></a>
        <a id="bm-launch-concrete" href="/calculators/concrete-calculator/"><span>Concrete Slab</span><span aria-hidden="true">&rarr;</span></a>
        <a id="bm-launch-paint" href="/calculators/paint-calculator/"><span>Wall Paint</span><span aria-hidden="true">&rarr;</span></a>
      </div>
    </aside>
  </div>
</section>

<div class="trust-bar">
  <div class="container trust-bar-grid">
    <div class="trust-bar-item">
      <span class="trust-bar-icon">${TRUST_ICONS.tools}</span>
      <div><strong>12 Trade-Tested Calculators</strong><span>Zero sign-up or paywalls</span></div>
    </div>
    <div class="trust-bar-item">
      <span class="trust-bar-icon">${TRUST_ICONS.blueprint}</span>
      <div><strong>Real-Time SVG Blueprints</strong><span>Live visual cut &amp; pour scale</span></div>
    </div>
    <div class="trust-bar-item">
      <span class="trust-bar-icon">${TRUST_ICONS.units}</span>
      <div><strong>Imperial &amp; Metric Engine</strong><span>Instant ft/in &harr; m/cm conversion</span></div>
    </div>
    <div class="trust-bar-item">
      <span class="trust-bar-icon">${TRUST_ICONS.export}</span>
      <div><strong>Print, Share URL &amp; Takeoff</strong><span>Save multi-room project lists</span></div>
    </div>
  </div>
</div>

<section id="bm-home-takeoff-banner" class="home-takeoff-strip" hidden>
  <div class="container home-takeoff-inner">
    <div class="home-takeoff-meta">
      <span class="pill pill--amber">Saved Project List</span>
      <strong id="bm-home-takeoff-count">0 saved items in your Job Takeoff List</strong>
    </div>
    <div class="home-takeoff-actions">
      <button id="bm-home-copy-takeoff" type="button" class="btn btn--secondary btn--sm">Copy All Items</button>
      <button id="bm-home-clear-takeoff" type="button" class="btn btn--ghost btn--sm">Clear List</button>
      <a class="btn btn--primary btn--sm" href="/calculators/tile-calculator/">Open Workbench</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div>
        <h2>Popular Construction Calculators</h2>
        <p>Start with the most frequently used material estimators for interior remodeling and concrete work.</p>
      </div>
      <a class="btn btn--ghost btn--sm" href="/calculators/">Browse All 12 Tools</a>
    </div>
    <div class="grid grid-2">
      ${popularCalcs.map(renderCalcCard).join("\n")}
    </div>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    <div class="section-head">
      <div>
        <h2>Calculator Categories</h2>
        <p>Organized by trade and renovation stage so you can find every related tool and guide together.</p>
      </div>
      <a class="btn btn--ghost btn--sm" href="/categories/flooring-and-surfaces/">Explore Categories</a>
    </div>
    <div class="grid grid-3">
      ${categoryCards}
    </div>
  </div>
</section>

<div class="container">
  ${renderAdSlot("homeTop", "mn-ad-zone--inarticle")}
</div>

<section class="section">
  <div class="container" data-directory="calculators">
    <div class="section-head">
      <div>
        <h2>Explore All 12 Construction Tools</h2>
        <p>Filter by trade category or keyword—every tool includes instant validation, Imperial/Metric units, and live SVG blueprints.</p>
      </div>
      <a class="btn btn--secondary btn--sm" href="/calculators/">Full Directory View</a>
    </div>

    <div class="filter-bar">
      <div class="filter-tabs" role="group" aria-label="Filter homepage calculators by trade">
        <button type="button" class="filter-tab" data-filter-cat="all" aria-pressed="true">All (${calculators.length})</button>
        ${categories
          .map(
            (cat) =>
              `<button type="button" class="filter-tab" data-filter-cat="${cat.slug}" aria-pressed="false">${escapeHtml(cat.shortName)}</button>`
          )
          .join("\n        ")}
      </div>
      <div class="filter-search">
        <label class="sr-only" for="home-calc-search">Filter tools on homepage</label>
        <input id="home-calc-search" type="search" data-filter-search placeholder="Filter by material or unit..." autocomplete="off">
      </div>
    </div>
    <p class="small muted" data-filter-count>${calculators.length} tools shown</p>

    <div class="tool-matrix">
      ${calculators.map(renderCompactToolTile).join("\n")}
    </div>

    <div class="callout callout--amber" data-filter-empty hidden>
      No tools matched your filter. Click <strong>All</strong> or clear the search input.
    </div>
  </div>
</section>

<section class="section section--obsidian">
  <div class="container">
    <div class="section-head">
      <div>
        <h2>How BuildMath Works &amp; Why Builders Trust It</h2>
        <p>Engineered for field speed, formula transparency, and accurate material ordering.</p>
      </div>
    </div>
    <div class="workflow-steps" style="margin-bottom: 1.5rem;">
      <article class="card card--obsidian step-card">
        <span class="step-badge">STEP 01</span>
        <h3>Select Your Tool &amp; Units</h3>
        <p class="card-desc">Choose any calculator and switch seamlessly between Imperial (ft, in, yd&sup3;, gal) and Metric (m, cm, m&sup3;, L) with one tap.</p>
      </article>
      <article class="card card--obsidian step-card">
        <span class="step-badge">STEP 02</span>
        <h3>Preview Live Blueprint Math</h3>
        <p class="card-desc">Adjust length, width, thickness, openings, and preset waste factors while watching the scaled SVG blueprint and totals update live.</p>
      </article>
      <article class="card card--obsidian step-card">
        <span class="step-badge">STEP 03</span>
        <h3>Save, Print, or Share URL</h3>
        <p class="card-desc">Pin rooms into your multi-trade Job Takeoff List, estimate material cost, print clean reports, or copy a pre-filled link.</p>
      </article>
    </div>
    <div class="grid grid-3" style="margin-bottom: 1.5rem;">
      <article class="card card--obsidian">
        <span class="step-badge">DUAL UNITS</span>
        <h3>Native Imperial &amp; Metric</h3>
        <p class="card-desc">No manual conversion tables needed, plus a collapsible Feet &amp; Inches Decimal Helper right inside each workbench.</p>
      </article>
      <article class="card card--obsidian">
        <span class="step-badge">PACKAGING MATH</span>
        <h3>Container &amp; Waste Rounding</h3>
        <p class="card-desc">See net quantities beside cut-waste buffers and rounded retail cartons, bags, rolls, gallons, or cubic yards.</p>
      </article>
      <article class="card card--obsidian">
        <span class="step-badge">TRANSPARENCY</span>
        <h3>Visible Formulas &amp; Limits</h3>
        <p class="card-desc">Every calculator shows its exact equation, a worked example, and clear notes on field approximations.</p>
      </article>
    </div>

    <div class="ref-strip">
      <div class="ref-strip-head">
        <h3>Quick Jobsite Conversion Reference</h3>
        <a href="/calculators/square-feet-to-square-meters/">Open Unit Converter &rarr;</a>
      </div>
      <div class="ref-strip-grid">
        <div class="ref-cell"><code>1 yd&sup3; = 27 ft&sup3;</code><span>0.7646 m&sup3; bulk volume</span></div>
        <div class="ref-cell"><code>1 sq ft = 0.0929 m&sup2;</code><span>10.764 sq ft per m&sup2;</span></div>
        <div class="ref-cell"><code>80 lb Bag = 0.60 ft&sup3;</code><span>~45 bags per cubic yard</span></div>
        <div class="ref-cell"><code>1 Square = 100 sq ft</code><span>9.29 m&sup2; siding / roofing</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    <div class="section-head">
      <div>
        <h2>Educational Construction Guides</h2>
        <p>Step-by-step measurement tutorials explaining waste factors, spread rates, concrete bag yield, and compaction.</p>
      </div>
      <a class="btn btn--ghost btn--sm" href="/guides/">All 16 Guides</a>
    </div>
    <div class="grid grid-3" style="margin-bottom: 1.5rem;">
      ${featuredGuides.map(renderGuideCard).join("\n")}
    </div>
    <div class="sidebar-panel" style="margin-bottom: 0;">
      <strong class="home-guides-index-title" style="display: block; margin-bottom: 0.6rem; font-size: var(--text-sm); color: var(--color-navy-950);">Browse All 16 Topic Guides</strong>
      <div class="cat-chip-links" aria-label="All 16 educational guides">
        ${guides.map((g) => `<a class="cat-chip" href="${g.url}">${escapeHtml(g.title)}</a>`).join("\n        ")}
      </div>
    </div>
  </div>
</section>

<div class="container">
  ${renderAdSlot("homeBottom", "mn-ad-zone--inarticle")}
</div>

<section class="section">
  <div class="container">
    <div class="faq-split">
      <div class="faq-intro">
        <h2>Frequently Asked Questions</h2>
        <p>Quick answers about measurement accuracy, waste percentages, and how BuildMath handles data.</p>
        <div class="faq-intro-actions">
          <a class="btn btn--primary btn--sm" href="/calculators/">Explore Calculators</a>
          <a class="btn btn--ghost btn--sm" href="/contact/">Contact Us</a>
        </div>
      </div>
      <div class="faq-list">
        ${homeFaqs
          .map(
            (item) => `<details class="faq-item">
          <summary>${escapeHtml(item.q)}</summary>
          <div class="faq-answer">
            <p>${escapeHtml(item.a)}</p>
          </div>
        </details>`
          )
          .join("\n        ")}
      </div>
    </div>
  </div>
</section>
`;

  writePage(
    "index.html",
    renderDocument({
      title: "BuildMath — Free Construction Calculators & Estimators",
      description:
        "Estimate tile, paint, flooring, concrete, gravel, and siding quantities accurately in Imperial and Metric units with free blueprints.",
      canonicalPath: "/",
      scripts: ["/assets/js/directory.js"],
      schemaGraph: [ORG_SCHEMA, WEBSITE_SCHEMA],
      faqItems: homeFaqs,
      bodyHtml
    })
  );
}

// 2. Calculators Directory
function buildDirectory() {
  const bodyHtml = `
<section class="page-header">
  <div class="container">
    <h1>Home Improvement Calculators Directory</h1>
    <p class="hero-lead">Choose a calculator below to estimate materials in Imperial or Metric units with waste allowances and transparent formulas.</p>
  </div>
</section>

<section class="section">
  <div class="container" data-directory="calculators">
    <h2 class="sr-only">Browse &amp; Filter All 12 Calculators</h2>
    <div class="filter-bar">
      <div class="filter-tabs" role="group" aria-label="Filter calculators by category">
        <button type="button" class="filter-tab" data-filter-cat="all" aria-pressed="true">All (${calculators.length})</button>
        ${categories
          .map(
            (cat) =>
              `<button type="button" class="filter-tab" data-filter-cat="${cat.slug}" aria-pressed="false">${escapeHtml(cat.shortName)}</button>`
          )
          .join("\n        ")}
      </div>
      <div class="filter-search">
        <label class="sr-only" for="calc-dir-search">Filter calculators by keyword</label>
        <input id="calc-dir-search" type="search" data-filter-search placeholder="Filter by material or unit..." autocomplete="off">
      </div>
    </div>

    <p class="small muted" data-filter-count>${calculators.length} results shown</p>

    <div class="grid grid-3">
      ${calculators.map(renderCalcCard).join("\n")}
    </div>

    <div class="callout callout--amber" data-filter-empty hidden>
      No calculators matched your current filter. Try clearing the search box or switching to <strong>All</strong>.
    </div>

    ${renderAdSlot("directoryBottom", "mn-ad-zone--inarticle")}
  </div>
</section>
`;

  const directorySchema = {
    "@type": "CollectionPage",
    "@id": "https://buildmath.site/calculators/#collection",
    name: "Home Improvement Calculators Directory",
    url: "https://buildmath.site/calculators/",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: calculators.length,
      itemListElement: calculators.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: c.name,
        url: `https://buildmath.site${c.url}`
      }))
    }
  };

  writePage(
    "calculators/index.html",
    renderDocument({
      title: "All 12 Construction & DIY Calculators | BuildMath",
      description:
        "Browse 12 free construction calculators for tile, paint, flooring, concrete, gravel, mulch, siding, insulation, and unit conversions.",
      canonicalPath: "/calculators/",
      scripts: ["/assets/js/directory.js"],
      schemaGraph: [directorySchema],
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Calculators", url: "/calculators/" }
      ],
      bodyHtml
    })
  );
}

// 3. Category Landing Pages
function buildCategories() {
  const categoryExtras = {
    "flooring-and-surfaces": {
      seoTitle: "Flooring & Tile Calculators & Guides | BuildMath",
      seoDesc:
        "Calculate tile boxes, flooring planks, multi-zone room area, and sq ft to m² conversions accurately with adjustable waste margins.",
      intro:
        "Floor and wall surface projects punish small measurement errors—a missing alcove or forgotten diagonal waste margin can leave you hunting for a discontinued dye lot mid-installation. These four tools work together to measure irregular layouts, convert between square feet and square meters, and translate net area into whole cartons.",
      checklist: [
        "Measure every room at the widest points, including closets and doorway thresholds.",
        "Check plank or tile carton coverage directly on the manufacturer box before ordering.",
        "Add 10% waste for straight layouts, 12% for staggered brick patterns, and 15%–20% for diagonal or herringbone work."
      ]
    },
    "paint-and-walls": {
      seoTitle: "Paint, Wallpaper & Siding Calculators | BuildMath",
      seoDesc:
        "Estimate interior wall paint gallons, patterned wallpaper rolls, exterior siding squares, and insulation batts with opening deductions.",
      intro:
        "Vertical surface projects require subtracting doors, windows, and gables cleanly while accounting for surface porosity, pattern repeats, and stud spacing. Use these calculators to estimate interior paint, designer wallpaper, exterior siding squares, and wall or attic insulation.",
      checklist: [
        "Measure perimeter and ceiling height separately for rooms with vaulted or stepped walls.",
        "Subtract large openings accurately, but keep small trim areas as safety margin when buying patterned wallpaper.",
        "Verify whether your framing is 16 inches / 400 mm or 24 inches / 600 mm on center before buying insulation batts."
      ]
    },
    "concrete-and-outdoor": {
      seoTitle: "Concrete, Gravel & Mulch Calculators | BuildMath",
      seoDesc:
        "Estimate concrete bag counts, cubic yards, crushed gravel tonnage, and landscaping mulch bags in both Imperial and Metric units today.",
      intro:
        "Outdoor slabs, footings, crushed-stone bases, and garden beds are ordered by volume and weight. Even a half-inch variation in slab or mulch depth changes cubic yard and bag totals dramatically. Use these tools to estimate volume, bag counts, and compacted subbase material.",
      checklist: [
        "Measure length, width, and average excavated depth across multiple spots.",
        "Include a 5% to 10% margin for uneven subgrade, form bowing, and wheelbarrows or mixer residue.",
        "Compare bagged product totals against bulk cubic-yard or cubic-meter delivery thresholds before hauling heavy bags."
      ]
    }
  };

  categories.forEach((cat) => {
    const img = catImages[cat.slug];
    const extra = categoryExtras[cat.slug];
    const catCalcs = calculators.filter((c) => c.category === cat.slug);
    const catGuides = guides.filter((g) => g.category === cat.slug);

    const bodyHtml = `
<section class="page-header">
  <div class="container">
    <h1>${escapeHtml(cat.name)} Calculators</h1>
    <p class="hero-lead">${escapeHtml(cat.description)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2" style="align-items: center; margin-bottom: 2.5rem;">
      <div>
        <h2>Planning ${escapeHtml(cat.name)} Projects</h2>
        <p>${escapeHtml(extra.intro)}</p>
        <h3>Before You Measure</h3>
        <ul>
          ${extra.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("\n          ")}
        </ul>
      </div>
      <div class="hero-visual">
        <img src="${img.src}" alt="${escapeHtml(img.alt)}" width="640" height="400">
      </div>
    </div>

    <h2>Calculators in ${escapeHtml(cat.name)}</h2>
    <div class="grid grid-2" style="margin-bottom: 3rem;">
      ${catCalcs.map(renderCalcCard).join("\n")}
    </div>

    <h2>Related Guides &amp; Tutorials</h2>
    <div class="grid grid-3">
      ${catGuides.map(renderGuideCard).join("\n")}
    </div>

    ${renderAdSlot("categoryBottom", "mn-ad-zone--inarticle")}
  </div>
</section>
`;

    const categoryCollectionSchema = {
      "@type": "CollectionPage",
      "@id": `https://buildmath.site${cat.url}#collection`,
      name: `${cat.name} Calculators`,
      url: `https://buildmath.site${cat.url}`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: catCalcs.length + catGuides.length,
        itemListElement: [
          ...catCalcs.map((c, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: c.name,
            url: `https://buildmath.site${c.url}`
          })),
          ...catGuides.map((g, idx) => ({
            "@type": "ListItem",
            position: catCalcs.length + idx + 1,
            name: g.title,
            url: `https://buildmath.site${g.url}`
          }))
        ]
      }
    };

    writePage(
      `categories/${cat.slug}/index.html`,
      renderDocument({
        title: extra.seoTitle,
        description: extra.seoDesc,
        canonicalPath: cat.url,
        ogImage: img.src,
        ogImageWidth: 640,
        ogImageHeight: 400,
        ogImageAlt: img.alt,
        schemaGraph: [categoryCollectionSchema],
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "Calculators", url: "/calculators/" },
          { name: cat.name, url: cat.url }
        ],
        bodyHtml
      })
    );
  });
}

// 4. About Page
function buildAbout() {
  const bodyHtml = `
<section class="page-header">
  <div class="container">
    <h1>About BuildMath.site</h1>
    <p class="hero-lead">Transparent, accurate home improvement calculators and measurement guides designed for international homeowners, DIYers, and contractors.</p>
  </div>
</section>

<section class="section">
  <div class="container container--narrow">
    <div class="prose">
      <h2>Our Purpose</h2>
      <p><strong>BuildMath.site</strong> (<em>Measure Smarter. Build Better.</em>) was created to solve a practical problem we noticed across renovation sites: too many calculators lock users into a single measurement system, hide the math behind black-box forms, or place cluttered advertisements right next to action buttons.</p>
      <p>Whether you measure projects in feet, inches, and gallons or meters, centimeters, and liters, BuildMath.site lets you calculate cleanly on any phone or desktop without sign-ups, paywalls, or guesswork.</p>

      <h2>How We Verify Formulas &amp; Estimates</h2>
      <ul>
        <li><strong>Standard Geometry First:</strong> Every area and volume calculation uses verifiable Euclidean geometry (rectangular zones, circular cylinders/slabs, triangular gables) with exact SI/Imperial conversion constants (such as <code>1 sq ft = 0.09290304 m²</code> and <code>1 yd³ = 0.764554857984 m³</code>).</li>
        <li><strong>Transparent Packaging Assumptions:</strong> Where tools translate raw area or volume into retail containers (paint spread rates, concrete bag yields, mulch bags, or tile cartons), we display the assumed default coverage and let you override it with the exact number printed on your product label.</li>
        <li><strong>Realistic Waste Margins:</strong> Instead of forcing hidden overage, every relevant calculator shows both the exact net requirement and the waste-adjusted purchasing estimate.</li>
      </ul>

      <h2>Editorial Standards &amp; Review Board</h2>
      <p>Every guide in our <a href="/guides/">Tutorials Library</a> is written to answer real job-site questions—showing worked math, step-by-step measuring checklists, and clear limitations. We do not publish fake reviews, fabricated statistics, or automated filler pages.</p>
      <ul>
        <li><strong>Reference Benchmarks:</strong> Unit conversions follow <em>NIST SP 811</em> exact SI definitions; tile waste margins align with standard installation tolerances for straight vs. diagonal/herringbone layouts; concrete bag yields reflect manufacturer nominal volume per 40–80 lb and 20–25 kg bags.</li>
        <li><strong>Verification Workflow:</strong> Every formula module in <code>calc-formulas.js</code> is regression-tested against boundary cases and checked by the <strong>BuildMath Engineering &amp; Estimating Desk</strong> before publication.</li>
      </ul>

      <div class="callout callout--amber">
        <strong>Planning Estimates Notice:</strong> BuildMath.site calculators provide practical planning estimates for budgeting and material takeoffs. Always verify final quantities against manufacturer data sheets, site conditions, and local building codes. Read our full <a href="/legal/disclaimer/">Estimate Disclaimer</a>.
      </div>

      <p>Spotted a unit edge case or want to suggest a new calculator? Visit our <a href="/contact/">Contact Us</a> page.</p>
    </div>
  </div>
</section>
`;

  writePage(
    "about/index.html",
    renderDocument({
      title: "About BuildMath — Methodology & Editorial Standards",
      description:
        "Learn how BuildMath verifies home improvement calculator formulas, maintains Imperial and Metric accuracy, and upholds editorial standards.",
      canonicalPath: "/about/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "About Us", url: "/about/" }
      ],
      bodyHtml
    })
  );
}

// 5. Contact Page
function buildContact() {
  const bodyHtml = `
<section class="page-header">
  <div class="container">
    <h1>Contact BuildMath.site</h1>
    <p class="hero-lead">Questions about a calculation formula, spotted a bug, or want to suggest a new DIY tool or guide? Get in touch below.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2" style="align-items: start;">
      <div class="prose">
        <h2>Send a Message</h2>
        <p class="small muted">Use this form to prepare a message or submit through an integrated static form endpoint if configured.</p>

        <form id="mn-contact-form" class="form-stack" novalidate>
          <div class="honeypot-field" aria-hidden="true">
            <label for="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website_url" type="text" tabindex="-1" autocomplete="off">
          </div>

          <div>
            <label class="field-label" for="contact-name">Your Name</label>
            <input id="contact-name" class="field-control" type="text" name="name" required autocomplete="name" placeholder="Alex Morgan">
          </div>

          <div>
            <label class="field-label" for="contact-email">Email Address</label>
            <input id="contact-email" class="field-control" type="email" name="email" required autocomplete="email" placeholder="alex@example.com">
          </div>

          <div>
            <label class="field-label" for="contact-topic">Topic</label>
            <select id="contact-topic" class="field-control" name="topic">
              <option value="Calculator Feedback">Calculator Feedback or Bug Report</option>
              <option value="New Tool Suggestion">Suggest a New Calculator or Guide</option>
              <option value="Editorial Correction">Editorial Correction</option>
              <option value="General Inquiry">General / Business Inquiry</option>
            </select>
          </div>

          <div>
            <label class="field-label" for="contact-message">Message</label>
            <textarea id="contact-message" class="field-control" name="message" required placeholder="Include the calculator name, units used, and expected values if reporting a formula question."></textarea>
          </div>

          <button type="submit" class="btn btn--primary">Prepare Message</button>
          <div id="mn-contact-status" hidden aria-live="polite"></div>
        </form>
      </div>

      <div class="sidebar-panel">
        <h2>Direct Contact &amp; Scope</h2>
        <p class="small"><strong>Email:</strong> <a href="mailto:hello@buildmath.site">hello@buildmath.site</a></p>
        <p class="small muted">Please include the exact calculator URL and input values if you are reporting a unit or rounding question so we can reproduce it cleanly.</p>
        <hr style="border: 0; border-top: 1px solid var(--color-border-subtle); margin-block: 1rem;">
        <h3>Helpful Links</h3>
        <ul class="sidebar-links">
          <li><a href="/calculators/">Browse All Calculators</a></li>
          <li><a href="/guides/">Read Measurement Tutorials</a></li>
          <li><a href="/about/">Editorial &amp; Formula Methodology</a></li>
          <li><a href="/legal/privacy-policy/">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`;

  writePage(
    "contact/index.html",
    renderDocument({
      title: "Contact Us — Support & Calculator Feedback | BuildMath",
      description:
        "Contact the BuildMath team to report a calculator edge case, suggest a new construction tool, or submit a DIY editorial correction.",
      canonicalPath: "/contact/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Contact Us", url: "/contact/" }
      ],
      bodyHtml
    })
  );
}

// 6. Legal Pages
function buildLegalPages() {
  // Privacy Policy
  writePage(
    "legal/privacy-policy/index.html",
    renderDocument({
      title: "Privacy Policy | BuildMath",
      description:
        "Learn how BuildMath handles local browser storage, optional Google Analytics metrics, advertising disclosures, and your privacy rights.",
      canonicalPath: "/legal/privacy-policy/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Privacy Policy", url: "/legal/privacy-policy/" }
      ],
      bodyHtml: `
<section class="page-header">
  <div class="container">
    <h1>Privacy Policy</h1>
    <p class="small muted">Effective Date: November 12, 2026</p>
  </div>
</section>
<section class="section">
  <div class="container container--narrow">
    <div class="prose">
      <h2>1. Overview</h2>
      <p>BuildMath.site provides free online home improvement calculators and tutorials. All calculator math runs locally inside your web browser—we do not require user accounts, and we do not transmit your room dimensions or project figures to a backend database.</p>

      <h2>2. Information Stored Locally</h2>
      <p>We use essential browser storage (<code>localStorage</code>) to remember your privacy consent selection and preferred calculator settings. This information stays on your device and can be cleared at any time in your browser settings or via our <a href="/legal/cookies/">Cookie &amp; Consent Preferences</a> page.</p>

      <h2>3. Analytics (Optional)</h2>
      <p>When configured by the site publisher and permitted by your consent settings, BuildMath.site may use Google Analytics 4 (GA4) to understand aggregate page traffic, device types, and which calculators or guides are most helpful. Analytics scripts do not run if no Measurement ID is configured or if you decline analytics consent.</p>

      <h2>4. Advertising &amp; Third-Party Vendors (Optional)</h2>
      <p>When Google AdSense is enabled by the publisher, Google and its partners may use cookies or device identifiers to serve ads based on your prior visits or serve non-personalized ads depending on your consent status and region. You can manage advertising preferences through our consent dialog or visit <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Ads Settings</a>.</p>

      <h2>5. Regional Rights (EEA, UK, and US States)</h2>
      <p>Visitors in the European Economic Area (EEA), the United Kingdom, and applicable US jurisdictions have the right to withdraw consent, request information about collected data, or opt out of personalized advertising. You can update your consent choices anytime using the <strong>Cookie Preferences</strong> link in the website footer.</p>

      <h2>6. Contact</h2>
      <p>For privacy questions, contact <a href="mailto:hello@buildmath.site">hello@buildmath.site</a> or visit our <a href="/contact/">Contact Us</a> page.</p>
    </div>
  </div>
</section>`
    })
  );

  // Terms of Use
  writePage(
    "legal/terms-of-use/index.html",
    renderDocument({
      title: "Terms of Use | BuildMath",
      description:
        "Review the Terms of Use governing BuildMath free home improvement calculators, technical measurement guides, and static estimation tools.",
      canonicalPath: "/legal/terms-of-use/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Terms of Use", url: "/legal/terms-of-use/" }
      ],
      bodyHtml: `
<section class="page-header">
  <div class="container">
    <h1>Terms of Use</h1>
    <p class="small muted">Effective Date: November 12, 2026</p>
  </div>
</section>
<section class="section">
  <div class="container container--narrow">
    <div class="prose">
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using BuildMath.site, you agree to these Terms of Use and our <a href="/legal/disclaimer/">Estimate Disclaimer</a>. If you do not agree, please discontinue use of the website.</p>

      <h2>2. Permitted Use</h2>
      <p>BuildMath.site calculators and tutorials are provided free of charge for personal, homeowner, educational, and contractor estimating reference. You may not scrape, mirror, redistribute our codebase or original articles commercially, or attempt to disrupt site availability.</p>

      <h2>3. No Professional Engineering or Legal Advice</h2>
      <p>All calculators and guides provide general mathematical estimates and educational information. They do not constitute structural engineering, architectural, electrical, or building-code certification.</p>

      <h2>4. Limitation of Liability</h2>
      <p>BuildMath.site is provided on an "as-is" and "as-available" basis without warranties of any kind. To the fullest extent permitted by law, BuildMath.site is not liable for material shortages, over-ordering, construction delays, or indirect damages resulting from reliance on calculator outputs.</p>

      <h2>5. Updates</h2>
      <p>We may update these terms and our calculator formulas over time to improve accuracy and compliance. Continued use of the site constitutes acceptance of the current terms.</p>
    </div>
  </div>
</section>`
    })
  );

  // Disclaimer
  writePage(
    "legal/disclaimer/index.html",
    renderDocument({
      title: "Estimate & Material Disclaimer | BuildMath",
      description:
        "Understand why construction material estimates are approximate and how packaging yields, waste margins, and site prep affect purchases.",
      canonicalPath: "/legal/disclaimer/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Estimate Disclaimer", url: "/legal/disclaimer/" }
      ],
      bodyHtml: `
<section class="page-header">
  <div class="container">
    <h1>Estimate &amp; Material Disclaimer</h1>
    <p class="small muted">Last Updated: November 12, 2026</p>
  </div>
</section>
<section class="section">
  <div class="container container--narrow">
    <div class="prose">
      <h2>Why Calculator Results Are Approximate</h2>
      <p>While BuildMath.site uses exact mathematical formulas for area, volume, and unit conversions, real-world construction and renovation projects always involve variables outside a calculator's control:</p>
      <ul>
        <li><strong>Substrate &amp; Surface Porosity:</strong> Unprimed drywall, rough masonry, and weathered wood absorb significantly more paint or sealer than smooth painted surfaces.</li>
        <li><strong>Subgrade &amp; Compaction:</strong> Soil unevenness, slope grading, and mechanical compaction affect how much gravel, concrete, or mulch is needed to reach finished height.</li>
        <li><strong>Pattern Cuts &amp; Batch Matching:</strong> Diagonal layouts, narrow hallways, wallpaper pattern repeats, and tile dye-lot matching increase scrap beyond standard 10% allowances.</li>
        <li><strong>Manufacturer Tolerances:</strong> Bag yields, box square footage, and roll lengths vary slightly by brand and region.</li>
      </ul>

      <h2>Before You Purchase Materials</h2>
      <p>Always compare BuildMath.site's container estimates against the coverage chart printed on your chosen product packaging, round up to whole packages, and consult qualified contractors or local building inspectors for structural concrete, load-bearing framing, or thermal envelope code compliance.</p>
    </div>
  </div>
</section>`
    })
  );

  // Cookies & Consent Preferences
  writePage(
    "legal/cookies/index.html",
    renderDocument({
      title: "Cookie Information & Preferences | BuildMath",
      description:
        "Manage your BuildMath privacy consent choices and review how essential local storage, optional analytics, and ads are safely controlled.",
      canonicalPath: "/legal/cookies/",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Cookie Information", url: "/legal/cookies/" }
      ],
      bodyHtml: `
<section class="page-header">
  <div class="container">
    <h1>Cookie Information &amp; Consent Preferences</h1>
    <p class="hero-lead">Manage your privacy choices clearly with zero dark patterns or hidden toggles.</p>
  </div>
</section>
<section class="section">
  <div class="container container--narrow">
    <div class="prose">
      <h2>Your Current Preference Status</h2>
      <div id="mn-consent-status" class="callout">Loading current preference status...</div>
      <p>
        <button type="button" class="btn btn--primary" data-consent-manage>Open Cookie Preferences</button>
      </p>

      <h2>Categories We Use</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Purpose</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Essential Storage</strong></td>
              <td>Stores your privacy choice in <code>localStorage</code> so the banner does not reappear on every page load.</td>
              <td>Always Active</td>
            </tr>
            <tr>
              <td><strong>Analytics (GA4)</strong></td>
              <td>Aggregate traffic measurement. Only loads if a valid GA4 ID is configured and you opt in.</td>
              <td>Optional</td>
            </tr>
            <tr>
              <td><strong>Advertising (AdSense)</strong></td>
              <td>Ad personalization preferences when AdSense is active. Disabled until configured and consented where required.</td>
              <td>Optional</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>EEA &amp; UK Consent Readiness</h2>
      <p>When serving Google AdSense to visitors in the European Economic Area (EEA) or the United Kingdom, Google's EU User Consent Policy requires collecting consent through a Google-certified Consent Management Platform (CMP) integrated with IAB TCF v2.2. BuildMath.site includes a dedicated <code>eeaCmpManaged</code> toggle in <code>assets/js/config.js</code> so a certified CMP can manage EEA/UK consent cleanly without duplicate banners.</p>
    </div>
  </div>
</section>`
    })
  );
}

// 7. Custom 404 Page
function build404() {
  writePage(
    "404.html",
    renderDocument({
      title: "Page Not Found (404) | BuildMath",
      description:
        "The requested BuildMath page could not be found. Browse our 12 free home improvement calculators and 16 measurement guides instead.",
      canonicalPath: "/404.html",
      noindex: true,
      bodyHtml: `
<style>
  .bm-404-fallback {
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    padding: 2rem 1.5rem;
    margin: 2rem auto;
    max-width: 40rem;
    text-align: center;
    color: #0f172a;
  }
  .bm-404-fallback h1 { margin-top: 0.75rem; color: #09182b; }
  .bm-404-fallback .bm-404-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
  .bm-404-fallback a.btn {
    display: inline-block;
    padding: 0.65rem 1.15rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
  }
  .bm-404-fallback a.btn--primary { background: #09182b; color: #ffffff; }
  .bm-404-fallback a.btn--ghost { border: 1px solid #cbd5e1; color: #09182b; background: #f8fafc; }
</style>
<section class="section">
  <div class="container container--narrow">
    <div class="prose bm-404-fallback">
      <span class="pill pill--amber" style="margin-bottom: 1rem;">404 Error</span>
      <h1>We Could Not Find That Page</h1>
      <p class="muted">The URL may have moved or been mistyped. Jump straight back to our calculators or measurement tutorials below.</p>
      <div class="bm-404-actions">
        <a class="btn btn--primary" href="/calculators/">Browse All 12 Calculators</a>
        <a class="btn btn--ghost" href="/guides/">Explore DIY Guides</a>
        <a class="btn btn--ghost" href="/">Return Home</a>
      </div>
    </div>
  </div>
</section>`
    })
  );
}

buildHomepage();
buildDirectory();
buildCategories();
buildAbout();
buildContact();
buildLegalPages();
build404();

console.log("Phase 2 core static pages built successfully.");

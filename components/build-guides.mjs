import { escapeHtml, loadData, renderAdSlot, renderDocument, writePage } from "./layout.mjs";
import { guidesContentA } from "./guides-content-a.mjs";
import { guidesContentB } from "./guides-content-b.mjs";

const categories = loadData("categories");
const calculators = loadData("calculators");
const guides = loadData("guides");

const calcMap = Object.fromEntries(calculators.map((c) => [c.slug, c]));
const allContent = { ...guidesContentA, ...guidesContentB };

function buildGuidesHub() {
  const cards = guides
    .map((g) => {
      const searchText = `${g.title} ${g.categoryName} ${g.excerpt}`;
      return `<article class="card card--interactive" data-guide-card data-category="${g.category}" data-search="${escapeHtml(searchText)}">
  <div class="card-meta">
    <span class="pill">${escapeHtml(g.categoryName)}</span>
    <span>${escapeHtml(g.readTime)}</span>
  </div>
  <h2 class="card-title"><a href="${g.url}">${escapeHtml(g.title)}</a></h2>
  <p class="card-desc">${escapeHtml(g.excerpt)}</p>
  <div class="card-footer">
    <a href="${g.url}">Read Guide</a>
    <span aria-hidden="true">&rarr;</span>
  </div>
</article>`;
    })
    .join("\n");

  const bodyHtml = `
<section class="page-header">
  <div class="container">
    <h1>DIY Guides &amp; Measurement Tutorials</h1>
    <p class="hero-lead">Step-by-step measurement workflows, conversion references, and practical formulas written for homeowners and contractors.</p>
  </div>
</section>

<section class="section">
  <div class="container" data-directory="guides">
    <div class="filter-bar">
      <div class="filter-tabs" role="group" aria-label="Filter guides by category">
        <button type="button" class="filter-tab" data-filter-cat="all" aria-pressed="true">All (${guides.length})</button>
        ${categories
          .map(
            (cat) =>
              `<button type="button" class="filter-tab" data-filter-cat="${cat.slug}" aria-pressed="false">${escapeHtml(cat.shortName)}</button>`
          )
          .join("\n        ")}
      </div>
      <div class="filter-search">
        <label class="sr-only" for="guide-dir-search">Search guides</label>
        <input id="guide-dir-search" type="search" data-filter-search placeholder="Search tutorials..." autocomplete="off">
      </div>
    </div>

    <p class="small muted" data-filter-count>${guides.length} results shown</p>

    <div class="grid grid-3">
      ${cards}
    </div>

    <div class="callout callout--amber" data-filter-empty hidden>
      No tutorials matched your filter. Try clearing the search box or choosing <strong>All</strong>.
    </div>

    ${renderAdSlot("directoryBottom", "mn-ad-zone--inarticle")}
  </div>
</section>
`;

  const collectionSchema = {
    "@type": "CollectionPage",
    "@id": "https://buildmath.site/guides/#collection",
    name: "DIY Guides & Measurement Tutorials",
    url: "https://buildmath.site/guides/",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: guides.length,
      itemListElement: guides.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.title,
        url: `https://buildmath.site${g.url}`
      }))
    }
  };

  writePage(
    "guides/index.html",
    renderDocument({
      title: "DIY Guides & Measurement Tutorials | BuildMath",
      description:
        "16 construction and DIY measurement tutorials covering tile waste factors, paint coverage, concrete bags, gravel compaction, and unit conversions.",
      canonicalPath: "/guides/",
      scripts: ["/assets/js/directory.js"],
      schemaGraph: [collectionSchema],
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Guides", url: "/guides/" }
      ],
      bodyHtml
    })
  );
}

function slugifyHeading(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z0-9#]+;/gi, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildIndividualGuides() {
  guides.forEach((guide) => {
    const detail = allContent[guide.slug];
    if (!detail) throw new Error(`Missing guide content for ${guide.slug}`);

    const linkedCalcs = (guide.calculators || [])
      .map((slug) => calcMap[slug])
      .filter(Boolean);

    const otherGuides = guides.filter((g) => g.slug !== guide.slug && g.category === guide.category).slice(0, 3);

    const tocEntries = [];
    let h2Count = 0;
    const midAdHtml = renderAdSlot("guideMid", "mn-ad-zone--inarticle");
    const mid2AdHtml = renderAdSlot("guideMid2", "mn-ad-zone--inarticle");
    const totalH2 = (detail.sections.match(/<h2>/g) || []).length;

    const sectionsHtml = detail.sections.replace(/<h2>(.*?)<\/h2>/g, (_, headingHtml) => {
      h2Count += 1;
      const id = `sec-${slugifyHeading(headingHtml) || h2Count}`;
      tocEntries.push({ id, title: headingHtml.replace(/<[^>]+>/g, "") });
      // Inject guideMid after 2 full content sections (~35-45% depth) rather than crowding the bottom
      const midBreak = totalH2 >= 4 && h2Count === 3 ? `${midAdHtml}\n      ` : "";
      return `${midBreak}<h2 id="${id}">${headingHtml}</h2>`;
    });

    const imageBlock = detail.image
      ? `<figure style="margin: 0 0 1.5rem 0;">
          <img src="${detail.image.src}" alt="${escapeHtml(detail.image.alt)}" width="${detail.image.width}" height="${detail.image.height}" fetchpriority="high" decoding="async" style="border-radius: 0.75rem; border: 1px solid var(--color-border-subtle);">
        </figure>`
      : "";

    const sourcesHtml = detail.sources && detail.sources.length
      ? `<h2 id="sec-references">Technical Notes &amp; References</h2>
         <ul class="small muted">
           ${detail.sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("\n           ")}
         </ul>`
      : "";
    if (detail.sources && detail.sources.length) {
      tocEntries.push({ id: "sec-references", title: "Technical Notes &amp; References" });
    }

    const faqsHtml = detail.faqs && detail.faqs.length
      ? `${totalH2 >= 4 ? mid2AdHtml : ""}
         <h2 id="sec-faq">Frequently Asked Questions</h2>
         <div class="faq-list">
           ${detail.faqs
             .map(
               (item) => `<details class="faq-item">
             <summary>${escapeHtml(item.q)}</summary>
             <div class="faq-answer">
               <p>${escapeHtml(item.a)}</p>
             </div>
           </details>`
             )
             .join("\n           ")}
         </div>`
      : "";
    if (detail.faqs && detail.faqs.length) {
      tocEntries.push({ id: "sec-faq", title: "Frequently Asked Questions" });
    }

    const tocHtml = tocEntries.length >= 2
      ? `<nav class="toc-box" aria-label="On this page">
          <h2>In This Guide</h2>
          <ol>
            ${tocEntries.map((item) => `<li><a href="#${item.id}">${item.title}</a></li>`).join("\n            ")}
          </ol>
        </nav>`
      : "";

    const plainText = `${detail.sections} ${faqsHtml}`
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const wordCount = plainText.split(" ").filter(Boolean).length;

    const bodyHtml = `
<div id="bm-read-progress" class="read-progress" aria-hidden="true"></div>
<section class="page-header">
  <div class="container">
    <div class="card-meta" style="margin-bottom: 0.75rem;">
      <span class="pill">${escapeHtml(guide.categoryName)}</span>
      <span>${escapeHtml(guide.readTime)}</span>
      <span>Published: ${escapeHtml(guide.published)}</span>
    </div>
    <h1>${escapeHtml(guide.title)}</h1>
    <p class="hero-lead">${escapeHtml(guide.excerpt)}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="article-layout">
      <article class="prose">
        ${imageBlock}
        ${tocHtml}
        ${sectionsHtml}
        ${faqsHtml}
        ${sourcesHtml}

        <div class="callout">
          <strong>Editorial &amp; Author Information:</strong> Prepared and formula-checked by the <strong>BuildMath Engineering &amp; Estimating Desk</strong>. Every calculation example is verified against our <a href="/about/">Editorial &amp; Formula Methodology</a>. Project results are approximate planning estimates—always inspect packaging specs and local building codes.
        </div>

        ${renderAdSlot("guideBottom", "mn-ad-zone--inarticle")}
      </article>

      <aside>
        <div class="sidebar-panel">
          <h3>Recommended Calculators</h3>
          <ul class="sidebar-links">
            ${linkedCalcs.map((c) => `<li><a href="${c.url}">${escapeHtml(c.name)}</a></li>`).join("\n            ")}
          </ul>
        </div>

        <div class="sidebar-panel">
          <h3>More in ${escapeHtml(guide.categoryName)}</h3>
          <ul class="sidebar-links">
            ${otherGuides.map((g) => `<li><a href="${g.url}">${escapeHtml(g.title)}</a></li>`).join("\n            ")}
          </ul>
        </div>

        ${renderAdSlot("guideSidebar", "mn-ad-zone--sidebar")}
      </aside>
    </div>
  </div>
</section>
`;

    const seoTitle = guide.seoTitle || `${guide.title} | BuildMath`;
    const seoDesc = guide.seoDesc || guide.excerpt;
    const imgW = detail.image ? detail.image.width : 760;
    const imgH = detail.image ? detail.image.height : 540;

    const articleSchema = {
      "@type": "Article",
      "@id": `https://buildmath.site${guide.url}#article`,
      headline: guide.title,
      description: seoDesc,
      inLanguage: "en-US",
      wordCount,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://buildmath.site${guide.url}#webpage`
      },
      datePublished: `${guide.published}T08:00:00Z`,
      dateModified: `${new Date().toISOString().slice(0, 10)}T08:00:00Z`,
      author: {
        "@type": "Organization",
        "@id": "https://buildmath.site/#organization",
        name: "BuildMath Engineering & Estimating Desk"
      },
      publisher: { "@id": "https://buildmath.site/#organization" },
      image: detail.image
        ? `https://buildmath.site${detail.image.src}`
        : "https://buildmath.site/assets/images/hero-blueprint.webp"
    };

    writePage(
      `guides/${guide.slug}/index.html`,
      renderDocument({
        title: seoTitle,
        description: seoDesc,
        canonicalPath: guide.url,
        ogType: "article",
        ogImage: detail.image ? detail.image.src : "/assets/images/hero-blueprint.webp",
        ogImageWidth: imgW,
        ogImageHeight: imgH,
        ogImageAlt: detail.image ? detail.image.alt : guide.title,
        schemaGraph: [articleSchema],
        faqItems: detail.faqs || [],
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "Guides", url: "/guides/" },
          { name: guide.categoryName, url: `/categories/${guide.category}/` },
          { name: guide.title, url: guide.url }
        ],
        bodyHtml
      })
    );
  });
}

buildGuidesHub();
buildIndividualGuides();
console.log(`Built Guides Hub and ${guides.length} detailed tutorial pages.`);

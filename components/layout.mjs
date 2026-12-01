import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_URL = "https://buildmath.site";

const headerHtml = fs.readFileSync(path.join(ROOT, "components", "header.html"), "utf8").trim();
const footerHtml = fs.readFileSync(path.join(ROOT, "components", "footer.html"), "utf8").trim();
const consentHtml = fs.readFileSync(path.join(ROOT, "components", "consent-banner.html"), "utf8").trim();
const adSlotTemplate = fs.readFileSync(path.join(ROOT, "components", "ad-slot.html"), "utf8").trim();
const adsTxtContent = fs.existsSync(path.join(ROOT, "ads.txt"))
  ? fs.readFileSync(path.join(ROOT, "ads.txt"), "utf8")
  : "";
const adsensePubMatch = adsTxtContent.match(/^google\.com,\s*pub-(\d{10,})/m);
const adsenseAccountMeta = adsensePubMatch
  ? `  <meta name="google-adsense-account" content="ca-pub-${adsensePubMatch[1]}">\n`
  : "";
const adsenseHeadScript = adsensePubMatch
  ? `  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${adsensePubMatch[1]}" crossorigin="anonymous"></script>\n`
  : "";

export function renderAdSlot(slotKey, extraClass = "") {
  let html = adSlotTemplate.replace("{{SLOT_KEY}}", slotKey);
  if (extraClass) {
    html = html.replace('class="mn-ad-zone"', `class="mn-ad-zone ${extraClass}"`);
  }
  return html;
}

export function renderBreadcrumbs(items) {
  if (!items || !items.length) return "";
  const lis = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast || !item.url) {
        return `<li aria-current="page">${escapeHtml(item.name)}</li>`;
      }
      return `<li><a href="${item.url}">${escapeHtml(item.name)}</a></li>`;
    })
    .join("");
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container"><ol>${lis}</ol></div></nav>`;
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildBreadcrumbSchema(items, canonicalUrl) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url ? `${SITE_URL}${item.url}` : canonicalUrl
    }))
  };
}

export const ORG_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "BuildMath.site",
  url: SITE_URL,
  description: "Free international construction and DIY home improvement calculators and measurement guides.",
  publishingPrinciples: `${SITE_URL}/about/`,
  sameAs: ["https://github.com/abderrahmane-elfajri/buildmath"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@buildmath.site",
    contactType: "customer support",
    url: `${SITE_URL}/contact/`
  },
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/assets/images/logo-mark.webp`
  }
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "BuildMath.site",
  description: "Free international home improvement calculators and DIY measurement tutorials.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/calculators/?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
};

export function renderDocument({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage = "/assets/images/hero-blueprint.webp",
  ogImageWidth = 760,
  ogImageHeight = 540,
  ogImageAlt = "BuildMath architectural material takeoff and measurement diagram",
  noindex = false,
  stylesheets = [],
  scripts = [],
  schemaGraph = [],
  breadcrumbs = [],
  faqItems = [],
  bodyHtml
}) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const fullGraph = [...schemaGraph];
  if (!noindex && !fullGraph.some((node) => node && node["@type"] === "Organization")) {
    fullGraph.push(ORG_SCHEMA);
  }
  if (!noindex && !fullGraph.some((node) => node && node["@type"] === "WebSite")) {
    fullGraph.push(WEBSITE_SCHEMA);
  }
  if (!fullGraph.some((node) => node && node["@type"] === "WebPage")) {
    fullGraph.push({
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` }
    });
  }
  if (faqItems.length > 0 && !fullGraph.some((node) => node && node["@type"] === "FAQPage")) {
    fullGraph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
    });
  }
  if (breadcrumbs.length > 0) {
    fullGraph.push(buildBreadcrumbSchema(breadcrumbs, canonicalUrl));
  }

  const extraCss = stylesheets
    .map((href) => `  <link rel="stylesheet" href="${href}">`)
    .join("\n");

  const extraJs = scripts
    .map((src) => `  <script src="${src}" defer></script>`)
    .join("\n");

  const jsonLd =
    fullGraph.length > 0
      ? `  <script type="application/ld+json">\n${JSON.stringify(
          { "@context": "https://schema.org", "@graph": fullGraph },
          null,
          2
        )}\n  </script>`
      : "";

  const robotsMeta = noindex ? '  <meta name="robots" content="noindex, follow">\n' : "";
  const baseTag404 =
    canonicalPath === "/404.html"
      ? '  <script>if(location.protocol.indexOf("http")===0){var b=document.createElement("base");b.href=location.origin+"/";document.head.appendChild(b);}</script>\n'
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${baseTag404}  <meta name="theme-color" content="#09182b">
  <meta name="referrer" content="strict-origin-when-cross-origin">
${adsenseAccountMeta}${noindex ? "" : adsenseHeadScript}  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
${robotsMeta}  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/favicon.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="dns-prefetch" href="https://fonts.googleapis.com">
  <link rel="dns-prefetch" href="https://fonts.gstatic.com">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"></noscript>

  <meta property="og:site_name" content="BuildMath.site">
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${ogType}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE_URL}${ogImage}">
  <meta property="og:image:width" content="${ogImageWidth}">
  <meta property="og:image:height" content="${ogImageHeight}">
  <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE_URL}${ogImage}">
  <meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}">

  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/base.css">
  <link rel="stylesheet" href="/assets/css/components.css">
  <link rel="stylesheet" href="/assets/css/ads.css">
${extraCss}
${jsonLd}
  <script src="/assets/js/config.js" defer></script>
  <script src="/assets/js/consent.js" defer></script>
  <script src="/assets/js/ads.js" defer></script>
  <script src="/assets/js/i18n.js" defer></script>
  <script src="/assets/js/site.js" defer></script>
${extraJs}
</head>
<body>
${headerHtml}
${renderBreadcrumbs(breadcrumbs)}
<main id="main-content" tabindex="-1">
${bodyHtml}
</main>
${footerHtml}
${consentHtml}
</body>
</html>
`;
}

export function writePage(relPath, html) {
  const depth = relPath.split("/").length - 1;
  const prefix = depth === 0 ? "" : "../".repeat(depth);
  const dataRoot = depth === 0 ? "." : Array(depth).fill("..").join("/");

  const toRelative = (urlPath) => {
    if (urlPath === "/") return `${prefix}index.html`;
    const clean = urlPath.slice(1); // strip leading /
    if (clean.endsWith("/")) return `${prefix}${clean}index.html`;
    return `${prefix}${clean}`;
  };

  let out = html.replace("<body>", `<body data-root="${dataRoot}">`);
  out = out.replace(/\b(href|src)="(\/[^"]*)"/g, (_, attr, val) => `${attr}="${toRelative(val)}"`);

  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, out, "utf8");
}

export function loadData(name) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "data", `${name}.json`), "utf8"));
}

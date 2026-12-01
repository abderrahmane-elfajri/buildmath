# BuildMath.site — Measure Smarter. Build Better.

BuildMath.site is a static, mobile-first international home improvement calculator and DIY tutorial website built with semantic HTML5, modular CSS3, and Vanilla ES6+ JavaScript.

---

## 1. Architecture & Directory Structure

```text
/
├── index.html                  # Homepage
├── 404.html                    # Custom 404 page (noindex, follow)
├── robots.txt                  # Crawl directives + Sitemap URL
├── sitemap.xml                 # Canonical XML sitemap (40 indexable URLs)
├── assets/
│   ├── css/                    # tokens.css, base.css, components.css, calculator.css, ads.css
│   ├── js/
│   │   ├── config.js           # Central placeholders for GA4, AdSense, Contact, CMP
│   │   ├── consent.js          # Non-deceptive consent banner & preference modal
│   │   ├── ads.js              # Safe AdSense loader (inactive until configured)
│   │   ├── site.js             # Navigation, search jump, contact validation
│   │   ├── directory.js        # Live category/search filter for calculators & guides
│   │   ├── calc-formulas.js    # Pure mathematical formulas (shared with Node tests)
│   │   ├── calc-core.js        # Shared calculator UI, unit toggle, validation, reset
│   │   └── calculators/        # 12 individual calculator modules
│   └── images/                 # SVG logo/favicon + optimized WebP diagrams
├── calculators/                # Directory + 12 standalone calculator pages
├── categories/                 # 3 category landing pages
├── guides/                     # Editorial hub + 16 original DIY tutorials
├── legal/                      # Privacy Policy, Terms of Use, Disclaimer, Cookies
├── components/                 # Canonical HTML partials, page builders & QA script
└── data/                       # categories.json, calculators.json, guides.json
```

---

## 2. Included Calculators (12)

1. [Tile Calculator](/calculators/tile-calculator/)
2. [Paint Calculator](/calculators/paint-calculator/)
3. [Flooring Calculator](/calculators/flooring-calculator/)
4. [Concrete Calculator](/calculators/concrete-calculator/)
5. [Wallpaper Calculator](/calculators/wallpaper-calculator/)
6. [Gravel Calculator](/calculators/gravel-calculator/)
7. [Mulch Calculator](/calculators/mulch-calculator/)
8. [Room Area Calculator](/calculators/room-area-calculator/)
9. [Square Feet to Square Meters Converter](/calculators/square-feet-to-square-meters/)
10. [Cubic Yard Calculator](/calculators/cubic-yard-calculator/)
11. [Siding Calculator](/calculators/siding-calculator/)
12. [Insulation Calculator](/calculators/insulation-calculator/)

Every calculator supports **Imperial and Metric** units, instant validation, customizable waste/margin percentages, reset controls, worked examples, visible equations, and approximate estimate notices.

---

## 3. Local Preview & Component Scripts

No build step or package installation is required to serve the static site. Run any static HTTP server from the project root:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve . -l 8080
```

Then open `http://localhost:8080`.

### Regenerating Pages & Running QA Checks
If you edit shared templates in `/components/` or metadata in `/data/`:

```bash
node components/build-core-pages.mjs
node components/build-calculators.mjs
node components/build-guides.mjs
node components/build-sitemap.mjs
node components/verify-site.mjs
```

---

## 4. Configuration (Analytics, Search Console, Contact, AdSense)

Open `assets/js/config.js` and replace only the values you are ready to enable:

1. **Production Domain:** Update `siteUrl` in `assets/js/config.js`, `components/layout.mjs`, `components/build-calculators.mjs`, `components/build-guides.mjs`, `components/build-sitemap.mjs`, and `robots.txt` to match your custom domain (default placeholder: `https://buildmath.site`), then regenerate pages and `sitemap.xml`.
2. **Google Analytics 4:** Set `ga4MeasurementId` to your verified ID (format `G-XXXXXXXXXX`). GA4 only loads when a valid ID is supplied and analytics consent is granted.
3. **Google Search Console:** Verify domain ownership via DNS TXT record (recommended) or add the Google Search Console `<meta name="google-site-verification" ...>` tag in `components/layout.mjs` and rebuild pages.
4. **Contact Form Endpoint:** Set `contactEndpoint` to your serverless endpoint (e.g., Cloudflare Worker or Formspree) if you want direct POST submissions instead of `mailto:` drafts.
5. **Google AdSense (Keep Disabled Until Approved):**
   - Leave `adsEnabled: false` and `adsensePublisherId: ""` until your domain is live and approved by Google AdSense.
   - Once approved, supply your `ca-pub-XXXXXXXXXXXXXXXX` publisher ID, add your real numeric slot IDs inside `adSlots`, and flip `adsEnabled: true`.
   - For EEA/UK traffic, configure a Google-certified TCF v2.2 Consent Management Platform (CMP) and set `consent.eeaCmpManaged: true` in `assets/js/config.js` to avoid duplicate consent banners.

---

## 5. Deployment Guide

### Option A: Cloudflare Pages (Recommended)
1. Push the repository to GitHub or GitLab.
2. In Cloudflare Pages, create a project linked to the repository.
3. Set **Build command** to empty (none required) and **Build output directory** to `/`.
4. Attach your custom domain and enforce HTTPS.
5. Verify `/sitemap.xml` and `/robots.txt` return HTTP `200`, and `/nonexistent-page` renders `/404.html`.

### Option B: GitHub Pages
1. Push the repository to GitHub.
2. Enable GitHub Pages from **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`).
3. Configure a custom apex or `www` domain (recommended so root-relative `/...` paths resolve at `/` rather than `/repo-name/`).
4. Enable **Enforce HTTPS**.

---

## 6. Testing Checklist

- [ ] Run `node components/verify-site.mjs` and confirm 0 errors across all 41 HTML pages, internal links, images, and schema blocks.
- [ ] Run the calculator formula unit tests and confirm all 12 calculators return expected outputs and reject invalid inputs (`0`, negative, over-deducted openings).
- [ ] Test every calculator in both **Imperial** and **Metric** modes on mobile (`375px`), tablet (`768px`), and desktop (`1280px`).
- [ ] Verify keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`) on the mobile menu, unit toggle, calculator inputs, and cookie preferences modal.
- [ ] Verify ad containers remain completely collapsed and non-obstructive when `adsEnabled: false` or when an ad blocker is active.

---

## 7. SEO Launch Checklist

- [ ] Confirm production domain matches canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`.
- [ ] Verify every page has a unique `<title>`, `<meta name="description">`, and single `<h1>`.
- [ ] Validate JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `WebApplication`, `Article`) using Google Rich Results Test.
- [ ] Submit `sitemap.xml` in Google Search Console after deployment.
- [ ] Inspect Core Web Vitals (LCP, CLS, INP) on mobile and desktop via PageSpeed Insights.

---

## 8. AdSense Readiness Checklist

> **Important:** Completing this checklist supports compliance with Google Publisher Policies and AdSense Program Policies, but **does not guarantee AdSense approval or search rankings**.

- [ ] Site is live on a top-level custom domain over HTTPS with zero broken links or placeholder pages.
- [ ] `About Us`, `Contact Us`, `Privacy Policy`, `Terms of Use`, `Estimate Disclaimer`, and `Cookie Information` are accessible from the footer on every page.
- [ ] All 12 calculators and 16 editorial guides are indexed, original, and human-readable.
- [ ] Ad slots (`homeTop`, `directoryTop`, `calculatorBottom`, `guideSidebar`, `guideBottom`) are labeled `"Advertisement"` and positioned with clear spatial separation away from calculator inputs, submit buttons, and reset buttons.
- [ ] No fake ads, simulated earnings, fake reviews, or misleading claims exist anywhere on the site.
- [ ] EEA/UK TCF v2.2 CMP is configured before serving personalized ads to EEA/UK visitors.

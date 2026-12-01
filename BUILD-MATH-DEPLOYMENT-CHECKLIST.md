# BuildMath.site — Pre-Launch & Deployment Checklist

Follow this checklist before pointing production DNS or applying for Google AdSense review on `https://buildmath.site`.

---

## 1. Local Server & Browser Verification (Manual Pre-Deploy)

1. Serve the project root via a local HTTP server (for example `npx serve .` or `python -m http.server 8080`):
   - Confirm `index.html`, `/calculators/`, `/guides/`, `/about/`, `/contact/`, `/legal/privacy-policy/`, `/legal/terms-of-use/`, `/legal/disclaimer/`, `/legal/cookies/`, and `/404.html` load cleanly with zero console errors or 404 network failures.
2. Test responsive rendering at `320px`, `375px`, `768px`, and `1280px`:
   - Confirm zero horizontal overflow on calculator results cards, comparison tables (`.table-wrap`), and category grids.
   - Verify `.mn-ad-zone--sidebar` renders hidden below `900px` and visible on desktop without shifting layout.
3. Verify keyboard navigation & modal focus trap:
   - Tab through the navigation bar (`Escape` closes mobile menu and returns focus to menu toggle).
   - Open Cookie Preferences from the banner or footer, test `Tab` / `Shift+Tab` stay inside the modal, press `Escape`, and verify focus returns cleanly to the trigger.
4. Test calculator workflows on all 12 tools:
   - Toggle Imperial <-> Metric units and verify defaults & labels update.
   - Enter `0` or negative values and confirm `role="alert"` error box displays and invalid inputs highlight (`aria-invalid="true"`).
   - Test `Copy Summary`, `Share Link` (paste the copied URL into a new tab to verify saved inputs restore), `Print Report` (check print preview layout), and the `Feet & Inches Quick Decimal Helper`.
5. Run Lighthouse on desktop and mobile against `/`, `/calculators/tile-calculator/`, and a guide page (e.g., `/guides/calculating-concrete-bags-for-a-slab/`):
   - Target Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.

---

## 2. Static Hosting Setup (Cloudflare Pages / GitHub Pages)

- **Branch / Output Directory:** Deploy project root `/` cleanly (`no build step required` at host time unless running `components/build-*.mjs` in CI).
- **Custom Domain & HTTPS:**
  - Configure `buildmath.site` (and redirect `www.buildmath.site` -> `https://buildmath.site/`).
  - Enforce HTTPS (`Always Use HTTPS`).
- **404 Verification:** Request a non-existent nested path (`https://buildmath.site/nonexistent/test-page`) and verify `404.html` renders cleanly with working recovery links.
- **Caching & Compression:** Enable Brotli/Gzip compression and long cache TTL on `/assets/images/*.webp`, `/assets/css/*.css`, and `/assets/js/*.js` (use version query or re-deploy invalidation on future CSS/JS updates).

---

## 3. Analytics, Contact Form & Search Console Setup

1. **Google Analytics 4 (Optional):** Set `ga4MeasurementId` in `assets/js/config.js` to your real `G-XXXXXXXXXX` property ID (GA4 loads only after analytics consent is granted in `assets/js/consent.js`).
2. **Contact Form Backend:** Replace empty `contactEndpoint` in `assets/js/config.js` with a production form handler URL (Formspree / Cloudflare Worker) or monitor `hello@buildmath.site`.
3. **Google Search Console:**
   - Verify `https://buildmath.site` property via DNS TXT record.
   - Submit `https://buildmath.site/sitemap.xml` (40 indexed URLs; `/404.html` is excluded via `noindex`).
   - Run **URL Inspection** and **Rich Results Test** on a calculator page (`WebApplication` + `BreadcrumbList` + `WebPage`) and a guide page (`Article` + `BreadcrumbList` + `WebPage`).

---

## 4. Google AdSense Activation (Only After Domain Approval)

Do **not** enable ad scripts or populate `ads.txt` prior to account & site approval in AdSense:
1. Submit `https://buildmath.site` in Google AdSense with About, Contact, Privacy Policy, Terms, Disclaimer, and Cookie Policy pages live.
2. Enable a Google-certified CMP (`eeaCmpManaged: true` in `assets/js/config.js` if serving EEA/UK traffic under TCF v2.2).
3. Update root `/ads.txt` with your verified active line:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
4. Populate real IDs in `assets/js/config.js`:
   - `adsEnabled: true`
   - `adsensePublisherId: "ca-pub-XXXXXXXXXXXXXXXX"`
   - Numeric slot IDs for `homeTop`, `homeBottom`, `directoryBottom`, `categoryBottom`, `calculatorBottom`, `calculatorSidebar`, `calculatorEnd`, `guideTop`, `guideMid`, `guideMid2`, `guideSidebar`, and `guideBottom`.
5. Confirm all `.mn-ad-zone` slots load inside their reserved containers with zero CLS shifts and zero overlap near calculator inputs/buttons.

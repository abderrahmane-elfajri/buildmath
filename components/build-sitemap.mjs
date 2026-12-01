import fs from "node:fs";
import path from "node:path";
import { loadData } from "./layout.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_URL = "https://buildmath.site";
const LASTMOD = new Date().toISOString().slice(0, 10);

const categories = loadData("categories");
const calculators = loadData("calculators");
const guides = loadData("guides");

const urls = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/calculators/", changefreq: "weekly", priority: "0.9" },
  ...categories.map((c) => ({ loc: c.url, changefreq: "weekly", priority: "0.8" })),
  ...calculators.map((c) => ({ loc: c.url, changefreq: "monthly", priority: "0.9" })),
  { loc: "/guides/", changefreq: "weekly", priority: "0.8" },
  ...guides.map((g) => ({ loc: g.url, changefreq: "monthly", priority: "0.7" })),
  { loc: "/about/", changefreq: "yearly", priority: "0.5" },
  { loc: "/contact/", changefreq: "yearly", priority: "0.5" },
  { loc: "/legal/privacy-policy/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/terms-of-use/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/disclaimer/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/cookies/", changefreq: "yearly", priority: "0.3" }
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /components/
Disallow: /scratch/

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");

console.log(`Generated sitemap.xml (${urls.length} URLs) and robots.txt.`);

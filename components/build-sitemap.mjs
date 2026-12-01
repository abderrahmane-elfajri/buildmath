import fs from "node:fs";
import path from "node:path";
import { loadData } from "./layout.mjs";
import { calculatorExtras } from "./calculator-extras.mjs";
import { guidesContentA } from "./guides-content-a.mjs";
import { guidesContentB } from "./guides-content-b.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_URL = "https://buildmath.site";
const LASTMOD = new Date().toISOString().slice(0, 10);

const categories = loadData("categories");
const calculators = loadData("calculators");
const guides = loadData("guides");
const allGuideContent = { ...guidesContentA, ...guidesContentB };

const catImages = {
  "flooring-and-surfaces": { src: "/assets/images/cat-flooring.webp", title: "Flooring and Tile Layout Diagram" },
  "paint-and-walls": { src: "/assets/images/cat-paint.webp", title: "Wall Elevation and Openings Diagram" },
  "concrete-and-outdoor": { src: "/assets/images/cat-concrete.webp", title: "Concrete Slab and Gravel Subbase Diagram" }
};

function escXml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const urls = [
  { loc: "/", changefreq: "weekly", priority: "1.0", img: "/assets/images/hero-blueprint.webp", imgTitle: "BuildMath Architectural Material Takeoff Blueprint" },
  { loc: "/calculators/", changefreq: "weekly", priority: "0.9", img: "/assets/images/hero-blueprint.webp", imgTitle: "BuildMath 12 Construction Calculators" },
  ...categories.map((c) => ({
    loc: c.url,
    changefreq: "weekly",
    priority: "0.8",
    img: catImages[c.slug]?.src,
    imgTitle: catImages[c.slug]?.title
  })),
  ...calculators.map((c) => ({
    loc: c.url,
    changefreq: "monthly",
    priority: "0.9",
    img: calculatorExtras[c.slug]?.ogImage || "/assets/images/hero-blueprint.webp",
    imgTitle: c.name
  })),
  { loc: "/guides/", changefreq: "weekly", priority: "0.8" },
  ...guides.map((g) => ({
    loc: g.url,
    changefreq: "monthly",
    priority: "0.7",
    img: allGuideContent[g.slug]?.image?.src,
    imgTitle: g.title
  })),
  { loc: "/about/", changefreq: "yearly", priority: "0.5" },
  { loc: "/contact/", changefreq: "yearly", priority: "0.5" },
  { loc: "/legal/privacy-policy/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/terms-of-use/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/disclaimer/", changefreq: "yearly", priority: "0.3" },
  { loc: "/legal/cookies/", changefreq: "yearly", priority: "0.3" }
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${
      u.img
        ? `\n    <image:image>\n      <image:loc>${SITE_URL}${u.img}</image:loc>\n      <image:title>${escXml(u.imgTitle || "BuildMath Diagram")}</image:title>\n    </image:image>`
        : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /components/
Disallow: /scratch/
Disallow: /data/

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");

console.log(`Generated sitemap.xml (${urls.length} URLs with Image Sitemap entries) and robots.txt.`);

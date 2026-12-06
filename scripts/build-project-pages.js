// Generates static, crawlable case-study pages (projects/*.html) from the
// projectDetails object in index.html, plus sitemap.xml and llms.txt entries.
// Usage: node scripts/build-project-pages.js
const fs = require("fs");
const BASE = "https://priyanka-meena-portfolio-xgl3.vercel.app";
const TODAY = new Date().toISOString().slice(0, 10);
const html = fs.readFileSync("index.html", "utf8");
const marker = "const projectDetails = ";
const a = html.indexOf(marker) + marker.length;
const b = html.indexOf("\n    };", a) + 7;
const details = eval("(" + html.slice(a, b - 1) + ")");

const SLUGS = {
  aroclin: "aroclin", kaammitra: "kaammitra", forgeflow: "forgeflow",
  restonexa: "restonexa", optical_hub: "the-optical-hub",
  rentmitra: "rentmitra", ai_engine: "ai-content-automation",
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const trim = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,.;:—-]+$/, "") + "…");

const CSS = `:root{--bg:#faf8fc;--fg:#2d2438;--primary:#8a5082;--muted:#5d5078;--card:#fff;--border:#e0d5e3;--tint:rgba(138,80,130,.06);--surface-tint:rgba(138,80,130,.06);--text-muted:#5d5078;--foreground:#2d2438;--secondary:#5e79a6;--accent-text:#c9495a}
@media(prefers-color-scheme:dark){:root{--bg:#0f0c15;--fg:#f4eff7;--primary:#c27cb7;--muted:#b6a6db;--card:#191423;--border:#2e2540;--tint:rgba(194,124,183,.10);--surface-tint:rgba(194,124,183,.10);--text-muted:#b6a6db;--foreground:#f4eff7}}
*{box-sizing:border-box}body{margin:0;font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--fg);line-height:1.7}
a{color:var(--primary)}main{max-width:860px;margin:0 auto;padding:2rem 1.25rem 4rem}
nav{max-width:860px;margin:0 auto;padding:1.25rem;font-size:.9rem}
h1{font-size:clamp(1.7rem,4vw,2.4rem);line-height:1.2;margin:.4rem 0 .5rem}h2{font-size:1.25rem;margin:2rem 0 .5rem}
.meta{color:var(--muted);font-size:.9rem}img.hero{width:100%;height:auto;border-radius:14px;border:1px solid var(--border);margin:1.25rem 0}
.tags{display:flex;flex-wrap:wrap;gap:.5rem;padding:0;list-style:none}.tags li{background:var(--tint);border:1px solid var(--border);border-radius:999px;padding:.2rem .75rem;font-size:.82rem}
.cta{display:flex;flex-wrap:wrap;gap:.75rem;margin:1.5rem 0}.cta a{padding:.6rem 1.2rem;border-radius:10px;border:1px solid var(--primary);text-decoration:none;font-weight:600}.cta a.p{background:var(--primary);color:#fff}
.box{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:1rem 1.25rem}footer{max-width:860px;margin:0 auto;padding:1rem 1.25rem 3rem;font-size:.85rem;color:var(--muted)}`;

const urls = [];
const llm = [];
for (const key of Object.keys(details)) {
  const d = details[key], slug = SLUGS[key];
  if (!slug) continue;
  const url = `${BASE}/projects/${slug}`;
  const name = d.title.split(" — ")[0];
  const desc = trim(`${d.title}: ${d.overview}`, 158);
  const img = d.image ? `${BASE}${d.image.replace("./", "/")}` : `${BASE}/og-preview.jpg`;
  const live = d.live && !d.live.includes("github.com");
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": url + "#project", name: d.title, description: d.overview, url, image: img,
        genre: d.category, keywords: d.tags.join(", "), inLanguage: "en",
        author: { "@type": "Person", "@id": BASE + "/#person", name: "Priyanka Meena", url: BASE + "/" },
        ...(live ? { sameAs: [d.live] } : {}) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Projects", item: BASE + "/#projects" },
        { "@type": "ListItem", position: 3, name: name, item: url } ] },
    ],
  };
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.title)} | Case Study by Priyanka Meena</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="author" content="Priyanka Meena">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" href="/logo.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Priyanka Meena — Portfolio">
<meta property="og:title" content="${esc(d.title)} | Priyanka Meena">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:alt" content="${esc(name)} screenshot">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(d.title)} | Priyanka Meena">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<nav aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/#projects">Projects</a> › ${esc(name)}</nav>
<main>
<article>
<p class="meta">${esc(d.category)} · ${esc(d.date)}</p>
<h1>${esc(d.title)}</h1>
${d.image ? `<img class="hero" src="${d.image.replace("./", "/")}" alt="${esc(name)} screenshot" width="1024" height="576" fetchpriority="high">` : ""}
<div class="cta">${live ? `<a class="p" href="${d.live}" target="_blank" rel="noopener noreferrer">Live demo</a>` : ""}${d.hasRepo ? `<a href="${d.git}" target="_blank" rel="noopener noreferrer">Source on GitHub</a>` : ""}<a href="/#projects">Back to portfolio</a></div>
<h2>Overview</h2><p>${esc(d.overview)}</p>
<h2>Scope</h2><p>${esc(d.scope)}</p>
<h2>Key trade-off</h2><p>${esc(d.tradeoff)}</p>
<h2>Engineering decision</h2><div class="box"><p style="margin:0">${esc(d.decision)}</p></div>
${d.archDiagram ? `<h2>Architecture</h2><div class="box" role="img" aria-label="Architecture diagram for ${esc(name)}">${d.archDiagram}</div>` : ""}
<h2>Tech stack</h2><ul class="tags">${d.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</article>
</main>
<footer>Built by <a href="/">Priyanka Meena</a>, Full-Stack Software Engineer in Jaipur, India · <a href="https://github.com/Priyanka-meena85" rel="noopener noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/priyanka-meena-012939255/" rel="noopener noreferrer">LinkedIn</a></footer>
</body>
</html>
`;
  fs.writeFileSync(`projects/${slug}.html`, page);
  urls.push({ url, img: d.image ? img : null, title: d.title });
  llm.push(`- [${d.title}](${url}): ${trim(d.overview, 110)}`);
}

// sitemap
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${BASE}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${BASE}/og-preview.jpg</image:loc><image:title>Priyanka Meena — Full-Stack Software Engineer</image:title></image:image>
  </url>
${urls.map((u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>${u.img ? `\n    <image:image><image:loc>${u.img}</image:loc><image:title>${esc(u.title)}</image:title></image:image>` : ""}
  </url>`).join("\n")}
  <url>
    <loc>${BASE}/Priyanka_Meena_Frontend_Resume.pdf</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>
`;
fs.writeFileSync("sitemap.xml", sm);

// llms.txt: replace the Projects section
let l = fs.readFileSync("llms.txt", "utf8");
l = l.replace(/## Projects[\s\S]*?(?=\n## )/, `## Project case studies\n${llm.join("\n")}\n`);
fs.writeFileSync("llms.txt", l);
console.log("Generated", urls.length, "project pages");

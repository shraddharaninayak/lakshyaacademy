import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_ENTRY = path.join(ROOT_DIR, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
const { render, SEO_ROUTES } = await import(pathToFileURL(SSR_ENTRY).href);

function buildHeadTags(seo) {
  const canon = seo.canonical || `https://lakshyaacademy.vercel.app${seo.slug === '/' ? '/' : seo.slug}`;
  const ogImg = seo.ogImage || 'https://lakshyaacademy.vercel.app/assets/img/about/1.jpg';
  const ldJson = JSON.stringify(seo.schema, null, 2);

  return `<title>${seo.title}</title>
  <meta name="description" content="${seo.description.replace(/"/g, '&quot;')}">
  <meta name="keywords" content="${seo.keywords.replace(/"/g, '&quot;')}">
  <meta name="author" content="Lakshya Career Academy">
  <meta name="theme-color" content="#6A1B2E">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <script>
    if (/(^|\\.)vercel\\.app$/i.test(window.location.hostname)) {
      var r = document.querySelector('meta[name="robots"]');
      if (r) r.setAttribute('content', 'noindex, nofollow');
    }
  </script>
  <link rel="canonical" href="${canon}">

  <!-- Open Graph & Social Meta -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Lakshya Career Academy Nashik">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="${seo.title.replace(/"/g, '&quot;')}">
  <meta property="og:description" content="${seo.description.replace(/"/g, '&quot;')}">
  <meta property="og:url" content="${canon}">
  <meta property="og:image" content="${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${seo.title.replace(/"/g, '&quot;')}">
  <meta name="twitter:description" content="${seo.description.replace(/"/g, '&quot;')}">
  <meta name="twitter:image" content="${ogImg}">

  <!-- Structured Data -->
  <script type="application/ld+json">
${ldJson}
  </script>`;
}

let count = 0;
for (const [slug, routeMeta] of Object.entries(SEO_ROUTES)) {
  const { html, seo } = render(slug);
  const bodyCls = seo.bodyClass || '';
  const outHtml = template
    .replace('<!--head-meta-->', buildHeadTags(seo))
    .replace('<body class="">', `<body class="${bodyCls}">`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outFile = path.join(DIST_DIR, routeMeta.file);
  fs.writeFileSync(outFile, outHtml, 'utf-8');
  count += 1;
  console.log(`Pre-rendered ${slug.padEnd(20)} -> dist/${routeMeta.file}`);
}

// Clean up intermediate dist-ssr folder
fs.rmSync(path.join(ROOT_DIR, 'dist-ssr'), { recursive: true, force: true });
console.log(`Successfully pre-rendered ${count} static HTML routes in dist/.`);

/**
 * prerender.mjs — after `vite build`, emit one real static HTML per case-study route.
 * Each file contains the FULL project content as plain semantic HTML (title, dek,
 * problem, what it does, architecture, decisions, verified) inside <main class="nojs-copy">,
 * so social crawlers and no-JS visitors see the real page; React then boots and
 * replaces #root wholesale, leaving no duplicated UI.
 *
 *   node scripts/prerender.mjs
 *
 * Reads:  dist/index.html                      (from vite build)
 *         src/content/caseStudies.js           (data, plain ESM — no React)
 * Writes: dist/work/<slug>/index.html          (one per case, content + meta)
 *         dist/404.html                        (static 404 fallback for Vercel)
 *         dist/index.html                      (homepage, rewritten meta)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('prerender: dist/index.html not found — run `vite build` first');
  process.exit(1);
}

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SITE = 'https://portfolio-pranav-lal.vercel.app';
const { CASE_STUDIES } = await import(pathToFileURL(path.join(ROOT, 'src', 'content', 'caseStudies.js')).href);

const HOME_META = {
  title: 'Pranav Lal K B',
  socialTitle: 'Pranav Lal K B — I build Python applications',
  description:
    'I build Python applications, backend systems and applied AI solutions — FastAPI, PostgreSQL, LangGraph, RAG pipelines. Six featured projects. MCA 2025, based in Thrissur, Kerala.',
  ogImage: `${SITE}/media/cards/fisherman-poster.png`,
};

const NOTFOUND_META = {
  title: 'Pranav Lal K B',
  socialTitle: '404 — Pranav Lal K B',
  description: 'That page is not on this route. The work is.',
  ogImage: `${SITE}/media/cards/fisherman-poster.png`,
};

/** Static inlined styles so the no-JS copy is legible and on-brand. */
const NOJS_CSS = `body{background:#F6F1E5;color:#17150F;font-family:Georgia,serif}
.nojs-copy{max-width:980px;margin:0 auto;padding:34px 20px 48px}
.nojs-copy h1{font-size:34px;line-height:1.02;margin:12px 0}
.nojs-copy h2{font-size:20px;text-transform:uppercase;letter-spacing:.08em;border-bottom:3px solid #FF5C1F;display:inline-block;padding-bottom:4px;margin:26px 0 10px}
.nojs-copy p,.nojs-copy li{font-family:Inter,system-ui,sans-serif;font-size:15px;line-height:1.6}
.nojs-copy a{color:#0E5E5A;font-weight:700;text-decoration:underline}
.nojs-copy .kick{font-family:Inter,system-ui,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6B675C;display:flex;gap:8px}
.nojs-copy .kick b{color:#17150F}
.nojs-copy .verify{background:#EFE7D2;border-left:6px solid #0E5E5A;padding:10px 12px}
.nojs-copy .review{border:2px dashed #FF5C1F;padding:10px 12px;background:#FFFDF4}
.nojs-copy img{max-width:100%;border:3px solid #17150F}
@media print{.nojs-copy{padding:0}.nojs-copy img{border:0}}`;

/** Build a static, escaped HTML copy of one case study. */
function staticCopy(s) {
  const arch = s.architecture
    .map((a, i) => `<li><b>${i + 1}. ${esc(a.stage)}</b> — ${esc(a.detail)}</li>`)
    .join('\n');
  const verified = s.verified.map((v) => `<li>${esc(v)}</li>`).join('\n');
  const decisions = s.decisions.map((d) => `<li>${esc(d)}</li>`).join('\n');
  const what = s.what.map((w) => `<li>${esc(w)}</li>`).join('\n');
  const problem = s.problem.map((p) => `<p>${esc(p)}</p>`).join('\n');
  const review = s.needsReview.length
    ? `<div class="review"><b>Marked for review:</b><ul>${s.needsReview.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>`
    : '';
  const unverified = s.unverified
    ? `<p class="review"><b>Unverified claims:</b> copy sourced from the project's own brief; not re-checked against the app source. Marked for review.</p>`
    : '';
  return `<main class="nojs-copy" data-slug="${esc(s.slug)}">
  <p class="kick"><b>${esc(s.year)}</b><span>·</span><span>${esc(s.role)}</span><span>·</span><span>${esc(s.status)}</span></p>
  <h1>${esc(s.title)}</h1>
  <p><em>${esc(s.dek)}</em></p>
  <p><a href="${esc(s.route)}">Canonical case page →</a>${s.githubUrl ? ` &nbsp;·&nbsp; <a href="${esc(s.githubUrl)}">GitHub →</a>` : ''}</p>
  <img src="/media/cards/${esc(s.slug === 'fakereview' ? 'fake-review' : s.slug)}-poster.png" alt="${esc(s.title)} — poster artwork" width="840" height="440" />
  <h2>The problem</h2>
  ${problem}
  <h2>What it does</h2>
  <ul>${what}</ul>
  <h2>Architecture</h2>
  <ol>${arch}</ol>
  <h2>Engineering decisions</h2>
  <ul>${decisions}</ul>
  <h2>Verified</h2>
  <div class="verify"><ul>${verified}</ul></div>
  ${unverified}
  ${review}
  <p><a href="/">← All work</a></p>
</main>`;
}

/** One escaped head block + injected nojs CSS/copy. */
function render(indexHtml, meta, s) {
  const nojs = s ? staticCopy(s) : '';
  const retitle = indexHtml.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  const rdesc = retitle.replace(
    /<meta name="description" content="[^"]*"/,
    `<meta name="description" content="${esc(meta.description)}"`,
  );
  const canon = rdesc.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="${esc(meta.url ?? SITE)}"`,
  );
  const inject =
    `<meta property="og:type" content="website" />\n` +
    `    <meta property="og:site_name" content="Pranav Lal" />\n` +
    `    <meta property="og:title" content="${esc(meta.socialTitle ?? meta.title)}" />\n` +
    `    <meta property="og:description" content="${esc(meta.description)}" />\n` +
    `    <meta property="og:image" content="${esc(meta.ogImage)}" />\n` +
    `    <meta property="og:image:width" content="840" />\n` +
    `    <meta property="og:image:height" content="440" />\n` +
    `    <meta property="og:url" content="${esc(meta.url ?? SITE)}" />\n` +
    (meta.robots ? `    <meta name="robots" content="${esc(meta.robots)}" />\n` : '') +
    `    <meta name="twitter:card" content="summary_large_image" />\n` +
    `    <meta name="twitter:title" content="${esc(meta.socialTitle ?? meta.title)}" />\n` +
    `    <meta name="twitter:description" content="${esc(meta.description)}" />\n` +
    `    <meta name="twitter:image" content="${esc(meta.ogImage)}" />\n` +
    `    <meta name="theme-color" content="#F6F1E5" />\n` +
    `    <style>${NOJS_CSS}</style>`;
  const withMeta = canon.replace('</head>', `    ${inject}\n  </head>`);
  // Inject the static copy inside #root (React replaces it wholesale on mount)
  return withMeta.replace(
    '<div id="root"></div>',
    `<div id="root">${nojs}</div>`,
  );
}

const base = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

// Homepage: rewrite meta (no route-specific copy injected)
fs.writeFileSync(path.join(DIST, 'index.html'), render(base, { ...HOME_META, url: SITE }));

// One directory per case-study route, each with real content + meta
for (const s of Object.values(CASE_STUDIES)) {
  const route = s.route;
  const meta = {
    title: 'Pranav Lal K B',
    socialTitle: `${s.title} — Pranav Lal`,
    description: s.dek,
    ogImage: `${SITE}/media/cards/${s.slug === 'fakereview' ? 'fake-review' : s.slug}-poster.png`,
    url: `${SITE}${route}`,
  };
  const dir = path.join(DIST, ...route.split('/').filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), render(base, meta, s));
  console.log(`prerender: dist${route}/index.html`);
}

// Static 404 fallback for Vercel (served with 404 status when no file matches).
// A 404 must never compete with real routes in the index: noindex.
fs.writeFileSync(path.join(DIST, '404.html'), render(base, { ...NOTFOUND_META, url: SITE, robots: 'noindex' }));
console.log('prerender: dist/404.html');

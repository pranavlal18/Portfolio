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
    'I build Python applications, backend systems and applied AI solutions with FastAPI, PostgreSQL, LangGraph and RAG pipelines. Six featured projects. MCA 2025, based in Thrissur, Kerala.',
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
.nojs-copy{width:min(1120px,100% - 40px);margin:0 auto;padding:34px 20px 48px}
.nojs-copy h1{font-size:40px;line-height:1.02;margin:14px 0}
.nojs-copy h2{font-size:20px;text-transform:uppercase;letter-spacing:.08em;border-bottom:3px solid #FF5C1F;display:inline-block;padding-bottom:4px;margin:26px 0 10px}
.nojs-copy p,.nojs-copy li{font-family:Inter,system-ui,sans-serif;font-size:15px;line-height:1.6}
.nojs-copy a{color:#0E5E5A;font-weight:700;text-decoration:underline}
.nojs-copy .kick{font-family:Inter,system-ui,sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6B675C;display:flex;gap:8px}
.nojs-copy .kick b{color:#17150F}
.nojs-copy .verify{background:#EFE7D2;border-left:6px solid #0E5E5A;padding:10px 12px}
.nojs-copy img{max-width:100%;border:3px solid #17150F}
@media print{.nojs-copy{padding:0}.nojs-copy img{border:0}}`;

/** Build a static, escaped HTML copy of one case study. */
function staticCopy(s) {
  const arch = s.architecture
    .map((a, i) => `<li><b>${i + 1}. ${esc(a.stage)}.</b> ${esc(a.detail)}</li>`)
    .join('\n');
  const verified = s.verified.map((v) => `<li>${esc(v)}</li>`).join('\n');
  const decisions = s.decisions.map((d) => `<li>${esc(d)}</li>`).join('\n');
  const what = s.what.map((w) => `<li>${esc(w)}</li>`).join('\n');
  const problem = s.problem.map((p) => `<p>${esc(p)}</p>`).join('\n');
  const headings = {
    problem: 'Why I built it',
    what: 'What I built',
    architecture: 'How the pieces fit',
    decisions: 'Decisions that mattered',
    verified: 'What I verified',
    ...(s.headings ?? {}),
  };
  const kickParts = [s.year, s.role, s.status].filter(Boolean).map(esc);
  const kick = kickParts.map((p, i) => (i < kickParts.length - 1 ? `<b>${p}</b><span>, </span>` : `<b>${p}</b>`)).join('');
  return `<main class="nojs-copy" data-slug="${esc(s.slug)}">
  <p class="kick">${kick}</p>
  <h1>${esc(s.title)}</h1>
  <p><em>${esc(s.dek)}</em></p>
  <p><a href="${esc(s.route)}">Canonical case page</a>${s.githubUrl ? ` &nbsp;·&nbsp; <a href="${esc(s.githubUrl)}">GitHub</a>` : ''}</p>
  <img src="/media/cards/${esc(s.slug === 'fakereview' ? 'fake-review' : s.slug)}-poster.png" alt="${esc(s.title)}, editorial poster rendered with Raea" width="840" height="440" />
  <h2>${esc(headings.problem)}</h2>
  ${problem}
  <h2>${esc(headings.what)}</h2>
  <ul>${what}</ul>
  <h2>${esc(headings.architecture)}</h2>
  <ol>${arch}</ol>
  <h2>${esc(headings.decisions)}</h2>
  <ul>${decisions}</ul>
  <h2>${esc(headings.verified)}</h2>
  <div class="verify"><ul>${verified}</ul></div>
  <p><a href="/">All work</a></p>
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

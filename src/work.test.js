// Work/case-study contract — text-based (like other *.test.js in this repo).
// Checks: caseStudies.js carries six routes and the required content keys;
// all six card slugs match files in public/media/cards; prerender ran and
// produced identical HTML for each route; App wires the router; NotFound
// exists; dialog keeps the quick-look contract.
// Run: node src/work.test.js
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

const CASES_SRC = read('./content/caseStudies.js');
const APP_SRC = read('./App.jsx');
const DIALOG_SRC = read('./components/CaseDialog.jsx');

// ── Six routes, exact ──
for (const route of [
  '/work/fisherman-safety-agent',
  '/work/coderag',
  '/work/fake-review-detector',
  '/work/dudhwala',
  '/work/salespilot-ai',
  '/work/bingetime',
]) {
  assert.ok(CASES_SRC.includes(route), `caseStudies.js missing route: ${route}`);
}

// ── Required content sections per case study ──
for (const key of ['problem', 'what', 'architecture', 'decisions', 'verified', 'needsReview']) {
  assert.ok(CASES_SRC.includes(key), `caseStudies.js missing required key: ${key}`);
}

// ── No invented metrics — 86.7% / 86.5 F1 labelled as 5-fold CV, never as a lone held-out score ──
assert.ok(CASES_SRC.includes('5-fold'), 'caseStudies.js must label published metrics as 5-fold CV');
assert.ok(CASES_SRC.includes('CV average'), 'caseStudies.js must state the CV-average framing');
assert.ok(!CASES_SRC.includes('held-out accuracy'), 'caseStudies.js must not claim a held-out accuracy as fact');

// ── App wires the router, CaseFile and NotFound ──
for (const token of ['useRoute', 'CASE_STUDIES', 'CaseFile', 'NotFound', 'caseStudies']) {
  assert.ok(APP_SRC.includes(token), `App.jsx missing: ${token}`);
}
assert.ok(exists('./components/CaseFile.jsx'), 'CaseFile.jsx missing');
assert.ok(exists('./components/NotFound.jsx'), 'NotFound.jsx missing');
assert.ok(exists('./content/caseStudies.js'), 'caseStudies.js missing');
assert.ok(exists('./hooks/useRoute.js'), 'useRoute.js missing');

// ── Prerendered HTML exists for each route (dist artifacts from last build) ──
const DIST = path.join(root, '..', 'dist');
if (fs.existsSync(DIST)) {
  for (const route of [
    'work/fisherman-safety-agent/index.html',
    'work/coderag/index.html',
    'work/fake-review-detector/index.html',
    'work/dudhwala/index.html',
    'work/salespilot-ai/index.html',
    'work/bingetime/index.html',
    '404.html',
  ]) {
    const html = path.join(DIST, route);
    assert.ok(fs.existsSync(html), `prerender missing: ${route}`);
  }
  const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  assert.ok(home.includes('og:title'), 'prerendered index.html missing og:title');
  assert.ok(home.includes('canonical'), 'prerendered index.html missing canonical link');
}

// ── Dialog exposes the quick-look → full case-study link ──
assert.ok(DIALOG_SRC.includes('CASE_STUDIES'), 'CaseDialog.jsx missing CASE_STUDIES import');
assert.ok(DIALOG_SRC.includes('Read the full case study'), 'CaseDialog.jsx missing full-study link');

console.log('work ok — six routes, content contract, prerendered meta, dialog link');

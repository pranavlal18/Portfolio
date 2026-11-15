// Sections check - text-based (like paper/rails/dialog/contact tests):
// asserts the HowIWork principles, Timeline, Capabilities dark band, Resume
// section, and App wiring of all four sections.
// Run: node src/sections.test.js
import assert from "node:assert";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8");
// Strip comments so banned-word/exclusion audits see only real UI copy.
const ui = (src) => src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

const howSrc = read("./components/HowIWork.jsx");
const timeSrc = read("./components/Timeline.jsx");
const capSrc = read("./components/Capabilities.jsx");
const resumeSrc = read("./components/ResumeSection.jsx");
const appSrc = read("./App.jsx");
const css = read("./index.css");
const wbSrc = read("./components/Workbench.jsx");
for (const token of [
  "HowIWork",
  "Timeline",
  "Capabilities",
  "Workbench",
  'id="about"',
  'id="experience"',
  'id="systems"',
  'id="workbench"',
  'id="resume"',
]) {
  assert(appSrc.includes(token), `App.jsx missing: ${token}`);
}

// HowIWork.jsx: three editorial principles, each anchored to real work.
for (const token of [
  "How I approach engineering",
  "Evaluate before claiming",
  "Build systems, not screens",
  "Ship for the user",
]) {
  assert(howSrc.includes(token), `HowIWork.jsx missing: ${token}`);
}
// No invented positioning words.
for (const banned of ["passionate", "artisan", "results-driven", "self-starter"]) {
  assert(!ui(howSrc).toLowerCase().includes(banned), `HowIWork.jsx UI must not contain banned word: ${banned}`);
}

// Timeline.jsx: verified timeline (roles, places, dates).
for (const token of [
  "Timeline",
  "Digicyfr",
  "Odin Tech",
  "Vidya Academy",
  "Christ College",
  "Nov 2025",
  "MCA",
  "BCA",
]) {
  assert(timeSrc.includes(token), `Timeline.jsx missing: ${token}`);
}

// Capabilities.jsx: dark ink band, five groups, project links only.
for (const token of [
  "Technical systems",
  "Backend engineering",
  "Applied AI and machine learning",
  "Frontend engineering",
  "Data and storage",
  "Systems and tooling",
]) {
  assert(capSrc.includes(token), `Capabilities.jsx missing: ${token}`);
}
// Routes to real project pages — check the actual routes (unquoted paths will be built at runtime, so check the slugs instead).
for (const slug of [
  "fake-review-detector",
  "coderag",
  "fisherman-safety-agent",
  "salespilot-ai",
  "dudhwala",
  "bingetime",
]) {
  assert(capSrc.includes(slug), `Capabilities.jsx missing slug: ${slug}`);
}
// Must not claim unverified technologies in UI copy.
for (const banned of ["Django", "LightGBM", "Rust", "MongoDB", "Kubernetes", "Redis"]) {
  assert(!ui(capSrc).includes(banned), `Capabilities.jsx UI must not claim unverified: ${banned}`);
}

// ResumeSection.jsx: experience + education + certs, all verified.
for (const token of [
  "Track record.",
  "Digicyfr",
  "Odin Tech",
  "Vidya Academy",
  "Christ College",
  "2023 to 2025",
  "2020 to 2023",
  "Young Innovators",
  "Download PDF",
  "Get in touch",
]) {
  assert(resumeSrc.includes(token), `ResumeSection.jsx missing: ${token}`);
}

// App.jsx: mounts the new sections with the correct ids.
for (const token of [
  "HowIWork",
  "Timeline",
  "Capabilities",
  'id="about"',
  'id="experience"',
  'id="systems"',
  'id="resume"',
]) {
  assert(appSrc.includes(token), `App.jsx missing: ${token}`);
}

// index.css: the new dark band must exist.
assert(css.includes(".systems{"), "index.css missing .systems dark band rule");
assert(css.includes("--ink"), "index.css missing --ink token");

// Workbench.jsx: verified media numbers, honest scope claim.
// Deliberately excluded: any unverified hook name or CLI flag — the test
// pins only what the repo + file inventory prove.
for (const token of [
  "Workbench",
  "Living project cards",
  "Raea",
  "840 by 440",
  "30 FPS",
  "3.66 MB",
  "prefers-reduced-motion",
]) {
  assert(wbSrc.includes(token), `Workbench.jsx missing: ${token}`);
}
// Workbench must not link local Windows paste paths — keep no scheme chrome.
for (const banned of ["mailto:", "C:\\\\Users", "https://file:"]) {
  assert(!wbSrc.includes(banned), `Workbench.jsx must not contain: ${banned}`);
}

console.log("sections ok — HowIWork, Timeline, Technical systems, Resume");

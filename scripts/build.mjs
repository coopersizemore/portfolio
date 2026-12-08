// Regenerates the content sections of classic.html and index.html from content.js.
//
//   node scripts/build.mjs           rewrite the files
//   node scripts/build.mjs --check   exit 1 if they're out of date (no writes)
//
// Each generated region sits between <!-- build:NAME --> and <!-- /build:NAME -->.
// Anything outside those markers is hand-written and left alone.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");

// content.js assigns window.CONTENT, so give it a window to write to.
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, "content.js"), "utf8"), sandbox);
const C = sandbox.window.CONTENT;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const indent = (html, n) =>
  html
    .trim()
    .split("\n")
    .map((l) => (l.trim() ? " ".repeat(n) + l : ""))
    .join("\n");

const bare = (url) => url.replace(/^https?:\/\//, "");
const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

// --- classic.html ---------------------------------------------------------
const classic = {
  about: () => `
<div class="about">
  <div class="prose">
${C.about.paragraphs.map((p) => `    <p>${esc(p)}</p>`).join("\n")}
  </div>

  <dl class="skills">
${C.about.skills.map((s) => `    <dt>${esc(s.label)}</dt>\n    <dd>${esc(s.items.join(", "))}</dd>`).join("\n")}
  </dl>
</div>

<h3 class="subhead">Leadership</h3>
<ul class="lead-list">
${C.about.leadership
  .map((l) => `  <li>\n    <p class="lead__role">${esc(l.role)}</p>\n    <p>${esc(l.text)}</p>\n  </li>`)
  .join("\n")}
</ul>`,

  experience: () => `
<ol class="timeline">
${C.experience
  .map(
    (j) => `  <li class="job">
    <p class="job__when">${esc(j.when)}<span>${esc(j.where)}</span></p>
    <div class="job__body">
      <h3 class="job__title">${esc(j.title)} <span class="job__org">at ${esc(j.org)}</span></h3>
      <ul class="bullets">
${j.bullets.map((b) => `        <li>${esc(b)}</li>`).join("\n")}
      </ul>
      <p class="stack">${esc(j.stack.join(", "))}</p>
    </div>
  </li>`
  )
  .join("\n\n")}
</ol>`,

  projects: () => `
<ul class="projects">
${C.projects
  .map(
    (p) => `  <li class="project">
    <h3 class="project__title">${esc(p.name)}</h3>
    <p class="project__note">${esc(p.note)}</p>
    <p>${esc(p.description)}</p>
    <p class="stack">${esc(p.stack.join(", "))}</p>${
      p.live ? `\n    <a class="project__link" href="${esc(p.live)}" target="_blank" rel="noopener">${esc(bare(p.live))}</a>` : ""
    }${
      p.demo ? `
    <a class="project__link" href="${esc(p.demo)}" target="_blank" rel="noopener">Demo video</a>` : ""
    }${
      p.url ? `\n    <a class="project__link" href="${esc(p.url)}" target="_blank" rel="noopener">Source on GitHub</a>` : ""
    }
  </li>`
  )
  .join("\n\n")}
</ul>`,
};

// --- index.html: plain-text copy for search engines and screen readers ------
const plain = {
  static: () => `
<h2>About</h2>
<p>${esc(C.role)}. ${esc(C.school)}.</p>
${C.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n")}
<h3>Skills</h3>
<ul>
${C.about.skills.map((s) => `  <li>${esc(s.label)}: ${esc(s.items.join(", "))}</li>`).join("\n")}
</ul>
<h3>Leadership</h3>
<ul>
${C.about.leadership.map((l) => `  <li>${esc(l.role)}. ${esc(l.text)}</li>`).join("\n")}
</ul>

<h2>Experience</h2>
${C.experience
  .map(
    (j) => `<h3>${esc(j.title)} at ${esc(j.org)}, ${esc(j.when)}, ${esc(j.where)}</h3>
<ul>
${j.bullets.map((b) => `  <li>${esc(b)}</li>`).join("\n")}
</ul>`
  )
  .join("\n")}

<h2>Projects</h2>
${C.projects
  .map(
    (p) => `<h3>${esc(p.name)}</h3>
<p>${esc(p.note)}. ${esc(p.description)} Built with ${esc(p.stack.join(", "))}.${
      p.live ? ` Live at ${ext(p.live, bare(p.live))}.` : ""
    }${p.demo ? ` ${ext(p.demo, "Demo video")}` : ""}${p.url ? ` ${ext(p.url, "Source on GitHub")}` : ""}</p>`
  )
  .join("\n")}

<h2>Contact</h2>
<p>${esc(C.contact)} ${ext(C.links.github, "GitHub")}, ${ext(C.links.linkedin, "LinkedIn")}.</p>`,
};

// --- write ----------------------------------------------------------------
function fill(file, renderers) {
  const path = join(root, file);
  const before = readFileSync(path, "utf8");
  let after = before;

  for (const [name, render] of Object.entries(renderers)) {
    const re = new RegExp(`([ \\t]*)<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
    const m = after.match(re);
    if (!m) throw new Error(`${file}: missing <!-- build:${name} --> markers`);
    const pad = m[1];
    after = after.replace(
      re,
      () => `${pad}<!-- build:${name} -->\n${indent(render(), pad.length)}\n${pad}<!-- /build:${name} -->`
    );
  }

  if (after === before) return false;
  if (check) {
    console.error(`${file} is out of date. Run: node scripts/build.mjs`);
    process.exitCode = 1;
  } else {
    writeFileSync(path, after);
    console.log(`updated ${file}`);
  }
  return true;
}

const changed = [fill("classic.html", classic), fill("index.html", plain)].some(Boolean);
if (!changed) console.log("already up to date");

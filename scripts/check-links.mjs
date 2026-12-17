// Checks every href/src in the built site:
//  - no link may be "#" or empty
//  - internal paths and #anchors must exist in dist
//  - external links are listed, not fetched (sites like LinkedIn block bots)
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const dist = process.argv[2] ?? "dist";
const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) htmlFiles.push(p);
  }
})(dist);

const attr = /\b(?:href|src)\s*=\s*"([^"]*)"/g;
const idAttr = /\bid\s*=\s*"([^"]+)"/g;
const errors = [];
const external = new Set();
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const ids = new Set([...html.matchAll(idAttr)].map((m) => m[1]));
  for (const [, raw] of html.matchAll(attr)) {
    const url = raw.trim();
    checked++;
    if (url === "" || url === "#") {
      errors.push(`${relative(dist, file)}: link points to "${url}"`);
    } else if (/^(https?:)?\/\//.test(url)) {
      external.add(url);
    } else if (url.startsWith("mailto:")) {
      // fine
    } else if (url.startsWith("#")) {
      if (!ids.has(url.slice(1))) errors.push(`${relative(dist, file)}: missing anchor ${url}`);
    } else {
      const path = url.split(/[?#]/)[0];
      const target = join(dist, path);
      // "/projects/x" is served from projects/x.html (Astro build.format "file").
      const ok =
        (existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")))) ||
        existsSync(`${target}.html`);
      if (!ok) errors.push(`${relative(dist, file)}: missing file ${path}`);
    }
  }
}

console.log(`link-check: ${checked} links in ${htmlFiles.length} page(s); ${external.size} external (not fetched):`);
for (const u of [...external].sort()) console.log(`  ${u}`);
if (errors.length) {
  console.error(`\n${errors.length} broken link(s):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log("link-check: OK");

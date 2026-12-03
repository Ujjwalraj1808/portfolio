// The hero's Download Resume button must never be a dead link. The build fails if hero.resumeUrl is:
//  - a local path (e.g. /resume.pdf) whose file is missing from public/, or
//  - neither empty (button hidden), an https:// URL, nor a local path.
// External https:// URLs (e.g. Google Drive) are accepted without a local file.
import { existsSync, readFileSync } from "node:fs";

const profile = readFileSync(new URL("../src/data/profile.ts", import.meta.url), "utf8");
const match = profile.match(/resumeUrl:\s*"([^"]*)"/);
if (!match) {
  console.error("Could not find hero.resumeUrl in src/data/profile.ts.");
  process.exit(1);
}

const url = match[1].trim();
if (url === "" || /^https:\/\//.test(url)) {
  process.exit(0);
}
if (url === "#" || !url.startsWith("/")) {
  console.error(`hero.resumeUrl "${url}" must be empty, an https:// URL, or a path like /resume.pdf.`);
  process.exit(1);
}
if (!existsSync(new URL(`../public${url.split(/[?#]/)[0]}`, import.meta.url))) {
  console.error(`public${url} is missing. Add the file, or set hero.resumeUrl to an https:// URL (the hero's Download Resume button links to it).`);
  process.exit(1);
}

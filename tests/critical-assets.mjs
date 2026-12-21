import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const home = await readFile("dist/index.html", "utf8");
const docs = await readFile("dist/docs/index.html", "utf8");
for (const html of [home, docs]) {
  assert.doesNotMatch(html, /fonts\.(googleapis|gstatic)\.com/);
  assert.doesNotMatch(html, /<script src="\/theme-init\.js"/);
  assert.match(html, /<script>[\s\S]*?zaakiy-theme[\s\S]*?<\/script>/);
  assert.match(html, /rel="preload" href="\/fonts\/dm-serif-display\.woff2" as="font"/);
}
assert.match(home, /rel="preload" as="image" href="\/assets\/hero-compiler\.svg" fetchpriority="high"/);
for (const name of ["anta", "dm-serif-display", "dm-serif-display-italic", "karla", "jetbrains-mono"]) {
  const font = await readFile(`dist/fonts/${name}.woff2`);
  assert.equal(font.toString("ascii", 0, 4), "wOF2", `Invalid font: ${name}`);
}
console.log("Critical asset checks passed");

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const dir = "dist/assets";
const files = await readdir(dir);
let js = 0, css = 0;
for (const file of files.sort()) {
  if (!/\.(js|css)$/.test(file)) continue;
  const bytes = gzipSync(await readFile(join(dir, file)), { level: 9 }).length;
  if (file.endsWith(".js")) js += bytes;
  else css += bytes;
  console.log(file, bytes, "gzip bytes");
}
console.log({ totalJsGzipBytes: js, totalCssGzipBytes: css });
if (js === 0 || css === 0) throw new Error("Missing production JS or CSS");
if (js > 50 * 1024 || css > 15 * 1024) {
  throw new Error("Production asset budget exceeded (50 KiB JS / 15 KiB CSS across all routes)");
}

// Vite emits the entry and its static dependency preloads in the built HTML.
const html = await readFile("dist/index.html", "utf8");
const startupTags = html.match(/<script\b[^>]*\bsrc="[^"]+"[^>]*>|<link\b[^>]*\brel="modulepreload"[^>]*>/g) ?? [];
const initialJs = new Set(startupTags.map(tag => tag.match(/\b(?:href|src)="\/(.+?\.js)"/)?.[1]).filter(Boolean));
if (![...initialJs].some(file => /^assets\/home-/.test(file))) throw new Error("Missing homepage module entry");
let homeJs = 0;
for (const file of initialJs) {
  if (!/^(?:assets\/)?[a-zA-Z0-9_-]+\.js$/.test(file)) throw new Error("Unexpected homepage script path");
  homeJs += gzipSync(await readFile(join("dist", file)), { level: 9 }).length;
}
console.log({ homepageInitialJsGzipBytes: homeJs });
if (homeJs > 27 * 1024) throw new Error("Initial homepage JavaScript exceeds the 27 KiB gzip budget");

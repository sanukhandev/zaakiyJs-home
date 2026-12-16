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

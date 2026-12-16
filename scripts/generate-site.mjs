import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { generateSitemaps } from "@zaakiyjs/seo";
import { generateSocialCard } from "./social-card.mjs";
import { compile, parseToIR, optimizeIR } from "@zaakiyjs/compiler";

const root = process.cwd();
const samples = [["signals", "SignalExample"], ["conditional", "ConditionalExample"], ["keyed", "KeyedExample"]];
const output = resolve(root, "public/playground-data");
await mkdir(output, { recursive: true });
for (const [id, name] of samples) {
  const fileName = resolve(root, "src/examples", name + ".tsx");
  const source = await readFile(fileName, "utf8");
  const request = { fileName, source, rootDir: root };
  const parsed = parseToIR(request);
  const compiled = compile(request);
  const diagnostics = compiled.diagnostics.map(d => ({ code: d.code, severity: d.severity, message: d.message, line: d.span?.start.line, column: d.span?.start.column }));
  // Never publish the checkout path or source-map absolute paths.
  const scrub = value => JSON.stringify(value, null, 2).split(root.replaceAll("\\", "/")).join(".").split(root.replaceAll("\\", "\\\\")).join(".");
  const emitted = compiled.js.map(asset => asset.code.replace(/^\/\/# sourceMappingURL=.*$/gm, "")).join("\n");
  const artifacts = {
    source,
    ir: scrub(optimizeIR(parsed.document)),
    javascript: emitted,
    css: compiled.css.map(asset => asset.code).join("\n"),
    diagnostics: scrub(diagnostics),
    manifest: scrub(compiled.manifest ?? {}),
    emittedGzipBytes: gzipSync(emitted).length,
    status: diagnostics.some(d => d.severity === "error") ? "Compiler reported errors" : "Compiled successfully"
  };
  if (diagnostics.some(d => d.severity === "error")) {
    throw new Error("Example " + id + " failed compilation: " + diagnostics.map(d => d.code + " " + d.message).join("; "));
  }
  await writeFile(resolve(output, id + ".json"), JSON.stringify(artifacts, null, 2) + "\n");
  await writeFile(resolve(output, id + ".tsx"), source);
}

const siteURL = "https://zaakiy-js-home.vercel.app";
const urls = ["/", "/docs/", "/playground/", "/benchmarks/", "/plugins/antigravity/", "/roadmap/", "/changelog/", "/examples/"];
const sitemap = await generateSitemaps(urls.map(loc => ({loc, published: true})), {siteURL, trailingSlash: "always"});
if (sitemap.files.length !== 1 || sitemap.files[0].filename !== "sitemap.xml" || sitemap.files[0].count !== urls.length) {
  throw new Error("Unexpected site sitemap output");
}
await writeFile(resolve(root, "public/sitemap.xml"), sitemap.files[0].xml + "\n");
await writeFile(resolve(root, "public/social-card.png"), generateSocialCard());

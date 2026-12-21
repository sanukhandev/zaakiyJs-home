import themeInit from "./src/theme-init";
import { defineConfig, type Plugin } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";

// Apply the saved theme before the first paint without a blocking network request.
function inlineThemeInit(): Plugin {
  return {
    name: "inline-theme-init",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replace('<script src="/theme-init.js"></script>', `<script>${themeInit}</script>`);
      }
    }
  };
}

export default defineConfig({
  plugins: [inlineThemeInit(), zaakiyPlugin()],
  build: {
    rollupOptions: {
      input: { home: "index.html", docs: "docs/index.html", "playground": "playground/index.html", benchmarks: "benchmarks/index.html", "plugins-antigravity": "plugins/antigravity/index.html", roadmap: "roadmap/index.html", changelog: "changelog/index.html", examples: "examples/index.html" }
    }
  }
});

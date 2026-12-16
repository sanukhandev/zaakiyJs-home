import { defineConfig } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";

export default defineConfig({
  plugins: [zaakiyPlugin()],
  build: {
    rollupOptions: {
      input: { home: "index.html", docs: "docs/index.html", "playground": "playground/index.html", "benchmarks": "benchmarks/index.html", "plugins-antigravity": "plugins/antigravity/index.html", "roadmap": "roadmap/index.html", "changelog": "changelog/index.html", "examples": "examples/index.html" }
    }
  }
});

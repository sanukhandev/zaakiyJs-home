import { defineConfig } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";

export default defineConfig({
  plugins: [zaakiyPlugin()],
  build: {
    rollupOptions: {
      input: { home: "index.html", docs: "docs/index.html" }
    }
  }
});

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { legacyPaths } from "./src/Routes/legacyPaths.js";

const legacyHtml = {
  name: "school-legacy-html",
  apply: "build",
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") this.error("Missing the main HTML entry for legacy routes.");

      // Publish real HTML entries for hosts that only rewrite extensionless routes.
      for (const legacyPath of Object.keys(legacyPaths)) {
        if (legacyPath === "/index.html") continue;
        this.emitFile({ type: "asset", fileName: legacyPath.slice(1), source: index.source });
      }
    },
  },
};

export default defineConfig({
  plugins: [react(), legacyHtml],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "swiper", test: /[\\/]node_modules[\\/]swiper[\\/]/ },
            { name: "mui", test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/ },
          ],
        },
      },
    },
  },
});

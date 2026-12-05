import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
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

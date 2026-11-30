import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev: `npm run dev` on :5173 proxies API/WS to the Python server on :8000.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    outDir: "dist", emptyOutDir: true, chunkSizeWarningLimit: 2000,
    // phase 12: split the vendor code (three.js, react) from the app
    rollupOptions: { output: { manualChunks: (id) => (id.includes("node_modules/three") ? "three" : id.includes("node_modules/react") ? "react" : undefined) } },
  },
  server: {
    proxy: {
      "/api": "http://localhost:8000",
      "/model": "http://localhost:8000",
      "/ws": { target: "ws://localhost:8000", ws: true },
    },
  },
});

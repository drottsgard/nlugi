import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/companies": "http://localhost:3000",
      "/filings": "http://localhost:3000",
    },
  },
});

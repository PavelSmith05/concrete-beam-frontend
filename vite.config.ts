import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import fs from "fs";

// Check if building for Tauri
const isTauri = !!process.env.TAURI_ENV_PLATFORM;

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true,
      },
      manifest: {
        name: "Расчёт бетонной балки",
        short_name: "BeamCalc",
        start_url: isTauri ? "/" : "/Web/",
        display: "standalone",
        background_color: "#f8f8f8",
        theme_color: "#2C3E50",
        orientation: "portrait-primary",
        icons: [
          {
            src: isTauri ? "/logo192.png" : "/Web/logo192.png",
            type: "image/png",
            sizes: "192x192",
          },
          {
            src: isTauri ? "/logo512.png" : "/Web/logo512.png",
            type: "image/png",
            sizes: "512x512",
          },
        ],
      },
    }),
  ],
  base: isTauri ? "./" : "/Web/",
  server: {
    https: {
      key: fs.readFileSync('./localhost+2-key.pem'),
      cert: fs.readFileSync('./localhost+2.pem'),
    },
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});


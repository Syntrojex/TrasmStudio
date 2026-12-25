import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tauri expects a fixed dev port and does not want the screen cleared.
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: { port: 1420, strictPort: true, watch: { ignored: ["**/src-tauri/**", "**/crates/**", "**/target/**"] } },
  build: {
    target: "es2021",
    chunkSizeWarningLimit: 6000,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: "index.html",
        splash: "splash.html",
      },
      output: {
        entryFileNames: "assets/app-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        manualChunks(id) {
          if (id.includes("/node_modules/monaco-editor/")) return "monaco";
          if (id.includes("/node_modules/@xterm/")) return "xterm";
          if (id.includes("/node_modules/@tauri-apps/plugin-dialog/")) return "tauri-dialog";
          if (id.includes("/node_modules/@tauri-apps/api/core/")) return "tauri-core";
          if (id.includes("/node_modules/@tauri-apps/api/window/")) return "tauri-window";
          if (id.includes("/node_modules/@tauri-apps/api/webview/")) return "tauri-webview";
        },
        assetFileNames: (asset) =>
          asset.name?.endsWith(".css")
            ? "assets/app-[hash].css"
            : "assets/[name]-[hash][extname]",
      },
    },
  },
});

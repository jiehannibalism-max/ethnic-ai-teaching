import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // GitHub Pages 项目页部署时传 VITE_BASE=/<repo-name>/；自定义域名 / Vercel / CF Pages 用默认 "/"
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
    },
  },
  root: "client",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    // 不再手工切 react/ui/icons 分包：循环 chunk 会导致线上首次加载时 lucide 图标表尚未初始化，
    // 整站白屏（Cannot set properties of undefined (setting 'Activity')）。
    chunkSizeWarningLimit: 1200,
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    // 云端预览 / 反向代理域名
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
    allowedHosts: true,
  },
});

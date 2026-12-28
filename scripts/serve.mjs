// 云端 / 本地通用启动：读取 PORT 环境变量并用 Vite preview 服务构建产物。
// 用法：先 npm run build，再 npm start
import { preview } from "vite";

const port = Number(process.env.PORT || 3000);

const server = await preview({
  root: "client",
  preview: {
    host: "0.0.0.0",
    port,
    strictPort: true,
    allowedHosts: true,
  },
});

console.log(`[serve] listening on 0.0.0.0:${port}`);
server.printUrls();

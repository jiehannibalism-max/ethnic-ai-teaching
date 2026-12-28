# 部署指南

本文档详细说明 AI 教育公平平台前端的三种部署方式。项目是纯静态前端（Vite + React），不依赖任何服务端运行时，部署门槛低、成本低。

> 三种方式按推荐度排序：**Vercel** 适合最快上线、**Cloudflare Pages** 适合国内访问优化、**Nginx 自建** 适合校内服务器或对部署完全可控的场景。

---

## 通用前置：本地构建

无论选哪种方式，先确认能在本地完成生产构建。

```bash
# 装依赖（首次约 2-3 分钟，国内可加镜像 --registry=https://registry.npmmirror.com）
npm install

# 类型检查（应当 0 错误）
npm run check

# 生产构建，产物在 dist/
npm run build

# 本地预览构建结果（http://localhost:4173）
npm run preview
```

构建产物结构：

```
dist/
├── index.html
├── favicon.svg
├── og-image.svg
├── robots.txt
├── images/                  # 占位图
└── assets/                  # 哈希命名的 JS / CSS 包
    ├── index-XXXX.js        # 主入口
    ├── index-XXXX.css       # 主样式
    ├── react-vendor-XXXX.js # React 核心
    ├── ui-vendor-XXXX.js    # Radix UI 组件
    ├── motion-vendor-XXXX.js
    └── icons-vendor-XXXX.js
```

整个 dist 目录（gzip 后约 320KB）就是要部署的全部内容。

---

## 方式 A：Vercel（最快 · 海外友好）

### 适用场景

- 想 5 分钟内拿到一个能访问的链接
- 项目主要面向国外或港澳台用户
- 想 Git push 自动部署、PR 预览

### 步骤

**A.1 安装 Vercel CLI（一次性）**

```bash
npm i -g vercel
```

**A.2 在项目根目录登录并部署**

```bash
cd ethnic-ai-teaching
vercel login        # 浏览器打开，扫码登录
vercel              # 第一次部署，跟着提示走
```

提示交互回答：

| 问题 | 回答 |
|---|---|
| Set up and deploy? | Y |
| Which scope? | 选你的账号 |
| Link to existing project? | N |
| Project name? | `ethnic-ai-teaching`（或自定义） |
| In which directory is your code located? | `./`（默认） |
| Want to override the settings? | N（Vercel 会自动识别 Vite） |

CLI 会输出一个 `https://ethnic-ai-teaching-xxx.vercel.app` 的链接，几秒钟内就能访问。

**A.3 自动部署（推荐）**

把代码推到 GitHub，登录 [vercel.com](https://vercel.com) → New Project → Import Git Repository。Vercel 会自动识别 Vite 项目，每次 push 到 main 分支就自动部署，PR 也会有独立预览链接。

### 国内访问注意

Vercel 的默认域名（`*.vercel.app`）在国内偶有访问波动。解决方案：

1. 在 Vercel 项目设置里绑定自有域名
2. 在国内 DNS 服务商（如阿里云 / Cloudflare）解析到 Vercel 提供的 CNAME

---

## 方式 B：Cloudflare Pages（国内访问也快 · 免费）

### 适用场景

- 主要面向国内用户（民族地区教师）
- 想要免费 + 高性能 CDN
- 与你说的"边疆地区网络条件差"高度匹配

### 步骤

**B.1 把代码推到 GitHub / GitLab**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:YOUR_NAME/ethnic-ai-teaching.git
git push -u origin main
```

**B.2 在 Cloudflare Pages 创建项目**

1. 登录 [dash.cloudflare.com](https://dash.cloudflare.com) → 左侧 **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
2. 授权 GitHub，选 `ethnic-ai-teaching` 仓库
3. 构建设置：
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: 留空
   - **Environment variables**: 留空（项目不需要任何环境变量）
4. 点 **Save and Deploy**

约 2-3 分钟后会拿到 `https://ethnic-ai-teaching.pages.dev` 链接。

**B.3 SPA 路由配置（必须）**

wouter 是客户端路由，刷新 `/community` 这种页面时，CDN 会找不到 `/community` 文件返回 404。需要告诉 CF Pages 把所有未知路径都打回 `/index.html`，由 React 接管。

在项目 `client/public/` 下创建文件 `_redirects`：

```
/*    /index.html   200
```

构建时这个文件会被原样复制到 `dist/_redirects`，CF Pages 会自动读取。

> **注意**：Vercel 自动处理 SPA 路由，**不需要** `_redirects` 文件。但留着也无害，Vercel 会忽略。

**B.4 自定义域名（可选）**

CF Pages 支持免费绑定自有域名。在项目页面 → **Custom domains** → **Set up a custom domain**，输入域名后跟着指引在 DNS 设置里加 CNAME 即可。Cloudflare 会自动签发 HTTPS 证书。

---

## 方式 C：Nginx 自建服务器

### 适用场景

- 学校内网部署 / 校园服务器
- 完全可控的部署环境
- 已有运维基础设施

### 步骤

**C.1 在本地构建**

```bash
npm run build
# 产物在 dist/，整个目录就是要上传的内容
```

**C.2 上传到服务器**

```bash
# 假设服务器路径 /var/www/ethnic-ai-teaching
# 在本地用 rsync（推荐，增量同步）
rsync -avz --delete dist/ user@your-server:/var/www/ethnic-ai-teaching/

# 或者用 scp 一次性传全量
scp -r dist/* user@your-server:/var/www/ethnic-ai-teaching/
```

**C.3 Nginx 配置**

在 `/etc/nginx/sites-available/ethnic-ai-teaching` 写入：

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name ai-edu.example.edu.cn;   # 改成你的域名

    root /var/www/ethnic-ai-teaching;
    index index.html;

    # SPA 路由：所有未知路径打回 index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源长缓存（assets/ 下文件名都带 hash）
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # HTML / 图片不缓存或短缓存（便于发布更新即时生效）
    location ~* \.(html|svg|png|jpg|webp)$ {
        expires 5m;
        add_header Cache-Control "public, must-revalidate";
    }

    # 启用 gzip（关键：前端 JS 体积下降 70%）
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/css
        text/plain
        text/javascript
        application/javascript
        application/json
        application/xml
        image/svg+xml;
}
```

**C.4 启用并重载**

```bash
sudo ln -s /etc/nginx/sites-available/ethnic-ai-teaching /etc/nginx/sites-enabled/
sudo nginx -t          # 测试配置语法
sudo systemctl reload nginx
```

**C.5 HTTPS（推荐用 certbot）**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d ai-edu.example.edu.cn
```

certbot 会自动改 Nginx 配置加上 443 端口和证书路径。

**C.6 后续更新流程**

```bash
# 本地
git pull
npm run build
rsync -avz --delete dist/ user@your-server:/var/www/ethnic-ai-teaching/

# 服务器（一般不用动 nginx）
# 文件覆盖完毕即生效；如有缓存问题可清 CDN 缓存
```

---

## 边疆网络环境优化建议

不论用哪种方式，针对民族地区网络弱、丢包多、移动设备性能受限的特点，这些都已经在代码里做好了：

| 优化点 | 实现位置 |
|---|---|
| 图片加载失败兜底 | `useImageWithFallback` hook，所有 hero 图都用了 |
| 动画自动降级 | `useReducedMotion` hook + `prefers-reduced-motion` CSS |
| 设置可手动开"低带宽模式" | Settings 页面 |
| 主题深色模式 | OLED 屏幕省电 |
| 字体大小可调节 | 老视力 / 视障老师友好 |
| localStorage 离线缓存 | 社区帖子、AI 助手、设置全部本地持久化 |
| 路由级 SPA | 切页面无需重新加载页头页尾 |
| Vendor 分包 | React / Radix / framer-motion / icons 独立缓存 |

**额外可以做的**：

1. **CDN 节点选择**：CF Pages 在国内有节点（部分访问会进香港/亚太节点），建议测试访问情况后决定是否再套一层 DNS。
2. **PWA 改造**：本项目预留了离线模式开关，但还未引入 service worker。如果想让用户离线访问，可以考虑加 `vite-plugin-pwa`。
3. **图片资源**：`client/public/images/*.svg` 目前是占位图，正式上线前应替换为符合民族地区视觉标识的真实图片（藏区 / 蒙区 / 维区学校实景）。

---

## 常见问题

**Q1：刷新页面后 404？**
A：你没配 SPA fallback。Cloudflare Pages 加 `_redirects`、Nginx 加 `try_files $uri $uri/ /index.html`、Vercel 自动处理（无需配置）。

**Q2：部署后页面白屏？**
A：99% 是 `<script src="/assets/index-xxx.js">` 加载失败。打开 DevTools Network 看是不是 404，通常是 `vite.config.ts` 里 `base` 配置错误（默认应该是 `/`，除非你部署在子路径如 `/ai-edu/`）。

**Q3：构建报 TypeScript 错误？**
A：先单独跑 `npm run check`（即 `tsc --noEmit`）看错误。Vite build 失败会卡在 esbuild 阶段，错误信息有时候不直观。

**Q4：能不能部署到 GitHub Pages？**
A：可以，但需要在 `vite.config.ts` 加 `base: "/repo-name/"`，并在 `client/public/` 加 `_redirects` 替代方案（GitHub Pages 不支持服务端重定向，只能在 404.html 里写一个把路径转给 index.html 的 hack）。不太推荐，建议用 Vercel / CF Pages。

**Q5：用国内的服务（阿里云 OSS / 腾讯云 CDN / 七牛云）行吗？**
A：完全可以。OSS 静态网站托管功能 + CDN 加速即可。注意：
1. 开启 `try_files` 等价的"默认首页"和"404 重定向到 index.html"配置
2. 国内 CDN 备案要求：域名需要 ICP 备案
3. 教育机构域名（.edu.cn）走教育网更稳

如有具体云厂商部署疑问，欢迎在 GitHub issue 里讨论。

---

## 部署后检查清单

部署完成后，按这个清单核对一遍：

- [ ] 首页 `/` 能访问，hero 图能加载（即使加载慢，也应该有 fallback 图）
- [ ] 直接访问 `/community` 不 404（验证 SPA 路由）
- [ ] 切换深色模式后刷新页面，主题保留（验证 localStorage）
- [ ] Settings 页面改任意设置后刷新，设置保留
- [ ] Community 发布一条新帖，刷新后帖子还在
- [ ] 浏览器 Network 面板：JS / CSS 文件都返回 gzip / br 压缩
- [ ] 移动端访问，菜单能正常打开关闭
- [ ] DevTools Performance 面板：首屏 LCP < 3s（边疆 4G 也应该达成）

如有问题，先看浏览器 Console 的报错。

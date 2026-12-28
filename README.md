# AI教育公平平台 · 民族地区教师人工智能素养培训

> 中央民族大学大学生创新创业训练计划项目
> 项目负责人：解嘉怡 · 指导教师：魏顺平老师

## 当前状态：已上线 GitHub Pages（2026-12-28）

- **线上地址**：<https://jiehannibalism-max.github.io/ethnic-ai-teaching/>
- **GitHub 仓库**：<https://github.com/jiehannibalism-max/ethnic-ai-teaching>
- **课程资源**：已上传到 Release `course-assets`（重复副本按内容去重，20 个附件，约 1.57 GB）；8K HEVC 课程视频已转码为 1080p H.264 以适配浏览器播放
- **本地运行**：在 E 盘工作副本 `E:\Important\Documents\Trae-CN\temp_20261228_01\ethnic-ai-teaching` 中执行 `npm run preview`（或 `npm run dev`）
- **仍待人工完成**：智能体站内嵌入参数需要你按 `docs/COZE_HANDOFF.md` 把提示词发给扣子编程（TRAE 轻量版），拿回 `scriptUrl` / `projectId` / `botId` 后填进 `client/public/courses/manifest.json`

### 页面内容：GitHub 托管 + 真实课程 / 智能体

- **托管**：已配好 GitHub Actions 自动构建并部署 GitHub Pages，见 [`docs/GITHUB_SETUP.md`](./docs/GITHUB_SETUP.md)（手把手，含需要你操作的 3 步）。
- **课程**：`client/public/courses/manifest.json` 是运行时资源清单；课程页新增「全部课程」区，**8 个课程视频扁平平铺、不做主观分类**，可播放 / 下载，卡片内可展开 34 个配套资料。
- **智能体**：智能体页列出扣子编程（TRAE 轻量版）的 6 个项目，支持官方 Web SDK / Chat SDK 站内嵌入 + 新窗口打开；并新增「操作课程」区（4 个操作视频，可播放 / 下载）。官方域名不允许 iframe，接入方式见 [`docs/COZE_HANDOFF.md`](./docs/COZE_HANDOFF.md)。
- **大文件**：视频共约 3 GB，超过 GitHub 仓库单文件 100 MB 上限，故走 **Release 附件 + manifest 外链**。上传对照表见 [`docs/ASSET_UPLOAD_CHECKLIST.md`](./docs/ASSET_UPLOAD_CHECKLIST.md)。

剩余待办（不影响部署）：
- 课程教案 PDF 真实内容填充（目前是占位 Dialog，可在社区订阅上线通知）
- 多语言界面翻译（目前 Settings 里有切换 UI 但实际只有简体中文）
- 真实图片素材替换（hero / tools / community 三张图目前是占位 SVG）

部署方式见 [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)。

---

## 项目栈

- **构建**：Vite 7 + TypeScript 5.6
- **UI**：React 19 + Tailwind CSS 4 + Radix UI（shadcn/ui 风格）
- **路由**：wouter（轻量级 React 路由）
- **动画**：framer-motion 12
- **图标**：lucide-react

## 快速开始

```bash
# 1. 装依赖（首次约 2-3 分钟）
npm install

# 2. 本地开发（默认 http://localhost:5173）
npm run dev

# 3. 类型检查
npm run check

# 4. 打包构建
npm run build

# 5. 预览构建结果
npm run preview
```

> 如果 `npm install` 太慢，可以用 `npm install --registry=https://registry.npmmirror.com`（淘宝镜像）

## 目录结构

```
ethnic-ai-teaching/
├── client/
│   ├── index.html              # HTML 入口（含 SEO meta、og:image）
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── og-image.svg        # 微信/微博分享缩略图
│   │   ├── robots.txt
│   │   └── images/             # ⭐ 占位图，后续应替换为真实素材
│   │       ├── hero-banner.svg
│   │       ├── tools-section.svg
│   │       └── community-section.svg
│   └── src/
│       ├── main.tsx            # React 入口
│       ├── App.tsx             # 路由配置（13 条路由）
│       ├── index.css           # Tailwind + 全局样式 + 暗色模式
│       ├── components/
│       │   ├── Layout.tsx      # ⭐ 已重写：含暗色切换、a11y、Esc关菜单
│       │   ├── ErrorBoundary.tsx     # ⭐ 新增：真正的错误捕获
│       │   ├── StudentReportModal.tsx
│       │   ├── WorkflowDiagram.tsx
│       │   ├── WorkflowVisualization.tsx
│       │   └── ui/             # ⭐ 全部新建（10 个 shadcn 组件）
│       ├── contexts/
│       │   └── ThemeContext.tsx      # ⭐ 加了 localStorage 持久化
│       ├── hooks/              # ⭐ 全部新建
│       │   ├── useLocalStorage.ts    # 持久化 useState
│       │   ├── useReducedMotion.ts   # 动画降级（无障碍 + 低端机）
│       │   └── useImageWithFallback.ts # 图片加载失败兜底
│       ├── lib/                # ⭐ 全部新建
│       │   ├── utils.ts        # cn() / formatRelativeTime / truncate
│       │   └── storage.ts      # 安全的 localStorage 封装
│       └── pages/
│           ├── Home.tsx
│           ├── Dashboard.tsx
│           ├── Courses.tsx
│           ├── Policy.tsx
│           ├── Tools.tsx
│           ├── International.tsx
│           ├── Community.tsx
│           ├── Research.tsx
│           ├── About.tsx
│           ├── Settings.tsx
│           ├── StudentMonitor.tsx
│           ├── AIAssistants.tsx
│           ├── ResourceLibrary.tsx
│           └── NotFound.tsx    # ⭐ 新建
├── package.json                # ⭐ 已修复：删 Manus 私有包、加 tw-animate-css
├── vite.config.ts              # ⭐ 已修复：删 Manus 残留、加分包优化
├── tsconfig.json + tsconfig.app.json + tsconfig.node.json
├── postcss.config.js
└── .gitignore
```

⭐ = 本轮新建/重写的文件

## 已完成的修复（P0 和 P1 部分）

### ✅ P0 致命问题（已修复）
- 项目结构错位 → 重建 `client/src/{pages,components,components/ui,contexts,hooks,lib}` 完整结构
- 缺失 13 个文件 → 全部补齐（10 个 shadcn UI + ErrorBoundary + NotFound + lib/utils）
- App.tsx 路由不全 → 把 Settings、StudentMonitor、AIAssistants、ResourceLibrary 全部挂上路由
- package.json 含 `vite-plugin-manus-runtime` 等 Manus 私有包 → 删除，添加 `tw-animate-css` 等遗漏依赖

### ✅ P1 高风险问题（部分修复）
- Manus CDN 图片依赖 → 全部本地化为 `/images/*.svg` 占位图（5 处）
- ErrorBoundary 引用但文件不存在 → 真正实现，含开发模式错误详情、重试和刷新按钮
- ThemeContext 不持久化 → 接入 useLocalStorage，刷新后保留主题
- index.css 引用 `tw-animate-css` 但未安装 → 修复
- Manus analytics 占位符 `%VITE_ANALYTICS_ENDPOINT%` 残留 → 删除
- favicon、og:image、robots.txt 缺失 → 全部补齐

### ✅ P2 中风险问题（部分修复）
- 暗色模式 CSS 变量缺失 → 补齐 `.dark` 下所有 token
- `prefers-reduced-motion` 不支持 → 全局 CSS + `useReducedMotion` hook 双层兜底
- iOS Safari 输入框默认样式问题 → reset 样式
- 移动端菜单不响应 ESC 键 → 已修复
- Settings 入口在 Layout 缺失 → 已添加

---

## ✅ 本轮已完成的页面深度改造

### Community.tsx — 真实社区行为
- 8 条初始帖子（含完整正文）+ 用户新发帖通过 `useLocalStorage(STORAGE_KEYS.COMMUNITY_POSTS)` 持久化
- 点击帖子打开 **详情 Dialog**，展示完整正文（不再是 toast 占位）
- 点赞按钮、分享按钮（Web Share API + clipboard 兜底）
- **4 个分类 Tab 真按 category 字段过滤**，每个 Tab 标题带计数（如"经验分享 (2)"）
- 浏览数自动 +1，点赞数实时更新
- 所有动画通过 `useReducedMotion` 降级

### Settings.tsx — 全部偏好真持久化
- 11 个设置项（带宽 / 缓存 / 离线 / 主题 / 语言 / 字号 / 文化融合度 / 默认场景 / AI干预 / 3 种通知）全部用 `useLocalStorage(STORAGE_KEYS.SETTINGS)` 持久化
- onChange 即写，handleSave 验证 localStorage 可读性后给反馈
- **字号设置即时生效**：useEffect 写入 `document.documentElement.style.fontSize`
- **主题接 ThemeContext.setTheme**（避免与 theme 主键冲突）
- 检测无痕模式自动提示
- 危险操作区：**清除所有本地数据**（含二次确认）

### Courses.tsx — 教案占位升级为有信息量的 Dialog
- 每张课程卡片 2 个按钮（查看教案 / 下载课件）从 toast 升级为 Dialog
- 按所属阶段显示具体预计上线时间（基础认知 6 月 / 工具实操 7-8 月 / 教学融合 9-10 月 / 反思提升 11 月 / 落地验证 12 月）
- Dialog 含两个 CTA：「去社区催更」「订阅上线通知」，跳转到 `/community`
- 所有 motion 用 useReducedMotion 降级

### Dashboard.tsx — 老师可真实操作的看板
- AI 助手列表 + 学生列表都接 `useLocalStorage` 兜底
- **新建 AI 助手 Dialog**（名称 + 描述，创建为草稿状态）
- 助手卡片支持点击切换"已发布/草稿"、删除（带确认）
- 4 个统计卡片改为基于真实持久化数据计算（已发布数 = `status === "active"` 计数）
- 补齐了暗色模式（之前是写死浅色）

### Home.tsx — 图片加载兜底
- 3 张图（hero / tools / community）全部用 `useImageWithFallback` 包裹，超时或 404 自动切换到 `/og-image.svg`
- hero 图 `loading="eager"`，其他两张 `loading="lazy" decoding="async"`
- 13 个 motion 块全部用 useReducedMotion 降级

## ✅ 其他页面动画降级
About / International / Policy / Research / Tools 共 17 个 motion 标签全部用 `motionProps()` 工厂统一处理，低端机 / 无障碍偏好下自动跳过动画。

## 🚀 部署

详细步骤见 [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)，三种方式可选：

| 方式 | 适用场景 | 上线耗时 |
|---|---|---|
| **Vercel** | 最快上线、海外友好 | 5 分钟 |
| **Cloudflare Pages** | 国内访问优化、免费 CDN | 10 分钟 |
| **Nginx 自建** | 校园服务器、完全可控 | 30 分钟 |

构建命令统一为 `npm run build`，输出目录 `dist/`。
**重要**：CF Pages 和 Nginx 必须配置 SPA fallback（详见部署文档），否则刷新非首页会 404。

---

## 已知坑点

1. **React 19 + 一些库可能不兼容**：如果 `npm install` 报 peer 警告，加 `--legacy-peer-deps`
2. **Tailwind v4 不再用 tailwind.config.ts**：所有自定义都通过 `@theme inline` 在 index.css 里
3. **wouter 没有 NavLink**：用 `useLocation()` 比较 path 实现高亮（Layout 已示范）
4. **Tools.tsx 有外部链接**到第三方 AI 工具（DeepSeek、文心一言等），点击会打开新窗口——这是设计上的，不是 bug

---

## 联系

- 项目负责人：解嘉怡（千空）
- 中央民族大学教育学院
- 大创项目编号：（待填）

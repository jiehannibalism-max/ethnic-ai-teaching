# 给下一轮 Claude 的接力棒

**用户**：解嘉怡（千空），中央民族大学教育学院 2024 级，大创项目负责人
**项目**：AI 教育公平平台 · 民族地区教师 AI 素养培训
**当前状态**：可部署、可演示，约 95% 完成

---

## 必读：项目简史

1. 用户最初用 Manus 平台生成代码，导出包结构错位、缺关键文件
2. **第一轮 Claude（Opus 4.7）** 修复基础设施：补齐 shadcn UI、ErrorBoundary、Layout、ThemeContext、useLocalStorage / useImageWithFallback / useReducedMotion 三个 hook、storage 封装等
3. **第二轮 Claude（Opus 4.7）** 完成页面深度改造：
   - Community / Settings / Courses / Dashboard / Home 五个核心页面深度改造
   - About / International / Policy / Research / Tools 五个页面 motion 降级
   - 部署文档（docs/DEPLOYMENT.md）
   - **本接力文档**

第二轮在 README.md 的"已完成的页面深度改造"那节写得很详细，每个页面都做了什么一目了然。

---

## 当前可立即部署

```bash
npm install        # 装依赖（建议加 --registry=https://registry.npmmirror.com）
npm run check      # TypeScript 检查（应当 0 错误）
npm run build      # 生产构建，产物在 dist/
```

第二轮亲测：**TypeScript 0 错误，Vite build 成功**，dist 总大小 320KB（gzip 后）。

部署看 `docs/DEPLOYMENT.md`，三种方式（Vercel / Cloudflare Pages / Nginx）都给了完整步骤。

---

## 还能继续做（按价值排序）

### 🟡 P1 - 提升完成度（共约 1-2 小时）

**1. 多语言界面落地**
现状：Settings 里有"语言"下拉选择（藏 / 维 / 蒙 / 英），但 UI 文本仍只是简体中文。
做法：
- 引入 i18n 框架（推荐 `react-i18next`，3MB 但生态最好；或更轻量的 `@tolgee/react`）
- 把 client/src/pages/ 下所有中文字符串抽到 `client/src/locales/zh-CN.json`
- 至少把首页 + 课程页 + 社区页翻成英文（藏 / 维 / 蒙找母语者校对）
- Settings 的 language 从 useLocalStorage 改为通过 i18n 的 `i18n.changeLanguage()`

**2. 课程教案 PDF 真实内容**
现状：点"查看教案"打开 Dialog 提示"正在编写中"，跳社区催更
做法：把真实 PDF 放 `client/public/courses/M01.pdf` 等，Dialog 改为：
```tsx
{moduleHasPdf(mod.id) ? (
  <Button asChild><a href={`/courses/M${mod.id}.pdf`} target="_blank">在新窗口打开</a></Button>
) : (
  <Button>订阅上线通知</Button>  // 当前的 fallback
)}
```

**3. 真实图片素材**
现状：`client/public/images/{hero,tools,community}-section.svg` 是占位 SVG
做法：拍真实民族地区教学照片（藏区 / 蒙区 / 维区学校实景），转 webp，1920×1080 以下，每张 < 200KB。useImageWithFallback hook 已经做好兜底，换图直接覆盖文件即可。

**4. 真实问卷数据接入**
README 里千空的项目背景提到要做 100+ 教师问卷。问卷数据收集完后可以做：
- Research 页面加一个真实的"项目数据可视化"卡片，用 recharts（已经在依赖里）
- Dashboard 的 4 个统计卡片改用真实数据（目前是基于 useLocalStorage 兜底数据计算）

### 🟢 P2 - 优化体验（共约 30 分钟）

**5. 路由级懒加载**
现在所有 13 个页面打包到一起，主 chunk 800KB。改成：
```tsx
// App.tsx
import { lazy, Suspense } from "react";
const Home = lazy(() => import("@/pages/Home"));
const Courses = lazy(() => import("@/pages/Courses"));
// ...
<Suspense fallback={<div>...</div>}>
  <Switch>
    <Route path="/" component={Home} />
    ...
```
预期效果：首屏 JS 从 800KB 降到 150KB，其他页面按需加载。

**6. PWA 改造（让边疆离线访问）**
Settings 里有"启用离线模式"开关但还没接 service worker。加一个 `vite-plugin-pwa`：
```bash
npm i -D vite-plugin-pwa
```
配置见 [文档](https://vite-pwa-org.netlify.app/)，把 13 个页面预缓存。

### 🔵 P3 - 锦上添花（按千空兴趣选做）

**7. 真实接入 DeepSeek/文心一言 API**
Tools 页面目前只是外链。如果千空想做 demo 演示，可以在 Dashboard 的"新建 AI 助手"里真实接入 LLM API（用前端直连 DeepSeek，需要把 key 放在用户填写的输入框里，不要打包进代码）。

**8. 教师问卷数据收集**
现在没有任何后端。如果千空想收教师问卷：
- 最轻量：`Tally.so` 或 `腾讯问卷` 内嵌 iframe
- 中级：Cloudflare Workers + D1（前端用 wrangler 部署，几分钟搞定）
- 完整：FastAPI + PostgreSQL（千空之前用过类似栈）

---

## 千空当前需求识别（重要）

千空在第二轮交流时强调：**先把网站部署上线，能交项目要紧**。所以：

1. **如果你接到这棒**，**不要**重头优化代码，**先确认部署能跑起来**
2. 然后按千空当时实际遇到的问题（比如部署报错、某个页面行为不对）有针对性修
3. 不要主动 refactor / 加 feature，除非千空明确要求

千空的项目里程碑：3 月 24 日大创中期报告。所以**演示效果 > 代码优雅**。

---

## 一些项目特定知识

1. **设计语言**：千空原本想要 Harvard / 浙大风格的稳重学术感（蓝灰 + 暖橙 accent），上一轮 Layout 已经实现，**别动**。
2. **wouter 路由**：是 react-router 的轻量替代，API 略有不同。比如没有 `<NavLink>`，要用 `useLocation()` 比 path 实现高亮（Layout.tsx 已示范）。
3. **Tailwind v4**：没有 `tailwind.config.ts`，所有自定义在 `client/src/index.css` 的 `@theme inline` 块里。
4. **wouter 的 Link 用法**：`<Link href="/community">...</Link>`（注意是 `href` 不是 `to`）。
5. **千空的合作者**：裴思琳、孟佳慧（教育学院），韩睿洋（理学院），杜丹婷（信工学院）。指导老师**魏顺平**（不是"魏改"）。
6. **千空的设计偏好**：喜欢 SCI/SSCI 级别的学术严谨度；不喜欢空话、套话；写代码注释也希望写"为什么"而不是"是什么"。

---

## 不要做的事

- ❌ **不要重写已经做完的 5 个核心页面**。Community / Settings / Courses / Dashboard / Home 都已经精心改造过，结构、状态管理、动画降级模式都对，只补不改。
- ❌ **不要删掉 useLocalStorage / useImageWithFallback / useReducedMotion 三个 hook**。整个项目都在用。
- ❌ **不要改 storage.ts 的 STORAGE_KEYS**。改了之后用户已存的 localStorage 数据全废。
- ❌ **不要改 motionProps 的工厂签名**。`(props: Record<string, unknown>) => reduceMotion ? {} : props` 这个形态，所有页面都用。要改就所有页面一起改。
- ❌ **不要把 toast 完全替换为 Dialog**。toast 仍是 80% 场景下的最优解（不打断用户操作），只在"需要展示完整信息"或"需要二次确认"时升级到 Dialog。

---

## 如果你是 Opus 4.6（不是 4.7）接手

放心做，没有任何 4.7-only 的特性被使用。代码完全是常规 React 19 + TypeScript 5.6 + Vite 7。Tailwind v4 是相对新的（2024 年 12 月发布），如果你不熟悉，记住一点：v4 不再读 tailwind.config.ts，所有自定义在 CSS 里的 `@theme inline` 块。

工作流建议：
1. 先 `cat README.md docs/DEPLOYMENT.md` 通读两份文档
2. `find client/src -name '*.tsx' | head -20` 看下文件列表
3. `npm run check` 确认零错误
4. 用户给具体任务再开始改代码，不要主动重构

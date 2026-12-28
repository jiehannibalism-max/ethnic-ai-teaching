# 智能体接入：给「扣子编程 / TRAE 轻量版」的交接说明

> ## 当前进展（2026-12-28）
>
> - 网站已上线：<https://jiehannibalism-max.github.io/ethnic-ai-teaching/assistants> — 见 [`GITHUB_SETUP.md`](./GITHUB_SETUP.md) 顶部
> - 智能体页已做好：6 个智能体平铺在「全部智能体」，下方「操作课程」区 4 个操作视频可播放 / 下载
> - **下一步只差你操作**：把第二节那段提示词发给扣子编程（TRAE 轻量版），把它返回的 JSON 贴给助手，助手会把 `scriptUrl` / `projectId` / `botId` 填进 `manifest.json` 并推送上线

## 一、先给结论：直接 iframe 行不通，但官方给了正规通道

查证了官方文档（2026-12-28）：

- **官方 FAQ 明确写**：「TRAE 轻量版网页版的官方域名**不支持**以 iframe 方式嵌入到第三方网页中使用，
  包括但不限于 TRAE 轻量版 (lite.trae.cn)、TRAE 编程轻量版 (code-lite.trae.cn)、企业管理后台等页面」。
  也就是说，把项目页网址直接塞进 `<iframe>` 会显示空白 —— 这条路我试都不用试，直接避开。
- **官方给的接入方式**是 **Web SDK（AI 编程）**、**Web SDK（低代码）**、**Chat SDK**，
  部分类型支持 JavaScript / React 组件 / iframe 方式。
  来源：<https://docs.coze.cn/guides_FAQ>、
  <https://docs.coze.cn/developer_guides_vibe_coding_websdk>、
  <https://docs.coze.cn/developer_guides_install_web_sdk>。
- **顺带一个重要提醒**：扣子已更名为 TRAE 轻量版，`code.coze.cn` → `code-lite.trae.cn`
  （2026-12-11 启用，旧网址过渡期到 **2027-01-07**，之后不再跳转）。
  你截图里的「去新网站登录并使用」横幅就是这件事。SDK 的 CDN 域名也已换成 `lf-lite-trae.toscdn.com`。

### 我已经在网站里做好的两条通道

| 通道 | 适合 | 需要什么 | 站内效果 | 风险 |
|---|---|---|---|---|
| **Chat SDK**（推荐先用） | 智能体对话 | `bot_id` + SDK 脚本地址 | 右下角悬浮对话球，点开即用 | **可不鉴权**（不传 `auth`），最适合纯静态站 |
| **Web SDK (AI 编程)** | 完整应用界面 | `projectId` + `token` + SDK 脚本地址 | 弹窗内嵌完整交互界面 | token 写在前端会暴露，正式上线建议换 OAuth JWT 或用不鉴权的 Chat SDK |
| **新窗口打开**（保底） | 任意 | 公开访问 URL | 跳到官方页面 | 无，但不是"嵌进网站" |

网站代码已经实现：`client/src/components/AssistantEmbed.tsx` 会按 manifest 里的配置动态加载官方 SDK 并初始化，
**你不需要改任何代码**，只要把参数填进 `client/public/courses/manifest.json`。

---

## 二、需要你帮我做的一件事：把下面提示词发给扣子编程

我登不进你的扣子账号、也看不到未发布项目的 ID，所以需要你去问它一次。
把回结果贴给我，我来批量填 manifest（这就是咱俩"配合"的那一步）。

```
我在做一个纯静态网站（Vite + React，无后端、无 Coze 登录态），想把当前工作空间里
的 AI 项目接进去。我已查过官方文档，知道 lite.trae.cn / code-lite.trae.cn 等官方域名
不允许被 iframe 嵌入第三方网页，正确方式是 Web SDK(AI 编程) / Web SDK(低代码) / Chat SDK。

请帮我做一次「SDK 接入盘点」，逐项给出可直接填进前端配置的信息：

1. 列出当前工作空间 https://code-lite.trae.cn/w/7476810545460035610/projects
   （旧地址 code.coze.cn 同 ID）里的全部项目：项目名、类型（AI 编程智能体 / 低代码应用 / 网页应用）、
   ProjectId、bot_id（如果有）、是否已部署/发布。

2. 对每个项目，告诉我应该走哪一种 SDK 渠道，以及**发布到该渠道的具体操作路径**
   （从项目页哪个按钮进去、发布页面选哪个渠道、发布成功后在哪里点「安装」/「安装指引」）。
   如果项目还没部署，明确说明需要先做哪一步。

3. 给出**完整的 SDK 安装代码**（script 标签 + 初始化代码），并从中提取这几个字段：
   scriptUrl（script 的 src）、projectId、botId、是否需要 token（needsToken）、
   以及不鉴权时初始化代码该怎么改。
   优先推荐 Chat SDK 的不鉴权方式（auth 不配置），因为静态站放 token 会泄露。

4. 如果某项目有可公开访问的独立网址（不是 lite.trae.cn / code-lite.trae.cn 官方域名），
   也一并列出来，作为「新窗口打开」的链接。

5. 把结果整理成下面的 JSON 数组，除此之外不要输出多余解释：

[
  {
    "name": "项目名",
    "kind": "智能体",
    "sdkType": "chat | web | lowcode | none",
    "scriptUrl": "https://lf-lite-trae.toscdn.com/...",
    "projectId": "",
    "botId": "",
    "needsToken": false,
    "publicUrl": "",
    "publishSteps": "从哪个按钮 → 选哪个渠道 → 哪里复制安装代码",
    "note": "不确定或需要注意的地方"
  }
]

严格要求：
- 不要编造、推测或拼接任何 URL、ProjectId、bot_id、token；拿不到就填空字符串并在 note 写明原因。
- scriptUrl 必须是真实存在、可直接 <script src> 加载的 CDN 地址，并注明 SDK 版本号。
- 如果 Chat SDK 能不鉴权使用，请明确说"不传 auth 即可"，不要默认塞 token。
- 官方已更名，CDN/链接请用新域名 *.trae.cn / lf-lite-trae.toscdn.com，不要用已下线的 lf-cdn.coze.cn。
```

---

## 三、拿到结果后怎么填（我来做，你也可以自己改）

`client/public/courses/manifest.json` 里每个 `assistants[]` 都有这个结构：

```json
"sdk": {
  "type": "chat",
  "scriptUrl": "https://lf-lite-trae.toscdn.com/obj/unpkg/flow-platform/chat-app-sdk/<版本>/libs/cn/index.js",
  "projectId": "",
  "botId": "智能体的 bot_id",
  "token": ""
},
"url": "可公开访问的独立网址（可选）"
```

- `type` 填 `"chat"` 或 `"web"`；`"web"` 时填 `projectId`（必要时 `token`）；`"chat"` 时填 `botId`。
- `url` 只用于「新窗口打开」，官方域名填了也不会被 iframe。
- **manifest 是运行时读取的**：改完保存并推送，刷新网页即生效，不用重新构建。

### 各通道的官方代码形态（备查）

**Chat SDK**（文档标注 `auth` 不配置即不鉴权）：

```html
<script src="https://lf-lite-trae.toscdn.com/obj/unpkg/flow-platform/chat-app-sdk/1.2.0-beta.20/libs/cn/index.js"></script>
<script>
  new CozeWebSDK.WebChatClient({
    config: { type: 'bot', bot_id: '你的bot_id', isIframe: false },
    ui: { base: { lang: 'zh-CN', layout: 'pc' } }
  });
</script>
```
> `1.2.0-beta.20` 是文档示例版本，请以「安装指引」里给的最新版本为准。

**Web SDK (AI 编程)**：

```html
<script src="https://lf-lite-trae.toscdn.com/obj/unpkg/latest/coze/web-sdk/dist/js-umd/index.min.js"></script>
<script>
  cozeWebSDK.init({
    projectId: '你的projectId',
    token: '你的token',          // 或 refreshToken
    container: document.getElementById('容器'),
    theme: 'light'
  });
</script>
```
> `projectId` 也能从项目详情页地址拿：`https://code-lite.trae.cn/p/:projectId/xxxx`。
> token 权限需含 `convertFileType`、`uploadFileToStorage`、`getMetadata(VibeProject)`、`run(VibeProject)`。

---

## 四、关于"操作课程"

我在素材里找到了 **4 个操作视频**（教老师怎么操作智能体的），已全部放进智能体页的「操作课程」区：

| 文件 | 大小 | 对应助手 |
|---|---|---|
| `op-01.mp4` | 39.7 MB | 教智绘教学助手（基础交互） |
| `op-02.mp4` | 88.5 MB | 中小学语文课文音视频素材智能检索助手 |
| `op-03.mp4` | 39.7 MB | 教智绘教学助手（基础交互） |
| `op-04.mp4` | 88.5 MB | 中小学语文课文音视频素材智能检索助手 |

每个都能在线播放 / 下载，卡片内还能展开演示文稿、成果图等配套资料。
上传方式见 `docs/ASSET_UPLOAD_CHECKLIST.md` 和 `docs/GITHUB_SETUP.md` 第 4 步。

---

## 五、按截图原样列出的 6 个项目（未做主观分类）

智课通教学助手、教智绘教学助手(副本)、思想汇报撰写助手网站、像素方块世界、
个性化发音训练计划（截图里名称被遮挡，按描述暂记，待 Coze 回结果后订正）、SonicSight。

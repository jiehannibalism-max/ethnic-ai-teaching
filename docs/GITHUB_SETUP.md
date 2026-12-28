# 把网站托管到 GitHub（手把手）

> ## 当前进展（2026-12-28 已由助手完成）
>
> - 代码已推送到 <https://github.com/jiehannibalism-max/ethnic-ai-teaching>（`main` 分支）
> - GitHub Pages 已开启（Source = GitHub Actions），线上地址：<https://jiehannibalism-max.github.io/ethnic-ai-teaching/>
> - Release `course-assets` 已创建并上传去重后的 20 个附件（约 1.57 GB），`manifest.json` 的 `releaseBase` 与 `configured: true` 已配置
> - 8K HEVC 的原视频已转码为 1080p H.264（普通浏览器可直接播放）
> - 下面的手把手步骤保留作备忘 / 以后重新建仓库时参考，**现在不需要再操作建仓库与开启 Pages**
>
> ---

> 我（WorkBuddy）已经把代码、自动部署配置、资源清单全部准备好了，本机也建好了 git 仓库并做了首次提交。
> 剩下**必须你来做**的只有 3 件事：在 GitHub 上建仓库、把代码推上去、打开 Pages 开关。
> 全程不需要懂命令行，推荐用 GitHub Desktop 图形界面。

---

## 先理解整体结构（很重要）

```
GitHub 仓库  ← 网站代码（这个目录的全部内容，约几百 KB）
     │
     ├── GitHub Actions 自动构建 → GitHub Pages → 得到可访问的网址
     │
     └── Releases 附件  ← 大视频 / 配套资料（约 3GB，不进代码仓库）
                              ↑
                    网站通过 manifest.json 里的链接播放 / 下载
```

**为什么不把视频直接放进仓库**：GitHub 代码仓库单个文件上限 100 MB，而你的视频最大 749 MB、总共约 3 GB。
所以大文件走 **Release 附件**（单个上限 2 GB、免费），网站里只存"链接清单"。

---

## 第 1 步：建 GitHub 仓库（网页上点）

1. 打开 <https://github.com>，登录（没账号就注册一个）。
2. 右上角 **+** → **New repository**。
3. 填写：
   - **Repository name**：`ethnic-ai-teaching`（建议用这个，跟我写好的配置一致）
   - **Description**（可选）：`民族地区教师AI素养培训平台`
   - 选 **Public**（Pages 免费版需要公开仓库）
   - **不要**勾选 "Add a README file" / .gitignore / license（本地已经有了，勾了会冲突）
4. 点 **Create repository**。
5. 建好后页面会显示一个地址，形如 `https://github.com/你的用户名/ethnic-ai-teaching` —— **把这个地址复制下来**，第 2 步要用。

---

## 第 2 步：把代码推上去

### 方式 A：GitHub Desktop（推荐，不用记命令）

1. 下载安装 <https://desktop.github.com/>，用刚才的 GitHub 账号登录。
2. 菜单 **File → Add Local Repository...**，选择目录：
   `C:\Users\xie\Pictures\ethnic-ai-teaching`
   - 如果提示 "This directory does not appear to be a Git repository"，说明路径选错了，确认选到含 `.git` 的那一层。
3. 左侧会列出已提交的文件（我这边已经做了首次提交，提交信息类似 `Initial commit`）。
4. 点顶部 **Publish repository**：
   - Name 保持 `ethnic-ai-teaching`
   - **取消勾选** "Keep this code private"（要 Public 才能免费用 Pages）
   - 点 **Publish repository**。
5. 等它转完，回到 GitHub 网页刷新，就能看到全部文件了。

### 方式 B：命令行（备选）

在 `C:\Users\xie\Pictures\ethnic-ai-teaching` 目录打开 Git Bash，依次执行：

```bash
git remote add origin https://github.com/你的用户名/ethnic-ai-teaching.git
git branch -M main
git push -u origin main
```

> 如果提示输入密码：GitHub 早已不支持账号密码推送，需要用 **Personal Access Token (PAT)**。
> 生成路径：GitHub 网页 → 右上角头像 → **Settings** → 左侧最下 **Developer settings** →
> **Personal access tokens → Tokens (classic)** → **Generate new token (classic)**，
> 勾选 `repo` 权限，生成后复制那一串字符，在提示 "Password" 时粘贴进去（粘贴后不显示是正常的）。
> 如果看到 "登录状态过期 / authentication failed"，就是这一步的 token 过期了，重新生成一个即可。

---

## 第 3 步：打开 GitHub Pages 开关（30 秒）

1. 仓库页面 → **Settings** 标签 → 左侧 **Pages**。
2. **Build and deployment → Source** 选 **GitHub Actions**（不要选 "Deploy from a branch"）。
3. 页面会自动列出一个 "Deploy to GitHub Pages" 的 workflow，选它（如果让你配置就直接确认）。
4. 回到仓库 **Actions** 标签，会看到一次正在跑的任务（黄色转圈），约 2–3 分钟后变绿。
5. 变绿后在 **Settings → Pages** 顶部就能看到网址，形如：
   `https://你的用户名.github.io/ethnic-ai-teaching/`

> 以后**每次 push 代码都会自动重新部署**，不用手动操作。
> 配置文件在 `.github/workflows/deploy.yml`，已经写好，你不用改。

**验证**：打开网址，点导航里的「培训课程」→「跳到全部课程」，以及「AI智能体」，能正常显示就成功了。
直接访问 `https://你的用户名.github.io/ethnic-ai-teaching/courses` 也应该不 404（已配 SPA fallback）。

---

## 第 4 步：上传大文件，让课程真的能播放 / 下载

此时网站能打开，但课程卡片上会标「资源链接待配置」——因为视频还没上传。

1. 打开仓库 → 右侧 **Releases** → **Draft a new release**。
2. **Tag** 填 `course-assets`（必须一致，配置里写死了这个 tag），标题随意，比如 `课程资源`。
3. 打开本地文件 **`docs/ASSET_UPLOAD_CHECKLIST.md`**，里面有完整对照表。
   把「原始文件」列的每个文件，按「上传为」列的名字**重命名**（例如 `视频1： AI辅助创建探究式问题与提示.mp4` → `course-01.mp4`），
   然后全部拖进 Release 的附件上传区。
4. 点 **Publish release**。

> ⚠️ 最大的两个文件各 749 MB，浏览器上传可能较慢或中断。建议：
> - 用有线网 / 稳定 Wi-Fi，一次拖 3–5 个文件分批上传（Release 草稿可以先存，反复编辑追加附件）；
> - 如果反复失败，改用网盘（腾讯微云 / 百度网盘 / 阿里云 OSS）生成**直链**，把链接填进 manifest 也可以，格式不限。
> - 不需要一次性全传完，传几个就先配几个，网站会逐个生效。

5. 打开本地 `client/public/courses/manifest.json`，改两处（用记事本 / VS Code 都行）：

```json
"releaseBase": "https://github.com/你的用户名/ethnic-ai-teaching/releases/download/course-assets/",
"configured": true,
```

   把 `OWNER/REPO` 换成你的用户名和仓库名，`configured` 从 `false` 改成 `true`，保存。
6. 在 GitHub Desktop 里点 **Commit to main** → **Push origin**（或命令行 `git add . && git commit -m "配置资源链接" && git push`）。

**manifest.json 是运行时读取的**：改链接不需要重新构建，推送后刷新网页即生效（浏览器可能有缓存，Ctrl+F5 强刷）。

### 想先在本机看播放效果（可选）

1. 新建目录 `client/public/courses/videos/`（已被 git 忽略，不会上传）。
2. 把几个小视频（如 `course-01.mp4` 39MB、`op-01.mp4` 40MB）按对照表的名字复制进去。
3. 把 manifest.json 里的 `"localBase": ""` 改成 `"localBase": "/courses/videos/"`。
4. 本地 `npm run dev`，打开 `http://localhost:5173/courses` 即可播放。
   上线前记得把 `localBase` 改回 `""`（本地路径优先级高于线上链接）。

---

## 第 5 步：把智能体接进来

见 **`docs/COZE_HANDOFF.md`**：里面有一段**可以直接复制给扣子编程（Coze / TRAE 轻量版）的提示词**，
让它把每个智能体的公开访问链接整理出来。拿到链接后填进 `client/public/courses/manifest.json` 的
`assistants[].url`，推送即可。

---

## 常见问题

| 现象 | 原因 / 处理 |
|---|---|
| 网页 404 / 白屏 | 看 Actions 是否变绿；确认 Pages 的 Source 选的是 **GitHub Actions** |
| 刷新 `/courses` 报 404 | workflow 里已做 `cp dist/index.html dist/404.html`，确认构建任务跑成功了 |
| 页面样式全丢、控制台 404 | `VITE_BASE` 没对上仓库名。检查 `.github/workflows/deploy.yml` 里 `VITE_BASE: /仓库名/` 与仓库名是否完全一致（区分大小写） |
| 课程显示「资源链接待配置」 | manifest 的 `configured` 还是 false，或 `releaseBase` 里还留着 `OWNER/REPO` |
| 点播放一直转圈 | Release 附件名和 manifest 里的 `file` 不一致，对照 `docs/ASSET_UPLOAD_CHECKLIST.md` 检查 |
| 推送要密码 / 提示登录状态过期 | 用 PAT 代替密码（见第 2 步方式 B），或直接用 GitHub Desktop |
| 想绑自己的域名 | 在 Pages 设置里填 Custom domain，并把 workflow 里 `VITE_BASE` 改成 `/` |
| 本机 `npm install` 报 ECONNRESET / SSL 握手失败 | 我这边（WorkBuddy 运行环境）的代理拦截了 npm registry，所以**本机没能跑 `npm run build`**。但你不需要在本地构建：GitHub Actions 在云端执行 `npm ci` + `npm run build`，网络正常。若 Actions 里构建报错，把日志贴给我，我来修代码。你本机网络正常的话也可以自己跑一次 `npm install && npm run build` 验证 |

---

## 相关文件索引

| 文件 | 作用 |
|---|---|
| `client/public/courses/manifest.json` | **资源总清单**：课程 / 操作课程 / 智能体，改链接就改这里 |
| `docs/ASSET_UPLOAD_CHECKLIST.md` | 上传到 Release 的文件名对照表（自动生成） |
| `scripts/build_manifest.py` | 重新扫描 E 盘素材、刷新清单（`python scripts/build_manifest.py`） |
| `.github/workflows/deploy.yml` | 自动构建 + 部署 Pages |
| `client/src/components/ResourceSection.tsx` | 播放 / 下载卡片区 |
| `client/src/pages/Courses.tsx` | 课程页（含「跳到全部课程」） |
| `client/src/pages/AIAssistants.tsx` | 智能体页（含「操作课程」） |

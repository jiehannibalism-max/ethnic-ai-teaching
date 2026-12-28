#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
扫描本地课程素材目录，生成网站用的资源清单 manifest.json 和上传对照表。

用法:
    python scripts/build_manifest.py
    python scripts/build_manifest.py --source "E:/辅助证明材料/A组教师/视频课程及配套文件"

生成物:
    client/public/courses/manifest.json       网站运行时读取（改链接不用重新构建）
    docs/ASSET_UPLOAD_CHECKLIST.md           上传到 GitHub Release 时的文件名对照表
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = Path("E:/辅助证明材料/A组教师/视频课程及配套文件")
DOC_EXT = {".pptx", ".docx", ".xmind", ".png", ".jpg", ".pdf"}
VIDEO_EXT = {".mp4", ".webm"}


def human_size(n: int) -> str:
    if n >= 1024 ** 3:
        return f"{n / 1024 ** 3:.2f} GB"
    if n >= 1024 ** 2:
        return f"{n / 1024 ** 2:.1f} MB"
    return f"{n / 1024:.0f} KB"


def safe_key(s: str) -> str:
    """从标题中提取用于匹配配套资料的关键词。"""
    s = re.sub(r"^视频\s*\d+\s*[:：]?\s*", "", s)
    s = re.sub(r"^第\d+课\s*", "", s)
    s = re.sub(r"[（(].*?[)）]", "", s)
    return s.strip()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", default=str(DEFAULT_SOURCE))
    args = ap.parse_args()
    src = Path(args.source)
    if not src.is_dir():
        print(f"[ERROR] 找不到素材目录: {src}", file=sys.stderr)
        return 1

    # 收集所有视频
    videos = sorted(
        [p for p in src.rglob("*") if p.is_file() and p.suffix.lower() in VIDEO_EXT],
        key=lambda p: str(p.relative_to(src)),
    )

    # 收集所有配套文档，建立 关键词 -> 文件列表 的索引
    docs = [p for p in src.rglob("*") if p.is_file() and p.suffix.lower() in DOC_EXT]
    doc_index: dict[str, list[Path]] = {}
    for d in docs:
        key = safe_key(d.stem)
        for suffix in ("_原文", "_导读", "_思维导图", "_PPT", "_操作成果图", "_演示成果图"):
            key = key.replace(suffix, "")
        doc_index.setdefault(key, []).append(d)

    manifest = {
        "releaseBase": "https://github.com/OWNER/REPO/releases/download/course-assets/",
        "localBase": "",
        "configured": False,
        "note": "上线：把 releaseBase 里的 OWNER/REPO 改成你的 GitHub 用户名和仓库名，并把 configured 改成 true。重复素材按内容哈希共用同一个附件名。本地预览：把视频复制到 client/public/courses/videos/ 后，把 localBase 填成 /courses/videos/ 即可播放（该目录已被 git 忽略）。",
        "courses": [],
        "assistantCourses": [],
        "assistants": [
            {
                "id": "a01",
                "name": "智课通教学助手",
                "kind": "智能体",
                "desc": "智课通·动态教学助手：中小学教师的 AI 教学升级工具，一键生成教学内容",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表",
            },
            {
                "id": "a02",
                "name": "教智绘教学助手(副本)",
                "kind": "智能体",
                "desc": "将中小学全部教学内容，从传统静态展示转化为可视化呈现",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表",
            },
            {
                "id": "a03",
                "name": "思想汇报撰写助手网站",
                "kind": "通用",
                "desc": "思想汇报智能生成工具，结合社会热点与思想文书要求",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表",
            },
            {
                "id": "a04",
                "name": "像素方块世界",
                "kind": "网页应用 / 演示项目",
                "desc": "3D 像素网页游戏",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表",
            },
            {
                "id": "a05",
                "name": "个性化发音训练计划",
                "kind": "智能体",
                "desc": "根据评估 Agent 的诊断结果，输出针对家长/老师/孩子的个性化发音训练计划（含分级训练动作、训练周期、成功标准）",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表（截图中名称被遮挡，此处按描述暂记）",
            },
            {
                "id": "a06",
                "name": "SonicSight",
                "kind": "智能体",
                "desc": "基于 Cued Speech 的中文口语训练系统",
                "url": "",
                "source": "扣子编程 / TRAE 轻量版项目列表",
            },
        ],
    }

    # 站内嵌入用的官方 SDK 配置（由 docs/COZE_HANDOFF.md 的提示词拿回后填写）
    for a in manifest["assistants"]:
        a["sdk"] = {
            "type": "",
            "scriptUrl": "",
            "projectId": "",
            "botId": "",
            "token": "",
        }

    upload_rows: list[tuple[str, str, str, str]] = []  # 目标文件名, 原始文件, 大小, 用途
    # 素材目录里存在重复文件夹/重复副本（如视频1与视频3、视频3与视频5），
    # 按内容哈希复用同一个上传文件名，避免把同样的 1.5GB 再传一遍。
    hash_to_target: dict[str, str] = {}

    def content_hash(path: Path) -> str:
        h = hashlib.sha256()
        with path.open("rb") as f:
            for chunk in iter(lambda: f.read(1024 * 1024), b""):
                h.update(chunk)
        return h.hexdigest()

    def add_attachment(name: str, path: Path, bucket: list, prefix: str, idx: list[int]):
        h = content_hash(path)
        if h in hash_to_target:
            target = hash_to_target[h]
        else:
            ext = path.suffix.lower()
            target = f"{prefix}-{idx[0]:02d}{ext}"
            idx[0] += 1
            hash_to_target[h] = target
            upload_rows.append((target, str(path), human_size(path.stat().st_size), "配套资料"))
        bucket.append({
            "name": name or path.name,
            "file": target,
            "size": human_size(path.stat().st_size),
            "source": str(path),
        })

    course_idx = [1]
    op_idx = [1]
    att_idx = [1]

    for v in videos:
        rel = v.relative_to(src)
        is_op = "操作视频" in v.name
        title = v.stem
        # 带目录前缀，避免同名难以分辨；但不做任何主观分类/打标签
        if len(rel.parts) > 1:
            title = f"{rel.parts[0]} / {v.stem}"

        logical_target = f"op-{op_idx[0]:02d}.mp4" if is_op else f"course-{course_idx[0]:02d}.mp4"
        vh = content_hash(v)
        if vh in hash_to_target:
            file_name = hash_to_target[vh]
        else:
            file_name = logical_target
            hash_to_target[vh] = file_name
            upload_rows.append((file_name, str(v), human_size(v.stat().st_size), "操作课程" if is_op else "课程视频"))

        entry = {
            "id": ("op" if is_op else "c") + f"{op_idx[0] if is_op else course_idx[0]:02d}",
            "title": title,
            "file": file_name,
            "size": human_size(v.stat().st_size),
            "source": str(v),
            "attachments": [],
        }

        # 同目录配套资料
        for sibling in sorted(v.parent.iterdir()):
            if sibling.is_file() and sibling.suffix.lower() in DOC_EXT and sibling != v:
                add_attachment(sibling.name, sibling, entry["attachments"], "att", att_idx)

        # 顶层 mp4 额外匹配 腾讯会议记录 里的导读/原文/思维导图/PPT
        if len(rel.parts) == 1:
            key = safe_key(v.stem)
            matched: list[Path] = []
            for k, paths in doc_index.items():
                if k and (k in key or key in k):
                    matched.extend(paths)
            seen = set()
            for d in sorted(set(matched), key=lambda p: str(p)):
                if str(d) in seen:
                    continue
                seen.add(str(d))
                add_attachment(d.name, d, entry["attachments"], "att", att_idx)

        if is_op:
            manifest["assistantCourses"].append(entry)
            op_idx[0] += 1
        else:
            manifest["courses"].append(entry)
            course_idx[0] += 1

    out = ROOT / "client" / "public" / "courses" / "manifest.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 上传对照表
    lines = [
        "# 资源上传对照表",
        "",
        "> 由 `python scripts/build_manifest.py` 自动生成，请勿手工改文件名。",
        "> 大视频超过 GitHub 仓库单文件 100MB 上限，所以走 **Release 附件**（单个上限 2GB，免费）。",
        "> 重复副本按内容哈希去重，多个课程 / 资料共用同一个附件名，避免重复上传。",
        "",
        "## 操作步骤",
        "",
        "1. 在 GitHub 仓库点 **Releases → Draft a new release**，tag 填 `course-assets`，标题随意，先别发布。",
        "2. 把下表「原始文件」按「上传为」列的名字**重命名**后，全部拖进 Release 附件区。",
        "3. 点 **Publish release**。",
        "4. 打开 `client/public/courses/manifest.json`，把 `releaseBase` 里的 `OWNER/REPO` 换成你的用户名和仓库名，把 `configured` 改成 `true`，提交推送即可。",
        "",
        f"共 {len(upload_rows)} 个文件，合计约 "
        f"{sum(Path(r[1]).stat().st_size for r in upload_rows) / 1024 ** 3:.2f} GB。",
        "",
        "| 上传为 | 原始文件 | 大小 | 用途 |",
        "|---|---|---|---|",
    ]
    for target, origin, size, usage in upload_rows:
        lines.append(f"| `{target}` | `{origin}` | {size} | {usage} |")
    (ROOT / "docs" / "ASSET_UPLOAD_CHECKLIST.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"[OK] 课程视频 {len(manifest['courses'])} 个，操作课程 {len(manifest['assistantCourses'])} 个，"
          f"配套资料 {att_idx[0] - 1} 个，智能体 {len(manifest['assistants'])} 个")
    print(f"[OK] 已写出 {out}")
    print(f"[OK] 已写出 {ROOT / 'docs' / 'ASSET_UPLOAD_CHECKLIST.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

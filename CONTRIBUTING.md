# 新增作品

1. 在对应分类目录下新建 `<英文短名>.md`: `docs/plugins/`, `docs/worldbooks/` 或 `docs/characters/`.
2. 复制下方模板填写. 页头 (标题, 简介, 信息行, 获取按钮), 首页目录, 侧边栏和页尾的相关作品都从 frontmatter 自动生成, 正文里不用写 `#` 标题, 也不用改别处.
3. 本地预览用 `npm run docs:dev` (新增作品或改了标题后要重启, 侧边栏才会更新). 推送到 `main` 后自动部署.

字段写错 (缺必填字段, `requires` / `related` 指向不存在的作品, 文件不在分类目录下) 时构建会直接报错. 改了 `docs/.vitepress/works.mjs` 后跑 `npm test`.

新增分类时, 在 `docs/.vitepress/works.mjs` 的 `CATEGORIES` 里加一项并建同名目录.

## frontmatter 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 作品名, 用于页头, 列表, 侧边栏和浏览器标题 |
| `kind` | 是 | 类型, 如 `插件` `世界书` `MVU 卡` `纯文字卡`; 同一分类有多种类型时侧边栏按类型分组 |
| `description` | 是 | 一句话简介, 显示在页头和列表里, 也用于链接分享预览 |
| `version` | 否 | 如 `V1.0` |
| `tags` | 否 | 附加标签, 如 `[常识篡改]` |
| `nsfw` | 否 | `true` 时显示 NSFW 标记, 分享预览不展示简介 |
| `requires` | 否 | 前置依赖. 站内作品写路径 (如 `/plugins/gvu`), 显示为链接, 对方页尾也会列出本作; 其他写名称 (如 `酒馆助手`) |
| `related` | 否 | 相关作品的路径, 双方页尾都会列出 |
| `model` | 否 | 推荐模型 |
| `warning` | 否 | 内容警告 |
| `license` | 否 | 授权 |
| `commands` | 否 | 要在发布帖里发送的指令, 每项 `label` + `value`, 显示为复制按钮 |
| `links` | 否 | 外部链接, 每项 `label` + `href`; 第一个是主按钮, 其余显示为文字链接 |

页头信息行固定按 前置依赖, 推荐模型, 内容警告, 授权 的顺序显示, 没填的不显示.

## 正文小节

| 分类 | 小节 |
| --- | --- |
| 插件 | 简介, 功能, 安装, 使用 |
| 世界书 | 简介, 功能, 状态栏, 安装 |
| 角色卡 | 简介, 亮点 |

按需取舍, 名称保持一致. 末尾可加 `推荐搭配`, `致谢`. 功能之类没有先后顺序的条目用无序列表.

## 模板

```markdown
---
title: 作品标题
kind: 世界书
version: V1.0
description: 一句话说明这个作品做什么。
requires: [酒馆助手, /plugins/gvu]
license: 禁止外传 · 可二改自用 · 禁止商用
commands:
  - label: 获取密码
    value: /...
links:
  - label: Discord 发布帖
    href: https://discord.com/channels/...
---

## 简介

这个作品做什么, 适合什么场景.

## 安装

1. 第一步...
```

# 新增作品

1. 在对应分类目录下新建 `<英文短名>.md`: `docs/plugins/`, `docs/worldbooks/` 或 `docs/characters/`.
2. 复制下方模板填写. 首页精选, 分类页卡片和侧边栏都从 frontmatter 自动生成, 不用改别处.
3. 本地预览用 `npm run docs:dev` (新增作品或改了标题后要重启, 侧边栏才会更新). 推送到 `main` 后自动部署.

新增一种类型 (比如角色卡多了一类) 时, 在该分类的 `index.md` 里加一段 `## 类型名` 和 `<WorkCards category="characters" kind="类型名" />`.

## frontmatter 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 作品名, 用于侧边栏, 卡片和浏览器标题; 正文 `#` 标题与它保持一致 |
| `kind` | 是 | 类型, 如 `插件` `世界书` `MVU 卡` `纯文字卡`; 同一分类有多种类型时侧边栏按类型分组 |
| `description` | 是 | 一句话简介, 用于卡片和链接分享预览 |
| `version` | 否 | 如 `V1.0` |
| `tags` | 否 | 附加标签, 如 `[常识篡改]` |
| `nsfw` | 否 | `true` 时显示 NSFW 标记 |
| `featured` | 否 | 数字, 填了就出现在首页, 按数字从小到大排 |

## 模板

```markdown
---
title: 作品标题
kind: 世界书
version: V1.0
description: 一句话说明这个作品做什么。
---

# 作品标题

<WorkMeta
  :meta="[
    { label: '前置依赖', value: '酒馆助手 + GVU 插件', href: '/plugins/gvu' },
    { label: '授权声明', value: '禁止外传 · 可二改自用 · 禁止商用', full: true }
  ]"
  :copy-items="[
    { label: '获取密码', value: '/...' }
  ]"
  :actions="[
    { label: 'Discord 发布帖', href: 'https://...', primary: true }
  ]"
/>

## 简介

一句话说明这个作品做什么, 适合什么场景.

## 安装

1. 第一步...
```

`meta` 每行可加 `href` (显示为链接), `code` (等宽显示), `full` (占满整行). `WorkMeta` 顶部的类型和版本自动取自 frontmatter.

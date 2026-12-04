---
title: ST-YaKit-chat（纪实）
kind: 插件
version: V1.0.1
description: 清理聊天中的思维链、状态栏等内容后导出为 TXT、Markdown、EPUB 或酒馆聊天文件，也可以由 AI 润色成连贯的正文。
---

# ST-YaKit-chat（纪实）

<WorkMeta
  :meta="[
    { label: '运行环境', value: 'SillyTavern 扩展' }
  ]"
  :actions="[
    { label: '新手上手指南', href: 'https://git-yafaya.github.io/ST-YaKit-chat/', primary: true },
    { label: 'GitHub 仓库', href: 'https://github.com/git-yafaya/ST-YaKit-chat' },
    { label: 'Discord 发布帖', href: 'https://discord.com/channels/1134557553011998840/1547797939806797894' }
  ]"
/>

## 简介

纪实是 YaKit 系列中的 SillyTavern 聊天记录扩展。导出前可以先预览效果，去掉思维链、状态栏等不需要的内容，再把当前聊天导出为文件；也可以让 AI 按指定文风，把聊天润色成连贯的正文。

## 主要功能

- **导出预览**：修改规则或设置后，立即看到导出效果。
- **整理标签**：自动列出聊天中的标签（如 `<thinking>`），为每个标签选择保留或删除，不用手写正则。
- **AI 辅助写规则**：用一句话说明想删除或保留的内容，AI 生成规则，确认效果后再加入。
- **四种导出格式**：TXT、Markdown、EPUB 电子书，以及可以导回酒馆的聊天文件；可按楼层范围和消息类型筛选。
- **插画小说**：导出 EPUB 时，生图插件生成的图片保留在原来的位置。
- **润色**：按文风预设分批改写聊天，先看第 1 段效果再决定是否继续；结果保存在酒馆服务器上，刷新网页后不会丢失。润色功能仍在测试中。
- **预设与备份**：导出规则和文风可以存成预设，导出后分享给他人；全部设置可以一键备份和恢复。
- **电脑和手机通用**：手机上导航栏默认显示在底部。

导出不需要任何配置。使用 AI 辅助和润色时，需要可用的 API，并会消耗相应的额度。

## 安装

1. 打开酒馆的扩展面板，选择「安装扩展」。
2. 粘贴以下仓库地址：

   ```text
   https://github.com/git-yafaya/ST-YaKit-chat
   ```

3. 刷新酒馆，在扩展设置中确认「纪实」已启用。

## 使用

点击输入框左侧的魔法棒菜单，选择「纪实」打开面板。

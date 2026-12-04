---
title: GlobalVarUpdate（GVU）
kind: 插件
version: V0.3.0
tags: [开发版]
description: 让全局世界书拥有独立的楼层变量，与角色卡自带的 MVU 互不干扰。
---

# GlobalVarUpdate（GVU）

<WorkMeta
  :meta="[
    { label: '运行环境', value: 'SillyTavern + 酒馆助手' },
    { label: '许可证', value: 'MIT' }
  ]"
  :actions="[
    { label: 'GitHub 仓库', href: 'https://github.com/git-yafaya/GlobalVariableUpdate', primary: true },
    { label: 'Discord 发布帖', href: 'https://discord.com/channels/1134557553011998840/1577999830679167006' }
  ]"
/>

## 简介

全局世界书不属于任何角色卡，原本没有地方记录自己的状态。安装 GVU 后，每本 GVU 世界书都有一份独立的楼层变量，可以像角色卡的 MVU 一样记录和更新数据，并随楼层回退。

## 特点

- **与 MVU 互不干扰**：GVU 不读写角色卡的 MVU 数据，同一个聊天可以同时使用两者。
- **写法与 MVU 一致**：熟悉 MVU 的作者可以沿用相同的条目结构；切换、编辑或删除回复后，数据自动按正文重新计算。
- **各写各的数据**：每本世界书只能修改自己的数据，越界的修改会被撤销。
- **一个文件导入**：世界书和配套正则可以打包成一个 GVU 包，玩家在面板中一次导入。
- **维护工具**：提供重新处理变量、重演楼层等修复操作，与 MVU 的修复按钮一一对应。
- **状态栏占位**：每条 AI 回复末尾自动留出状态栏位置，作者可以用正则换成自己的状态栏。

## 安装

在酒馆助手中新建一个**全局脚本**，填入以下内容并启用：

```js
try {
  await import('https://testingcf.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js');
} catch {
  await import('https://cdn.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js');
}
```

第一个地址无法访问时，脚本自动改用第二个。脚本始终加载最新版本，新版本发布后可能延迟数天才生效。

## 使用

点击魔法棒菜单中的「GVU 面板」，即可查看和修改变量、导入 GVU 包或执行维护操作。

编写 GVU 世界书的协议、模板和示例，见 GitHub 仓库的[「编写世界书」](https://github.com/git-yafaya/GlobalVariableUpdate#编写世界书)一节。

## 致谢

更新块格式与部分维护操作的思路参考了 [MVU（MagVarUpdate）](https://github.com/MagicalAstrogy/MagVarUpdate)，已取得原作者授权。

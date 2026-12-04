# GlobalVarUpdate（GVU）

让全局世界书拥有自己的楼层变量，与角色卡自带的 MVU 互不干扰。

- **GitHub 仓库**：<https://github.com/git-yafaya/GlobalVariableUpdate>
- **Discord 发布帖**：<https://discord.com/channels/1134557553011998840/1577999830679167006>

## 安装方式

在酒馆助手新建一个**全局脚本**，填入以下内容并启用：

```js
try {
  await import('[https://testingcf.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js](https://testingcf.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js)');
} catch {
  await import('[https://cdn.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js](https://cdn.jsdelivr.net/gh/git-yafaya/GlobalVariableUpdate@latest/dist/gvu.js)');
}
```

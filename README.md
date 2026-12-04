# <img src="docs/public/favicon.png" width="32" height="32" alt=""> Yafaya Tavern

中文 | [English](README_en.md)

yafaya 的 SillyTavern 作品集，收录脚本、插件、世界书和角色卡的简介与特点。下载与更新请前往各作品的 Discord 发布帖。

网站：https://git-yafaya.github.io/tavern/

![首页截图](assets/home.png)

## 本地运行

需要 Node.js 24。

```bash
npm install
npm run docs:dev
```

然后在浏览器打开终端里显示的地址。

| 命令 | 作用 |
| --- | --- |
| `npm run docs:build` | 构建静态站点，输出到 `docs/.vitepress/dist` |
| `npm run docs:preview` | 预览构建结果 |
| `npm test` | 运行作品数据模块的单元测试 |

## 添加作品

在 `docs/plugins`、`docs/worldbooks` 或 `docs/characters` 下新建一个 `.md` 文件，在 frontmatter 里填写标题、类型和简介等信息。侧边栏、首页目录和相关作品会自动生成；缺少必填字段或引用了不存在的作品时，构建会报错并指出是哪个文件。

字段说明和模板见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。

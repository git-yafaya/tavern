<div align="center">

<img src="docs/public/favicon.png" width="52" alt="">

<h1>Yafaya Tavern</h1>

yafaya 的 SillyTavern 作品集，收录脚本、插件、世界书和角色卡的简介与特点。<br>
下载与更新请前往各作品的 Discord 发布帖。

**中文** · [English](README_en.md)

[访问网站](https://git-yafaya.github.io/tavern/) · [新增作品指南](CONTRIBUTING.md)

<br>

<a href="https://git-yafaya.github.io/tavern/">
  <img src="assets/home.png" alt="Yafaya Tavern 首页截图" width="100%">
</a>

</div>

## 作品使用约定

- 本站作品均免费发布，如果你是花钱买到的，说明遇到了倒卖。
- 禁止商业用途，禁止在社区以外传播，未经授权禁止二次修改后发布。
- 转载或修改时必须保留原作者署名和许可证原文。

## 本地运行

环境要求：**Node.js 24**

```bash
npm install
npm run docs:dev
```

启动后在浏览器中打开终端显示的地址即可预览。

| 命令 | 说明 |
| :--- | :--- |
| `npm run docs:dev` | 启动本地开发服务器 |
| `npm run docs:build` | 构建静态站点，输出到 `docs/.vitepress/dist` |
| `npm run docs:preview` | 预览构建后的静态站点 |
| `npm test` | 运行作品数据模块的单元测试 |

## 添加作品

按分类在对应目录下新建 `.md` 文件，并在 frontmatter 中填写标题、类型和简介等信息：

| 目录 | 收录内容 |
| :--- | :--- |
| `docs/plugins/` | 脚本与插件 |
| `docs/worldbooks/` | 世界书 |
| `docs/characters/` | 角色卡 |

侧边栏、首页目录与相关作品均由 frontmatter 自动生成；若缺少必填字段或引用了不存在的作品，构建时会报错并定位到具体文件。

> 完整的字段说明与写作模板请查看 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 部署

推送到 `main` 分支（或手动触发工作流）后，[GitHub Actions](.github/workflows/deploy.yml) 会自动构建并发布到 GitHub Pages。

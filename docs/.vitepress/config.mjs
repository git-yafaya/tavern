// 站点配置: 侧边栏由各作品页的 frontmatter 自动生成
import { readdirSync, readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { defineConfig } from 'vitepress';
import { DEFAULT_THEME, THEME_STORAGE_KEY } from './themes.mjs';
import { CATEGORIES } from './works.mjs';

const BASE = '/tavern/';
const DOCS_DIR = new URL('../', import.meta.url);

// 读出一个分类目录下所有作品页的 frontmatter, 按文件名排序
// shortcut: 侧边栏在启动时生成, 开发中改了作品标题或新增作品需重启 dev 才会更新侧边栏
function readWorks(dir) {
  return readdirSync(new URL(`${dir}/`, DOCS_DIR))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => ({
      ...matter(readFileSync(new URL(`${dir}/${file}`, DOCS_DIR), 'utf8')).data,
      link: `/${dir}/${file.replace(/\.md$/, '')}`,
    }));
}

// 分类下有多种类型时按类型分组, 只有一种时平铺
function sidebarItems(works) {
  const toItem = (work) => ({ text: work.title, link: work.link });
  const kinds = [...new Set(works.map((work) => work.kind))];
  if (kinds.length < 2) return works.map(toItem);
  return kinds.map((kind) => ({
    text: kind,
    items: works.filter((work) => work.kind === kind).map(toItem),
  }));
}

// 作品页的标题和信息框由组件渲染, 不在 markdown 里; 这里把它们拼回正文开头, 让站内搜索能搜到
function renderForSearch(src, env, md) {
  const { data, content } = matter(src);
  if (!data.kind) return md.render(src, env);
  const summary = [data.description, data.model, data.warning, data.license].filter(Boolean);
  return md.render([`# ${data.title}`, ...summary, content].join('\n\n'), env);
}

export default defineConfig({
  base: BASE,
  lang: 'zh-CN',
  title: 'Yafaya Tavern',
  description: 'SillyTavern 脚本、插件、世界书与角色卡作品集',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}favicon.png` }],
    // 页面渲染前先套上上次选的配色, 免得刷新时先闪一下默认配色
    [
      'script',
      {},
      `document.documentElement.dataset.theme = localStorage.getItem('${THEME_STORAGE_KEY}') || '${DEFAULT_THEME}';`,
    ],
  ],

  // 链接分享到 Discord 等平台时显示标题和简介; 成人向作品改用中性说明, 不在预览里直接展示内容
  transformHead: ({ pageData, title, description }) => [
    ['meta', { property: 'og:title', content: title }],
    [
      'meta',
      {
        property: 'og:description',
        content: pageData.frontmatter.nsfw ? `${pageData.frontmatter.kind}，含成人向内容。` : description,
      },
    ],
  ],

  markdown: {
    externalLinks: { target: '_self' },
  },

  themeConfig: {
    siteTitle: 'Yafaya Tavern',
    sidebar: CATEGORIES.map(({ dir, text }) => ({ text, items: sidebarItems(readWorks(dir)) })),
    search: {
      provider: 'local',
      options: {
        _render: renderForSearch,
        translations: {
          button: { buttonText: '搜索作品', buttonAriaLabel: '搜索作品' },
          modal: {
            displayDetails: '显示详细列表',
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上方向键',
              navigateDownKeyAriaLabel: '下方向键',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc 键',
            },
          },
        },
      },
    },
    aside: false,
    outline: false,
    docFooter: { prev: false, next: false },
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳到正文',
    notFound: {
      title: '页面不存在',
      quote: '链接可能已经失效，回首页找找看。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },
    sidebarMenuLabel: '目录菜单',
    darkModeSwitchLabel: '主题切换',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    socialLinks: [{ icon: 'github', link: 'https://github.com/git-yafaya/tavern' }],
  },
});

// 站点配置: 导航和侧边栏由各作品页的 frontmatter 自动生成
import { readdirSync, readFileSync } from 'node:fs';
import matter from 'gray-matter';
import { defineConfig } from 'vitepress';

const BASE = '/tavern/';
const DOCS_DIR = new URL('../', import.meta.url);

// 顺序即导航栏与侧边栏的顺序
const CATEGORIES = [
  { dir: 'plugins', text: '插件' },
  { dir: 'worldbooks', text: '世界书' },
  { dir: 'characters', text: '角色卡' },
];

// 读出一个分类目录下所有作品页的 frontmatter, 按文件名排序
// shortcut: 侧边栏在启动时生成, 开发中改了作品标题或新增作品需重启 dev 才会更新侧边栏
function readWorks(dir) {
  return readdirSync(new URL(`${dir}/`, DOCS_DIR))
    .filter((file) => file.endsWith('.md') && file !== 'index.md')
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

export default defineConfig({
  base: BASE,
  lang: 'zh-CN',
  title: 'Yafaya Tavern',
  description: 'SillyTavern 插件、世界书与角色卡作品集',
  lastUpdated: true,

  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}favicon.svg` }]],

  // 链接分享到 Discord 等平台时显示标题和简介
  transformHead: ({ title, description }) => [
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
  ],

  markdown: {
    externalLinks: { target: '_self' },
  },

  themeConfig: {
    siteTitle: 'Yafaya Tavern',
    nav: CATEGORIES.map(({ dir, text }) => ({ text, link: `/${dir}/` })),
    sidebar: CATEGORIES.map(({ dir, text }) => ({
      text,
      link: `/${dir}/`,
      items: sidebarItems(readWorks(dir)),
    })),
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索作品', buttonAriaLabel: '搜索作品' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '目录菜单',
    darkModeSwitchLabel: '主题切换',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    socialLinks: [{ icon: 'github', link: 'https://github.com/git-yafaya/tavern' }],
    footer: {
      message: '禁止外传 · 可二改自用 · 禁止商用',
      copyright: 'Yafaya Tavern Works',
    },
  },
});

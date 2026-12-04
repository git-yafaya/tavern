import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/tavern/',
  lang: 'zh-CN',
  title: 'Yafaya Tavern',
  description: 'SillyTavern 插件、GVU 世界书与角色卡作品展示站',
  lastUpdated: true,

  markdown: {
    externalLinks: { target: '_self' },
  },

  themeConfig: {
    siteTitle: 'Yafaya Tavern',
    nav: [
      { text: '首页', link: '/' },
      { text: '插件', link: '/plugins/' },
      { text: '世界书', link: '/worldbooks/' },
      { text: '角色卡', link: '/characters/' },
    ],
    sidebar: [
      {
        text: '插件',
        collapsed: false,
        items: [
          { text: '插件总览', link: '/plugins/' },
          { text: 'GlobalVarUpdate（GVU）', link: '/plugins/gvu' },
          { text: 'ST-YaKit-chat（记实）', link: '/plugins/st-yakit-chat' },
        ],
      },
      {
        text: '世界书',
        collapsed: false,
        items: [
          { text: '世界书总览', link: '/worldbooks/' },
          { text: '属性标签系统（GVU）', link: '/worldbooks/att-label-system' },
          { text: '子宫向 NSFW 特化（GVU/非 GVU 版）', link: '/worldbooks/nsfw-v2' },
        ],
      },
      {
        text: '角色卡',
        collapsed: false,
        items: [
          { text: '角色卡总览', link: '/characters/' },
          {
            text: 'MVU 卡',
            collapsed: false,
            items: [
              { text: '属性标签系统（黄文改）', link: '/characters/att-label-card' },
            ],
          },
          {
            text: '纯文字卡',
            collapsed: false,
            items: [
              { text: '他还只是个孩子（黄文改）', link: '/characters/just-a-child' },
            ],
          },
        ],
      },
      {
        text: '维护指南',
        collapsed: true,
        items: [{ text: '新增作品模板', link: '/template' }],
      },
    ],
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

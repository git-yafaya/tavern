// 主题入口: 在默认主题的作品页上下插入页头和相关作品, 在顶栏插入配色切换, 注册首页的作者名片和作品目录组件
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme-without-fonts';
import HomeAuthor from './components/HomeAuthor.vue';
import ThemePicker from './components/ThemePicker.vue';
import WorkHeader from './components/WorkHeader.vue';
import WorkIndex from './components/WorkIndex.vue';
import WorkRelations from './components/WorkRelations.vue';
// 字体按字切片, 访客只下载页面上用到的字: 霞鹜文楷 (正文) 与志莽行书 (标题); 不用默认主题自带的 Inter
import '@callmebill/lxgw-wenkai-web/lxgwwenkai-regular/result.css';
import '@fontsource/zhi-mang-xing';
import './themes.css';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(ThemePicker),
      'doc-before': () => h(WorkHeader),
      'doc-after': () => h(WorkRelations),
    }),
  enhanceApp({ app }) {
    app.component('HomeAuthor', HomeAuthor);
    app.component('WorkIndex', WorkIndex);
  },
};

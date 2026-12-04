// 主题入口: 在默认主题的作品页上下插入页头和相关作品, 注册首页目录组件
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import WorkHeader from './components/WorkHeader.vue';
import WorkIndex from './components/WorkIndex.vue';
import WorkRelations from './components/WorkRelations.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(WorkHeader),
      'doc-after': () => h(WorkRelations),
    }),
  enhanceApp({ app }) {
    app.component('WorkIndex', WorkIndex);
  },
};

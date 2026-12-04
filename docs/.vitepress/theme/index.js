// 主题入口: 在默认主题的作品页上下插入页头和相关作品, 在顶栏插入配色切换, 接上换色和换页动效, 注册首页组件 (作者名片, 印章, 作品目录)
import { defineComponent, h, nextTick, provide, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import HomeAuthor from './components/HomeAuthor.vue';
import HomeSeal from './components/HomeSeal.vue';
import ThemePicker from './components/ThemePicker.vue';
import WorkHeader from './components/WorkHeader.vue';
import WorkIndex from './components/WorkIndex.vue';
import WorkRelations from './components/WorkRelations.vue';
import { fadeInContent, switchColors } from './motion.js';
// 字体按字切片, 访客只下载页面上用到的字: 霞鹜文楷 (正文) 与志莽行书 (标题); 不用默认主题自带的 Inter
import '@callmebill/lxgw-wenkai-web/lxgwwenkai-regular/result.css';
import '@fontsource/zhi-mang-xing';
import './themes.css';
import './style.css';

const Layout = defineComponent({
  setup() {
    const { isDark } = useData();
    const route = useRoute();

    // 默认主题的深浅开关会调用这里注入的函数, 让它也走换色扩散
    provide('toggle-appearance', (event) =>
      switchColors(event.currentTarget, async () => {
        isDark.value = !isDark.value;
        await nextTick();
      }),
    );

    // watch 不会在首次打开时触发, 正好只在用户换页时淡入
    watch(() => route.path, fadeInContent, { flush: 'post' });

    return () =>
      h(DefaultTheme.Layout, null, {
        'nav-bar-content-after': () => h(ThemePicker),
        'doc-before': () => h(WorkHeader),
        'doc-after': () => h(WorkRelations),
      });
  },
});

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeAuthor', HomeAuthor);
    app.component('HomeSeal', HomeSeal);
    app.component('WorkIndex', WorkIndex);
  },
};

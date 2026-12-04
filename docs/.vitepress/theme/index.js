import DefaultTheme from 'vitepress/theme';
import WorkCards from './components/WorkCards.vue';
import WorkMeta from './components/WorkMeta.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('WorkCards', WorkCards);
    app.component('WorkMeta', WorkMeta);
  },
};

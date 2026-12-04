// 作品数据: 汇总各分类目录下作品页的 frontmatter, 供卡片列表按分类, 类型或精选筛选
import { createContentLoader } from 'vitepress';

export default createContentLoader('*/*.md', {
  transform: (pages) =>
    pages
      .filter(({ url }) => !url.endsWith('/'))
      .sort((a, b) => a.url.localeCompare(b.url))
      .map(({ url, frontmatter }) => ({ ...frontmatter, url, category: url.split('/')[1] })),
});

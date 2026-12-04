// 作品数据: 汇总各分类目录下作品页的 frontmatter, 供首页列表, 页头和相关作品使用
import { createContentLoader } from 'vitepress';
import { buildWorks } from '../works.mjs';

export default createContentLoader('*/*.md', { transform: buildWorks });

// 作品数据模型: 分类定义, 字段校验, 以及由 requires/related 推出的双向关系

// 顺序即侧边栏与首页分组的顺序; dir 是 docs 下的目录名, 也是网址的一部分, 改名会让已分享的链接失效
export const CATEGORIES = [
  { dir: 'plugins', text: '脚本与插件' },
  { dir: 'worldbooks', text: '世界书' },
  { dir: 'characters', text: '角色卡' },
];

const REQUIRED_FIELDS = ['title', 'kind', 'description'];

// 以 / 开头的是站内作品 (如 /plugins/gvu), 其余是外部依赖的名称 (如 酒馆助手)
export const isWorkRef = (entry) => entry.startsWith('/');

const listOf = (work, field) => work[field] || [];
const categoryIndex = (work) => CATEGORIES.findIndex(({ dir }) => dir === work.category);

// 字段或引用写错时直接抛错, 让构建失败而不是悄悄渲染错
function validate(works) {
  const ids = new Set(works.map((work) => work.id));
  for (const work of works) {
    if (categoryIndex(work) < 0) throw new Error(`${work.id} 不在任何分类目录下`);
    const missing = REQUIRED_FIELDS.filter((field) => !work[field]);
    if (missing.length) throw new Error(`${work.id} 缺少字段: ${missing.join(', ')}`);
    const refs = [...listOf(work, 'requires').filter(isWorkRef), ...listOf(work, 'related')];
    const unknown = refs.filter((ref) => !ids.has(ref));
    if (unknown.length) throw new Error(`${work.id} 引用了不存在的作品: ${unknown.join(', ')}`);
  }
}

// other 依赖 work, 或两者任一方把对方标为相关; work 自己的前置依赖已在页头显示, 不算
function isRelated(work, other) {
  if (other.id === work.id) return false;
  return (
    listOf(other, 'requires').includes(work.id) ||
    listOf(work, 'related').includes(other.id) ||
    listOf(other, 'related').includes(work.id)
  );
}

// 把 createContentLoader 读出的页面整理成作品列表: 按分类顺序排序, 校验, 并算出每个作品的相关作品
export function buildWorks(pages) {
  const works = pages.map(({ url, frontmatter }) => {
    const id = url.replace(/\.html$/, '');
    return { ...frontmatter, id, url, category: id.split('/')[1] };
  });
  validate(works);
  works.sort((a, b) => categoryIndex(a) - categoryIndex(b) || a.id.localeCompare(b.id));
  return works.map((work) => ({
    ...work,
    seeAlso: works.filter((other) => isRelated(work, other)).map((other) => other.id),
  }));
}

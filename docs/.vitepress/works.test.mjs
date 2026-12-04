// works.mjs 自检: 排序, 字段校验和双向关系推导
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildWorks } from './works.mjs';

const page = (url, frontmatter = {}) => ({
  url,
  frontmatter: { title: url, kind: '类型', description: '简介', ...frontmatter },
});

test('按分类顺序排列, 依赖和相关关系在双方页面都出现', () => {
  const works = buildWorks([
    page('/characters/card.html', { related: ['/worldbooks/book'] }),
    page('/worldbooks/book.html', { requires: ['酒馆助手', '/plugins/gvu'] }),
    page('/plugins/gvu.html'),
  ]);
  assert.deepEqual(
    works.map((work) => work.id),
    ['/plugins/gvu', '/worldbooks/book', '/characters/card'],
  );
  assert.deepEqual(Object.fromEntries(works.map((work) => [work.id, work.seeAlso])), {
    '/plugins/gvu': ['/worldbooks/book'],
    '/worldbooks/book': ['/characters/card'],
    '/characters/card': ['/worldbooks/book'],
  });
});

test('缺字段, 引用不存在的作品或不在分类目录下时报错', () => {
  assert.throws(() => buildWorks([page('/plugins/a.html', { description: '' })]), /缺少字段/);
  assert.throws(() => buildWorks([page('/plugins/a.html', { requires: ['/plugins/none'] })]), /不存在/);
  assert.throws(() => buildWorks([page('/misc/a.html')]), /分类/);
});

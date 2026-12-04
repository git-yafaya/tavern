// 配色主题检查: 清单里每套非默认主题在 themes.css 里都有浅色和深色两组变量, 且两组设的变量相同
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { DEFAULT_THEME, THEMES } from './themes.mjs';

const css = readFileSync(new URL('./theme/themes.css', import.meta.url), 'utf8');

// 取出某个选择器的规则块里设置的 CSS 变量名
function variablesOf(selector) {
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, `themes.css 缺少 ${selector}`);
  const block = css.slice(start, css.indexOf('}', start));
  return [...block.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name).sort();
}

test('每套主题都有浅色和深色两组, 且设置的变量相同', () => {
  for (const { id } of THEMES.filter(({ id }) => id !== DEFAULT_THEME)) {
    const light = variablesOf(`html[data-theme='${id}']`);
    assert.ok(light.length, `${id} 的浅色组没有设置变量`);
    assert.deepEqual(variablesOf(`html.dark[data-theme='${id}']`), light, id);
  }
});

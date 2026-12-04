<script setup>
// 作品页页头: 标题, 导语, 标签, 信息行和获取方式, 全部取自本页 frontmatter
import { computed, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { data as works } from '../works.data.mjs';
import { isWorkRef } from '../../works.mjs';
import WorkLabels from './WorkLabels.vue';

const COPY_FEEDBACK_MS = 1800;

const { frontmatter } = useData();

// 前置依赖里的站内作品显示为链接, 外部依赖只显示名称
function toRequirement(entry) {
  if (!isWorkRef(entry)) return { text: entry };
  const work = works.find(({ id }) => id === entry);
  return { text: work.title, href: work.url };
}

// 行的顺序固定, 没填的行不显示
const rows = computed(() =>
  [
    { label: '前置依赖', requirements: (frontmatter.value.requires || []).map(toRequirement) },
    { label: '推荐模型', text: frontmatter.value.model },
    { label: '内容警告', text: frontmatter.value.warning },
    { label: '授权', text: frontmatter.value.license },
  ].filter((row) => row.text || row.requirements?.length),
);
const commands = computed(() => frontmatter.value.commands || []);
const links = computed(() => frontmatter.value.links || []);

const copyState = ref({ key: '', ok: true });
let resetTimer;

async function copyText(key, value) {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(value);
    copyState.value = { key, ok: true };
  } catch {
    // 剪贴板不可用或被拒绝时提示失败, 指令文字仍显示在按钮上, 可手动选中复制
    copyState.value = { key, ok: false };
  }
  resetTimer = setTimeout(() => {
    copyState.value = { key: '', ok: true };
  }, COPY_FEEDBACK_MS);
}

function copyStateText(key) {
  if (copyState.value.key !== key) return '复制';
  return copyState.value.ok ? '已复制' : '复制失败';
}
</script>

<template>
  <header v-if="frontmatter.kind" class="yt-header">
    <h1 class="yt-header-title">{{ frontmatter.title }}</h1>
    <p class="yt-header-lede">{{ frontmatter.description }}</p>
    <WorkLabels :work="frontmatter" />

    <div v-if="rows.length || commands.length || links.length" class="yt-header-box">
      <dl v-if="rows.length" class="yt-rows">
        <div v-for="row in rows" :key="row.label" class="yt-row">
          <dt class="yt-row-label">{{ row.label }}</dt>
          <dd class="yt-row-value">
            <template v-if="row.requirements">
              <template v-for="(item, index) in row.requirements" :key="item.text">
                <template v-if="index">、</template>
                <a v-if="item.href" :href="withBase(item.href)">{{ item.text }}</a>
                <template v-else>{{ item.text }}</template>
              </template>
            </template>
            <template v-else>{{ row.text }}</template>
          </dd>
        </div>
      </dl>

      <div v-if="commands.length" class="yt-commands">
        <span class="yt-commands-label">在发布帖中发送</span>
        <button
          v-for="command in commands"
          :key="command.label"
          type="button"
          class="yt-copy-btn"
          :class="{
            'is-copied': copyState.key === command.label && copyState.ok,
            'is-failed': copyState.key === command.label && !copyState.ok,
          }"
          @click="copyText(command.label, command.value)"
        >
          <span>{{ command.label }}</span>
          <code class="yt-copy-btn-code">{{ command.value }}</code>
          <span class="yt-copy-btn-state" aria-live="polite">{{ copyStateText(command.label) }}</span>
        </button>
      </div>

      <!-- 第一个链接是主操作, 其余是次要的文字链接 -->
      <div v-if="links.length" class="yt-links">
        <a :href="withBase(links[0].href)" class="yt-primary-btn">{{ links[0].label }}</a>
        <a v-for="link in links.slice(1)" :key="link.label" :href="withBase(link.href)" class="yt-text-link">
          {{ link.label }}
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.yt-header {
  display: grid;
  gap: 8px;
}

.yt-header-title {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  line-height: 36px;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.yt-header-lede {
  margin: 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.yt-header-box {
  display: grid;
  gap: 16px;
  margin-top: 16px;
  padding: 16px 20px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.yt-rows {
  display: grid;
  gap: 6px;
  margin: 0;
}

.yt-row {
  display: flex;
  gap: 16px;
  font-size: 14px;
  line-height: 1.6;
}

.yt-row-label {
  flex: none;
  width: 4em;
  color: var(--vp-c-text-2);
}

.yt-row-value {
  margin: 0;
  color: var(--vp-c-text-1);
  word-break: break-word;
}

.yt-row-value a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.yt-commands,
.yt-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
}

.yt-commands {
  gap: 8px;
}

.yt-commands-label {
  margin-right: 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.yt-copy-btn,
.yt-primary-btn {
  display: inline-flex;
  align-items: center;
  height: 32px;
  border-radius: 8px;
  font-size: 13px;
}

.yt-copy-btn {
  gap: 8px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.yt-copy-btn:hover {
  border-color: var(--vp-c-text-3);
}

.yt-copy-btn-code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-1);
}

/* 固定宽度, 文字切换时按钮不跳动 */
.yt-copy-btn-state {
  min-width: 4em;
  color: var(--vp-c-text-3);
}

.yt-copy-btn.is-copied {
  border-color: var(--vp-c-success-1);
}

.yt-copy-btn.is-copied .yt-copy-btn-state {
  color: var(--vp-c-success-1);
}

.yt-copy-btn.is-failed {
  border-color: var(--vp-c-danger-1);
}

.yt-copy-btn.is-failed .yt-copy-btn-state {
  color: var(--vp-c-danger-1);
}

/* 文字用背景色: 浅色主题是白字, 深色主题是深字, 两边都和品牌色有足够对比度 */
.yt-primary-btn {
  padding: 0 14px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.yt-primary-btn:hover {
  background: var(--vp-c-brand-2);
}

.yt-text-link {
  font-size: 14px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.yt-text-link:hover {
  color: var(--vp-c-text-1);
}
</style>

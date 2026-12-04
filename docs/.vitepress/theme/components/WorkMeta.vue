<script setup>
// 作品页信息框: 标签行取自本页 frontmatter, 另含信息表, 一键复制指令和外部链接按钮
import { ref } from 'vue';
import { useData, withBase } from 'vitepress';
import WorkLabels from './WorkLabels.vue';

defineProps({
  meta: { type: Array, default: () => [] },
  copyItems: { type: Array, default: () => [] },
  actions: { type: Array, default: () => [] },
});

const COPY_FEEDBACK_MS = 1800;

const { frontmatter } = useData();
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
  <section class="yt-meta">
    <WorkLabels v-if="frontmatter.kind" :work="frontmatter" />

    <dl v-if="meta.length" class="yt-meta-grid">
      <div v-for="row in meta" :key="row.label" class="yt-meta-row" :class="{ 'yt-meta-row--full': row.full }">
        <dt class="yt-meta-label">{{ row.label }}</dt>
        <dd class="yt-meta-value">
          <a v-if="row.href" :href="withBase(row.href)">{{ row.value }}</a>
          <code v-else-if="row.code">{{ row.value }}</code>
          <template v-else>{{ row.value }}</template>
        </dd>
      </div>
    </dl>

    <div v-if="copyItems.length" class="yt-copy-list">
      <button
        v-for="item in copyItems"
        :key="item.label"
        type="button"
        class="yt-copy-btn"
        :class="{
          'is-copied': copyState.key === item.label && copyState.ok,
          'is-failed': copyState.key === item.label && !copyState.ok,
        }"
        @click="copyText(item.label, item.value)"
      >
        <span class="yt-copy-btn-label">{{ item.label }}</span>
        <code class="yt-copy-btn-code">{{ item.value }}</code>
        <span class="yt-copy-btn-state" aria-live="polite">{{ copyStateText(item.label) }}</span>
      </button>
    </div>

    <div v-if="actions.length" class="yt-meta-actions">
      <a
        v-for="act in actions"
        :key="act.label"
        :href="withBase(act.href)"
        class="yt-action-btn"
        :class="{ 'yt-action-btn--primary': act.primary }"
      >
        {{ act.label }}
      </a>
    </div>
  </section>
</template>

<style scoped>
.yt-meta {
  display: grid;
  gap: 16px;
  margin: 16px 0 24px;
  padding: 16px 20px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.yt-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 20px;
  margin: 0;
}

.yt-meta-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  font-size: 14px;
  line-height: 1.6;
}

.yt-meta-row--full {
  grid-column: 1 / -1;
}

.yt-meta-label {
  flex-shrink: 0;
  min-width: 64px;
  color: var(--vp-c-text-2);
}

.yt-meta-value {
  margin: 0;
  color: var(--vp-c-text-1);
  word-break: break-word;
}

.yt-copy-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.yt-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.yt-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.yt-copy-btn-code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-1);
}

/* 固定宽度, 文字切换时按钮不跳动 */
.yt-copy-btn-state {
  min-width: 4em;
  font-weight: 600;
  color: var(--vp-c-brand-1);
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

.yt-meta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.yt-action-btn {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.yt-action-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.yt-action-btn--primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
}

.yt-action-btn--primary:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-2);
  color: var(--vp-c-white);
}

@media (max-width: 640px) {
  .yt-meta-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup>
import { ref } from 'vue';
import { withBase } from 'vitepress';

defineProps({
  badges: {
    type: Array,
    default: () => [],
  },
  meta: {
    type: Array,
    default: () => [],
  },
  copyItems: {
    type: Array,
    default: () => [],
  },
  actions: {
    type: Array,
    default: () => [],
  },
});

const copiedKey = ref('');

function resolveHref(link) {
  if (!link) return '#';
  if (/^https?:\/\//.test(link)) return link;
  return withBase(link);
}

async function copyText(key, value) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(value);
      copiedKey.value = key;
      setTimeout(() => {
        if (copiedKey.value === key) copiedKey.value = '';
      }, 1800);
    }
  } catch {
    copiedKey.value = '';
  }
}
</script>

<template>
  <section class="yt-meta-card">
    <div v-if="badges.length" class="yt-meta-badges">
      <span
        v-for="badge in badges"
        :key="badge.text || badge"
        class="yt-meta-badge"
        :class="`yt-meta-badge--${badge.type || 'default'}`"
      >
        {{ badge.text || badge }}
      </span>
    </div>

    <dl v-if="meta.length" class="yt-meta-grid">
      <div v-for="row in meta" :key="row.label" class="yt-meta-row" :class="{ 'yt-meta-row--full': row.full }">
        <dt class="yt-meta-label">{{ row.label }}</dt>
        <dd class="yt-meta-value">
          <template v-if="row.href">
            <a :href="resolveHref(row.href)" class="yt-meta-link">{{ row.value }}</a>
          </template>
          <template v-else-if="row.code">
            <code>{{ row.value }}</code>
          </template>
          <template v-else>
            {{ row.value }}
          </template>
        </dd>
      </div>
    </dl>

    <div v-if="copyItems.length" class="yt-copy-bar">
      <span class="yt-copy-title">快捷复制</span>
      <div class="yt-copy-list">
        <button
          v-for="item in copyItems"
          :key="item.label"
          type="button"
          class="yt-copy-btn"
          :class="{ 'is-copied': copiedKey === item.label }"
          @click="copyText(item.label, item.value)"
        >
          <span class="yt-copy-btn-label">{{ item.label }}</span>
          <code class="yt-copy-btn-code">{{ item.value }}</code>
          <span class="yt-copy-btn-state">{{ copiedKey === item.label ? '已复制 ✓' : '复制' }}</span>
        </button>
      </div>
    </div>

    <div v-if="actions.length" class="yt-meta-actions">
      <a
        v-for="act in actions"
        :key="act.label"
        :href="resolveHref(act.href)"
        class="yt-action-btn"
        :class="{ 'yt-action-btn--primary': act.primary }"
      >
        {{ act.label }}
      </a>
    </div>
  </section>
</template>

<style scoped>
.yt-meta-card {
  margin: 18px 0 26px;
  padding: 20px 22px;
  border-radius: 16px;
  border: 1px solid var(--yt-border);
  background: var(--yt-surface-soft);
  box-shadow: var(--yt-shadow-sm);
}

.yt-meta-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.yt-meta-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.yt-meta-badge--brand {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.yt-meta-badge--accent {
  background: rgba(124, 58, 237, 0.12);
  color: var(--yt-accent-2);
}

.yt-meta-badge--warn {
  background: rgba(234, 88, 12, 0.12);
  color: #ea580c;
}

.dark .yt-meta-badge--warn {
  color: #fb923c;
}

.yt-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 20px;
  margin: 0;
}

.yt-meta-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
}

.yt-meta-row--full {
  grid-column: 1 / -1;
}

.yt-meta-label {
  flex-shrink: 0;
  min-width: 72px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.yt-meta-value {
  margin: 0;
  color: var(--vp-c-text-1);
  word-break: break-word;
}

.yt-meta-link {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: none;
}

.yt-meta-link:hover {
  text-decoration: underline;
}

.yt-copy-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--yt-border);
}

.yt-copy-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.yt-copy-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.yt-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 10px;
  border: 1px solid var(--yt-border);
  background: var(--yt-surface);
  color: var(--vp-c-text-1);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.yt-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.yt-copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.dark .yt-copy-btn.is-copied {
  border-color: #4ade80;
  color: #4ade80;
}

.yt-copy-btn-label {
  color: var(--vp-c-text-2);
}

.yt-copy-btn-code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--vp-c-default-soft);
}

.yt-copy-btn-state {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.yt-copy-btn.is-copied .yt-copy-btn-state {
  color: inherit;
}

.yt-meta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--yt-border);
}

.yt-action-btn {
  display: inline-flex;
  align-items: center;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--yt-border);
  background: var(--yt-surface);
  color: var(--vp-c-text-1) !important;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none !important;
  transition: transform 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.yt-action-btn:hover {
  transform: translateY(-1px);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.yt-action-btn--primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff !important;
}

.yt-action-btn--primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #ffffff !important;
}

@media (max-width: 640px) {
  .yt-meta-grid {
    grid-template-columns: 1fr;
  }

  .yt-meta-card {
    padding: 16px;
  }
}
</style>

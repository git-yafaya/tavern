<script setup>
import { withBase } from 'vitepress';

defineProps({
  items: {
    type: Array,
    required: true,
  },
  columns: {
    type: Number,
    default: 2,
  },
});

function resolveHref(link) {
  if (!link) return '#';
  if (/^https?:\/\//.test(link)) return link;
  return withBase(link);
}
</script>

<template>
  <div class="yt-card-grid" :class="{ 'yt-card-grid--3': columns === 3 }">
    <article v-for="item in items" :key="item.title + item.link" class="yt-card">
      <div class="yt-card-top">
        <a :href="resolveHref(item.link)" class="yt-card-title">
          {{ item.title }}
        </a>
        <div v-if="item.badges && item.badges.length" class="yt-card-badges">
          <span
            v-for="badge in item.badges"
            :key="badge.text || badge"
            class="yt-badge"
            :class="`yt-badge--${badge.type || 'default'}`"
          >
            {{ badge.text || badge }}
          </span>
        </div>
      </div>

      <p class="yt-card-desc">{{ item.desc }}</p>

      <div class="yt-card-footer">
        <a :href="resolveHref(item.link)" class="yt-card-primary">
          查看详情 <span aria-hidden="true">→</span>
        </a>
        <div v-if="item.links && item.links.length" class="yt-card-extras">
          <a
            v-for="extra in item.links"
            :key="extra.label"
            :href="resolveHref(extra.href)"
            class="yt-card-extra-link"
          >
            {{ extra.label }}
          </a>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.yt-card-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 18px 0 28px;
}

.yt-card-grid--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.yt-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 22px;
  border-radius: 16px;
  border: 1px solid var(--yt-border);
  background: var(--yt-surface-soft);
  box-shadow: var(--yt-shadow-sm);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.yt-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--yt-shadow-md);
}

.yt-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 10px;
}

.yt-card-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  text-decoration: none !important;
  line-height: 1.35;
}

.yt-card-title:hover {
  color: var(--vp-c-brand-1);
}

.yt-card-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.yt-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.yt-badge--brand {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.yt-badge--accent {
  background: rgba(124, 58, 237, 0.12);
  color: var(--yt-accent-2);
}

.yt-badge--warn {
  background: rgba(234, 88, 12, 0.12);
  color: #ea580c;
}

.dark .yt-badge--warn {
  color: #fb923c;
}

.yt-card-desc {
  margin: 0 0 18px !important;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  flex: 1;
}

.yt-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--yt-border);
}

.yt-card-primary {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1) !important;
  text-decoration: none !important;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.yt-card-primary:hover {
  opacity: 0.85;
}

.yt-card-extras {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.yt-card-extra-link {
  font-size: 12.5px;
  color: var(--vp-c-text-2) !important;
  text-decoration: none !important;
}

.yt-card-extra-link:hover {
  color: var(--vp-c-brand-1) !important;
}

@media (max-width: 960px) {
  .yt-card-grid--3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .yt-card-grid,
  .yt-card-grid--3 {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup>
// 作品卡片列表: 按分类 (可再按类型) 或首页精选筛选作品数据, 整张卡片可点击
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { data as works } from '../works.data.mjs';
import WorkLabels from './WorkLabels.vue';

const props = defineProps({
  category: String,
  kind: String,
  featured: Boolean,
});

const items = computed(() => {
  if (props.featured) {
    return works.filter((work) => work.featured).sort((a, b) => a.featured - b.featured);
  }
  return works.filter(
    (work) => work.category === props.category && (!props.kind || work.kind === props.kind),
  );
});
</script>

<template>
  <div class="yt-card-grid">
    <article v-for="work in items" :key="work.url" class="yt-card">
      <h3 class="yt-card-title">
        <a :href="withBase(work.url)" class="yt-card-link">{{ work.title }}</a>
      </h3>
      <WorkLabels :work="work" />
      <p class="yt-card-desc">{{ work.description }}</p>
    </article>
  </div>
</template>

<style scoped>
.yt-card-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 16px 0 24px;
}

.yt-card {
  position: relative;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  transition: background-color 0.2s ease;
}

.yt-card:hover {
  background-color: var(--vp-c-bg-soft);
}

.yt-card:has(.yt-card-link:focus-visible) {
  outline: 2px solid var(--vp-c-text-2);
  outline-offset: 2px;
}

/* 覆盖文档区 h3 的定位与间距, 让链接的 ::after 铺满整张卡片 */
.yt-card-title {
  position: static;
  margin: 0 0 4px;
  padding: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0;
}

.yt-card-link {
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: none;
}

.yt-card-link:focus-visible {
  outline: none;
}

.yt-card-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.yt-card:hover .yt-card-link {
  color: var(--vp-c-brand-1);
}

.yt-card-desc {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .yt-card-grid {
    grid-template-columns: 1fr;
  }
}
</style>

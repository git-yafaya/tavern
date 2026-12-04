<script setup>
// 作品列表: 单列, 每行一个作品, 整行可点击
import { withBase } from 'vitepress';
import WorkLabels from './WorkLabels.vue';

defineProps({
  works: { type: Array, required: true },
});
</script>

<template>
  <ul class="yt-list">
    <li v-for="work in works" :key="work.id" class="yt-item">
      <a :href="withBase(work.url)" class="yt-item-link">
        <span class="yt-item-head">
          <span class="yt-item-title">{{ work.title }}</span>
          <WorkLabels :work="work" />
        </span>
        <span class="yt-item-desc">{{ work.description }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.yt-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.yt-item {
  margin: 0;
}

.yt-item + .yt-item {
  border-top: 1px solid var(--vp-c-divider);
}

.yt-item-link {
  display: grid;
  gap: 4px;
  margin: 0 -12px;
  padding: 12px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.yt-item-link:hover {
  background-color: var(--vp-c-bg-soft);
}

.yt-item-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
}

.yt-item-title {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.yt-item-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
</style>

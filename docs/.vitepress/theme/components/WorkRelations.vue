<script setup>
// 作品页底部的相关作品: 依赖本作的作品, 以及与本作互相关联的作品
import { computed } from 'vue';
import { useData } from 'vitepress';
import { data as works } from '../works.data.mjs';
import WorkList from './WorkList.vue';

const { page } = useData();

const related = computed(() => {
  const id = `/${page.value.relativePath.replace(/\.md$/, '')}`;
  const work = works.find((item) => item.id === id);
  return (work?.seeAlso || []).map((ref) => works.find((item) => item.id === ref));
});
</script>

<template>
  <section v-if="related.length" class="yt-related">
    <h2 class="yt-related-title">相关作品</h2>
    <WorkList :works="related" />
  </section>
</template>

<style scoped>
.yt-related {
  margin-top: 48px;
  padding-bottom: 32px;
}

.yt-related-title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 600;
  line-height: 28px;
  color: var(--vp-c-text-1);
}
</style>

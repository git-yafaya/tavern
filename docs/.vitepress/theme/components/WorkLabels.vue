<script setup>
// 作品标签行: 类型, 版本和附加标签; NSFW 作品额外显示警示标记
import { computed } from 'vue';

const props = defineProps({
  work: { type: Object, required: true },
});

const labels = computed(() =>
  [props.work.kind, props.work.version, ...(props.work.tags || [])].filter(Boolean).join(' · '),
);
</script>

<template>
  <span class="yt-labels">
    <span>{{ labels }}</span>
    <span v-if="work.nsfw" class="yt-labels-nsfw">NSFW</span>
  </span>
</template>

<style scoped>
.yt-labels {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  line-height: 20px;
  color: var(--vp-c-text-2);
}

.yt-labels-nsfw {
  padding: 0 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-warning-1);
  background: var(--vp-c-warning-soft);
}
</style>

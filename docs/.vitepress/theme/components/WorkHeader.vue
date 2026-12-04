<script setup>
// 作品页页头: 标题, 导语, 标签, 信息行和外部链接, 全部取自本页 frontmatter
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { data as works } from '../works.data.mjs';
import { isWorkRef } from '../../works.mjs';
import WorkLabels from './WorkLabels.vue';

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
const links = computed(() => frontmatter.value.links || []);

const PLATFORM_BY_HOST = { 'github.com': 'github', 'discord.com': 'discord', 'discord.gg': 'discord' };

// 按链接所在平台决定按钮配色, 认不出的平台 (含 github.io 上的文档站) 用品牌色
function platformOf(href) {
  const host = href.match(/^https?:\/\/(?:www\.)?([^/]+)/)?.[1];
  return PLATFORM_BY_HOST[host] || 'brand';
}
</script>

<template>
  <header v-if="frontmatter.kind" class="yt-header">
    <h1 class="yt-header-title">{{ frontmatter.title }}</h1>
    <p class="yt-header-lede">{{ frontmatter.description }}</p>
    <WorkLabels :work="frontmatter" />

    <div v-if="rows.length || links.length" class="yt-header-box">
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

      <div v-if="links.length" class="yt-links">
        <a
          v-for="link in links"
          :key="link.label"
          :href="withBase(link.href)"
          :class="['yt-btn', `yt-btn-${platformOf(link.href)}`]"
        >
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
  font-family: var(--yt-font-family-title);
  font-size: 36px;
  font-weight: 400;
  line-height: 44px;
  color: var(--vp-c-text-1);
  text-shadow: var(--yt-title-shadow);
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

.yt-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.yt-btn {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.yt-btn:hover {
  opacity: 0.85;
}

/* 品牌色和 GitHub 的文字都用背景色: 浅色主题是白字, 深色主题是深字, 两边对比度都够 */
.yt-btn-brand {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}

/* GitHub 自己就是黑白配色, 跟着主题反色: 浅色主题近黑, 深色主题近白 */
.yt-btn-github {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

.yt-btn-discord {
  background: #5865f2;
  color: #fff;
}
</style>

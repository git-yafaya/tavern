<script setup>
// 首页作者名片: 头像, 名字和链接取自首页 frontmatter 的 author, 欢迎语写在插槽里
import { useData, withBase } from 'vitepress';

const { frontmatter } = useData();
</script>

<template>
  <div class="yt-author">
    <!-- 名字就在旁边, 头像对读屏软件是装饰 -->
    <img :src="withBase(frontmatter.author.avatar)" alt="" class="yt-author-avatar" width="72" height="72" />
    <div class="yt-author-body">
      <p class="yt-author-name">
        <span>{{ frontmatter.author.name }}</span>
        <a v-for="link in frontmatter.author.links" :key="link.href" :href="link.href" class="yt-author-link">
          {{ link.label }}
        </a>
      </p>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.yt-author {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-top: 24px;
}

.yt-author-avatar {
  flex: none;
  width: 56px;
  height: 56px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
  background: #fff;
  object-fit: cover;
}

.yt-author-body {
  min-width: 0;
}

.yt-author-name {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 0;
  font-weight: 600;
  line-height: 24px;
  color: var(--vp-c-text-1);
}

.yt-author-link {
  font-size: 14px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
}

.yt-author-link:hover {
  color: var(--vp-c-text-1);
}

.yt-author-body :slotted(p) {
  margin: 4px 0 0;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

/* 欢迎语下的小标题和条目列表 (如使用约定), 与欢迎语同色, 间距收紧 */
.yt-author-body :slotted(ul) {
  margin: 0;
  padding-left: 1.25em;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.yt-author-body :slotted(li) {
  margin-top: 0;
}

@media (min-width: 768px) {
  .yt-author-avatar {
    width: 72px;
    height: 72px;
  }
}
</style>

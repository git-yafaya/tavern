<script setup>
// 首页标题旁的「娅娅」印章: 鼠标放上去抬起放大, 移开才落回; 停留 5 秒冒出一句对话框. 纯装饰, 对读屏软件隐藏
</script>

<template>
  <span class="yt-seal" aria-hidden="true">
    <span class="yt-seal-face">娅娅</span>
    <span class="yt-seal-bubble">杂鱼！你盯着我的印章干嘛！</span>
  </span>
</template>

<style scoped>
.yt-seal {
  position: relative;
  flex: none;
  text-shadow: none;
}

/* 微微倾斜, 像手盖上去的; 落回时用回弹曲线, 有一下压印的感觉 */
.yt-seal-face {
  display: block;
  padding: 5px 4px;
  border-radius: 5px;
  background: var(--yt-seal-bg);
  color: var(--yt-seal-fg);
  box-shadow: var(--yt-seal-shadow);
  font-size: 22px;
  line-height: 1;
  writing-mode: vertical-rl;
  transform: rotate(-4deg);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.yt-seal:hover .yt-seal-face {
  transform: translateY(-6px) rotate(-10deg) scale(1.15);
  transition: transform 0.2s ease-out;
}

/* 漫画对话框: 粗描边加尖角, 悬停 5 秒才从印章那头弹出, 移开立即消失.
   窄屏时印章右边放不下, 对话框在印章上方往左展开; 宽屏时在印章右上方 */
.yt-seal-bubble {
  position: absolute;
  right: -4px;
  bottom: calc(100% + 12px);
  padding: 3px 12px;
  border: 3px solid var(--vp-c-text-1);
  border-radius: 18px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-base);
  font-size: 15px;
  line-height: 1.5;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(6px, 6px) scale(0.8);
  transform-origin: 100% 100%;
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

/* 尖角: 只描右下两边的小方块转 45 度, 再拉长一点更尖 */
.yt-seal-bubble::after {
  content: '';
  position: absolute;
  top: 100%;
  right: 12px;
  width: 14px;
  height: 14px;
  margin-top: -7px;
  border-right: 3px solid var(--vp-c-text-1);
  border-bottom: 3px solid var(--vp-c-text-1);
  background: inherit;
  transform: rotate(45deg) skew(12deg, 12deg);
}

.yt-seal:hover .yt-seal-bubble {
  opacity: 1;
  transform: none;
  transition-delay: 5s;
}

@media (min-width: 768px) {
  .yt-seal-face {
    padding: 7px 6px;
    border-radius: 6px;
    font-size: 30px;
  }

  .yt-seal-bubble {
    right: auto;
    bottom: calc(100% - 6px);
    left: calc(100% + 8px);
    padding: 6px 18px;
    border-radius: 24px;
    font-size: 22px;
    transform: translate(-6px, 6px) scale(0.8);
    transform-origin: 0 100%;
  }

  .yt-seal-bubble::after {
    right: auto;
    left: 12px;
  }
}
</style>

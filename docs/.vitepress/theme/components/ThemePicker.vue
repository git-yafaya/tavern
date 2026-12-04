<script setup>
// 顶栏配色切换: 点按钮在下方展开配色列表, 选中后写到 html 的 data-theme 并记在浏览器里
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY } from '../../themes.mjs';
import { switchColors } from '../motion.js';

const current = ref(DEFAULT_THEME);
const open = ref(false);
const root = ref(null);
const trigger = ref(null);

// 配色已由 head 里的脚本在渲染前套上, 这里只同步选中状态; 存过不认识的值就当默认
onMounted(() => {
  const applied = document.documentElement.dataset.theme;
  current.value = THEMES.some(({ id }) => id === applied) ? applied : DEFAULT_THEME;
});

// 新配色从点中的那一项扩散开; 菜单在换色的同时收起, 扩散出来的画面里就没有菜单
function choose(id, event) {
  localStorage.setItem(THEME_STORAGE_KEY, id);
  switchColors(event.currentTarget, async () => {
    current.value = id;
    document.documentElement.dataset.theme = id;
    closeAndRefocus();
    await nextTick();
  });
}

function closeAndRefocus() {
  open.value = false;
  trigger.value.focus();
}

function closeOnOutsideClick(event) {
  if (!root.value.contains(event.target)) open.value = false;
}

function closeOnEscape(event) {
  if (event.key === 'Escape') closeAndRefocus();
}

// 只在菜单展开时监听点外面和 Esc
function listen(enabled) {
  const method = enabled ? 'addEventListener' : 'removeEventListener';
  document[method]('pointerdown', closeOnOutsideClick);
  document[method]('keydown', closeOnEscape);
}

watch(open, listen);
onBeforeUnmount(() => listen(false));
</script>

<template>
  <div ref="root" class="yt-theme-picker">
    <button
      ref="trigger"
      type="button"
      class="yt-theme-trigger"
      aria-label="切换配色"
      :aria-expanded="open"
      @click="open = !open"
    >
      <!-- 调色板图标, 取自 Lucide (ISC 许可) -->
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path
          d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"
        />
      </svg>
    </button>

    <Transition name="yt-menu">
      <ul v-if="open" class="yt-theme-menu">
        <li v-for="theme in THEMES" :key="theme.id">
          <button
            type="button"
            class="yt-theme-option"
            :class="{ 'is-current': theme.id === current }"
            :aria-pressed="theme.id === current"
            @click="choose(theme.id, $event)"
          >
            <span class="yt-theme-swatch" :style="{ background: theme.swatch }" aria-hidden="true" />
            {{ theme.name }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.yt-theme-picker {
  position: relative;
  display: flex;
  align-items: center;
}

.yt-theme-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--vp-c-text-2);
  transition: color 0.25s;
}

.yt-theme-trigger:hover,
.yt-theme-trigger[aria-expanded='true'] {
  color: var(--vp-c-text-1);
}

.yt-theme-trigger svg {
  width: 20px;
  height: 20px;
}

.yt-theme-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 10;
  min-width: 148px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

.yt-theme-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 24px;
  color: var(--vp-c-text-1);
  text-align: left;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.yt-theme-option:hover {
  background: var(--vp-c-default-soft);
}

.yt-theme-option.is-current {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.yt-theme-swatch {
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
}

/* 只有展开有过渡; 收起是立即的, 否则选配色时淡出中的菜单会被截进换色扩散的画面里 */
.yt-menu-enter-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.yt-menu-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

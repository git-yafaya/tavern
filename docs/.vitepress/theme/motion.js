// 动效: 换配色或深浅色时新颜色从按钮处扩散, 换页时正文淡入; 系统开了减弱动态效果就都不播

const SPREAD_MS = 400;
const FADE_MS = 200;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// apply 负责真正换色 (并等 DOM 更新完); 浏览器不支持视图过渡时直接换, 不播动画
export async function switchColors(originElement, apply) {
  if (!document.startViewTransition || prefersReducedMotion()) return apply();

  const { left, top, width, height } = originElement.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const transition = document.startViewTransition(apply);
  // 浏览器可能跳过动画 (比如页面切到后台), 这时颜色已由 apply 换好, 不播扩散即可; apply 自身出错由下面的 await 抛出
  transition.ready.then(
    () =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: SPREAD_MS, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
      ),
    () => {},
  );
  await transition.updateCallbackDone;
}

export function fadeInContent() {
  if (prefersReducedMotion()) return;
  document.getElementById('VPContent')?.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: FADE_MS,
    easing: 'ease-out',
  });
}

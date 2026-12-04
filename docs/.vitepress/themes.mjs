// 配色主题清单: 顶栏下拉菜单和页面加载前的防闪脚本共用; 每套主题的颜色写在 theme/themes.css
export const THEME_STORAGE_KEY = 'yt-theme';
export const DEFAULT_THEME = 'rouge';

// swatch 是菜单里色点的颜色, 取该主题最有代表性的颜色
export const THEMES = [
  { id: 'rouge', name: '胭脂', swatch: '#c81e5d' },
  { id: 'ink', name: '中国水墨', swatch: '#2b2b2b' },
  { id: 'lemon', name: '夏日柠檬', swatch: '#f5d425' },
  { id: 'cyber', name: '赛博朋克', swatch: '#ff4fd8' },
  { id: 'seasalt', name: '海盐青衫', swatch: '#2a6b80' },
];

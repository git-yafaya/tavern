---
layout: home

hero:
  name: Yafaya Tavern
  text: 插件 · 世界书 · 角色卡
  tagline: SillyTavern 原创插件、GVU 全局世界书与角色卡作品集，持续更新中。
  actions:
    - theme: brand
      text: 浏览角色卡
      link: /characters/
    - theme: alt
      text: 浏览世界书
      link: /worldbooks/
    - theme: alt
      text: 查看插件
      link: /plugins/

features:
  - title: 插件与工具
    details: GlobalVarUpdate（GVU）全局世界书变量更新基座，让全局世界书拥有独立楼层变量，与角色卡 MVU 互不干扰。
    link: /plugins/
    linkText: 查看插件
  - title: GVU 通用世界书
    details: 一键导入 GVU 包（世界书 + 配套正则 + 状态栏），免手动配正则，可挂载到任意角色卡与世界观。
    link: /worldbooks/
    linkText: 查看世界书
  - title: 原创角色卡
    details: 涵盖 MVU 变量体系卡与纯文字剧情卡，附带版本记录、测试环境与快捷获取指令。
    link: /characters/
    linkText: 查看角色卡
---

<div class="yt-home-section">
  <div class="yt-home-section-head">
    <h2>精选作品速览</h2>
    <p>点击卡片直接查看介绍、配置说明与获取方式</p>
  </div>

  <WorkCards
    :columns="2"
    :items="[
      {
        title: '属性标签系统（黄文改）',
        link: '/characters/att-label-card',
        badges: [
          { text: 'MVU 卡', type: 'brand' },
          { text: 'V4.2', type: 'accent' }
        ],
        desc: '2026 现代都市沙盒角色卡：五层属性标签、多分支场所树、贴身与隐私物品扫描、微信/论坛演出与随机捏人引擎。'
      },
      {
        title: '他还只是个孩子（黄文改）',
        link: '/characters/just-a-child',
        badges: [
          { text: '纯文字卡', type: 'brand' },
          { text: 'V1', type: 'accent' }
        ],
        desc: '常识篡改黄文改角色卡：进入常识被篡改的家庭，总被以「你还是个孩子」为借口原谅。'
      },
      {
        title: '属性标签系统（GVU）',
        link: '/worldbooks/att-label-system',
        badges: [
          { text: '世界书', type: 'brand' },
          { text: 'V4.2', type: 'accent' }
        ],
        desc: '从角色卡精简移植的通用 GVU 外挂版，剔除世界观限定，可一键挂载到任意角色卡与世界观。'
      },
      {
        title: '子宫向 NSFW 特化（GVU/非 GVU 版）',
        link: '/worldbooks/nsfw-v2',
        badges: [
          { text: '世界书', type: 'brand' },
          { text: 'V2', type: 'accent' },
          { text: 'NSFW', type: 'warn' }
        ],
        desc: '聚焦子宫向 / 开宫向特化：实时尺寸反差、开宫交互与宫位几何、子宫特质盲盒、配套美化状态栏与日常保养。'
      }
    ]"
  />
</div>

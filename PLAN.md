# 建造规格（PLAN）— 二十四节气沉浸式东方美学网页

> Codex 读本文件后，**立即在当前目录动手建造**一个可运行、设计精美、内容完整的二十四节气网站。
> 内容数据（24 篇长文 + 四季）已由 DeepSeek 生成，放在 `./content/`，**禁止重写或精简它们**。
> 主视觉图已生成在 `./public/assets/heroes/`（可能仍在生成，缺图时用 CSS 渐变兜底，绝不报错）。

---

## 0. 总目标与质量基线
做一个「以四季为骨、二十四节气为魂」的交互式数字展馆。三类页面：**首页 / 四季页 / 节气详情页**，共 1 + 4 + 24 = 29 个路由页面，但**只写 3 个页面模板 + 共享组件**，靠数据驱动。
风格：东方水墨美学 × 现代极简高级感，诗意、留白、玻璃拟态、季节色彩、细腻动效。**纯 CSS/SVG 也要好看**；AI 配图只是增强层。

## 1. 技术栈（固定，别换）
Vite + React 18 + TypeScript + React Router v6 + Tailwind CSS v3 + Framer Motion。
不要交互式脚手架（`npm create vite` 会卡在 non-empty 目录提问）。**直接手写**下列文件再 `npm install`：

`package.json`（关键依赖）：
```json
{
  "name": "ershisi-jieqi",
  "private": true,
  "type": "module",
  "scripts": { "dev": "vite", "build": "tsc -b && vite build", "preview": "vite preview" },
  "dependencies": { "react": "^18.3.1", "react-dom": "^18.3.1", "react-router-dom": "^6.26.0", "framer-motion": "^11.3.0" },
  "devDependencies": { "@types/react": "^18.3.3", "@types/react-dom": "^18.3.0", "@vitejs/plugin-react": "^4.3.1", "autoprefixer": "^10.4.19", "postcss": "^8.4.40", "tailwindcss": "^3.4.7", "typescript": "^5.5.4", "vite": "^5.4.0" }
}
```
另需：`vite.config.ts`(react 插件 + `base:'./'` + alias `@`→`/src`)、`tsconfig.json`/`tsconfig.node.json`、`tailwind.config.js`、`postcss.config.js`、`index.html`(挂 `#root`，`lang="zh-CN"`，标题「二十四节气」)。

## 2. 目录结构（目标）
```
content/                     # 已生成，勿动；构建时 import
  index.json                 # { terms:[…24 元数据], seasons:[…4 含 palette/intro] }
  terms/<id>.json            # 24 篇，结构见 §3
public/assets/heroes/*.webp  # 已生成主视觉（已转 WebP），勿删
src/
  main.tsx  App.tsx          # Router + 全局布局 + 页面过渡
  data/jieqi.ts              # 读 content（见 §3 加载方式）+ 导出类型与查询函数
  styles/index.css           # Tailwind + 全局变量 + 字体 + 水墨底纹
  theme/seasons.ts           # 四季调色板/动效配置（见 §4）
  components/                # 共享组件（见 §6）
  pages/Home.tsx  SeasonPage.tsx  TermPage.tsx  NotFound.tsx
```

## 3. 数据层
`content/terms/<id>.json` 真实结构（已确认）：
```ts
interface Term {
  id: string; name: string; pinyin: string; order: number;      // 1..24
  season: 'spring'|'summer'|'autumn'|'winter';
  solarDate: string;            // "2月3—5日"
  sunLongitude: number;         // 315
  title: string; subtitle: string; summary: string;
  sections: { key: string; title: string; content: string }[];  // 11 段
  phenology: string[];          // 三候，3 项
  customs: string[]; foods: string[];
  poems: { text: string; author?: string; title?: string }[];
  visualKeywords: string[];
}
```
`content/index.json`：`{ terms: TermMeta[24], seasons: Season[4] }`，
`Season = { id, name:'春', title, terms:string[6], palette:{primary,accent,deep,light,ink,g1,g2}, intro:string }`。

**加载方式**：用 Vite glob 一次性导入，`src/data/jieqi.ts`：
```ts
const mods = import.meta.glob('../../content/terms/*.json', { eager: true });
```
聚合成 `terms: Term[]`（按 order 排序），并 import `../../content/index.json`。导出：`getSeason(id)`、`getTerm(id)`、`getTermsBySeason(id)`、`prevTerm/nextTerm(order)`（24 循环）、`SEASONS`、`ALL_TERMS`。**全部 TypeScript 类型化。**

## 4. 设计系统（务必照搬数值）
**季节主题**：在 `<html data-season="spring|...">` 切换，CSS 变量随之变。`src/theme/seasons.ts` 存每季配置；进入四季页/节气页时 set `data-season`，首页用中性「纸墨」基调。
调色板（来自 index.json，也在此冗余一份常量）：
- 春 primary`#7BA17D` accent`#E8A0BF` deep`#3F5E4E` light`#F4F7F0` ink`#2C3A30` 渐变`#DCE8D5→#A8C6A0`
- 夏 primary`#3E8B7E` accent`#E0879A` deep`#1F4E46` light`#EEF4EE` ink`#1C3A33` 渐变`#BFE0D2→#4C9C86`
- 秋 primary`#C77B3B` accent`#8A9A5B` deep`#6E3D1F` light`#F7F2E9` ink`#3A2A1C` 渐变`#EBD9B8→#C9893E`
- 冬 primary`#4A6B8A` accent`#B23A48` deep`#1E2A3A` light`#F2F5F8` ink`#20303F` 渐变`#D6E2EC→#5A7894`
- 全局纸`#F5F1E8` 墨`#1C1C1A`

**字体**（`index.html` 用 Google Fonts `<link>` + `display=swap`，但设计必须在系统字体兜底下也好看）：
- 标题/正文衬线：`"Noto Serif SC","Source Han Serif SC","Songti SC",serif`
- 节气名书法体（大标题、节气名，节制使用）：`"Ma Shan Zheng",cursive`
- 拉丁字/日期/序号编号：`"Cormorant Garamond","EB Garamond",serif`（营造编辑感）
字号走优雅大对比：Hero 主标题 clamp(3rem,8vw,7rem)；正文 1.0625rem/1.9 行高；中文正文 `letter-spacing:.02em`，标题略紧。

**质感**：纸纹 = 一个全局 SVG `feTurbulence` 低透明度叠层；大量留白；玻璃拟态卡片 `backdrop-blur` + 半透明 + 1px 描边 + 柔和阴影；圆角 14–20px；阴影低饱和不发黑。**忌：大红大黄、纯黑底重描边、廉价渐变、模板感。**

## 5. 路由
`/`→Home；`/season/:seasonId`→SeasonPage；`/term/:termId`→TermPage；`*`→NotFound。
用 `React.lazy`+`Suspense` 懒加载页面。`App.tsx` 里 `AnimatePresence` 包路由做淡入淡出过渡（200–400ms，缓动 easeInOut）。顶部常驻 Header，底部 Footer，全局 ScrollProgress + BackToTop。

## 6. 共享组件
- `AppHeader`：左品牌「二十四节气 / The 24 Solar Terms」，右四季导航（春夏秋冬）+ 首页链接；滚动时玻璃化半透明；移动端汉堡抽屉。
- `Footer`：节气循环寓意一句 + 版权；雅致。
- `InkWashBg`：SVG 水墨/云雾底纹层，吃当前季节色，绝对定位、`pointer-events:none`。
- `SeasonParticles`：Canvas 粒子，按季：春→飘落花瓣、夏→萤火/微光、秋→落叶、冬→雪。数量受限（桌面≤80，移动≤30），`requestAnimationFrame`，`prefers-reduced-motion` 时停用。
- `SolarTermWheel`：**首页核心交互**——SVG 圆盘，24 节气均布刻度（按 order/黄经定位），四季用四段弧上色；hover 某刻度放大并显示节气名+日期，点击进入该节气详情；可缓慢自转或随鼠标轻微偏转。
- `SectionReveal`：包裹器，`whileInView` 触发淡入上移（stagger）。
- `TermCard`：节气卡片，玻璃拟态 + 节气名（书法体）+ 日期 + subtitle；hover 抬升/发光/展开一行 summary；点击进入详情。
- `SeasonPortal`：首页四季入口大卡，季节渐变/主视觉 + 季名 + title + 6 节气小标；hover 视差与光晕。
- `ScrollProgress`、`BackToTop`、`PageTransition`、`Loading`。

## 7. 页面规格
**Home**：①Hero——`heroes/home.webp` 做背景（`object-cover`，缺失则季中性渐变兜底）+ 渐隐遮罩 + 主标题「二十四节气」+ 副题 + 向下滚动提示；轻微鼠标视差。②总览——一段关于节气体系（天文/农耕/文化）的介绍 + `SolarTermWheel`。③四季入口——四个 `SeasonPortal`（2×2，移动端堆叠）。④二十四节气时间轴——横向/网格列出 24 节气（按序），hover 高亮，点击进详情。⑤Footer。各区 `SectionReveal` 渐入。
**SeasonPage**（模板）：①季节 Hero——`heroes/<season>.webp` + 季名（大书法体）+ `season.intro`（来自 index.json）。②该季气候/物候/农事综述（可用各节气 summary 提炼，或直接呈现 intro + 一段引导）。③6 张 `TermCard`（按 order）。④`SeasonParticles` + `InkWashBg` 季节主题。⑤上一季/下一季 + 返回首页导航。整页 `data-season` 主题化。
**TermPage**（模板，承载 24 篇）：①Hero——节气名书法大字 + 拼音 + 日期 + `太阳黄经 N°` + subtitle + title；季节色背景 + 水墨。②三候展示——`phenology` 三项用雅致的横向卡/时间点呈现。③**正文**——`sections` 11 段，每段标题 + 正文，左侧或顶部**粘性锚点导航**可跳转；段落 `SectionReveal` 渐入；正文舒适排版、首字或小图标点缀。④民俗/饮食——`customs`、`foods` 标签化或小卡片。⑤诗词——`poems` 用特殊引文样式（大引号/竖排可选），署名 author/title（可缺省）。⑥上一节气/下一节气（24 循环）+ 面包屑返回「该季 / 首页」。⑦图片：若 `public/assets/terms/<id>.png` 存在则用作题图，否则用季节渐变 + visualKeywords 装饰，**绝不出现裂图**。

## 8. 交互 / 动效
Framer Motion：页面过渡、`whileInView` 滚动渐入（stagger 子项）、hover 微交互（卡片抬升/光晕/缩放）、Hero 鼠标视差（监听 mousemove，位移≤12px）。平滑锚点滚动。所有动效 `prefers-reduced-motion: reduce` 下降级为无动画。**动效服务沉浸感，不许卡顿**。

## 9. 响应式 & 性能
移动优先；断点 sm/md/lg；移动端汉堡导航、单列堆叠、缩小字号与粒子数。路由懒加载；`<img loading="lazy">`；Hero 图 `object-cover` + 低质感占位色。`npm run build` 后单 chunk 不应过大（页面 lazy 分割）。不引入多余大依赖。

## 10. 杂活下沉（按需，省你自己的额度）
如需补充零碎中文文案/校对，可调：
`D:/code/miniconda/python.exe E:/AI/cluade/zidonghua02/orchestrator/delegate.py reason "……"`。
但 **24 篇正文与四季导语已生成，禁止重写/精简/再编**；只能读取与排版。

## 11. 完成标准（Codex 必须自检到绿）
1. `npm install` 成功；`npm run build` **零 TS 报错**通过；`npm run dev` 可启动。
2. 29 路由全部可达且渲染真实内容（首页/4 季/24 节气），**无占位符、无 lorem、无空段、无乱码**。
3. 四季主题色生效且各异；首页 `SolarTermWheel` 可交互；节气页锚点导航与上/下一节气可用。
4. 移动端布局正常（窄屏不溢出、导航可用）。
5. 控制台无报错；图片缺失走兜底不裂图。
6. 代码模块化、TypeScript 类型完整、内容与组件分离。
最后在根目录写 `BUILD_REPORT.md`：技术栈 / 已建页面与组件 / `npm run build` 结果 / 已知问题 / 启动方式。

## 12. 硬约束（违反即返工）
- 不把 24 篇正文**硬编码进组件**；一律从 `content/` 数据驱动。
- 不向 **C 盘**写任何东西；一切在本项目目录内。
- 不删除 / 改写 `./content`、`./public/assets`、`./_tools`、`./PLAN.md`。
- 全站界面中文；保持组件拆分、命名规范、可维护。
- **立刻动手建造，不要只输出计划、不要反问。**

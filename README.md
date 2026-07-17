# 二十四节气 · 沉浸式东方美学网页

> 以四季为骨，以二十四节气为魂 —— 一座融合天文、农事、物候、民俗与诗词的交互式数字展馆。

React + TypeScript + Vite｜29 个页面｜水墨 × 现代极简

🔗 **在线预览**：[guoxinshuo117.github.io/24jieqi](https://guoxinshuo117.github.io/24jieqi/)

---

## ✨ 特性

- **三类页面，数据驱动**：首页 / 四季页 ×4 / 节气详情 ×24，共 **29 路由**，仅用 3 个页面模板承载，内容与组件彻底分离。
- **24 篇深度长文**：每个节气 **≥3000 字**，分 11 个分区（节气概述 / 名称由来 / 历史起源 / 天文意义 / 地理气候 / 物候现象 / 农事活动 / 民俗习俗 / 饮食文化 / 诗词意象 / 现代意义），三候与诗词均经核实。
- **东方水墨设计系统**：四季主题色随页面切换、玻璃拟态、书法标题、`feTurbulence` 纸纹肌理、大面积留白。
- **沉浸式交互**：可交互的**二十四节气圆盘**、季节粒子（花瓣 / 萤火 / 落叶 / 雪）、滚动渐入、鼠标视差、节气详情整图大 hero。
- **29 张水墨配图**：5 张主视觉 + 24 张节气题图（WebP，全站图片素材 < 2MB）。
- **性能与可达性**：路由懒加载 + 代码分割、图片懒加载、`prefers-reduced-motion` 降级、移动端响应式。

## 🛠 技术栈

Vite 5 · React 18 · TypeScript · React Router v6 · Tailwind CSS v3 · Framer Motion

## 🚀 快速开始

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生产构建
npm run preview  # 预览构建产物
```

## 📁 项目结构

```
content/        # 数据：index.json（四季 + 调色板 + 导语）+ terms/*.json（24 篇）
public/assets/  # 素材：heroes/（主视觉）+ terms/（节气题图），均为 WebP
src/
  data/         # 数据层：import.meta.glob 聚合 + 类型定义 + 查询函数
  theme/        # 四季调色板与主题切换
  components/   # 共享组件：节气圆盘 / 季节粒子 / 卡片 / 页面过渡 …
  pages/        # Home / SeasonPage / TermPage / NotFound
_tools/         # 内容与素材的生成脚本
```

## 📜 路由

| 页面 | 路径 |
|---|---|
| 首页 | `/` |
| 四季 | `/season/{spring,summer,autumn,winter}` |
| 节气 | `/term/<id>`（24 个，如 `lichun` 立春、`dongzhi` 冬至） |

## 🎨 内容与素材说明

正文经结构化生成并人工校验（每篇均覆盖天文、地理、农事、民俗、饮食与古典诗词，史实力求准确）；配图为统一水墨画风的 AI 生成图。`_tools/` 下保留了内容与素材的生成脚本，便于复现与扩展。

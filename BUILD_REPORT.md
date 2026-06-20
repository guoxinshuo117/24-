# BUILD REPORT

## 技术栈

- Vite + React 18 + TypeScript
- React Router v6
- Tailwind CSS v3
- Framer Motion
- 数据来源：`content/index.json` 与 `content/terms/*.json`
- 主视觉来源：`public/assets/heroes/*.webp`

## 已建页面与路由

- 首页：`/`
- 四季页：`/season/spring`、`/season/summer`、`/season/autumn`、`/season/winter`
- 节气详情页：`/term/:termId`，共 24 个节气
- 兜底页：`*`
- 自检路由内容数：1 + 4 + 24 = 29

## 已建模块

- 数据层：`src/data/jieqi.ts`
- 四季主题：`src/theme/seasons.ts`
- 全局样式：`src/styles/index.css`
- 页面模板：`Home`、`SeasonPage`、`TermPage`、`NotFound`
- 共享组件：`AppHeader`、`Footer`、`InkWashBg`、`SeasonParticles`、`SolarTermWheel`、`SectionReveal`、`TermCard`、`SeasonPortal`、`ScrollProgress`、`BackToTop`、`PageTransition`、`Loading`

## 构建结果

- `npm install`：成功
- `npm run build`：成功
- 构建命令实际执行：`tsc -b && vite build`
- Vite 输出：434 个模块完成转换，生产包已写入 `dist/`
- 数据自检：4 个四季、24 个节气文件齐全；每个节气均有 11 段正文与 3 项三候
- 开发服务器：已启动并通过本地请求验证
- HTTP 检查：`/`、`/season/spring`、`/term/lichun` 均返回 200

## 已知问题

- ~~当前项目没有节气题图~~ → **已增补**：24 张节气题图已生成于 `public/assets/terms/<id>.webp`，并接入节气卡片（首页时间轴/四季页）与详情页题图，均带 `onError` 兜底（缺图仍不裂）。
- `npm audit --omit=dev` 为 0 个生产依赖漏洞；完整 `npm audit` 报告 Vite 5 / esbuild 的开发依赖 advisory，修复建议会跨到 Vite 8，未偏离 PLAN 指定的 Vite 5 技术栈。

## 启动方式

```bash
npm run dev
```

当前已启动的本地地址：

```text
http://127.0.0.1:5173/
```

或预览生产构建：

```bash
npm run preview
```

# ZJackie 个人网站

个人主页 + 博客。四板块：AI 实测（主线）/ CFD 与工程 / 工具与订阅 / 随笔。
与 X、公众号统一品牌 ZJackie。

## 技术栈（液态玻璃组件库要求）
- React 19 + TypeScript + Vite
- Tailwind CSS v4（@tailwindcss/vite）
- `@/` 路径别名指向 `src/`
- Liquid Glass 组件（bilalgursen/liquid-glass，MIT）：源码在 `src/components/liquid-glass/`，
  通过 `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json` 安装。
  规矩：不改组件内部文件，只通过 props、className 与 `--glass-tint` 定制；
  玻璃只用于导航/按钮/标签页等控件层，正文区克制（Apple HIG）。

## 目录
- `src/components/liquid-glass/` 玻璃组件（勿改内部）
- `src/pages/` 页面（待设计）
- `src/content/` 文章内容（待定格式）

## 开发
npm install && npm run dev
npm run build

## 部署
GitHub Pages（计划）；主域名 zjackie.com 待购，绑域名后改 Pages 自定义域名。

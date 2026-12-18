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

## 实时资讯看板（Grok 摘要）
- 页面 `#/news`，数据 `public/news.json`，首页右栏热门标签/年份下方有压缩资讯板（液态玻璃、可滚动），首页另有最新一条资讯条。
- 资讯与快讯口径不同：快讯需筛选，资讯不用——赛琳娜发一条登记一条，不设重要门槛、不设每天条数上限；右栏显示最近三天全部条目（列表内部滚动）、超期自动下架，顶部横条只滚动当天条目。
- 哨兵核实命中后一条命令上贴：`node scripts/news-board.mjs --important --title "标题" --url "链接" --source "来源" --text "原文摘录" --push`
  脚本强制重要性与数量限制、去重、经 custom.xai 连接器调 Grok API（xAI `api.x.ai/v1/chat/completions`，模型 `XAI_MODEL` 可配，默认 grok-4.7）生成中文摘要并标注实际模型、写数据并推送，GitHub Pages 自动部署。
- 密钥只存在 custom.xai 注册连接里，绝不进代码与仓库；调用失败时退回编辑摘要并如实标注。

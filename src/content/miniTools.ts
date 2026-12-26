import type { Entry } from './posts'

// 工具箱 · 自研小工具：一工具一页面，顶端卡片直达游玩链接（Article 组件 ToolCard）。
export const miniToolEntries: Entry[] = [
  {
    slug: 'tool-mianze-pailei',
    section: 'tools',
    date: '2026-12-26',
    title: '免责小字排雷机',
    summary: '60 秒点出弹窗里的陷阱小字：免费试用、自动续费、锁定期……大按钮越诱人，底下那行灰字越值钱。8 关拆完，给你一张防坑评级卡。',
    tags: ['原创', '小工具', '小游戏', '防坑'],
    minutes: 1,
    detail: '原创小工具 · 点开就能玩',
    kind: 'tool',
    cover: 'images/mini-tools/pailei.svg',
    tool: {
      url: 'https://bruce-node.noip.at/pailei/',
      label: '打开排雷机',
      note: '手机浏览器直接玩，不用下载、不用登录。弹窗均为虚构示例。',
    },
    blocks: [
      { type: 'callout', title: '一句话玩法', text: '每个弹窗底下藏着几行小字，60 秒内把真正的陷阱句全点出来；点错无害小字扣 3 秒，点大按钮直接翻车扣钱。' },
      { type: 'h2', text: '怎么玩' },
      { type: 'list', items: [
        '8 关递进：越往后小字越浅、越挤，还有一关藏着两句陷阱。',
        '「关掉它」试试关闭键管不管用，「盯小字」把灰字放大看清。',
        '拆穿保住的钱累积计分，结算生成评级卡，可以截图晒眼力。',
      ] },
      { type: 'p', text: '游戏里的 App、价格和条款都是虚构示例，但套路是真的：免费译前 2 页、7 天后自动续费、年化只给前 7 天——下次遇到，先看小字再点按钮。' },
    ],
  },
  {
    slug: 'tool-chuopo-huanjue',
    section: 'tools',
    date: '2026-12-24',
    title: '戳破 AI 幻觉',
    summary: '30 秒点破 AI 幻觉：一句句似模似样的 AI 回答滚过来，真话放行、幻觉戳破，误点真话扣分。测测你被 AI 一本正经骗过多少次。',
    tags: ['原创', '小工具', '小游戏', 'AI 幻觉'],
    minutes: 1,
    detail: '原创小工具 · 点开就能玩',
    kind: 'tool',
    cover: 'images/mini-tools/huanjue.svg',
    tool: {
      url: 'https://bruce-node.noip.at/game/',
      label: '打开戳破 AI 幻觉',
      note: '手机浏览器直接玩，不用下载、不用登录。',
    },
    blocks: [
      { type: 'callout', title: '一句话玩法', text: '30 秒一局，一次一张卡：左边放行真话，右边戳破幻觉，速度和眼力一起算分。' },
      { type: 'h2', text: '怎么玩' },
      { type: 'list', items: [
        '题库 126 条，真话和幻觉混着来，越玩越快。',
        '戳破幻觉得分，误点真话扣分，放跑幻觉也扣。',
        '结算卡晒得分和称号，看看你是哪一级的幻觉免疫体。',
      ] },
    ],
  },
  {
    slug: 'tool-zaoba-qingjia',
    section: 'tools',
    date: '2026-12-24',
    title: '早八请假生成器',
    summary: '抽一条请假借口，复制文字发老师：342 条借口分 6 种场景、3 档离谱程度，从靠谱版一路抽到发疯版。只复制文字，别截图自爆。',
    tags: ['原创', '小工具', '请假借口'],
    minutes: 1,
    detail: '原创小工具 · 点开就能用',
    kind: 'tool',
    cover: 'images/mini-tools/zaoba.svg',
    tool: {
      url: 'https://bruce-node.noip.at/zaoba/',
      label: '打开请假生成器',
      note: '手机浏览器直接用，不用下载、不用登录。复制文字发送，不要截图。',
    },
    blocks: [
      { type: 'callout', title: '一句话用法', text: '选场景和离谱程度，抽一条，复制文字发出去——借口归借口，批不批看命。' },
      { type: 'h2', text: '里面有什么' },
      { type: 'list', items: [
        '342 条借口：6 种场景 × 3 档离谱程度，靠谱、离谱、发疯任选。',
        '每条带可信度和批准概率鉴定，抽到发疯版自己先笑完再发。',
        '一键复制纯文字；截图等于自爆，千万别截。',
      ] },
    ],
  },
]

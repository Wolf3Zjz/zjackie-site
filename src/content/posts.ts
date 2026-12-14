import { sections, type Section } from './sections'

export type Block =
  | { type: 'h2' | 'h3' | 'p' | 'quote' | 'callout', text: string }
  | { type: 'code', language: string, text: string }
  | { type: 'table', caption: string, headers: string[], rows: string[][] }
  | { type: 'list', items: string[] }

type Entry = {
  slug: string
  section: Section['id']
  date: string
  title: string
  summary: string
  tags: string[]
  minutes: number
  detail?: string
  blocks: Block[]
}

// 全部为版式样文。日期、耗时、样本与比较结果均为演示数据，不代表实际测试。
const entries: Entry[] = [
  {
    slug: 'agent-log-review', section: 'tests', date: '2026-12-13',
    title: '把同一份报错日志交给三个 AI Agent',
    summary: '谁能找到第一处错误，谁只会复述最后一行？把定位、修复和复查拆开打分，最快交卷的模型反而漏掉了两处关键线索。',
    tags: ['AI Agent', '工作流', '调试'], minutes: 3, detail: '3 个模型 · 12 组日志 · 36 次回放',
    blocks: [
      { type: 'callout', text: '这组模拟记录里，B 找对了 11 处根因。只按用时排名，第一名会是 C。' },
      { type: 'h2', text: '从第一处异常开始' },
      { type: 'p', text: '一次计算中断，屏幕上最后一行是“写入失败”。往上翻两百行，才看到输出目录没有创建。后续的重试写满了整个窗口，把最有用的那一行推了出去。' },
      { type: 'p', text: '我把问题改成一道开卷题。给三位助手同样的日志，请它们标出最早能解释这次中断的行号，提出一项最小改动，再写下如何确认修复生效。' },
      { type: 'h3', text: '怎样算找对了' },
      { type: 'p', text: '每份模拟日志都预先埋入一个故障。只有原因和证据行都吻合，才算定位成功。给出修复建议、附上复查步骤，分别记在另外两栏。' },
      { type: 'h2', text: '速度和准确率分开看' },
      { type: 'table', caption: '同一批日志的回放结果（模拟数据）', headers: ['模型', '定位正确', '修复通过', '提供复查', '中位用时'], rows: [
        ['A', '10 / 12', '8 / 12', '7 / 12', '31 秒'],
        ['B', '11 / 12', '10 / 12', '10 / 12', '38 秒'],
        ['C', '9 / 12', '7 / 12', '5 / 12', '24 秒'],
      ] },
      { type: 'p', text: 'C 的几次误判有相同的规律。它引用的报错确实存在，却发生在第一次异常之后。把这些连锁反应修一遍，最初的目录依然缺失。' },
      { type: 'h2', text: '把判断留下来' },
      { type: 'p', text: '把预测行号与预先标记的证据逐条配对。下面用四个样本演示，空值表示没有给出行号。' },
      { type: 'code', language: 'Python', text: 'expected = [31, 47, 102, 28]\nreported = [31, 58, 102, None]\n\nhits = sum(a == b for a, b in zip(expected, reported, strict=True))\nprint(f"{hits}/{len(expected)}")  # 2/4' },
      { type: 'quote', text: '如果一条建议经不起回到原始日志再看一眼，就先别让它碰工程文件。' },
      { type: 'h2', text: '下次会怎么测' },
      { type: 'p', text: '下一轮我会把最早的异常藏在不同位置，随机打乱任务顺序，重复回放。一次十二题的小样本只能用来发现失败模式，还不足以排出稳定的名次。' },
    ],
  },
  {
    slug: 'context-handoff', section: 'notes', date: '2026-12-11',
    title: '长对话结束前，给下一个窗口留三行字',
    summary: '写下目标、已验证的事实和仍待回答的问题。',
    tags: ['AI Agent', '工作流'], minutes: 1,
    blocks: [
      { type: 'h2', text: '给接手的人一个起点' },
      { type: 'p', text: '把整个对话搬进新窗口，连当时的弯路也一起搬了进去。今天试着只留下三行，让下一轮先读证据。' },
      { type: 'list', items: ['目标：找出两次计算结果差异的来源。', '已核对：两份输入表的单位相同，网格版本不同。', '待确认：两张云图用的是不是同一套色阶？'] },
      { type: 'quote', text: '最有用的交接，是让下一步可以马上开始。' },
    ],
  },
  {
    slug: 'obsidian-lab', section: 'tools', date: '2026-12-08',
    title: 'Obsidian', summary: '用一页实验索引，把参数、截图和复盘串起来。',
    tags: ['笔记', '工作流', 'CFD'], minutes: 2, detail: '知识管理 · 本地笔记',
    blocks: [
      { type: 'h2', text: '一个算例，一张索引' },
      { type: 'p', text: '工程文件留在原来的目录，笔记里只放路径、版本和少量截图。打开索引时，先看到这一轮想回答的问题。' },
      { type: 'h2', text: '我的模板' },
      { type: 'list', items: ['问题和对照组，各写一行。', '列出唯一改动的变量，数值旁边带上单位。', '附上结果文件路径和固定视角的截图。', '页尾写一句可以推翻当前解释的观察。'] },
      { type: 'callout', text: '有多台机器时，把盘符单独记在项目首页，其他笔记只写相对路径。' },
    ],
  },
  {
    slug: 'waiting-for-convergence', section: 'essays', date: '2026-12-03',
    title: '等残差下降的那个下午', summary: '风扇还在转，窗边的光已经挪过了半张桌子。',
    tags: ['研究日常', 'CFD'], minutes: 1,
    blocks: [
      { type: 'h2', text: '离开屏幕十分钟' },
      { type: 'p', text: '我盯着曲线看了很久，好像只要坐在这里，它就会降得快一点。第三次刷新以后，我决定去楼下走一圈。' },
      { type: 'quote', text: '回来时曲线没什么变化，倒是纸上多了一个问题。' },
      { type: 'p', text: '如果今天只能留下一个结果，我想看见哪一张图？我把答案画在草稿纸上，重新选了监测的位置。' },
    ],
  },
  {
    slug: 'mesh-comparison', section: 'tests', date: '2026-11-24',
    title: '加密网格之后，先看哪一条曲线？',
    summary: '两套网格的残差都降下来了，监测面的流量却没对齐。固定采样位置和时间窗后，才能看清变化发生在哪一段。',
    tags: ['CFD', '网格'], minutes: 2, detail: '2 套网格 · 1 个监测面 · 固定时间窗',
    blocks: [
      { type: 'h2', text: '先对齐比较条件' },
      { type: 'p', text: '以下是虚构算例的记录方式。两组都在相同物理位置取截面，沿同一法向积分，记录相同时间段内的平均流量。' },
      { type: 'code', language: 'TOML', text: '# 演示参数，不用于实际求解\nplane_z_m = 0.025\ntime_step_s = 0.0005\nsample_window_s = [2.0, 3.0]\nmesh_cells = [480000, 960000]' },
      { type: 'h2', text: '把差异写清楚' },
      { type: 'table', caption: '示例监测值', headers: ['网格', '单元数', '平均流量（kg/s）'], rows: [['基准', '48 万', '0.100'], ['加密', '96 万', '0.103']] },
      { type: 'callout', text: '按基准值计算，两组相差 3%。仅凭两套网格无法断言已达到网格无关。' },
    ],
  },
  {
    slug: 'release-notes', section: 'notes', date: '2026-11-16',
    title: '读 AI 更新日志时，先找一个旧问题', summary: '让新版重做一道上次答错的题。',
    tags: ['AI Agent', '调试'], minutes: 1,
    blocks: [
      { type: 'h2', text: '留一份旧考卷' },
      { type: 'p', text: '每次遇到典型误判，我会把输入、期望输出和判分办法一起存好。等到更新时，最想知道的就是那一步还会不会出错。' },
      { type: 'p', text: '假如新版找对了行号，就再换一个文件名试一次。这样能区分记住了例子和理解了问题。' },
    ],
  },
  {
    slug: 'subscription-ledger', section: 'tools', date: '2026-10-09',
    title: '订阅台账', summary: '续费前回看一个月里真正省下的步骤。',
    tags: ['订阅', '工作流'], minutes: 1, detail: '效率管理 · 自建清单',
    blocks: [
      { type: 'h2', text: '每次只记三件事' },
      { type: 'list', items: ['最近一次打开它，具体完成了什么？', '没有它，原来的办法要多走几步？', '下一次续费前，是否还有同类任务？'] },
      { type: 'p', text: '我把最常用的功能填在价格前面。到了月底，空白的那一行往往最值得重新考虑。' },
    ],
  },
  {
    slug: 'paper-notebook', section: 'essays', date: '2025-12-28',
    title: '一本写到最后一页的实验本', summary: '回头翻的时候，页边的小问号比结论更耐看。',
    tags: ['笔记', '研究日常'], minutes: 1,
    blocks: [
      { type: 'h2', text: '从末页读起' },
      { type: 'p', text: '最后一页只有两行，写着下周要重画的图。翻回第一页，当时还在为同一张图的横轴该选什么而犹豫。' },
      { type: 'p', text: '我把几个没有答案的问题抄到了新本子的扉页。这一次，给每一个问号都留出一小块空白。' },
    ],
  },
]

export const posts = entries.map(entry => {
  const section = sections.find(item => item.id === entry.section)
  if (!section) throw new Error('未配置板块 ' + entry.section)
  return { ...entry, section, href: '#/post/' + entry.slug }
}).sort((a, b) => b.date.localeCompare(a.date))

export type Post = typeof posts[number]

export function tagsOf(items: Post[]) {
  const counts = new Map<string, number>()
  for (const tag of items.flatMap(post => post.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1])
}

export function byDate(items: Post[], length: 4 | 7) {
  // Map 保持传入的倒序，避免对象的年份键被按整数升序重排。
  const groups = new Map<string, Post[]>()
  for (const post of items) {
    const date = post.date.slice(0, length)
    if (!groups.has(date)) groups.set(date, [])
    groups.get(date)!.push(post)
  }
  return [...groups]
}

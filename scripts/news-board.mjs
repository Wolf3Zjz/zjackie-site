#!/usr/bin/env node
// 哨兵消息上贴：核实后的资讯一条命令进看板。
// 用法: node scripts/news-board.mjs --title "标题" --url "https://..." --source "Bloomberg" [--text "原文摘录"] [--summary "现成摘要"] [--push]
// 资讯口径（2026-12-18 正正拍板）：资讯与快讯不同，快讯需筛选、资讯不用——赛琳娜发一条登记一条，
// 不设重要门槛、不设每天条数上限；右栏显示最近三天全部、横条只滚当天（UI 过滤）。
// 摘要口径（2026-12-18 正正定版）：资讯可经 Grok 生成摘要，但每天严格上限 5 条，
// 超限自动改布鲁斯摘要（--summary 传入布鲁斯/赛琳娜上报的现成摘要）；用量逐条记录。
// Grok 经 custom.xai 连接器 helper 调用，密钥只在注册连接里，绝不落代码/仓库。
// 调用失败时退回 --summary 或标题本身，summaryBy 如实标注，绝不冒充 Grok 生成。
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const boardPath = join(root, 'public/news.json')

const args = {}
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a === '--push') args.push = true
  else if (a === '--no-grok') args.noGrok = true
  else if (a === '--important') args.important = true
  else if (a === '--refresh') args.refresh = true
  else if (a.startsWith('--')) args[a.slice(2)] = process.argv[++i]
}
if (!args.refresh && (!args.title || !args.url)) {
  console.error('需要 --title 和 --url（或 --refresh 只刷新现有条目摘要）')
  process.exit(2)
}


// 每日 Grok 摘要硬上限（Asia/Shanghai 日期）：用量文件逐条记录，并与看板当日
// 已登记的 Grok 条目取较大值，防用量文件丢失后超限。
const GROK_DAILY_LIMIT = 5
const usagePath = process.env.NEWS_GROK_USAGE ||
  join(process.env.HOME, 'workspace/custom-connectors/custom.xai/news-summary-usage.jsonl')
const shanghaiDay = (d = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(d)
function grokUsedToday(board) {
  const today = shanghaiDay()
  let recorded = 0
  if (existsSync(usagePath)) {
    recorded = readFileSync(usagePath, 'utf8').split('\n').filter(Boolean)
      .filter(line => { try { return JSON.parse(line).day === today } catch { return false } }).length
  }
  const onBoard = board.filter(item =>
    String(item.summaryBy || '').startsWith('Grok') &&
    shanghaiDay(new Date(item.publishedAt)) === today).length
  return Math.max(recorded, onBoard)
}
function recordGrokUse(title, model) {
  mkdirSync(dirname(usagePath), { recursive: true })
  appendFileSync(usagePath, JSON.stringify({
    day: shanghaiDay(), at: new Date().toISOString(), title, model,
  }) + '\n')
}

function grokSummary(title, source, text) {
  const model = process.env.XAI_MODEL || 'grok-4.7'
  const helper = join(process.env.HOME, 'workspace/custom-connectors/custom.xai/bin/xai.py')
  const out = execFileSync('python3', [helper, 'chat', '--model', model,
    '--system', '你是资讯编辑。用一到两句中文概括新闻，只写事实，不加评价，不超过90字。',
    '--user', `标题：${title}\n来源：${source || ''}\n原文摘录：${text || '（无）'}`],
    { encoding: 'utf8', timeout: 180000 })
  const data = JSON.parse(out.trim().split('\n').pop())
  if (!data.content) throw new Error('Grok API 返回空摘要')
  recordGrokUse(title, data.model || model)
  return { summary: data.content, summaryBy: `Grok（${data.model || model}）` }
}

const board = existsSync(boardPath) ? JSON.parse(readFileSync(boardPath, 'utf8')) : []

if (args.refresh) {
  // 只给现有条目重新生成真 Grok 摘要，不新增条目、不动发布时间；受每日 5 条上限约束。
  for (const item of board) {
    if (grokUsedToday(board) >= GROK_DAILY_LIMIT) {
      console.log('今日 Grok 摘要已达上限', GROK_DAILY_LIMIT, '条，跳过刷新:', item.title)
      continue
    }
    const { summary, summaryBy } = grokSummary(item.title, item.source, item.summary)
    item.summary = summary
    item.summaryBy = summaryBy
    console.log('已刷新摘要:', item.title, '|', summaryBy)
  }
  writeFileSync(boardPath, JSON.stringify(board, null, 2) + '\n')
  if (args.push) {
    const git = (...a) => execFileSync('git', a, { cwd: root, stdio: 'inherit' })
    git('add', 'public/news.json')
    git('commit', '-m', 'news: refresh summaries with Grok')
    git('push')
    console.log('已推送，GitHub Pages 自动部署后看板更新。')
  }
  process.exit(0)
}
if (board.some(item => item.url === args.url)) {
  console.log('已在看板，去重跳过:', args.url)
  process.exit(0)
}


let summary = args.summary || ''
let summaryBy = '布鲁斯'
const grokUsed = grokUsedToday(board)
if (!args.noGrok && grokUsed < GROK_DAILY_LIMIT) {
  try {
    ;({ summary, summaryBy } = grokSummary(args.title, args.source, args.text))
    console.log(`Grok 摘要用量：今日 ${grokUsed + 1}/${GROK_DAILY_LIMIT}`)
  } catch (err) {
    console.error('Grok 摘要失败，退回布鲁斯摘要:', err.message)
    if (!summary) { summary = args.title; summaryBy = '布鲁斯（标题）' }
  }
} else {
  if (!args.noGrok) console.log(`今日 Grok 摘要已达上限 ${GROK_DAILY_LIMIT} 条，改布鲁斯摘要。`)
  if (!summary) { summary = (args.text || args.title).slice(0, 90); summaryBy = '布鲁斯' }
}

const now = new Date()
const item = {
  id: now.toISOString().slice(0, 10) + '-' + Buffer.from(args.url).toString('base64url').slice(0, 12),
  title: args.title,
  summary,
  source: args.source || '资讯哨兵',
  url: args.url,
  publishedAt: now.toISOString(),
  summaryBy,
}
board.unshift(item)
const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000
const fresh = board.filter(entry => new Date(entry.publishedAt).getTime() >= cutoff)
writeFileSync(boardPath, JSON.stringify(fresh.slice(0, 100), null, 2) + '\n')
console.log('已上贴:', item.title, '| 摘要:', summaryBy)

if (args.push) {
  const git = (...a) => execFileSync('git', a, { cwd: root, stdio: 'inherit' })
  git('add', 'public/news.json')
  git('commit', '-m', `news: ${args.title.slice(0, 60)}`)
  git('push')
  console.log('已推送，GitHub Pages 自动部署后看板更新。')
}

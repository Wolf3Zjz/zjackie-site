#!/usr/bin/env node
// 哨兵消息上贴：核实后的资讯一条命令进看板。
// 用法: node scripts/news-board.mjs --title "标题" --url "https://..." --source "Bloomberg" [--text "原文摘录"] [--summary "现成摘要"] [--push]
// 看板只登记重要资讯：必须显式 --important，且标题/摘录命中传闻或小更新词直接拒绝。
// 数量限制：右栏最多 6 条（UI slice），每天最多新增 3 条，本脚本强制。
// 摘要调 Grok API（xAI），经 custom.xai 连接器 helper，密钥只在注册连接里，绝不落代码/仓库。
// 调用失败时退回 --summary 或标题本身，summaryBy 如实标注，绝不冒充 Grok 生成。
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const boardPath = join(root, 'public/news.json')

const args = {}
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a === '--push') args.push = true
  else if (a === '--important') args.important = true
  else if (a.startsWith('--')) args[a.slice(2)] = process.argv[++i]
}
if (!args.title || !args.url) {
  console.error('需要 --title 和 --url')
  process.exit(2)
}

const MINOR_OR_RUMOR = /传闻|据传|网传|未经证实|未官宣|小更新|例行更新|版本更新|bug ?修复|修复了|优化了|界面调整/i
if (!args.important) {
  console.error('拒绝上贴：看板只登记重要资讯，确认重要后加 --important')
  process.exit(3)
}
if (MINOR_OR_RUMOR.test(args.title + ' ' + (args.text || ''))) {
  console.error('拒绝上贴：疑似小更新或传闻，不进看板')
  process.exit(3)
}

function grokSummary() {
  const model = process.env.XAI_MODEL || 'grok-4.7'
  const helper = join(process.env.HOME, 'workspace/custom-connectors/custom.xai/bin/xai.py')
  const out = execFileSync('python3', [helper, 'chat', '--model', model,
    '--system', '你是资讯编辑。用一到两句中文概括新闻，只写事实，不加评价，不超过90字。',
    '--user', `标题：${args.title}\n来源：${args.source || ''}\n原文摘录：${args.text || '（无）'}`],
    { encoding: 'utf8', timeout: 180000 })
  const data = JSON.parse(out.trim().split('\n').pop())
  if (!data.content) throw new Error('Grok API 返回空摘要')
  return { summary: data.content, summaryBy: `Grok（${data.model || model}）` }
}

const board = existsSync(boardPath) ? JSON.parse(readFileSync(boardPath, 'utf8')) : []
if (board.some(item => item.url === args.url)) {
  console.log('已在看板，去重跳过:', args.url)
  process.exit(0)
}

const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' })
const addedToday = board.filter(item => (item.publishedAt || '').slice(0, 10) === today).length
if (addedToday >= 3) {
  console.error(`拒绝上贴：今天已新增 ${addedToday} 条，看板每天最多新增 3 条重要资讯`)
  process.exit(3)
}

let summary = args.summary || ''
let summaryBy = '编辑'
try {
  ;({ summary, summaryBy } = grokSummary())
} catch (err) {
  console.error('Grok 摘要失败，退回编辑摘要:', err.message)
  if (!summary) { summary = args.title; summaryBy = '标题（Grok 调用失败）' }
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

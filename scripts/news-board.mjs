#!/usr/bin/env node
// 哨兵消息上贴：核实后的资讯一条命令进看板。
// 用法: node scripts/news-board.mjs --title "标题" --url "https://..." --source "Bloomberg" [--text "原文摘录"] [--summary "现成摘要"] [--push]
// 摘要优先调 Grok API（xAI）；密钥只从环境变量 XAI_API_KEY 或安全配置 ~/.config/xai/api-key（0600）读，绝不落代码/仓库。
// 无密钥时退回 --summary 或标题本身，summaryBy 如实标注，绝不冒充 Grok 生成。
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const boardPath = join(root, 'public/news.json')

const args = {}
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i]
  if (a === '--push') args.push = true
  else if (a.startsWith('--')) args[a.slice(2)] = process.argv[++i]
}
if (!args.title || !args.url) {
  console.error('需要 --title 和 --url')
  process.exit(2)
}

function apiKey() {
  if (process.env.XAI_API_KEY) return process.env.XAI_API_KEY.trim()
  const p = join(homedir(), '.config/xai/api-key')
  if (existsSync(p)) return readFileSync(p, 'utf8').trim()
  return ''
}

async function grokSummary() {
  const key = apiKey()
  if (!key) return null
  const model = process.env.XAI_MODEL || 'grok-4-fast-non-reasoning'
  const res = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        { role: 'system', content: '你是资讯编辑。用一到两句中文概括新闻，只写事实，不加评价，不超过90字。' },
        { role: 'user', content: `标题：${args.title}\n来源：${args.source || ''}\n原文摘录：${args.text || '（无）'}` },
      ],
    }),
  })
  if (!res.ok) throw new Error(`Grok API ${res.status}: ${(await res.text()).slice(0, 200)}`)
  const data = await res.json()
  const text = data.choices?.[0]?.message?.content?.trim()
  if (!text) throw new Error('Grok API 返回空摘要')
  return { summary: text, summaryBy: `Grok（${model}）` }
}

const board = existsSync(boardPath) ? JSON.parse(readFileSync(boardPath, 'utf8')) : []
if (board.some(item => item.url === args.url)) {
  console.log('已在看板，去重跳过:', args.url)
  process.exit(0)
}

let summary = args.summary || ''
let summaryBy = '编辑'
try {
  const grok = await grokSummary()
  if (grok) ({ summary, summaryBy } = grok)
  else if (!summary) { summary = args.title; summaryBy = '标题（Grok 密钥未配置）' }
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
writeFileSync(boardPath, JSON.stringify(board.slice(0, 100), null, 2) + '\n')
console.log('已上贴:', item.title, '| 摘要:', summaryBy)

if (args.push) {
  const git = (...a) => execFileSync('git', a, { cwd: root, stdio: 'inherit' })
  git('add', 'public/news.json')
  git('commit', '-m', `news: ${args.title.slice(0, 60)}`)
  git('push')
  console.log('已推送，GitHub Pages 自动部署后看板更新。')
}

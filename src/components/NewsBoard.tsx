import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Radio } from 'lucide-react'
import { GlassLayer } from './liquid-glass'

export type NewsItem = {
  id: string
  title: string
  summary: string
  source: string
  url: string
  publishedAt: string
  summaryBy: string
}

// 实时更新：全站共用一个轮询器，每 60 秒带时间戳绕 CDN 缓存拉一次 news.json，
// 内容没变不触发重渲染（不打扰阅读/滚动动画），有新条目右栏与横条自动更新，
// 无需刷新页面。切回标签页时立即补拉一次。
const NEWS_POLL_MS = 60 * 1000
type NewsState = { items: NewsItem[] | null; failed: boolean }
let newsState: NewsState = { items: null, failed: false }
let newsSignature = ''
const newsListeners = new Set<() => void>()
let newsTimer: number | undefined

function loadNews() {
  fetch(import.meta.env.BASE_URL + 'news.json?t=' + Date.now(), { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((data: NewsItem[]) => {
      const signature = JSON.stringify(data)
      if (signature === newsSignature && !newsState.failed) return
      newsSignature = signature
      newsState = { items: data, failed: false }
      newsListeners.forEach(fn => fn())
    })
    .catch(() => {
      if (newsState.items || newsState.failed) return
      newsState = { items: null, failed: true }
      newsListeners.forEach(fn => fn())
    })
}

function useNews(): NewsState {
  const [, force] = useState(0)
  useEffect(() => {
    const listener = () => force(n => n + 1)
    newsListeners.add(listener)
    if (newsListeners.size === 1) {
      loadNews()
      newsTimer = window.setInterval(loadNews, NEWS_POLL_MS)
      document.addEventListener('visibilitychange', onVisible)
    }
    return () => {
      newsListeners.delete(listener)
      if (newsListeners.size === 0) {
        window.clearInterval(newsTimer)
        document.removeEventListener('visibilitychange', onVisible)
      }
    }
  }, [])
  return newsState
}

function onVisible() {
  if (document.visibilityState === 'visible') loadNews()
}

function stamp(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function NewsBoard() {
  const { items, failed } = useNews()
  return (
    <div className="collection">
      <div className="page-intro">
        <h1>实时资讯</h1>
        <p>哨兵盯梢国内外 AI 与科技动态，命中核实后自动上贴；摘要由 Grok 或布鲁斯撰写，Grok 每日上限 5 条。</p>
      </div>
      {failed && <p>资讯加载失败，刷新试试。</p>}
      {!items && !failed && <p className="muted">加载中…</p>}
      {items && items.length === 0 && <p>暂时没有新资讯。</p>}
      <ol className="news-board">
        {items?.map(item => (
          <li key={item.id} className="news-item">
            <time dateTime={item.publishedAt}>{stamp(item.publishedAt)}</time>
            <div>
              <a className="news-title" href={item.url} target="_blank" rel="noreferrer">
                {item.title}<ArrowUpRight size={15} />
              </a>
              <p>{item.summary}</p>
              <p className="muted">{item.source} · 摘要：{item.summaryBy}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function NewsStrip() {
  const { items } = useNews()
  // 横条只显示当天（本地日期）的资讯，有多少滚多少；当天没有则不显示横条
  const now = new Date()
  const list = (items ?? []).filter(item => {
    const d = new Date(item.publishedAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
  })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // 内容滚动轮播：多条资讯逐条上滚轮换，悬停/聚焦暂停方便点，
  // 尊重 prefers-reduced-motion（不自动滚动，只显示最新一条）
  useEffect(() => {
    if (list.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % list.length), 4000)
    return () => window.clearInterval(timer)
  }, [list.length, paused])
  if (list.length === 0) return null
  const current = list[index % list.length]
  return (
    // 同资讯卡：直接复刻 Hero「浏览最新实测」GlassButton 宿主（tinted + bg-primary
    // text-primary-foreground + GlassLayer pull，restHeight=48 绝对像素），
    // 颜色、质感、悬停/按压/拖拽动效、日夜模式与按钮完全一致。
    <a
      data-glass-host=""
      className="news-strip bg-primary text-primary-foreground"
      href="#/news"
      aria-label={`实时资讯：${current.title}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <GlassLayer material="tinted" pull restHeight={48} />
      <Radio size={16} />
      <span className="news-strip-label">实时资讯</span>
      <span className="news-strip-viewport" aria-hidden="true">
        <span
          className="news-strip-track"
          style={{ transform: `translateY(-${(index % list.length) * 1.5}em)` }}
        >
          {list.map(item => (
            <span key={item.id} className="news-strip-row">
              <span className="news-strip-title">{item.title}</span>
              <time dateTime={item.publishedAt}>{stamp(item.publishedAt)}</time>
            </span>
          ))}
        </span>
      </span>
      {list.length > 1 && (
        <span className="news-strip-dots" aria-hidden="true">
          {list.map((item, i) => (
            <span key={item.id} className={i === index % list.length ? 'is-active' : ''} />
          ))}
        </span>
      )}
    </a>
  )
}

// 首页右栏资讯板：位于热门标签/年份下方，压缩布局不挤正文。
// 显示最近三天全部条目（不设条数上限），超期自动下架，列表内部可滚动，每 60 秒自动更新。
export function NewsRail() {
  const { items, failed } = useNews()
  const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000
  const recent = (items ?? []).filter(item => new Date(item.publishedAt).getTime() >= cutoff)
  // sticky 吸附瞬间：哨兵越过 sticky 顶线（96px）即吸附，触发与悬停完全相同的
  // swell 膨胀（GlassLayer 的 nod：同弹簧、同幅度、同时长，无压扁回弹）
  const sentinelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [nod, setNod] = useState(0)
  // 滚轮接力：列表还能滚时只滚列表（吞掉超出余量，动量不串扰页面），
  // 到尽头后短暂锁定期防同一手势的惯性溢出，之后滚轮自然接力页面
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    let lockUntil = 0
    let lockStart = 0
    let lockDir = 0
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0) return
      const max = el.scrollHeight - el.clientHeight
      if (max <= 0) return
      const dy =
        e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * el.clientHeight : e.deltaY
      const dir = Math.sign(dy)
      const atEnd = dir > 0 ? el.scrollTop >= max - 1 : el.scrollTop <= 0
      if (atEnd) {
        if (dir === lockDir && performance.now() < lockUntil) {
          e.preventDefault()
          // 惯性事件续期，但总锁定期封顶 600ms，之后必接力页面
          lockUntil = Math.min(performance.now() + 200, lockStart + 600)
        }
        return // 尽头且不在锁定期：不截获，接力页面滚动
      }
      e.preventDefault()
      el.scrollTop += dy
      if (dir > 0 ? el.scrollTop >= max - 1 : el.scrollTop <= 0) {
        lockDir = dir
        lockStart = performance.now()
        lockUntil = lockStart + 200
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    let wasStuck: boolean | null = null
    const io = new IntersectionObserver(
      ([entry]) => {
        const stuck = !entry.isIntersecting && entry.boundingClientRect.top < 96
        if (wasStuck === false && stuck && window.matchMedia('(width >= 64rem)').matches) {
          setNod(n => n + 1)
        }
        wasStuck = stuck
      },
      { rootMargin: '-97px 0px 0px 0px', threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <>
    <div ref={sentinelRef} className="news-rail-sentinel" aria-hidden="true" />
    <aside className="news-rail" aria-label="实时资讯">
      {/* 直接复刻 Hero「浏览最新实测」GlassButton 的宿主代码：material="tinted" + bg-primary
          text-primary-foreground + GlassLayer pull，质感与悬停/按压/拖拽动效走同一引擎。
          restHeight=48 是按钮的绝对高度（h-12）：边缘厚度、高光、阴影、swell 幅度
          都按按钮的绝对像素绘制，不随卡片尺寸按比例放大（否则边会厚得不适）。 */}
      <div data-glass-host="" className="news-rail-card bg-primary text-primary-foreground">
        <GlassLayer material="tinted" pull restHeight={48} nod={nod} />
        <div className="news-rail-head">
          <span className="news-rail-live" aria-hidden="true" />
          <h2>实时资讯</h2>
          <a href="#/news">全部<ArrowRight size={14} /></a>
        </div>
        {failed && !items && <p className="muted">资讯加载失败，稍后自动重试。</p>}
        {!items && !failed && <p className="muted">加载中…</p>}
        <ol ref={listRef} className="news-rail-list">
          {recent.map((item, i) => (
            <li key={item.id} style={{ animationDelay: `${i * 70}ms` }}>
              <time dateTime={item.publishedAt}>{stamp(item.publishedAt)}</time>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.title}<ArrowUpRight size={13} />
              </a>
              <p>{item.summary}</p>
              <p className="news-rail-meta">{item.source} · 摘要：{item.summaryBy}</p>
            </li>
          ))}
        </ol>
        {items && recent.length === 0 && <p className="muted">最近三天暂无资讯。</p>}
        <p className="news-rail-foot">赛琳娜哨兵登记 · 摘要 Grok/布鲁斯</p>
      </div>
    </aside>
    </>
  )
}

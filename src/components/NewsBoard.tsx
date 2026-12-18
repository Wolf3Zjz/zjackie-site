import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Radio } from 'lucide-react'
import { GlassCard } from './liquid-glass'

export type NewsItem = {
  id: string
  title: string
  summary: string
  source: string
  url: string
  publishedAt: string
  summaryBy: string
}

function useNews() {
  const [items, setItems] = useState<NewsItem[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let alive = true
    const load = () => fetch(import.meta.env.BASE_URL + 'news.json?t=' + Date.now())
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: NewsItem[]) => { if (alive) { setItems(data); setFailed(false) } })
      .catch(() => { if (alive) setFailed(true) })
    load()
    const timer = window.setInterval(load, 5 * 60 * 1000)
    return () => { alive = false; window.clearInterval(timer) }
  }, [])
  return { items, failed }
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
        <p>哨兵盯梢国内外 AI 与科技动态，命中核实后自动上贴，摘要由 Grok 生成。</p>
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
  const latest = items?.[0]
  if (!latest) return null
  return (
    <a className="news-strip" href="#/news">
      <Radio size={16} />
      <span className="news-strip-label">实时资讯</span>
      <span className="news-strip-title">{latest.title}</span>
      <time dateTime={latest.publishedAt}>{stamp(latest.publishedAt)}</time>
    </a>
  )
}

// 首页右栏资讯板：位于热门标签/年份下方，压缩布局不挤正文。
// 只显示最近三天、最多 6 条，超期自动下架，列表内部可滚动，5 分钟自动刷新。
export function NewsRail() {
  const { items, failed } = useNews()
  const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000
  const recent = (items ?? []).filter(item => new Date(item.publishedAt).getTime() >= cutoff).slice(0, 6)
  // sticky 吸附碰撞：哨兵越过 sticky 顶线（96px）即吸附瞬间，触发液态玻璃弹性回弹
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [snapping, setSnapping] = useState(false)
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    let wasStuck: boolean | null = null
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        const stuck = !entry.isIntersecting && entry.boundingClientRect.top < 96
        if (wasStuck === false && stuck && window.matchMedia('(width >= 64rem)').matches) {
          setSnapping(false)
          requestAnimationFrame(() => setSnapping(true))
          window.clearTimeout(timer)
          timer = window.setTimeout(() => setSnapping(false), 780)
        }
        wasStuck = stuck
      },
      { rootMargin: '-97px 0px 0px 0px', threshold: 0 },
    )
    io.observe(el)
    return () => { io.disconnect(); window.clearTimeout(timer) }
  }, [])
  return (
    <>
    <div ref={sentinelRef} className="news-rail-sentinel" aria-hidden="true" />
    <aside className={`news-rail${snapping ? ' news-rail-snap' : ''}`} aria-label="实时资讯">
      {/* 液态玻璃强化版：比页眉胶囊更透（tint 0.24）、霜更厚（blur 7），
          打开卡片默认关掉的光照/边缘高光/色散，玻璃感靠引擎折射+CSS 高光带共同撑 */}
      <GlassCard
        live
        swell
        tint={0.24}
        blur={7}
        optics={{
          light: 1.25,
          cursorLight: true,
          rim: 1.6,
          rimWidth: 1.4,
          bevel: 1.4,
          fresnel: 1.7,
          inner: 1.3,
          reflection: 1.8,
          caustic: 1.4,
          mirror: 1.3,
          saturation: 1.9,
          refraction: 1.7,
          dispersion: 0.18,
          borderColor: '#ffffff',
          borderAlpha: 0.7,
          borderWidth: 1.2,
          outlineColor: '#2e5f87',
          outlineAlpha: 0.14,
          outlineWidth: 0.6,
          shadow: 1.25,
          dark: { tint: 0.34, borderAlpha: 0.65, outlineAlpha: 0.2 },
        }}
        className="news-rail-card"
      >
        <div className="news-rail-head">
          <span className="news-rail-live" aria-hidden="true" />
          <h2>实时资讯</h2>
          <a href="#/news">全部<ArrowRight size={14} /></a>
        </div>
        {failed && !items && <p className="muted">资讯加载失败，稍后自动重试。</p>}
        {!items && !failed && <p className="muted">加载中…</p>}
        <ol className="news-rail-list">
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
        {items && recent.length === 0 && <p className="muted">最近三天暂无重要资讯。</p>}
        <p className="news-rail-foot">只登记重要资讯 · 摘要由 Grok 生成</p>
      </GlassCard>
    </aside>
    </>
  )
}

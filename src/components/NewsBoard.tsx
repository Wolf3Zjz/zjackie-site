import { useEffect, useState } from 'react'
import { ArrowUpRight, Radio } from 'lucide-react'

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
    fetch(import.meta.env.BASE_URL + 'news.json?t=' + Date.now())
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: NewsItem[]) => { if (alive) setItems(data) })
      .catch(() => { if (alive) setFailed(true) })
    return () => { alive = false }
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

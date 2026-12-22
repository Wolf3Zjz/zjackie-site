import { useCallback, useEffect, useRef, useState } from 'react'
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

// 液态玻璃动效全端保留且与滑动同时成立（正正两轮实证：先是动效没了、
// 后是列表滑不动，要求同时保持）：swell/nod/按压弹簧不按 pointer 关，
// 触摸按下同样膨胀；触摸端只关按压白光（pressLight，整卡变白的元凶）与
// 拖拽拉扯（pull，会跟滚动手势抢），pressGrow=false 改为视觉层膨胀——
// 玻璃体在 canvas 里长大、宿主不 scale（宿主 scale 才会取消 iOS 原生滚动
// 手势），所以动效在、列表照样能滑。真鼠标保持原样全开（宿主跟随膨胀）。
function useFinePointer() {
  const [fine, setFine] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = () => setFine(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return fine
}

// 入视 nod：手机没有 hover，顶栏/资讯栏滑进视口时播一次 hover 同款 swell，
// 让玻璃动效在触摸端也看得见（之后靠按压膨胀）。每次进入视口播一次，
// 离开再回来重播；reduced-motion 时 GlassLayer 自己不播。
function useVisibleNod<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [nod, setNod] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let wasVisible = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) setNod(n => n + 1)
        wasVisible = entry.isIntersecting
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, nod }
}

function stamp(iso: string) {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

// 增量渲染（2026-12-22 正正反馈资讯太多开始卡）：三天口径不变、条目一条不少，
// 但首屏只渲染最近一页，滚近底部自动续载下一页。553 条全量挂 DOM 时每条都带
// 入场动画，滚动时 thumb 状态更新还会整表重渲染，手机上明显卡顿。
const RAIL_PAGE = 40
const BOARD_PAGE = 50
function usePagedCount(total: number, page: number) {
  const [count, setCount] = useState(page)
  // 新条目插入顶部时保持已展开范围，不把阅读位置打回首屏
  const prevTotal = useRef(total)
  useEffect(() => {
    if (total > prevTotal.current) setCount(c => c + (total - prevTotal.current))
    prevTotal.current = total
  }, [total])
  const loadMore = useCallback(() => setCount(c => Math.min(total, c + page)), [total, page])
  return { count: Math.min(count, total), loadMore, hasMore: count < total }
}
// 哨兵进入视口（提前一屏）自动续载；按钮兜底给键盘/无 IO 环境
function LoadMoreSentinel({ hasMore, remaining, onLoad, rootRef }: {
  hasMore: boolean; remaining: number; onLoad: () => void
  rootRef?: React.RefObject<HTMLElement | null>
}) {
  const ref = useRef<HTMLLIElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !hasMore) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) onLoad() },
      { root: rootRef?.current ?? null, rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [hasMore, onLoad, rootRef])
  if (!hasMore) return null
  return (
    <li ref={ref} className="news-load-more">
      <button type="button" onClick={onLoad}>加载更多（还有 {remaining} 条）</button>
    </li>
  )
}

export function NewsBoard() {
  const { items, failed } = useNews()
  const { count, loadMore, hasMore } = usePagedCount(items?.length ?? 0, BOARD_PAGE)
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
        {items?.slice(0, count).map(item => (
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
        <LoadMoreSentinel hasMore={hasMore} remaining={(items?.length ?? 0) - count} onLoad={loadMore} />
      </ol>
    </div>
  )
}

export function NewsStrip() {
  const { items } = useNews()
  const finePointer = useFinePointer()
  // 横条只显示当天（本地日期）的资讯，有多少滚多少；当天没有则不显示横条
  const now = new Date()
  const list = (items ?? []).filter(item => {
    const d = new Date(item.publishedAt)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
  })
  const [paused, setPaused] = useState(false)
  const { ref: stripRef, nod: stripNod } = useVisibleNod<HTMLAnchorElement>()
  if (list.length === 0) return null
  const current = list[0]
  // 左右滚动（marquee）：当天条目横向排成一条长带、复制一份无缝循环，
  // 标题完整不截断；悬停/聚焦暂停。时长随条目数缩放，保持匀速可读。
  const loop = [...list, ...list]
  return (
    <a
      ref={stripRef}
      data-glass-host=""
      className="news-strip bg-primary text-primary-foreground"
      href="#/news"
      aria-label={`实时资讯：${current.title}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <GlassLayer material="tinted" pull={finePointer} pressLight={finePointer} pressGrow={finePointer} restHeight={48} nod={stripNod} />
      <Radio size={16} />
      <span className="news-strip-label">实时资讯</span>
      <span className="news-strip-viewport" aria-hidden="true">
        <span
          className="news-strip-track"
          style={{
            animationDuration: `${Math.max(24, list.length * 7)}s`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {loop.map((item, i) => (
            <span key={`${item.id}-${i}`} className="news-strip-row">
              <span className="news-strip-title">{item.title}</span>
              <time dateTime={item.publishedAt}>{stamp(item.publishedAt)}</time>
              <span className="news-strip-sep">·</span>
            </span>
          ))}
        </span>
      </span>
    </a>
  )
}

// 首页右栏资讯板：位于热门标签/年份下方，压缩布局不挤正文。
// 显示最近三天全部条目（不设条数上限），超期自动下架，列表内部可滚动，每 60 秒自动更新。
export function NewsRail() {
  const { items, failed } = useNews()
  const finePointer = useFinePointer()
  const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000
  const recent = (items ?? []).filter(item => new Date(item.publishedAt).getTime() >= cutoff)
  const { count: railCount, loadMore: loadMoreRail, hasMore: railHasMore } = usePagedCount(recent.length, RAIL_PAGE)
  const visibleRecent = recent.slice(0, railCount)
  // sticky 吸附瞬间：哨兵越过 sticky 顶线（96px）即吸附，触发与悬停完全相同的
  // swell 膨胀（GlassLayer 的 nod：同弹簧、同幅度、同时长，无压扁回弹）
  const sentinelRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [nod, setNod] = useState(0)
  // 悬停卡片（正正定版）：鼠标悬停某条资讯时，该条后面出现圆角卡片，
  // 圆角与资讯板块一致（24px），背景色与资讯板块日夜配色对调
  // （--news-hover-bg：日间浅蓝、夜间深蓝，不用白卡/黑卡），
  // 动效复刻液态玻璃：卡片本身就是 GlassLayer tinted 宿主（同「浏览
  // 最新实测」按钮，restHeight=48 绝对像素），换条时 nod 触发与悬停
  // 完全相同的 swell 膨胀，卡片在条目间以弹簧曲线滑动。触摸设备
  // 无悬停不触发（matchMedia 把关 + CSS hover:none 隐藏），不误触。
  // 悬停标识用条目序号不用 item.id：同源资讯 id 会重复（URL 前缀截断），
  // 用 id 会让同 id 的其他条目一起翻色（正正截图指出）。
  const [hover, setHover] = useState<{ index: number; top: number; height: number } | null>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  // 悬停 swell 动效（正正追问动画没了）：此前卡片随 hover 挂载/卸载，
  // GlassLayer 的 nod 在挂载时不播（首次悬停无动效），换条时 nod 也只有
  // 按钮的 3.84px 绝对幅度、0.16 秒，且被列表边缘裁切，几乎看不见。
  // 改法：卡片常驻挂载（无悬停时淡出隐藏），每次进入/换条/滚动跟随换条
  // 都递增 swellCount，触发 GlassLayer 的 nod（按钮悬停同款 swell；
  // 不用 pulse 按压幅度——窄卡上 scale 冲到 1.065 会被列表裁切）并用 WAAPI 给卡面补一段可见的
  // scale 膨胀回弹（独立 scale 属性，不与引擎 transform 打架）。
  // 触摸按压浅蓝卡面：:active 在触摸滚动容器里不触发（浏览器等滚动判定），
  // 改 JS 记按压条目，pointerup/cancel（滚动接管）即清，松手恢复不变白。
  const [pressedIndex, setPressedIndex] = useState<number | null>(null)
  const hoverRef = useRef<{ index: number; top: number; height: number } | null>(null)
  const lastHoverRef = useRef<{ index: number; top: number; height: number } | null>(null)
  const hoverCardRef = useRef<HTMLDivElement>(null)
  const [swellCount, setSwellCount] = useState(0)
  const setHoverState = (h: { index: number; top: number; height: number } | null) => {
    hoverRef.current = h
    if (h) lastHoverRef.current = h
    setHover(h)
  }
  const playSwell = () => {
    // 延到下一帧：首次悬停时卡片刚挂载，当帧递增 nod 会被 GlassLayer
    // 当作挂载初值不播，WAAPI 也拿不到节点；下一帧两者都就绪
    requestAnimationFrame(() => {
      setSwellCount(c => c + 1)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // 幅度收小：引擎 nod 本身已把宿主 scale 推到约 1.04，WAAPI 只
      // 补一层轻微回弹（实测叠加峰值约 1.05），再大就被列表边缘裁掉
      hoverCardRef.current?.animate(
        [
          { scale: '0.995' },
          { scale: '1.007', offset: 0.45 },
          { scale: '1.002', offset: 0.72 },
          { scale: '1' },
        ],
        { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      )
    })
  }
  const showHover = (index: number, li: HTMLLIElement) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const prev = hoverRef.current
    if (prev && prev.index === index && prev.top === li.offsetTop && prev.height === li.offsetHeight) return
    setHoverState({ index, top: li.offsetTop, height: li.offsetHeight })
    if (!prev || prev.index !== index) playSwell()
  }
  // 滚动中悬停卡保持跟随（正正指出滚动时卡片动效消失）：滚轮滚动时
  // 光标不动、条目在光标下移动，浏览器不补发 mouseenter，旧卡随内容
  // 滚走。滚动事件里按光标位置重算光标下条目并把卡挪过去（nod 随
  // 序号变化重播 swell）；滚动期间给列表加 is-scrolling 关掉滑动过渡
  // 防拖尾，停滚 150ms 后恢复弹簧滑动。
  const scrollIdleRef = useRef<number | undefined>(undefined)
  const onListScroll = () => {
    const el = listRef.current
    const pointer = pointerRef.current
    if (!el) return
    el.classList.add('is-scrolling')
    window.clearTimeout(scrollIdleRef.current)
    scrollIdleRef.current = window.setTimeout(() => el.classList.remove('is-scrolling'), 150)
    if (!pointer) return
    const lis = el.querySelectorAll<HTMLLIElement>(':scope > li')
    for (let i = 0; i < lis.length; i++) {
      const rect = lis[i].getBoundingClientRect()
      if (pointer.y >= rect.top && pointer.y < rect.bottom && pointer.x >= rect.left && pointer.x < rect.right) {
        showHover(i, lis[i])
        return
      }
    }
    setHoverState(null)
  }
  // 滚动完全分开（正正定版）：光标在资讯卡上时滚轮只滚资讯列表，
  // 滚到尽头也不接力网页；网页滚动靠光标移出卡片。触摸/触控板
  // 动量链由 CSS overscroll-behavior: contain 隔断。
  useEffect(() => {
    const card = cardRef.current
    const el = listRef.current
    if (!card || !el) return
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0) return // Ctrl+滚轮缩放不拦
      if (el.scrollHeight - el.clientHeight <= 0) return // 列表不可滚时不截获
      e.preventDefault()
      const dy =
        e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * el.clientHeight : e.deltaY
      el.scrollTop += dy // 浏览器自动钳制到 [0, max]，超出余量直接吞掉
    }
    card.addEventListener('wheel', onWheel, { passive: false })
    return () => card.removeEventListener('wheel', onWheel)
  }, [])
  // 自定义短胶囊滚动条：原生 thumb 长度由可见比例决定、居中绘制的短胶囊
  // 行程走不满轨道（正正指出）。改自绘：44px 胶囊 top 按滚动进度映射到
  // 整个轨道行程（顶到底），可拖拽、点轨道跳转；原生滚动条隐藏。
  const THUMB_H = 44
  const [thumb, setThumb] = useState<{ top: number; show: boolean }>({ top: 0, show: false })
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const update = () => {
      const max = el.scrollHeight - el.clientHeight
      if (max <= 0) { setThumb(t => (t.show ? { top: 0, show: false } : t)); return }
      const travel = Math.max(0, el.clientHeight - THUMB_H)
      const top = (el.scrollTop / max) * travel
      setThumb(t => (t.show && Math.abs(t.top - top) < 0.5 ? t : { top, show: true }))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => { el.removeEventListener('scroll', update); ro.disconnect() }
  }, [railCount])
  const onTrackPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = listRef.current
    if (!el) return
    const track = e.currentTarget
    const rect = track.getBoundingClientRect()
    const travel = Math.max(1, rect.height - THUMB_H)
    const jump = (clientY: number, grabOffset: number) => {
      const ratio = Math.min(1, Math.max(0, (clientY - rect.top - grabOffset) / travel))
      el.scrollTop = ratio * (el.scrollHeight - el.clientHeight)
    }
    // 点在胶囊上：按抓取点拖；点在轨道空白：胶囊中心跳到点击处再拖
    const thumbTop = rect.top + thumb.top
    const grab = e.clientY >= thumbTop && e.clientY <= thumbTop + THUMB_H
      ? e.clientY - thumbTop : THUMB_H / 2
    jump(e.clientY, grab)
    track.setPointerCapture(e.pointerId)
    const move = (ev: PointerEvent) => jump(ev.clientY, grab)
    const up = () => {
      track.removeEventListener('pointermove', move)
      track.removeEventListener('pointerup', up)
    }
    track.addEventListener('pointermove', move)
    track.addEventListener('pointerup', up)
  }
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
  // 入视 nod（同顶栏）：资讯栏滑进视口播一次 swell，手机端在页面底部，
  // 滑到底就能看见玻璃膨胀；桌面端与 sticky 吸附 nod 共用同一计数。
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    let wasVisible = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) setNod(n => n + 1)
        wasVisible = entry.isIntersecting
      },
      { threshold: 0.2 },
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
      <div ref={cardRef} data-glass-host="" className="news-rail-card bg-primary text-primary-foreground">
        <GlassLayer material="tinted" pull={finePointer} pressLight={finePointer} pressGrow={finePointer} restHeight={48} nod={nod} />
        <div className="news-rail-head">
          <span className="news-rail-live" aria-hidden="true" />
          <h2>实时资讯</h2>
          <a href="#/news">全部<ArrowRight size={14} /></a>
        </div>
        {failed && !items && <p className="muted">资讯加载失败，稍后自动重试。</p>}
        {!items && !failed && <p className="muted">加载中…</p>}
        <div className="news-rail-scroll">
          <ol
            ref={listRef}
            className="news-rail-list"
            onMouseMove={e => { pointerRef.current = { x: e.clientX, y: e.clientY } }}
            onMouseLeave={() => { pointerRef.current = null; setHoverState(null) }}
            onScroll={onListScroll}
          >
            {/* 常驻挂载：无悬停时淡出隐藏（保留上次位置），这样首次进入
                也能播 swell（挂载即播的 nod/pulse 不会触发） */}
            {(hover ?? lastHoverRef.current) && (
              <div
                ref={hoverCardRef}
                data-glass-host=""
                aria-hidden="true"
                className={`news-rail-hover-card${hover ? ' is-visible' : ''}`}
                style={{
                  top: (hover ?? lastHoverRef.current)!.top,
                  height: (hover ?? lastHoverRef.current)!.height,
                }}
              >
                <GlassLayer material="tinted" pull={finePointer} pressLight={finePointer} pressGrow={finePointer} restHeight={48} nod={swellCount} />
              </div>
            )}
            {visibleRecent.map((item, i) => (
              <li
                key={`${item.id}-${i}`}
                className={[hover?.index === i ? 'is-hovered' : '', pressedIndex === i ? 'is-pressed' : ''].join(' ').trim() || undefined}
                style={{ animationDelay: `${Math.min(i, 10) * 70}ms` }}
                onMouseEnter={e => showHover(i, e.currentTarget)}
                onFocus={e => showHover(i, e.currentTarget)}
                onBlur={() => setHoverState(null)}
                onPointerDown={e => { if (e.pointerType !== 'mouse') setPressedIndex(i) }}
                onPointerUp={() => setPressedIndex(null)}
                onPointerCancel={() => setPressedIndex(null)}
                onPointerLeave={() => setPressedIndex(null)}
              >
                <time dateTime={item.publishedAt}>{stamp(item.publishedAt)}</time>
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.title}<ArrowUpRight size={13} />
                </a>
                <p>{item.summary}</p>
                <p className="news-rail-meta">{item.source} · 摘要：{item.summaryBy}</p>
              </li>
            ))}
            <LoadMoreSentinel hasMore={railHasMore} remaining={recent.length - railCount} onLoad={loadMoreRail} rootRef={listRef} />
          </ol>
          {thumb.show && (
            <div className="news-rail-track" aria-hidden="true" onPointerDown={onTrackPointer}>
              <div className="news-rail-thumb" style={{ transform: `translateY(${thumb.top}px)` }} />
            </div>
          )}
        </div>
        {items && recent.length === 0 && <p className="muted">最近三天暂无资讯。</p>}
        <p className="news-rail-foot">赛琳娜哨兵登记 · 摘要 Grok/布鲁斯</p>
      </div>
    </aside>
    </>
  )
}

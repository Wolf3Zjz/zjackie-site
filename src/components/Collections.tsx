import { useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesColumn, Clock3, Hash, CalendarDays, X } from 'lucide-react'
import { GlassButton } from './liquid-glass'
import { Flow } from './Flow'
import { posts, tagsOf, byDate, isBrief, type Post } from '@/content/posts'
import { NewsRail } from './NewsBoard'
import { sections, sectionPath, type Section } from '@/content/sections'
import { COVER_EDGES } from '@/content/coverEdges'
import { NewsStrip } from './NewsBoard'

function Hero() {
  const [expanded, setExpanded] = useState(false)
  const latest = posts.find(p => p.section.format === 'review')
  return (
    <section className="hero">
      <Flow />
      <div className="flex items-center gap-5">
        <h1>ZJackie</h1>
        <div className="bio-toggle" role="group" aria-label="简介长度">
          {['简短', '详细'].map((label, i) => (
            <button key={label} aria-pressed={expanded === Boolean(i)} onClick={() => setExpanded(Boolean(i))}>{label}</button>
          ))}
        </div>
      </div>
      <p>记录 AI 实测、<span className="whitespace-nowrap">CFD 工程实践、</span><span className="whitespace-nowrap">效率工具与日常随笔。</span></p>
      {expanded && <p className="bio">我在读流体机械方向的研究生，研究水轮机轴承里的油雾。这里也记录我怎样用 AI 读日志、写脚本，给每次试验留下一份可复查的笔记。</p>}
      <div className="flex items-center gap-5">
        {latest && (
          <GlassButton size="lg" material="tinted" asChild className="bg-primary text-primary-foreground" icon={<ArrowRight />}>
            <a href={latest.href}>浏览最新{latest.section.name}</a>
          </GlassButton>
        )}
        <a className="text-link" href="#/archive">标签归档 <ArrowUpRight size={16} /></a>
      </div>
    </section>
  )
}

function Shortcuts() {
  return (
    <nav className="shortcuts grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3" aria-label="按板块浏览">
      {sections.map(section => (
        <a key={section.id} className="rounded-xl border px-3.5 py-3" href={sectionPath(section)} data-format={section.format}>
          <span className="flex items-center gap-2">
            <section.icon size={19} strokeWidth={1.7} />
            <strong>{section.name}</strong>
            <span className="count ml-auto">{posts.filter(p => p.section === section).length} 篇</span>
          </span>
          <span className="muted">{section.description}</span>
        </a>
      ))}
    </nav>
  )
}

function indexPath(tag = '', year = '', path = '#/archive') {
  const query = new URLSearchParams()
  if (tag) query.set('tag', tag)
  if (year) query.set('year', year)
  return path + (query.size ? '?' + query : '')
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map(tag => <a href={indexPath(tag)} key={tag}><span>{tag}</span></a>)}
    </div>
  )
}

function Filters({ entries, active, link }: {
  entries: [string, number][], active: string, link: (value: string) => string
}) {
  return (
    <div className="tags filters">
      {entries.map(([label, count]) => (
        <a href={link(active === label ? '' : label)} key={label} aria-current={active === label ? 'true' : undefined}>
          <span>{label} <small>{count}</small></span>
        </a>
      ))}
    </div>
  )
}

function Index() {
  return (
    <aside className="index">
      <h2><Hash size={17} />热门标签</h2>
      <Filters entries={tagsOf(posts).slice(0, 8)} active="" link={tag => indexPath(tag)} />
      <h2><CalendarDays size={17} />按年份</h2>
      {byDate(posts, 4).map(([year, items]) => (
        <a className="year" key={year} href={indexPath('', year)}>{year}<span className="muted">{items.length} 篇</span></a>
      ))}
      <a className="text-link" href="#/archive">全部归档 <ArrowRight size={16} /></a>
      <NewsRail />
    </aside>
  )
}

// 首页封面：两侧按封面左右边缘色渐变填充（不用模糊图）。
// 边缘色预置、首帧即渲染，不依赖图片 onLoad（缓存命中时 onLoad 可能漏触发，
// 之前就是这样回退成近白底色、看着像没填充）；canvas 取样只作新封面的兜底修正。
function EntryCover({ href, cover }: { href: string, cover: string }) {
  const [edges, setEdges] = useState<[string, string] | null>(COVER_EDGES[cover] ?? null)
  const sample = (img: HTMLImageElement) => {
    // 只取样一次：ref 回调每次渲染都会重跑，若每次都 setEdges 会无限渲染循环
    // （刷新走缓存时图片立即 complete，页面直接冻住白屏、点不动）。
    if (img.dataset.sampled) return
    img.dataset.sampled = '1'
    try {
      const w = img.naturalWidth, h = img.naturalHeight
      if (!w || !h) return
      const strip = Math.max(2, Math.round(w * 0.01))
      const canvas = document.createElement('canvas')
      canvas.width = strip * 2
      canvas.height = 64
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(img, 0, 0, strip, h, 0, 0, strip, 64)
      ctx.drawImage(img, w - strip, 0, strip, h, strip, 0, strip, 64)
      const data = ctx.getImageData(0, 0, strip * 2, 64).data
      const avg = (x0: number) => {
        let r = 0, g = 0, b = 0, n = 0
        for (let y = 0; y < 64; y++) for (let x = x0; x < x0 + strip; x++) {
          const i = (y * strip * 2 + x) * 4
          r += data[i]; g += data[i + 1]; b += data[i + 2]; n++
        }
        return `rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})`
      }
      const next: [string, string] = [avg(0), avg(strip)]
      setEdges(prev => (prev && prev[0] === next[0] && prev[1] === next[1] ? prev : next))
    } catch { /* 取色失败就用默认底色 */ }
  }
  return (
    <a className="entry-cover" href={href} tabIndex={-1} aria-hidden="true"
      style={edges ? { '--cover-left': edges[0], '--cover-right': edges[1] } as CSSProperties : undefined}>
      <img src={import.meta.env.BASE_URL + cover} alt="" loading="lazy"
        ref={img => { if (img?.complete && img.naturalWidth) sample(img) }}
        onLoad={e => sample(e.currentTarget)} />
    </a>
  )
}

function RiverItem({ post }: { post: Post }) {
  const { section, title, href, date, summary, detail } = post
  const review = section.format === 'review'
  const tool = section.format === 'tool'
  const brief = isBrief(post)
  const format = brief ? 'brief' : post.kind === 'article' ? 'article' : section.format
  const stack = brief
    ? post.blocks.filter(block => block.type === 'image').slice(0, 3)
    : []
  const skillBadge = post.kind === 'skill'
    ? post.tags.includes('原创') ? '原创' : `精选 · ${post.skill?.source.replace(/^精选 · /, '') ?? '来源见详情'}`
    : null
  const deepOriginal = post.slug === 'skill-research-os-guide' || post.slug === 'skill-personalagent-setup'
  return (
    <article className="river-item" data-format={format}>
      <time dateTime={date}>{date.slice(5).replace('-', '.')}</time>
      <div className={`entry${deepOriginal ? ' entry-original-deep' : ''}`}>
        {brief ? (
          <div className="brief-row">
            <div className="brief-text">
              <a className="entry-link" href={href}>
                <span className="badge">{section.name}</span>
                <h3>{title}</h3>
              </a>
              <p className="brief-summary">{summary}</p>
            </div>
            {stack.length > 0 && (
              <span className="brief-stack" aria-hidden="true">
                {stack.map(block => block.type === 'image' && (
                  <img key={block.src} src={import.meta.env.BASE_URL + block.src} alt="" loading="lazy" />
                ))}
              </span>
            )}
          </div>
        ) : (
          <>
            {post.cover && <EntryCover href={href} cover={post.cover} />}
            <a className="entry-link" href={href}>
              <span className="badge">{section.name}</span>
              {skillBadge && <span className={`badge skill-origin-badge${post.tags.includes('原创') ? ' is-original' : ''}`}>{skillBadge}</span>}
              <h3>{title}</h3>
              {tool && <ArrowUpRight size={16} />}
            </a>
            <p>{summary}</p>
          </>
        )}
        {(review || post.kind === 'article') && (
          <>
            <div className="metric">
              {detail && <span><ChartNoAxesColumn size={16} />{detail}</span>}
              <span className="read-time"><Clock3 size={14} />{post.minutes} 分钟</span>
            </div>
            <Tags tags={post.tags} />
          </>
        )}
        {tool && <span className="tool-type">{detail}</span>}
      </div>
    </article>
  )
}

function River({ items }: { items: Post[] }) {
  return (
    <div>
      {byDate(items, 7).map(([month, group], i) => (
        <section className="month" key={month}>
          <h2>{i === 0 && '最近更新'}<span>{month.replace('-', ' · ')}</span></h2>
          {group.map(post => <RiverItem post={post} key={post.slug} />)}
        </section>
      ))}
    </div>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <NewsStrip />
      <Shortcuts />
      <div className="home-grid grid gap-10 lg:grid-cols-[minmax(0,1fr)_236px]">
        <River items={posts.filter(p => p.kind !== 'skill')} />
        <Index />
      </div>
    </>
  )
}

function Clear({ href }: { href: string }) {
  return <a className="text-link" href={href}><X size={15} />清除筛选</a>
}

export function SectionPage({ section, tag }: { section: Section, tag: string }) {
  const all = posts.filter(post => post.section === section)
  const items = all.filter(post => !tag || post.tags.includes(tag))
  const path = sectionPath(section)
  return (
    <div className="collection">
      <div className="page-intro">
        <h1>{section.name}</h1>
        <p>{section.description} · {items.length} 篇</p>
        {all.length > 0 && <Filters entries={tagsOf(all)} active={tag} link={value => indexPath(value, '', path)} />}
        {tag && <Clear href={path} />}
      </div>
      {items.length ? <River items={items} /> : <p>{tag ? '当前筛选下没有文章。' : '这个板块暂时还没有文章。'}</p>}
    </div>
  )
}

export function Archive({ year, tag }: { year: string, tag: string }) {
  const tagged = posts.filter(post => !tag || post.tags.includes(tag))
  const dated = posts.filter(post => !year || post.date.startsWith(year + '-'))
  const items = tagged.filter(post => dated.includes(post))
  return (
    <div className="collection">
      <div className="page-intro">
        <h1>标签归档</h1>
        <div className="filter-row">
          <h2>标签</h2>
          <Filters entries={tagsOf(dated)} active={tag} link={value => indexPath(value, year)} />
        </div>
        <div className="filter-row">
          <h2>年份</h2>
          <Filters entries={byDate(tagged, 4).map(([y, group]) => [y, group.length])}
            active={year} link={value => indexPath(tag, value)} />
        </div>
        <div className="flex gap-5 items-center muted min-h-11">共 {items.length} 篇 {(tag || year) && <Clear href="#/archive" />}</div>
      </div>
      {!items.length && <p>当前筛选下没有文章。</p>}
      {byDate(items, 4).map(([y, group]) => (
        <section className="archive-group" key={y}>
          <h2>{y}<ArrowDown size={15} /></h2>
          {group.map(post => (
            <a key={post.slug} href={post.href} data-format={isBrief(post) ? 'brief' : post.kind === 'article' ? 'article' : post.section.format}>
              <time dateTime={post.date}>{post.date.slice(5).replace('-', '.')}</time>
              <span className="badge">{post.section.name}</span>
              <strong>{post.title}</strong><span className="muted">{post.minutes} 分钟</span>
            </a>
          ))}
        </section>
      ))}
    </div>
  )
}

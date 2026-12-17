import { useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, List } from 'lucide-react'
import { posts, type Post, type Block } from '@/content/posts'
import { sectionPath } from '@/content/sections'
import { GlassButton } from './liquid-glass'
import { Tags } from './Collections'
import { COVER_EDGES } from '@/content/coverEdges'

function Code({ language, text }: { language: string, text: string }) {
  const [message, setMessage] = useState('复制')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('已复制')
    } catch {
      setMessage('请手动复制')
    }
  }
  return (
    <div className="code">
      <div className="flex items-center justify-between border-b px-4">
        {language}
        <button onClick={copy} aria-live="polite"><Copy size={15} />{message}</button>
      </div>
      <pre tabIndex={0}><code>{text}</code></pre>
    </div>
  )
}

function inline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`')
      ? <code key={i} className="inline-code">{part.slice(1, -1)}</code>
      : part)
}

function ArticleBlock({ block, index }: { block: Block, index: number }) {
  switch (block.type) {
    case 'h2':
    case 'h3': {
      const Heading = block.type
      return <Heading tabIndex={-1} id={'part-' + index}>{block.text}</Heading>
    }
    case 'p': return <p>{inline(block.text)}</p>
    case 'callout': return <div className="callout"><strong>{block.title ?? '核心结论'}</strong>{inline(block.text)}</div>
    case 'image':
      return (
        <figure className="article-figure">
          <img src={import.meta.env.BASE_URL + block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'divider':
    case 'signature':
      return <img className={block.type} src={import.meta.env.BASE_URL + block.src} alt={block.alt} loading="lazy" aria-hidden={block.alt === ''} />
    case 'quote': return <blockquote>{block.text}</blockquote>
    case 'code': return <Code language={block.language} text={block.text} />
    case 'list': return <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>
    case 'table':
      return (
        <div className="table-scroll" tabIndex={0}>
          <table>
            <caption>{block.caption}</caption>
            <thead><tr>{block.headers.map(cell => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
            <tbody>
              {block.rows.map(row => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={block.headers[i]}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

function Contents({ post }: { post: Post }) {
  const links = post.blocks.map((block, i) => {
    if (block.type !== 'h2' && block.type !== 'h3') return null
    return (
      <button className={block.type === 'h3' ? 'pl-4' : ''} key={i} onClick={() => {
        const heading = document.getElementById('part-' + i)
        heading?.focus({ preventScroll: true })
        heading?.scrollIntoView()
      }}>{block.text}</button>
    )
  })
  return (
    <>
      <aside className="toc hidden xl:block">
        <nav aria-label="文章目录"><strong><List size={16} />目录</strong>{links}</nav>
      </aside>
      <details className="xl:hidden">
        <summary>文章目录</summary>
        <nav aria-label="文章目录">{links}</nav>
      </details>
    </>
  )
}

function BriefCards({ blocks }: { blocks: Block[] }) {
  const images = blocks.filter(b => b.type === 'image')
  if (!images.length) return null
  return (
    <div className="brief-cards">
      {images.map((block, i) => block.type === 'image' && (
        <a key={i} href={import.meta.env.BASE_URL + block.src} target="_blank" rel="noreferrer">
          <img src={import.meta.env.BASE_URL + block.src} alt={block.alt} loading="lazy" />
        </a>
      ))}
    </div>
  )
}

export function Article({ post }: { post: Post }) {
  const brief = post.section.format === 'brief'
  const blocks = post.blocks.filter((block, i) =>
    !(i === 0 && block.type === 'image' && block.src === post.cover))
  const position = posts.indexOf(post)
  const older = posts[position + 1]
  const newer = posts[position - 1]
  const score = (p: Post) => Number(p.section === post.section) + p.tags.filter(t => post.tags.includes(t)).length
  const related = posts.filter(p => p !== post && p !== older && p !== newer)
    .sort((a, b) => score(b) - score(a)).slice(0, 3)
  return (
    <article className="reading">
      <nav className="crumbs" aria-label="面包屑">
        <a href="#/">ZJackie</a> / <a href={sectionPath(post.section)}>{post.section.name}</a>
      </nav>
      {!brief && post.cover && <img className="article-cover" src={import.meta.env.BASE_URL + post.cover} alt=""
        style={COVER_EDGES[post.cover] ? { '--cover-left': COVER_EDGES[post.cover][0], '--cover-right': COVER_EDGES[post.cover][1] } as CSSProperties : undefined} />}
      <h1>{post.title}</h1>
      <div className="meta">
        <time dateTime={post.date}>{post.date}</time> · {post.minutes} 分钟{post.sample ? ' · 示例占位内容' : ''}
      </div>
      <Tags tags={post.tags} />
      <Contents post={post} />
      <div className="prose">
        {/* 快讯的 summary 是正文首段的截取，详情页只渲染正文，避免重复段落 */}
        {!brief && <p>{post.summary}</p>}
        {brief
          ? <>{blocks.filter(b => b.type !== 'image').map((block, i) => <ArticleBlock key={i} index={i} block={block} />)}<BriefCards blocks={blocks} /></>
          : blocks.map((block, i) => <ArticleBlock key={i} index={i} block={block} />)}
      </div>
      <Tags tags={post.tags} />
      <nav className="siblings" aria-label="相邻文章">
        {older && <a href={older.href}><span><ArrowLeft size={14} />上一篇</span>{older.title}</a>}
        {newer && <a className="col-start-2 text-right" href={newer.href}><span className="justify-end">下一篇<ArrowRight size={14} /></span>{newer.title}</a>}
      </nav>
      {related.length > 0 && (
        <section className="related">
          <h2>延伸阅读</h2>
          {related.map(item => <a href={item.href} key={item.slug}>{item.title}<ArrowUpRight size={15} /></a>)}
        </section>
      )}
      <GlassButton size="lg" material="tinted" className="bg-primary text-primary-foreground"
        asChild iconPosition="start" icon={<ArrowLeft />}>
        <a href={sectionPath(post.section)}>返回{post.section.name}</a>
      </GlassButton>
    </article>
  )
}

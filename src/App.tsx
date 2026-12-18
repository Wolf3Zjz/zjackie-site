import { useLayoutEffect, useSyncExternalStore } from 'react'
import { ArrowUp } from 'lucide-react'
import { sections, sectionPath } from './content/sections'
import { posts } from './content/posts'
import { Header, Backdrop } from './components/Header'
import { Home, Archive, SectionPage } from './components/Collections'
import { Article } from './components/Article'
import { NewsBoard, NewsRail } from './components/NewsBoard'

// 由路由统一回顶，避免浏览器在后退时再次恢复旧滚动位置。
history.scrollRestoration = 'manual'

function subscribe(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

function resolve(hash: string) {
  const [path, query] = hash.split('?')
  const params = new URLSearchParams(query)
  const tag = params.get('tag') || ''
  const year = params.get('year') || ''
  if (path === '#/') return { title: '', tab: path, view: <Home /> }
  if (path === '#/news') return { title: '实时资讯', tab: path, view: <NewsBoard /> }
  if (path === '#/archive') {
    return { title: '标签归档', tab: null, view: <Archive tag={tag} year={year} /> }
  }
  const section = sections.find(s => sectionPath(s) === path)
  if (section) return { title: section.name, tab: path, view: <SectionPage section={section} tag={tag} /> }
  const post = posts.find(p => p.href === path)
  if (post) return { title: post.title, tab: null, view: <Article post={post} /> }
  return {
    title: '未找到页面', tab: null,
    view: <div className="page-intro"><h1>未找到页面</h1><a href="#/">返回首页</a></div>,
  }
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash || '#/')
  const { title, tab, view } = resolve(hash)
  useLayoutEffect(() => {
    document.title = title ? title + ' · ZJackie' : 'ZJackie'
    window.scrollTo(0, 0)
  }, [hash, title])

  return (
    <>
      <Backdrop />
      <Header tab={tab} />
      <main key={hash} className="wrap">{view}</main>
      {tab !== '#/news' && <NewsRail />}
      <footer className="wrap flex items-center justify-between">
        <span>© ZJackie</span>
        <button onClick={() => window.scrollTo(0, 0)}>回到顶部 <ArrowUp size={15} /></button>
      </footer>
    </>
  )
}

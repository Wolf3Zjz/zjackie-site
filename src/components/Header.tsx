import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Archive, ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassTabs } from './liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from './liquid-glass/glass-dropdown-menu'
import { navigation } from '@/content/sections'
import { posts } from '@/content/posts'

const desktop = matchMedia('(min-width: 48rem)')
function listen(update: () => void) {
  desktop.addEventListener('change', update)
  return () => desktop.removeEventListener('change', update)
}

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg width="100%" height="100%" data-glass-skip="">
        <defs>
          <pattern id="mesh" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="currentColor" strokeWidth=".8" fill="none" />
            <circle cx="1" cy="1" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mesh)" />
      </svg>
    </div>
  )
}

function SearchDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const terms = query.trim().toLowerCase().split(/\s+/)
  const results = posts.filter(post => {
    const text = [post.title, post.summary, post.section.name, ...post.tags].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })

  useEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    modal.querySelector('input')?.focus()
    return () => modal.close()
  }, [])

  return (
    <dialog aria-label="站内搜索" ref={dialog} onCancel={close}
      onKeyDown={event => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
          event.preventDefault()
          close()
        }
      }}
      onClick={event => { if (event.target === dialog.current) close() }}>
      <div className="search-body">
        <div className="flex items-center gap-3 border-b px-4 py-2">
          <Search size={21} />
          <input type="search" aria-label="搜索文章" placeholder="搜索标题、摘要或标签"
            value={query} onChange={event => setQuery(event.target.value)} />
          <button className="justify-center" onClick={close} aria-label="关闭搜索"><X size={20} /></button>
        </div>
        <div className="results">
          <p role="status">{results.length ? '找到 ' + results.length + ' 篇' : '没有匹配的文章，换个关键词试试。'}</p>
          {results.map(post => (
            <a href={post.href} key={post.slug} onClick={close}>
              <span className="muted shrink-0">{post.section.name}</span>
              {post.title}<ArrowUpRight className="ml-auto shrink-0" size={16} />
            </a>
          ))}
        </div>
      </div>
    </dialog>
  )
}

function go(path: string) {
  if (location.hash === path) window.scrollTo(0, 0)
  else location.hash = path
}

export function Header({ tab }: { tab: string | null }) {
  const wide = useSyncExternalStore(listen, () => desktop.matches)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [search, setSearch] = useState(false)
  const glassTimer = useRef<number | null>(null)
  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('zjackie-theme', next ? 'dark' : 'light')
    } catch { /* 无存储权限时，仅在当前页面生效 */ }
    const refreshGlass = () => {
      document.querySelectorAll('[data-glass-host]').forEach(el => {
        el.dispatchEvent(new Event('glass-measure'))
      })
    }
    // 立即重采 --glass-tint；160ms 后跨过引擎 120ms 节流窗，刷新 clear 玻璃背景快照。
    refreshGlass()
    if (glassTimer.current !== null) window.clearTimeout(glassTimer.current)
    glassTimer.current = window.setTimeout(() => {
      glassTimer.current = null
      refreshGlass()
    }, 160)
  }
  useEffect(() => () => {
    if (glassTimer.current !== null) window.clearTimeout(glassTimer.current)
  }, [])
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement && event.target.closest('input,textarea,[contenteditable]')) return
      if (event.key === '/' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        setSearch(true)
      }
    }
    const close = () => setSearch(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', close)
    }
  }, [])

  const currentHash = (location.hash || '#/').split('?')[0]
  const actions = (
    <GlassButtonGroup size="lg" material="clear" tint={0.42} className="actions" aria-label="站点工具">
      <GlassButtonGroupItem aria-label="站内搜索" title="搜索 (Ctrl + K)" onClick={() => setSearch(true)}><Search /></GlassButtonGroupItem>
      {wide && <GlassButtonGroupItem aria-label="标签归档" title="标签归档" onClick={() => go('#/archive')}><Archive /></GlassButtonGroupItem>}
      <GlassButtonGroupItem aria-label={dark ? '切换浅色模式' : '切换深色模式'} title="切换主题" onClick={toggleTheme}>
        {dark ? <Sun /> : <Moon />}
      </GlassButtonGroupItem>
    </GlassButtonGroup>
  )

  return (
    <>
      <header className="sticky top-0 z-40">
        <nav aria-label="主导航" className="wrap masthead">
          <a className="brand" href="#/">ZJackie<span /></a>
          {wide ? (
            <>
              <GlassTabs size="lg" aria-label="文章板块" options={navigation} value={tab}
                className="site-tabs" highlightClassName="bg-white dark:bg-[#101820] dark:ring-1 dark:ring-[#6FA8CF] shadow-sm" onValueChange={go} />
              {actions}
            </>
          ) : (
            <div className="mobile-actions">
              {actions}
              <GlassDropdownMenu tempo="quick">
                <GlassDropdownMenuTrigger aria-label="导航菜单" className="menu-trigger">
                  <Menu size={18} />
                </GlassDropdownMenuTrigger>
                <GlassDropdownMenuContent align="end" sideOffset={10} className="site-menu">
                  {[...navigation, { label: '归档', value: '#/archive' }].map(item => {
                    const active = item.value === '#/archive' ? currentHash === '#/archive' : tab === item.value
                    return (
                      <GlassDropdownMenuItem
                        key={item.value}
                        className="min-h-11"
                        data-active={active ? '' : undefined}
                        onSelect={() => go(item.value)}
                      >
                        <span>{item.label}</span>
                        {active && <span className="menu-dot" aria-hidden="true" />}
                      </GlassDropdownMenuItem>
                    )
                  })}
                </GlassDropdownMenuContent>
              </GlassDropdownMenu>
            </div>
          )}
        </nav>
      </header>
      {search && <SearchDialog close={() => setSearch(false)} />}
    </>
  )
}

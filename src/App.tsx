import { GlassButton } from '@/components/liquid-glass'

export default function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-br from-sky-200 via-white to-amber-100">
      <h1 className="text-4xl font-semibold tracking-tight">ZJackie</h1>
      <p className="text-neutral-600">骨架已就绪，页面设计待定。</p>
      <GlassButton>开始</GlassButton>
    </main>
  )
}

import { FlaskConical, Telescope, Toolbox, Feather } from 'lucide-react'

export const sections = [
  { id: 'tests', name: '实测', description: 'AI 对比与工程验证', format: 'review', icon: FlaskConical },
  { id: 'notes', name: '观察', description: '技术动态与短评', format: 'brief', icon: Telescope },
  { id: 'tools', name: '工具箱', description: '软件、订阅与工作流', format: 'tool', icon: Toolbox },
  { id: 'essays', name: '随笔', description: '研究之外的日常', format: 'essay', icon: Feather },
] as const

export type Section = typeof sections[number]
export const sectionPath = (section: Section) => '#/section/' + section.id
export const navigation = [
  { value: '#/', label: '全部' },
  { value: '#/news', label: '资讯' },
  ...sections.map(section => ({ value: sectionPath(section), label: section.name })),
]

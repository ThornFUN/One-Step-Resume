export type ThemeId = 'modern' | 'sidebar' | 'header' | 'classic' | 'minimal'

export interface ThemeMeta {
  id: ThemeId
  name: string
  description: string
  accentColor: string
  tagColor: string
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'modern',
    name: '现代简约',
    description: '单栏蓝色，清爽专业',
    accentColor: '#2563eb',
    tagColor: '#dbeafe',
  },
  {
    id: 'sidebar',
    name: '侧边栏',
    description: '深蓝侧栏，双栏布局',
    accentColor: '#1e3a5f',
    tagColor: '#93c5fd',
  },
  {
    id: 'header',
    name: '顶部标题',
    description: '大标题头部，图标分节',
    accentColor: '#0369a1',
    tagColor: '#e0f2fe',
  },
  {
    id: 'classic',
    name: '经典居中',
    description: '居中标题，区块标题栏',
    accentColor: '#1d4ed8',
    tagColor: '#eff6ff',
  },
  {
    id: 'minimal',
    name: '极简风格',
    description: '灰色图标，极简排版',
    accentColor: '#374151',
    tagColor: '#f3f4f6',
  },
]

export const DEFAULT_THEME: ThemeId = 'modern'

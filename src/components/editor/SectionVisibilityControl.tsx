import type { SectionVisibility } from '../../types/resume'

interface Props {
  data: SectionVisibility
  onChange: (data: SectionVisibility) => void
}

const SECTIONS: { key: keyof SectionVisibility; label: string }[] = [
  { key: 'jobTarget', label: '求职意向' },
  { key: 'summary', label: '自我介绍' },
  { key: 'educations', label: '教育背景' },
  { key: 'workExperiences', label: '工作经历' },
  { key: 'projects', label: '项目经验' },
  { key: 'skills', label: '技能特长' },
  { key: 'awards', label: '荣誉证书' },
  { key: 'interests', label: '兴趣爱好' },
]

export default function SectionVisibilityControl({ data, onChange }: Props) {
  const toggle = (key: keyof SectionVisibility) =>
    onChange({ ...data, [key]: !data[key] })

  return (
    <div className="px-4 py-3 border-b">
      <div className="text-xs text-gray-600 mb-2 font-medium">模块显示</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        {SECTIONS.map(({ key, label }) => (
          <label key={key} className="flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={data[key]}
              onChange={() => toggle(key)}
              className="w-3.5 h-3.5 accent-blue-600"
            />
            <span className="text-xs text-gray-700">{label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

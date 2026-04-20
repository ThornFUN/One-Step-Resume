import { Plus, Trash2 } from 'lucide-react'
import type { WorkExperience } from '../../types/resume'

interface Props {
  data: WorkExperience[]
  onChange: (data: WorkExperience[]) => void
}

export default function WorkExperienceForm({ data, onChange }: Props) {
  const addExp = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), company: '', position: '', startDate: '', endDate: '', isCurrent: false, bullets: [''] }
    ])
  }

  const updateExp = (id: string, field: keyof WorkExperience, value: unknown) => {
    onChange(data.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const updateBullet = (id: string, index: number, value: string) => {
    const exp = data.find((e) => e.id === id)!
    const bullets = exp.bullets.map((b, i) => (i === index ? value : b))
    updateExp(id, 'bullets', bullets)
  }

  const addBullet = (id: string) => {
    const exp = data.find((e) => e.id === id)!
    updateExp(id, 'bullets', [...exp.bullets, ''])
  }

  const removeBullet = (id: string, index: number) => {
    const exp = data.find((e) => e.id === id)!
    updateExp(id, 'bullets', exp.bullets.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      {data.map((exp) => (
        <div key={exp.id} className="p-3 border rounded-md space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">工作经历</span>
            <button onClick={() => onChange(data.filter((e) => e.id !== exp.id))} className="text-red-500 hover:text-red-700">
              <Trash2 size={16} />
            </button>
          </div>
          <input type="text" placeholder="公司" value={exp.company}
            onChange={(e) => updateExp(exp.id, 'company', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm" />
          <input type="text" placeholder="职位/部门" value={exp.position}
            onChange={(e) => updateExp(exp.id, 'position', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm" />
          <div className="flex gap-2">
            <input type="text" placeholder="开始时间" value={exp.startDate}
              onChange={(e) => updateExp(exp.id, 'startDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm" />
            <input type="text" placeholder="结束时间" value={exp.endDate}
              disabled={exp.isCurrent}
              onChange={(e) => updateExp(exp.id, 'endDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm disabled:bg-gray-100" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={exp.isCurrent}
              onChange={(e) => updateExp(exp.id, 'isCurrent', e.target.checked)} />
            至今
          </label>
          <div className="space-y-2">
            <span className="text-xs text-gray-500">工作内容（每条一行）</span>
            {exp.bullets.map((bullet, i) => (
              <div key={i} className="flex gap-1">
                <input type="text" value={bullet}
                  onChange={(e) => updateBullet(exp.id, i, e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-md text-sm" />
                <button onClick={() => removeBullet(exp.id, i)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button onClick={() => addBullet(exp.id)} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800">
              <Plus size={14} /> 添加条目
            </button>
          </div>
        </div>
      ))}
      <button onClick={addExp} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800">
        <Plus size={16} /> 添加工作经历
      </button>
    </div>
  )
}

import type { Skill } from '../../types/resume'

interface Props {
  data: Skill[]
  onChange: (data: Skill[]) => void
}

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export default function SkillsForm({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: genId(), name: '', level: 80 }])
  const remove = (id: string) => onChange(data.filter((s) => s.id !== id))
  const update = (id: string, patch: Partial<Skill>) =>
    onChange(data.map((s) => (s.id === id ? { ...s, ...patch } : s)))

  return (
    <div className="space-y-3">
      {data.map((skill) => (
        <div key={skill.id} className="border rounded-md p-3 space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={skill.name}
              placeholder="技能名称"
              onChange={(e) => update(skill.id, { name: e.target.value })}
              className="flex-1 px-3 py-1.5 border rounded-md text-sm"
            />
            <button
              onClick={() => remove(skill.id)}
              className="px-2 py-1.5 text-red-500 hover:bg-red-50 rounded-md text-sm"
            >
              删除
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 w-12">熟练度</span>
            <input
              type="range"
              min={0}
              max={100}
              value={skill.level}
              onChange={(e) => update(skill.id, { level: Number(e.target.value) })}
              className="flex-1"
            />
            <span className="text-xs text-gray-700 w-8 text-right">{skill.level}%</span>
          </div>
        </div>
      ))}
      <button
        onClick={add}
        className="w-full py-2 border-2 border-dashed border-gray-300 text-gray-500 text-sm rounded-md hover:border-blue-400 hover:text-blue-500 transition-colors"
      >
        + 添加技能
      </button>
    </div>
  )
}

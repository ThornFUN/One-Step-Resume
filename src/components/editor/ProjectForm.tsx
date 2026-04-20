import { Plus, Trash2 } from 'lucide-react'
import type { Project } from '../../types/resume'

interface Props {
  data: Project[]
  onChange: (data: Project[]) => void
}

export default function ProjectForm({ data, onChange }: Props) {
  const addProject = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), name: '', startDate: '', endDate: '', isCurrent: false, tags: [], description: '' }
    ])
  }

  const updateProject = (id: string, field: keyof Project, value: unknown) => {
    onChange(data.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  }

  return (
    <div className="space-y-4">
      {data.map((proj) => (
        <div key={proj.id} className="p-3 border rounded-md space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">项目经验</span>
            <button onClick={() => onChange(data.filter((p) => p.id !== proj.id))} className="text-red-500 hover:text-red-700">
              <Trash2 size={16} />
            </button>
          </div>
          <input type="text" placeholder="项目名称" value={proj.name}
            onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm" />
          <input type="text" placeholder="标签（逗号分隔，如：前端负责人,React）" value={proj.tags.join(',')}
            onChange={(e) => updateProject(proj.id, 'tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))}
            className="w-full px-3 py-2 border rounded-md text-sm" />
          <div className="flex gap-2">
            <input type="text" placeholder="开始时间" value={proj.startDate}
              onChange={(e) => updateProject(proj.id, 'startDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm" />
            <input type="text" placeholder="结束时间" value={proj.endDate}
              disabled={proj.isCurrent}
              onChange={(e) => updateProject(proj.id, 'endDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm disabled:bg-gray-100" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={proj.isCurrent}
              onChange={(e) => updateProject(proj.id, 'isCurrent', e.target.checked)} />
            至今
          </label>
          <textarea placeholder="项目描述" value={proj.description} rows={4}
            onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm resize-none" />
        </div>
      ))}
      <button onClick={addProject} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800">
        <Plus size={16} /> 添加项目经验
      </button>
    </div>
  )
}

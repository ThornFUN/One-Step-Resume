import { Plus, Trash2 } from 'lucide-react'
import type { Education } from '../../types/resume'

interface Props {
  data: Education[]
  onChange: (data: Education[]) => void
}

export default function EducationForm({ data, onChange }: Props) {
  const addEducation = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), school: '', major: '', degree: '', startDate: '', endDate: '' }
    ])
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(data.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  const removeEducation = (id: string) => {
    onChange(data.filter((edu) => edu.id !== id))
  }

  return (
    <div className="space-y-4">
      {data.map((edu) => (
        <div key={edu.id} className="p-3 border rounded-md space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">教育经历</span>
            <button
              onClick={() => removeEducation(edu.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <input
            type="text"
            placeholder="学校"
            value={edu.school}
            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm"
          />
          <input
            type="text"
            placeholder="专业"
            value={edu.major}
            onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm"
          />
          <input
            type="text"
            placeholder="学历（本科/硕士...）"
            value={edu.degree}
            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
            className="w-full px-3 py-2 border rounded-md text-sm"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="开始时间"
              value={edu.startDate}
              onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm"
            />
            <input
              type="text"
              placeholder="结束时间"
              value={edu.endDate}
              onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
              className="flex-1 px-3 py-2 border rounded-md text-sm"
            />
          </div>
        </div>
      ))}
      <button
        onClick={addEducation}
        className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
      >
        <Plus size={16} /> 添加教育经历
      </button>
    </div>
  )
}

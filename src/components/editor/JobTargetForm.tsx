import type { JobTarget } from '../../types/resume'

interface Props {
  data: JobTarget
  onChange: (data: JobTarget) => void
}

export default function JobTargetForm({ data, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">期望职位</label>
        <input
          type="text"
          value={data.position}
          placeholder="如：高级前端工程师"
          onChange={(e) => onChange({ ...data, position: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">期望城市</label>
        <input
          type="text"
          value={data.city}
          placeholder="如：北京"
          onChange={(e) => onChange({ ...data, city: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-sm font-medium">期望薪资</label>
          <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showSalary}
              onChange={(e) => onChange({ ...data, showSalary: e.target.checked })}
              className="rounded"
            />
            显示
          </label>
        </div>
        <input
          type="text"
          value={data.salary}
          placeholder="如：25k-35k"
          onChange={(e) => onChange({ ...data, salary: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-sm font-medium">到岗时间</label>
          <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
            <input
              type="checkbox"
              checked={data.showAvailability}
              onChange={(e) => onChange({ ...data, showAvailability: e.target.checked })}
              className="rounded"
            />
            显示
          </label>
        </div>
        <input
          type="text"
          value={data.availability}
          placeholder="如：1个月内"
          onChange={(e) => onChange({ ...data, availability: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
    </div>
  )
}

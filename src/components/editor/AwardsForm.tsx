import type { Award } from '../../types/resume'

interface Props {
  data: Award[]
  onChange: (data: Award[]) => void
}

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export default function AwardsForm({ data, onChange }: Props) {
  const add = () => onChange([...data, { id: genId(), content: '' }])
  const remove = (id: string) => onChange(data.filter((a) => a.id !== id))
  const update = (id: string, content: string) =>
    onChange(data.map((a) => (a.id === id ? { ...a, content } : a)))

  return (
    <div className="space-y-3">
      {data.map((award) => (
        <div key={award.id} className="flex gap-2">
          <input
            type="text"
            value={award.content}
            placeholder="如：2023年度优秀员工"
            onChange={(e) => update(award.id, e.target.value)}
            className="flex-1 px-3 py-2 border rounded-md text-sm"
          />
          <button
            onClick={() => remove(award.id)}
            className="px-2 text-red-500 hover:bg-red-50 rounded-md text-sm"
          >
            删除
          </button>
        </div>
      ))}
      <button
        onClick={add}
        className="w-full py-2 border-2 border-dashed border-gray-300 text-gray-500 text-sm rounded-md hover:border-blue-400 hover:text-blue-500 transition-colors"
      >
        + 添加荣誉
      </button>
    </div>
  )
}

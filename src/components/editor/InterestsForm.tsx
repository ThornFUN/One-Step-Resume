import { useState } from 'react'

interface Props {
  data: string[]
  onChange: (data: string[]) => void
}

export default function InterestsForm({ data, onChange }: Props) {
  const [input, setInput] = useState('')

  const add = () => {
    const trimmed = input.trim()
    if (!trimmed || data.includes(trimmed)) return
    onChange([...data, trimmed])
    setInput('')
  }

  const remove = (item: string) => onChange(data.filter((i) => i !== item))

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      add()
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          placeholder="输入兴趣爱好，按 Enter 添加"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-2 border rounded-md text-sm"
        />
        <button
          onClick={add}
          className="px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
        >
          添加
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.map((item) => (
          <span
            key={item}
            className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
          >
            {item}
            <button
              onClick={() => remove(item)}
              className="text-blue-400 hover:text-blue-700 leading-none"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

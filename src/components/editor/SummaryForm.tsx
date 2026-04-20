interface Props {
  data: string
  onChange: (data: string) => void
}

export default function SummaryForm({ data, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">自我介绍</label>
      <textarea
        value={data}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        className="w-full px-3 py-2 border rounded-md text-sm resize-none"
        placeholder="简要介绍自己的技能、经验和优势..."
      />
    </div>
  )
}

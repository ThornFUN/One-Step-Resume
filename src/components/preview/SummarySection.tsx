import SectionTitle from './SectionTitle'

interface Props {
  data: string
}

export default function SummarySection({ data }: Props) {
  if (!data.trim()) return null
  return (
    <div className="mb-3">
      <SectionTitle title="自我介绍" />
      <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{data}</p>
    </div>
  )
}

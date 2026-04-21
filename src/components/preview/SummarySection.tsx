import SectionTitle from './SectionTitle'

interface Props {
  data: string
}

export default function SummarySection({ data }: Props) {
  if (!data.trim()) return null
  return (
    <div className="mb-3">
      <SectionTitle title="自我介绍" />
      <p className="text-sm whitespace-pre-line leading-relaxed" style={{ color: 'var(--resume-body)' }}>{data}</p>
    </div>
  )
}

import SectionTitle from './SectionTitle'
import type { Education } from '../../types/resume'

interface Props {
  data: Education[]
}

export default function EducationSection({ data }: Props) {
  if (!data.length) return null
  return (
    <div className="mb-3">
      <SectionTitle title="教育背景" />
      {data.map((edu) => (
        <div key={edu.id} className="flex items-baseline justify-between text-sm mb-1">
          <div className="flex items-baseline gap-3">
            <span className="font-semibold" style={{ color: 'var(--resume-heading)' }}>{edu.school}</span>
            <span style={{ color: 'var(--resume-body)' }}>{edu.major}</span>
            <span style={{ color: 'var(--resume-body)' }}>{edu.degree}</span>
          </div>
          <span className="shrink-0 ml-4" style={{ color: 'var(--resume-muted)' }}>
            {edu.startDate} — {edu.endDate}
          </span>
        </div>
      ))}
    </div>
  )
}

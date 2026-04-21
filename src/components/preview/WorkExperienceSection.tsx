import SectionTitle from './SectionTitle'
import type { WorkExperience } from '../../types/resume'

interface Props {
  data: WorkExperience[]
}

export default function WorkExperienceSection({ data }: Props) {
  if (!data.length) return null
  return (
    <div className="mb-3">
      <SectionTitle title="工作经历" />
      {data.map((exp) => (
        <div key={exp.id} className="mb-2 resume-section-item">
          <div className="flex items-baseline justify-between mb-1">
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-sm" style={{ color: 'var(--resume-heading)' }}>{exp.company}</span>
              <span className="text-sm" style={{ color: 'var(--resume-body)' }}>{exp.position}</span>
            </div>
            <span className="text-xs shrink-0 ml-4" style={{ color: 'var(--resume-muted)' }}>
              {exp.startDate} — {exp.isCurrent ? '至今' : exp.endDate}
            </span>
          </div>
          <ul className="list-disc list-inside space-y-0.5">
            {exp.bullets.map((bullet, i) => (
              <li key={i} className="text-sm leading-relaxed" style={{ color: 'var(--resume-body)' }}>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

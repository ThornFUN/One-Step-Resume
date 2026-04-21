import SectionTitle from './SectionTitle'
import type { Project } from '../../types/resume'

interface Props {
  data: Project[]
}

export default function ProjectSection({ data }: Props) {
  if (!data.length) return null
  return (
    <div className="mb-3">
      <SectionTitle title="项目经验" />
      {data.map((proj) => (
        <div key={proj.id} className="mb-3 resume-section-item">
          <div className="flex items-baseline justify-between mb-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm" style={{ color: 'var(--resume-heading)' }}>{proj.name}</span>
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 rounded font-medium"
                  style={{ backgroundColor: 'var(--resume-tag-bg)', color: 'var(--resume-tag-text)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-xs shrink-0 ml-4" style={{ color: 'var(--resume-muted)' }}>
              {proj.startDate} — {proj.isCurrent ? '至今' : proj.endDate}
            </span>
          </div>
          <p className="text-sm whitespace-pre-line leading-relaxed" style={{ color: 'var(--resume-body)' }}>
            {proj.description}
          </p>
        </div>
      ))}
    </div>
  )
}

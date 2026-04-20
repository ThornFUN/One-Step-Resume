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
              <span className="font-semibold text-gray-900 text-sm">{proj.name}</span>
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-gray-500 text-xs shrink-0 ml-4">
              {proj.startDate} — {proj.isCurrent ? '至今' : proj.endDate}
            </span>
          </div>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
            {proj.description}
          </p>
        </div>
      ))}
    </div>
  )
}

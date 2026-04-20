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
              <span className="font-semibold text-gray-900 text-sm">{exp.company}</span>
              <span className="text-gray-600 text-sm">{exp.position}</span>
            </div>
            <span className="text-gray-500 text-xs shrink-0 ml-4">
              {exp.startDate} — {exp.isCurrent ? '至今' : exp.endDate}
            </span>
          </div>
          <ul className="list-disc list-inside space-y-0.5">
            {exp.bullets.map((bullet, i) => (
              <li key={i} className="text-sm text-gray-700 leading-relaxed">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

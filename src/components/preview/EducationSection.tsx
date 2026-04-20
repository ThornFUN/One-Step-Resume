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
            <span className="font-semibold text-gray-900">{edu.school}</span>
            <span className="text-gray-700">{edu.major}</span>
            <span className="text-gray-600">{edu.degree}</span>
          </div>
          <span className="text-gray-500 shrink-0 ml-4">
            {edu.startDate} — {edu.endDate}
          </span>
        </div>
      ))}
    </div>
  )
}

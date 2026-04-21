import { Phone, Mail, Github, BookOpen } from 'lucide-react'
import type { PersonalInfo } from '../../types/resume'

interface Props {
  data: PersonalInfo
}

export default function PersonalInfoSection({ data }: Props) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--resume-heading)' }}>{data.name}</h1>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm" style={{ color: 'var(--resume-body)' }}>
          {data.phone && (
            <div className="flex items-center gap-1.5">
              <Phone size={13} className="shrink-0" style={{ color: 'var(--resume-muted)' }} />
              <span>{data.phone}</span>
            </div>
          )}
          {data.email && (
            <div className="flex items-center gap-1.5">
              <Mail size={13} className="shrink-0" style={{ color: 'var(--resume-muted)' }} />
              <span>{data.email}</span>
            </div>
          )}
          {data.github && (
            <div className="flex items-center gap-1.5">
              <Github size={13} className="shrink-0" style={{ color: 'var(--resume-muted)' }} />
              <a href={data.github} className="hover:underline truncate" style={{ color: 'var(--resume-accent-text)' }}>
                {data.github}
              </a>
            </div>
          )}
          {data.zhihu && (
            <div className="flex items-center gap-1.5">
              <BookOpen size={13} className="shrink-0" style={{ color: 'var(--resume-muted)' }} />
              <a href={data.zhihu} className="hover:underline truncate" style={{ color: 'var(--resume-accent-text)' }}>
                {data.zhihu}
              </a>
            </div>
          )}
        </div>
      </div>
      {data.avatar && (
        <img
          src={data.avatar}
          alt="头像"
          className="w-20 h-20 rounded-full object-cover ml-4 shrink-0"
        />
      )}
    </div>
  )
}

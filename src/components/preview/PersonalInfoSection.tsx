import { Phone, Mail, Github, BookOpen } from 'lucide-react'
import type { PersonalInfo } from '../../types/resume'

interface Props {
  data: PersonalInfo
}

export default function PersonalInfoSection({ data }: Props) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{data.name}</h1>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700">
          {data.phone && (
            <div className="flex items-center gap-1.5">
              <Phone size={13} className="text-gray-500 shrink-0" />
              <span>{data.phone}</span>
            </div>
          )}
          {data.email && (
            <div className="flex items-center gap-1.5">
              <Mail size={13} className="text-gray-500 shrink-0" />
              <span>{data.email}</span>
            </div>
          )}
          {data.github && (
            <div className="flex items-center gap-1.5">
              <Github size={13} className="text-gray-500 shrink-0" />
              <a href={data.github} className="text-blue-600 hover:underline truncate">
                {data.github}
              </a>
            </div>
          )}
          {data.zhihu && (
            <div className="flex items-center gap-1.5">
              <BookOpen size={13} className="text-gray-500 shrink-0" />
              <a href={data.zhihu} className="text-blue-600 hover:underline truncate">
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

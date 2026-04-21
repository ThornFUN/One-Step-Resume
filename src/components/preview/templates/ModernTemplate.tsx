import { Phone, Mail, Github, BookOpen, MapPin, User, Briefcase, Calendar } from 'lucide-react'
import type { ResumeData } from '../../../types/resume'

interface Props {
  data: ResumeData
}

export default function ModernTemplate({ data }: Props) {
  const { personalInfo, summary, educations, workExperiences, projects, jobTarget, skills, awards, interests, sectionVisibility: sv } = data

  return (
    <div className="p-8 bg-white text-gray-900 leading-relaxed">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2 text-blue-600">{personalInfo.name}</h1>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700">
            {personalInfo.phone && (
              <div className="flex items-center gap-1.5">
                <Phone size={13} className="text-gray-400" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.email && (
              <div className="flex items-center gap-1.5">
                <Mail size={13} className="text-gray-400" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.age && (
              <div className="flex items-center gap-1.5">
                <User size={13} className="text-gray-400" />
                <span>{personalInfo.age}岁 / {personalInfo.gender}</span>
              </div>
            )}
            {personalInfo.city && (
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-gray-400" />
                <span>{personalInfo.city}</span>
              </div>
            )}
            {personalInfo.workYears && (
              <div className="flex items-center gap-1.5">
                <Briefcase size={13} className="text-gray-400" />
                <span>{personalInfo.workYears}年经验</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-1.5">
                <Github size={13} className="text-gray-400" />
                <span className="text-blue-600 truncate">{personalInfo.github}</span>
              </div>
            )}
          </div>
        </div>
        {personalInfo.avatar && (
          <img src={personalInfo.avatar} alt="头像" className="w-20 h-20 rounded-full object-cover ml-4" />
        )}
      </div>

      {/* Job Target */}
      {sv.jobTarget && jobTarget.position && (
        <div className="resume-section-item mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1">求职意向</h2>
          <div className="h-px bg-blue-200 mb-2" />
          <div className="text-sm text-gray-700 flex flex-wrap gap-x-4 gap-y-1">
            <span>职位：{jobTarget.position}</span>
            <span>城市：{jobTarget.city}</span>
            {jobTarget.showSalary && <span>薪资：{jobTarget.salary}</span>}
            {jobTarget.showAvailability && <span>到岗：{jobTarget.availability}</span>}
          </div>
        </div>
      )}

      {/* Summary */}
      {sv.summary && summary && (
        <div className="resume-section-item mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1">自我介绍</h2>
          <div className="h-px bg-blue-200 mb-2" />
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{summary}</p>
        </div>
      )}

      {/* Skills */}
      {sv.skills && skills.length > 0 && (
        <div className="resume-section-item mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1">技能特长</h2>
          <div className="h-px bg-blue-200 mb-2" />
          <div className="space-y-2">
            {skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-3">
                <span className="text-sm text-gray-700 w-32">{skill.name}</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${skill.level}%` }} />
                </div>
                <span className="text-xs text-gray-500 w-10 text-right">{skill.level}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {sv.educations && educations.length > 0 && (
        <div className="mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1 section-title">教育背景</h2>
          <div className="h-px bg-blue-200 mb-2" />
          {educations.map((edu) => (
            <div key={edu.id} className="resume-section-item mb-2 last:mb-0">
              <div className="flex justify-between items-baseline text-sm">
                <span className="font-medium text-gray-900">{edu.school}</span>
                <span className="text-gray-500 text-xs">{edu.startDate} - {edu.endDate}</span>
              </div>
              <div className="text-sm text-gray-600">{edu.major} · {edu.degree}</div>
            </div>
          ))}
        </div>
      )}

      {/* Work Experience */}
      {sv.workExperiences && workExperiences.length > 0 && (
        <div className="mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1 section-title">工作经历</h2>
          <div className="h-px bg-blue-200 mb-2" />
          {workExperiences.map((work) => (
            <div key={work.id} className="resume-section-item mb-3 last:mb-0">
              <div className="flex justify-between items-baseline text-sm mb-1">
                <span className="font-medium text-gray-900">{work.company} · {work.position}</span>
                <span className="text-gray-500 text-xs">{work.startDate} - {work.isCurrent ? '至今' : work.endDate}</span>
              </div>
              <ul className="list-disc list-outside pl-5 text-sm text-gray-700 space-y-0.5">
                {work.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {sv.projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1 section-title">项目经验</h2>
          <div className="h-px bg-blue-200 mb-2" />
          {projects.map((proj) => (
            <div key={proj.id} className="resume-section-item mb-3 last:mb-0">
              <div className="flex justify-between items-baseline text-sm mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">{proj.name}</span>
                  {proj.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">{tag}</span>
                  ))}
                </div>
                <span className="text-gray-500 text-xs">{proj.startDate} - {proj.isCurrent ? '至今' : proj.endDate}</span>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{proj.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Awards */}
      {sv.awards && awards.length > 0 && (
        <div className="resume-section-item mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1">荣誉证书</h2>
          <div className="h-px bg-blue-200 mb-2" />
          <ul className="list-disc list-outside pl-5 text-sm text-gray-700 space-y-0.5">
            {awards.map((award) => (
              <li key={award.id}>{award.content}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Interests */}
      {sv.interests && interests.length > 0 && (
        <div className="resume-section-item mb-4">
          <h2 className="text-base font-bold text-gray-900 mb-1">兴趣爱好</h2>
          <div className="h-px bg-blue-200 mb-2" />
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span key={interest} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">{interest}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

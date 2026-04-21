import { Phone, Mail, Github, MapPin, User, Briefcase, Target, Award as AwardIcon, Heart } from 'lucide-react'
import type { ResumeData } from '../../../types/resume'

interface Props {
  data: ResumeData
}

export default function HeaderTemplate({ data }: Props) {
  const { personalInfo, summary, educations, workExperiences, projects, jobTarget, skills, awards, interests, sectionVisibility: sv } = data

  return (
    <div className="p-8 bg-white text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-blue-500">
        <div>
          <h1 className="text-3xl font-bold text-blue-600 mb-2">{personalInfo.name}</h1>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            {personalInfo.age && <span>{personalInfo.age}岁 · {personalInfo.gender}</span>}
            {personalInfo.city && <span className="flex items-center gap-1"><MapPin size={11} />{personalInfo.city}</span>}
            {personalInfo.workYears && <span className="flex items-center gap-1"><Briefcase size={11} />{personalInfo.workYears}年经验</span>}
            {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={11} />{personalInfo.phone}</span>}
            {personalInfo.email && <span className="flex items-center gap-1"><Mail size={11} />{personalInfo.email}</span>}
            {personalInfo.github && <span className="flex items-center gap-1"><Github size={11} />{personalInfo.github}</span>}
          </div>
        </div>
        {personalInfo.avatar && (
          <img src={personalInfo.avatar} alt="头像" className="w-24 h-24 rounded-lg object-cover border-2 border-blue-500" />
        )}
      </div>

      {/* Job Target */}
      {sv.jobTarget && jobTarget.position && (
        <div className="resume-section-item mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <Target size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">求职意向</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            <div className="text-xs text-gray-700 flex flex-wrap gap-x-4 gap-y-1">
              <span>职位：{jobTarget.position}</span>
              <span>城市：{jobTarget.city}</span>
              {jobTarget.showSalary && <span>薪资：{jobTarget.salary}</span>}
              {jobTarget.showAvailability && <span>到岗：{jobTarget.availability}</span>}
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      {sv.summary && summary && (
        <div className="resume-section-item mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <User size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">自我介绍</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            <p className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">{summary}</p>
          </div>
        </div>
      )}

      {/* Skills */}
      {sv.skills && skills.length > 0 && (
        <div className="resume-section-item mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <Briefcase size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">技能特长</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-28">{skill.name}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                  <span className="text-xs text-gray-500 w-10 text-right">{skill.level}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Education */}
      {sv.educations && educations.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <AwardIcon size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">教育背景</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            {educations.map((edu) => (
              <div key={edu.id} className="resume-section-item mb-2 last:mb-0">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-gray-900">{edu.school}</span>
                  <span className="text-gray-500">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-xs text-gray-600">{edu.major} · {edu.degree}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Work Experience */}
      {sv.workExperiences && workExperiences.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <Briefcase size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">工作经历</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            {workExperiences.map((work) => (
              <div key={work.id} className="resume-section-item mb-3 last:mb-0">
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="font-medium text-gray-900">{work.company} · {work.position}</span>
                  <span className="text-gray-500">{work.startDate} - {work.isCurrent ? '至今' : work.endDate}</span>
                </div>
                <ul className="list-disc list-outside pl-5 text-xs text-gray-700 space-y-0.5">
                  {work.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {sv.projects && projects.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <Target size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">项目经验</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            {projects.map((proj) => (
              <div key={proj.id} className="resume-section-item mb-3 last:mb-0">
                <div className="flex justify-between text-xs mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-gray-900">{proj.name}</span>
                    {proj.tags.map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded">{tag}</span>
                    ))}
                  </div>
                  <span className="text-gray-500">{proj.startDate} - {proj.isCurrent ? '至今' : proj.endDate}</span>
                </div>
                <p className="text-xs text-gray-700 whitespace-pre-wrap">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {sv.awards && awards.length > 0 && (
        <div className="resume-section-item mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <AwardIcon size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">荣誉证书</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            <ul className="list-disc list-outside pl-5 text-xs text-gray-700 space-y-0.5">
              {awards.map((award) => <li key={award.id}>{award.content}</li>)}
            </ul>
          </div>
        </div>
      )}

      {/* Interests */}
      {sv.interests && interests.length > 0 && (
        <div className="resume-section-item mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <Heart size={14} className="text-white" />
            </div>
            <h2 className="text-sm font-bold text-gray-900">兴趣爱好</h2>
            <div className="flex-1 h-px bg-blue-200" />
          </div>
          <div className="pl-9">
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span key={interest} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">{interest}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

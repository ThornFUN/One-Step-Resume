import { Phone, Mail, Github, MapPin, User, Briefcase } from 'lucide-react'
import type { ResumeData } from '../../../types/resume'

interface Props {
  data: ResumeData
}

function SidebarSection({ title }: { title: string }) {
  return (
    <div className="mb-3">
      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-200 mb-1">{title}</h3>
      <div className="h-px bg-blue-600" />
    </div>
  )
}

function MainSection({ title }: { title: string }) {
  return (
    <div className="mb-2">
      <h2 className="text-sm font-bold text-gray-900 border-l-4 border-blue-600 pl-2">{title}</h2>
    </div>
  )
}

export default function SidebarTemplate({ data }: Props) {
  const { personalInfo, summary, educations, workExperiences, projects, jobTarget, skills, awards, interests, sectionVisibility: sv } = data

  return (
    <div className="flex bg-white text-gray-900 min-h-full">
      {/* Sidebar */}
      <div className="w-52 shrink-0 bg-[#1e3a5f] text-white p-5 flex flex-col gap-4">
        {/* Avatar + Name */}
        <div className="text-center">
          {personalInfo.avatar ? (
            <img src={personalInfo.avatar} alt="头像" className="w-20 h-20 rounded-full object-cover mx-auto mb-2 border-2 border-blue-400" />
          ) : (
            <div className="w-20 h-20 rounded-full bg-blue-700 mx-auto mb-2 flex items-center justify-center text-2xl font-bold text-white">
              {personalInfo.name?.[0] || '?'}
            </div>
          )}
          <div className="text-base font-bold">{personalInfo.name}</div>
          {personalInfo.workYears && (
            <div className="text-xs text-blue-300 mt-0.5">{personalInfo.workYears}年经验</div>
          )}
        </div>

        {/* Contact */}
        <div>
          <SidebarSection title="联系方式" />
          <div className="space-y-1.5 text-xs text-blue-100">
            {personalInfo.phone && (
              <div className="flex items-center gap-1.5"><Phone size={11} /><span>{personalInfo.phone}</span></div>
            )}
            {personalInfo.email && (
              <div className="flex items-center gap-1.5"><Mail size={11} /><span className="break-all">{personalInfo.email}</span></div>
            )}
            {personalInfo.city && (
              <div className="flex items-center gap-1.5"><MapPin size={11} /><span>{personalInfo.city}</span></div>
            )}
            {personalInfo.age && (
              <div className="flex items-center gap-1.5"><User size={11} /><span>{personalInfo.age}岁 / {personalInfo.gender}</span></div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-1.5"><Github size={11} /><span className="break-all">{personalInfo.github}</span></div>
            )}
          </div>
        </div>

        {/* Skills */}
        {sv.skills && skills.length > 0 && (
          <div>
            <SidebarSection title="技能特长" />
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs text-blue-100 mb-0.5">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-blue-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interests */}
        {sv.interests && interests.length > 0 && (
          <div>
            <SidebarSection title="兴趣爱好" />
            <div className="flex flex-wrap gap-1">
              {interests.map((interest) => (
                <span key={interest} className="px-2 py-0.5 bg-blue-700 text-blue-100 text-xs rounded">{interest}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-4">
        {/* Job Target */}
        {sv.jobTarget && jobTarget.position && (
          <div className="resume-section-item">
            <MainSection title="求职意向" />
            <div className="text-xs text-gray-600 flex flex-wrap gap-x-4 gap-y-1 pl-2">
              <span className="flex items-center gap-1"><Briefcase size={11} />{jobTarget.position}</span>
              <span className="flex items-center gap-1"><MapPin size={11} />{jobTarget.city}</span>
              {jobTarget.showSalary && <span>薪资：{jobTarget.salary}</span>}
              {jobTarget.showAvailability && <span>到岗：{jobTarget.availability}</span>}
            </div>
          </div>
        )}

        {/* Summary */}
        {sv.summary && summary && (
          <div className="resume-section-item">
            <MainSection title="自我介绍" />
            <p className="text-xs text-gray-700 whitespace-pre-wrap pl-2 leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Education */}
        {sv.educations && educations.length > 0 && (
          <div>
            <MainSection title="教育背景" />
            {educations.map((edu) => (
              <div key={edu.id} className="resume-section-item pl-2 mb-2 last:mb-0">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-gray-900">{edu.school}</span>
                  <span className="text-gray-500">{edu.startDate} - {edu.endDate}</span>
                </div>
                <div className="text-xs text-gray-600">{edu.major} · {edu.degree}</div>
              </div>
            ))}
          </div>
        )}

        {/* Work Experience */}
        {sv.workExperiences && workExperiences.length > 0 && (
          <div>
            <MainSection title="工作经历" />
            {workExperiences.map((work) => (
              <div key={work.id} className="resume-section-item pl-2 mb-3 last:mb-0">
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
        )}

        {/* Projects */}
        {sv.projects && projects.length > 0 && (
          <div>
            <MainSection title="项目经验" />
            {projects.map((proj) => (
              <div key={proj.id} className="resume-section-item pl-2 mb-3 last:mb-0">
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
        )}

        {/* Awards */}
        {sv.awards && awards.length > 0 && (
          <div className="resume-section-item">
            <MainSection title="荣誉证书" />
            <ul className="list-disc list-outside pl-5 text-xs text-gray-700 space-y-0.5 pl-2">
              {awards.map((award) => <li key={award.id}>{award.content}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

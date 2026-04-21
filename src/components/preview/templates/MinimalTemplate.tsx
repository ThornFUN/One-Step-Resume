import { Phone, Mail, Github, MapPin, User, Briefcase } from 'lucide-react'
import type { ResumeData } from '../../../types/resume'

interface Props {
  data: ResumeData
}

export default function MinimalTemplate({ data }: Props) {
  const { personalInfo, summary, educations, workExperiences, projects, jobTarget, skills, awards, interests, sectionVisibility: sv } = data

  return (
    <div className="p-10 bg-white text-gray-900">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-light text-gray-900 mb-2">{personalInfo.name}</h1>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
              {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={11} />{personalInfo.phone}</span>}
              {personalInfo.email && <span className="flex items-center gap-1"><Mail size={11} />{personalInfo.email}</span>}
              {personalInfo.city && <span className="flex items-center gap-1"><MapPin size={11} />{personalInfo.city}</span>}
              {personalInfo.age && <span className="flex items-center gap-1"><User size={11} />{personalInfo.age}岁 · {personalInfo.gender}</span>}
              {personalInfo.workYears && <span className="flex items-center gap-1"><Briefcase size={11} />{personalInfo.workYears}年经验</span>}
              {personalInfo.github && <span className="flex items-center gap-1"><Github size={11} />{personalInfo.github}</span>}
            </div>
          </div>
          {personalInfo.avatar && (
            <img src={personalInfo.avatar} alt="头像" className="w-16 h-16 rounded object-cover ml-4 grayscale" />
          )}
        </div>
      </div>

      {/* Job Target */}
      {sv.jobTarget && jobTarget.position && (
        <div className="resume-section-item mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">求职意向</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="text-xs text-gray-600 flex flex-wrap gap-x-4 gap-y-1">
            <span>{jobTarget.position}</span>
            <span>{jobTarget.city}</span>
            {jobTarget.showSalary && <span>{jobTarget.salary}</span>}
            {jobTarget.showAvailability && <span>{jobTarget.availability}</span>}
          </div>
        </div>
      )}

      {/* Summary */}
      {sv.summary && summary && (
        <div className="resume-section-item mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">关于我</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <p className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Skills */}
      {sv.skills && skills.length > 0 && (
        <div className="resume-section-item mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">技能</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="space-y-1.5">
            {skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-3">
                <span className="text-xs text-gray-700 w-28">{skill.name}</span>
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-500 rounded-full" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {sv.educations && educations.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">教育</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          {educations.map((edu) => (
            <div key={edu.id} className="resume-section-item mb-2 last:mb-0">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-gray-900">{edu.school}</span>
                <span className="text-gray-400">{edu.startDate} — {edu.endDate}</span>
              </div>
              <div className="text-xs text-gray-500">{edu.major} · {edu.degree}</div>
            </div>
          ))}
        </div>
      )}

      {/* Work Experience */}
      {sv.workExperiences && workExperiences.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">工作经历</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          {workExperiences.map((work) => (
            <div key={work.id} className="resume-section-item mb-3 last:mb-0">
              <div className="flex justify-between text-xs mb-0.5">
                <span className="font-medium text-gray-900">{work.company} · {work.position}</span>
                <span className="text-gray-400">{work.startDate} — {work.isCurrent ? '至今' : work.endDate}</span>
              </div>
              <ul className="list-disc list-outside pl-5 text-xs text-gray-600 space-y-0.5">
                {work.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {sv.projects && projects.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">项目</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          {projects.map((proj) => (
            <div key={proj.id} className="resume-section-item mb-3 last:mb-0">
              <div className="flex justify-between text-xs mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-medium text-gray-900">{proj.name}</span>
                  {proj.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded">{tag}</span>
                  ))}
                </div>
                <span className="text-gray-400">{proj.startDate} — {proj.isCurrent ? '至今' : proj.endDate}</span>
              </div>
              <p className="text-xs text-gray-600 whitespace-pre-wrap">{proj.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Awards */}
      {sv.awards && awards.length > 0 && (
        <div className="resume-section-item mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">荣誉</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <ul className="list-disc list-outside pl-5 text-xs text-gray-600 space-y-0.5">
            {awards.map((award) => <li key={award.id}>{award.content}</li>)}
          </ul>
        </div>
      )}

      {/* Interests */}
      {sv.interests && interests.length > 0 && (
        <div className="resume-section-item mb-5">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">兴趣</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span key={interest} className="px-2 py-0.5 border border-gray-300 text-gray-600 text-xs rounded">{interest}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

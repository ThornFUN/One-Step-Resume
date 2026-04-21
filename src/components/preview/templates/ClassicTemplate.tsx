import type { ResumeData } from '../../../types/resume'

interface Props {
  data: ResumeData
}

export default function ClassicTemplate({ data }: Props) {
  const { personalInfo, summary, educations, workExperiences, projects, jobTarget, skills, awards, interests, sectionVisibility: sv } = data

  return (
    <div className="p-8 bg-white text-gray-900">
      {/* Title */}
      <div className="text-center mb-6">
        {personalInfo.avatar && (
          <img src={personalInfo.avatar} alt="头像" className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border-2 border-blue-600" />
        )}
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{personalInfo.name}</h1>
      </div>

      {/* Basic Info Table */}
      <div className="mb-4">
        <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wide">基本信息</h2>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-xs px-1">
          {personalInfo.age && <div className="flex"><span className="text-gray-600 w-16">年龄：</span><span className="text-gray-900">{personalInfo.age}岁</span></div>}
          {personalInfo.gender && <div className="flex"><span className="text-gray-600 w-16">性别：</span><span className="text-gray-900">{personalInfo.gender}</span></div>}
          {personalInfo.city && <div className="flex"><span className="text-gray-600 w-16">所在地：</span><span className="text-gray-900">{personalInfo.city}</span></div>}
          {personalInfo.workYears && <div className="flex"><span className="text-gray-600 w-16">工作年限：</span><span className="text-gray-900">{personalInfo.workYears}年</span></div>}
          {personalInfo.phone && <div className="flex"><span className="text-gray-600 w-16">电话：</span><span className="text-gray-900">{personalInfo.phone}</span></div>}
          {personalInfo.email && <div className="flex col-span-2"><span className="text-gray-600 w-16">邮箱：</span><span className="text-gray-900">{personalInfo.email}</span></div>}
          {personalInfo.github && <div className="flex col-span-2"><span className="text-gray-600 w-16">GitHub：</span><span className="text-gray-900 truncate">{personalInfo.github}</span></div>}
        </div>
      </div>

      {/* Job Target */}
      {sv.jobTarget && jobTarget.position && (
        <div className="resume-section-item mb-4">
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">求职意向</h2>
          </div>
          <div className="px-1">
            <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-xs">
              <div className="flex"><span className="text-gray-600 w-16">职位：</span><span className="text-gray-900">{jobTarget.position}</span></div>
              <div className="flex"><span className="text-gray-600 w-16">城市：</span><span className="text-gray-900">{jobTarget.city}</span></div>
              {jobTarget.showSalary && <div className="flex"><span className="text-gray-600 w-16">薪资：</span><span className="text-gray-900">{jobTarget.salary}</span></div>}
              {jobTarget.showAvailability && <div className="flex"><span className="text-gray-600 w-16">到岗：</span><span className="text-gray-900">{jobTarget.availability}</span></div>}
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      {sv.summary && summary && (
        <div className="resume-section-item mb-4">
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">自我介绍</h2>
          </div>
          <div className="px-1">
            <p className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">{summary}</p>
          </div>
        </div>
      )}

      {/* Skills */}
      {sv.skills && skills.length > 0 && (
        <div className="resume-section-item mb-4">
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">技能特长</h2>
          </div>
          <div className="px-1">
            <div className="space-y-2">
              {skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-3">
                  <span className="text-xs text-gray-700 w-28">{skill.name}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: `${skill.level}%` }} />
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
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">教育背景</h2>
          </div>
          <div className="px-1">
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
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">工作经历</h2>
          </div>
          <div className="px-1">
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
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">项目经验</h2>
          </div>
          <div className="px-1">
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
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">荣誉证书</h2>
          </div>
          <div className="px-1">
            <ul className="list-disc list-outside pl-5 text-xs text-gray-700 space-y-0.5">
              {awards.map((award) => <li key={award.id}>{award.content}</li>)}
            </ul>
          </div>
        </div>
      )}

      {/* Interests */}
      {sv.interests && interests.length > 0 && (
        <div className="resume-section-item mb-4">
          <div className="bg-blue-600 text-white px-3 py-1.5 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wide">兴趣爱好</h2>
          </div>
          <div className="px-1">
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

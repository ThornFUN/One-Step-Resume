import { useState } from 'react'
import type { ResumeData } from '../../types/resume'
import PersonalInfoForm from './PersonalInfoForm'
import EducationForm from './EducationForm'
import SummaryForm from './SummaryForm'
import WorkExperienceForm from './WorkExperienceForm'
import ProjectForm from './ProjectForm'
import JobTargetForm from './JobTargetForm'
import SkillsForm from './SkillsForm'
import AwardsForm from './AwardsForm'
import InterestsForm from './InterestsForm'
import TemplateSelector from './TemplateSelector'
import SectionVisibilityControl from './SectionVisibilityControl'

interface Props {
  data: ResumeData
  onChange: (data: ResumeData) => void
}

const TABS = ['基本信息', '求职意向', '教育背景', '自我介绍', '工作经历', '项目经验', '技能特长', '荣誉证书', '兴趣爱好'] as const
type Tab = typeof TABS[number]

export default function EditorPanel({ data, onChange }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('基本信息')

  return (
    <div className="flex flex-col h-full">
      <TemplateSelector />
      <SectionVisibilityControl
        data={data.sectionVisibility}
        onChange={(v) => onChange({ ...data, sectionVisibility: v })}
      />
      <div className="flex border-b overflow-x-auto shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600 font-medium'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === '基本信息' && (
          <PersonalInfoForm data={data.personalInfo} onChange={(v) => onChange({ ...data, personalInfo: v })} />
        )}
        {activeTab === '求职意向' && (
          <JobTargetForm data={data.jobTarget} onChange={(v) => onChange({ ...data, jobTarget: v })} />
        )}
        {activeTab === '教育背景' && (
          <EducationForm data={data.educations} onChange={(v) => onChange({ ...data, educations: v })} />
        )}
        {activeTab === '自我介绍' && (
          <SummaryForm data={data.summary} onChange={(v) => onChange({ ...data, summary: v })} />
        )}
        {activeTab === '工作经历' && (
          <WorkExperienceForm data={data.workExperiences} onChange={(v) => onChange({ ...data, workExperiences: v })} />
        )}
        {activeTab === '项目经验' && (
          <ProjectForm data={data.projects} onChange={(v) => onChange({ ...data, projects: v })} />
        )}
        {activeTab === '技能特长' && (
          <SkillsForm data={data.skills} onChange={(v) => onChange({ ...data, skills: v })} />
        )}
        {activeTab === '荣誉证书' && (
          <AwardsForm data={data.awards} onChange={(v) => onChange({ ...data, awards: v })} />
        )}
        {activeTab === '兴趣爱好' && (
          <InterestsForm data={data.interests} onChange={(v) => onChange({ ...data, interests: v })} />
        )}
      </div>
    </div>
  )
}

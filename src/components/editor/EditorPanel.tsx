import { useState } from 'react'
import type { ResumeData } from '../../types/resume'
import PersonalInfoForm from './PersonalInfoForm'
import EducationForm from './EducationForm'
import SummaryForm from './SummaryForm'
import WorkExperienceForm from './WorkExperienceForm'
import ProjectForm from './ProjectForm'

interface Props {
  data: ResumeData
  onChange: (data: ResumeData) => void
}

const TABS = ['基本信息', '教育背景', '自我介绍', '工作经历', '项目经验'] as const
type Tab = typeof TABS[number]

export default function EditorPanel({ data, onChange }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('基本信息')

  return (
    <div className="flex flex-col h-full">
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
      </div>
    </div>
  )
}

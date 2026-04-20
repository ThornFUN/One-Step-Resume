import { forwardRef } from 'react'
import type { ResumeData } from '../../types/resume'
import PersonalInfoSection from './PersonalInfoSection'
import EducationSection from './EducationSection'
import SummarySection from './SummarySection'
import WorkExperienceSection from './WorkExperienceSection'
import ProjectSection from './ProjectSection'

interface Props {
  data: ResumeData
}

const ResumePreview = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  return (
    <div
      ref={ref}
      className="resume-preview bg-white shadow-lg mx-auto"
      style={{
        width: '794px',
        minHeight: '1123px',
        padding: '40px 48px',
        backgroundImage: 'linear-gradient(to bottom, transparent calc(1123px - 1px), #d1d5db calc(1123px - 1px), #d1d5db 1123px, transparent 1123px)',
        backgroundSize: '100% 1123px',
      }}
    >
      <PersonalInfoSection data={data.personalInfo} />
      <EducationSection data={data.educations} />
      <SummarySection data={data.summary} />
      <WorkExperienceSection data={data.workExperiences} />
      <ProjectSection data={data.projects} />
    </div>
  )
})

ResumePreview.displayName = 'ResumePreview'
export default ResumePreview

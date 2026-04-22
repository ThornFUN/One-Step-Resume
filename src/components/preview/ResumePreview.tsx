import type { ResumeData } from '../../types/resume'
import type { ThemeId } from '../../themes'
import { useTheme } from '../../context/ThemeContext'
import ModernTemplate from './templates/ModernTemplate'
import SidebarTemplate from './templates/SidebarTemplate'
import HeaderTemplate from './templates/HeaderTemplate'
import ClassicTemplate from './templates/ClassicTemplate'
import MinimalTemplate from './templates/MinimalTemplate'

interface Props {
  data: ResumeData
}

const TEMPLATE_MAP: Record<ThemeId, React.ComponentType<{ data: ResumeData }>> = {
  modern: ModernTemplate,
  sidebar: SidebarTemplate,
  header: HeaderTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
}

export default function ResumePreview({ data }: Props) {
  const { theme } = useTheme()
  const Template = TEMPLATE_MAP[theme]

  return (
    <div className="resume-preview-container">
      <div
        className="resume-page bg-white shadow-lg mx-auto"
        style={{ width: '794px', minHeight: '1123px' }}
      >
        <Template data={data} />
      </div>
    </div>
  )
}

import { useRef, useState, useEffect } from 'react'
import { Printer } from 'lucide-react'
import type { ResumeData } from './types/resume'
import { defaultResumeData } from './data/defaultData'
import EditorPanel from './components/editor/EditorPanel'
import ResumePreview from './components/preview/ResumePreview'

const STORAGE_KEY = 'one-step-resume-data'

function loadData(): ResumeData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return defaultResumeData
}

export default function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(loadData)
  const printRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData))
  }, [resumeData])

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 编辑面板 */}
      <div className="no-print w-[420px] shrink-0 bg-white border-r flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b shrink-0">
          <h1 className="font-bold text-gray-900">一步简历</h1>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
          >
            <Printer size={15} />
            导出 PDF
          </button>
        </div>
        <EditorPanel data={resumeData} onChange={setResumeData} />
      </div>

      {/* 预览区域 */}
      <div className="flex-1 overflow-auto py-8">
        <ResumePreview ref={printRef} data={resumeData} />
      </div>
    </div>
  )
}

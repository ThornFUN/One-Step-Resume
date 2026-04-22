import { useRef, useState, useEffect } from 'react'
import { Printer, Download, Upload } from 'lucide-react'
import type { ResumeData } from './types/resume'
import type { ThemeId } from './themes'
import { THEMES } from './themes'
import { defaultResumeData } from './data/defaultData'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import EditorPanel from './components/editor/EditorPanel'
import ResumePreview from './components/preview/ResumePreview'

const STORAGE_KEY = 'one-step-resume-data'

interface ExportData {
  version: string
  data: ResumeData
  theme: ThemeId
  exportDate: string
}

function loadData(): ResumeData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...defaultResumeData,
        ...parsed,
        sectionVisibility: parsed.sectionVisibility || defaultResumeData.sectionVisibility,
        jobTarget: {
          ...defaultResumeData.jobTarget,
          ...parsed.jobTarget,
          showSalary: parsed.jobTarget?.showSalary ?? true,
          showAvailability: parsed.jobTarget?.showAvailability ?? true,
        }
      }
    }
  } catch {}
  return defaultResumeData
}

function validateExportData(parsed: unknown): parsed is ExportData {
  if (!parsed || typeof parsed !== 'object') return false
  const obj = parsed as Record<string, unknown>
  if (typeof obj.version !== 'string') return false
  if (!obj.data || typeof obj.data !== 'object') return false
  const validThemes = THEMES.map((t) => t.id)
  if (!validThemes.includes(obj.theme as ThemeId)) return false
  return true
}

function AppContent() {
  const [resumeData, setResumeData] = useState<ResumeData>(loadData)
  const [showPrintGuide, setShowPrintGuide] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData))
  }, [resumeData])

  const handlePrint = () => {
    setShowPrintGuide(true)
    setTimeout(() => {
      window.print()
      setShowPrintGuide(false)
    }, 100)
  }

  const handleExport = () => {
    const exportData: ExportData = {
      version: '1.0',
      data: resumeData,
      theme,
      exportDate: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const date = new Date().toISOString().slice(0, 10)
    const name = resumeData.personalInfo.name || 'resume'
    a.href = url
    a.download = `resume-${name}-${date}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string)
        if (!validateExportData(parsed)) {
          alert('文件格式不正确，请选择有效的简历数据文件')
          return
        }
        setResumeData({
          ...defaultResumeData,
          ...parsed.data,
          sectionVisibility: parsed.data.sectionVisibility || defaultResumeData.sectionVisibility,
          jobTarget: {
            ...defaultResumeData.jobTarget,
            ...parsed.data.jobTarget,
            showSalary: parsed.data.jobTarget?.showSalary ?? true,
            showAvailability: parsed.data.jobTarget?.showAvailability ?? true,
          }
        })
        setTheme(parsed.theme)
      } catch {
        alert('文件解析失败，请确认文件内容是有效的 JSON 格式')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="no-print w-[420px] shrink-0 bg-white border-r flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b shrink-0">
          <h1 className="font-bold text-gray-900">一步简历</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleImportClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200 transition-colors"
            >
              <Upload size={15} />
              导入
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200 transition-colors"
            >
              <Download size={15} />
              导出
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
            >
              <Printer size={15} />
              导出 PDF
            </button>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleFileChange}
        />
        <EditorPanel data={resumeData} onChange={setResumeData} />
      </div>

      <div className="resume-preview-container flex-1 overflow-auto py-8">
        <ResumePreview data={resumeData} />
      </div>

      {showPrintGuide && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 no-print">
          <div className="bg-white rounded-lg px-8 py-6 shadow-xl max-w-md">
            <h3 className="text-lg font-bold mb-3">导出 PDF</h3>
            <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
              <li>在打印对话框中，选择"另存为 PDF"</li>
              <li>点击"保存"按钮</li>
              <li>选择保存位置</li>
            </ol>
            <button
              onClick={() => setShowPrintGuide(false)}
              className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

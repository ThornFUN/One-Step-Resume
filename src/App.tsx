import { useRef, useState, useEffect } from 'react'
import { Printer, Download, Upload } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import type { ResumeData } from './types/resume'
import type { ThemeId } from './themes'
import { THEMES } from './themes'
import { defaultResumeData } from './data/defaultData'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import EditorPanel from './components/editor/EditorPanel'
import ResumePreview, { type ResumePreviewHandle } from './components/preview/ResumePreview'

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
  const [exporting, setExporting] = useState(false)
  const printRef = useRef<ResumePreviewHandle>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData))
  }, [resumeData])

  const handlePrint = async () => {
    const previewHandle = printRef.current
    if (!previewHandle || exporting) return
    setExporting(true)
    try {
      const scale = 3
      const A4_WIDTH_MM = 210
      const A4_HEIGHT_MM = 297
      const { pageCount, getPageElement } = previewHandle

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

      for (let i = 0; i < pageCount; i++) {
        const pageElement = getPageElement(i)
        if (!pageElement) continue

        const canvas = await html2canvas(pageElement, {
          scale,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
          width: 794,
          height: 1123,
        })

        const imgData = canvas.toDataURL('image/png')
        if (i > 0) pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM)
      }

      const date = new Date().toISOString().slice(0, 10)
      const name = resumeData.personalInfo.name || 'resume'
      pdf.save(`resume-${name}-${date}.pdf`)
    } finally {
      setExporting(false)
    }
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
              disabled={exporting}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Printer size={15} />
              {exporting ? '生成中...' : '导出 PDF'}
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
        <ResumePreview ref={printRef} data={resumeData} />
      </div>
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

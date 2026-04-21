import { forwardRef, useEffect, useRef, useState, useImperativeHandle } from 'react'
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

export interface ResumePreviewHandle {
  pageCount: number
  getPageElement: (index: number) => HTMLElement | null
}

const TEMPLATE_MAP: Record<ThemeId, React.ComponentType<{ data: ResumeData }>> = {
  modern: ModernTemplate,
  sidebar: SidebarTemplate,
  header: HeaderTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
}

const PAGE_HEIGHT = 1123
const PAGE_PADDING = 32
const CONTENT_HEIGHT = PAGE_HEIGHT - PAGE_PADDING

const ResumePreview = forwardRef<ResumePreviewHandle, Props>(({ data }, ref) => {
  const { theme } = useTheme()
  const Template = TEMPLATE_MAP[theme]
  const contentRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [pageCount, setPageCount] = useState(1)
  const [breakPoints, setBreakPoints] = useState<number[]>([0])

  useImperativeHandle(ref, () => ({
    pageCount,
    getPageElement: (index: number) => {
      if (!containerRef.current) return null
      const pages = containerRef.current.querySelectorAll('.resume-page')
      return pages[index] as HTMLElement | null
    }
  }))

  useEffect(() => {
    if (contentRef.current) {
      const totalHeight = contentRef.current.scrollHeight
      const blocks = Array.from(
        contentRef.current.querySelectorAll('.resume-section-item')
      ) as HTMLElement[]

      const calculatedBreakPoints = [0]
      let currentPageEnd = CONTENT_HEIGHT

      for (const block of blocks) {
        const blockTop = block.offsetTop
        const blockBottom = blockTop + block.offsetHeight

        if (blockBottom > currentPageEnd) {
          if (block.offsetHeight <= CONTENT_HEIGHT) {
            // 块可以完整放入一页，移到下一页
            calculatedBreakPoints.push(blockTop)
            currentPageEnd = blockTop + CONTENT_HEIGHT
          } else {
            // 超大块：在当前页尽量显示，然后按固定高度切割
            if (blockTop > calculatedBreakPoints[calculatedBreakPoints.length - 1]) {
              // 块从新页开始
              calculatedBreakPoints.push(blockTop)
              currentPageEnd = blockTop + CONTENT_HEIGHT
            }
            // 继续切割超大块的剩余部分
            let nextBreak = currentPageEnd
            while (nextBreak < blockBottom) {
              calculatedBreakPoints.push(nextBreak)
              nextBreak += CONTENT_HEIGHT
              currentPageEnd = nextBreak
            }
          }
        }
      }

      // 补充剩余页（处理尾部内容）
      let lastBreak = calculatedBreakPoints[calculatedBreakPoints.length - 1]
      while (lastBreak + CONTENT_HEIGHT < totalHeight) {
        lastBreak += CONTENT_HEIGHT
        calculatedBreakPoints.push(lastBreak)
      }

      setBreakPoints(calculatedBreakPoints)
      setPageCount(calculatedBreakPoints.length)
    }
  }, [data, theme])

  return (
    <div ref={containerRef} className="space-y-6">
      {Array.from({ length: pageCount }).map((_, index) => {
        return (
          <div
            key={index}
            className="resume-page bg-white shadow-lg mx-auto relative"
            style={{
              width: '794px',
              height: `${PAGE_HEIGHT}px`,
              paddingTop: index > 0 ? `${PAGE_PADDING}px` : '0',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
          <div
            ref={index === 0 ? contentRef : undefined}
            className="resume-preview"
            style={{
              position: 'absolute',
              top: '0',
              left: 0,
              width: '794px',
              transform: `translateY(-${breakPoints[index]}px)`,
            }}
          >
            <Template data={data} />
          </div>

          {index < pageCount - 1 && (
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: `${Math.max(0, PAGE_HEIGHT - (breakPoints[index + 1] - breakPoints[index]))}px`,
                background: 'white',
              }}
            />
          )}
        </div>
        )
      })}
    </div>
  )
})

ResumePreview.displayName = 'ResumePreview'
export default ResumePreview

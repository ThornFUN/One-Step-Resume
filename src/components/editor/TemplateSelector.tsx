import { useTheme } from '../../context/ThemeContext'
import { THEMES } from '../../themes'

export default function TemplateSelector() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="px-4 py-3 border-b">
      <div className="text-xs text-gray-600 mb-2 font-medium">选择模板</div>
      <div className="grid grid-cols-5 gap-2">
        {THEMES.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border-2 transition-all ${
              theme === t.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <div className="flex gap-1">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: t.accentColor }}
              />
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: t.tagColor }}
              />
            </div>
            <div className="text-xs font-medium text-gray-900">{t.name}</div>
            <div className="text-[10px] text-gray-500 text-center leading-tight">
              {t.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

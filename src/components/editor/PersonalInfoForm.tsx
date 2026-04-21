import type { PersonalInfo } from '../../types/resume'

interface Props {
  data: PersonalInfo
  onChange: (data: PersonalInfo) => void
}

const field = (label: string, key: keyof PersonalInfo, type = 'text') => ({ label, key, type })

const FIELDS = [
  field('姓名', 'name'),
  field('电话', 'phone'),
  field('邮箱', 'email', 'email'),
  field('年龄', 'age'),
  field('性别', 'gender'),
  field('所在城市', 'city'),
  field('工作年限', 'workYears'),
  field('GitHub', 'github'),
  field('知乎', 'zhihu'),
]

export default function PersonalInfoForm({ data, onChange }: Props) {
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange({ ...data, avatar: reader.result as string })
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      {FIELDS.map(({ label, key, type }) => (
        <div key={key}>
          <label className="block text-sm font-medium mb-1">{label}</label>
          <input
            type={type}
            value={data[key] as string}
            onChange={(e) => onChange({ ...data, [key]: e.target.value })}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>
      ))}
      <div>
        <label className="block text-sm font-medium mb-1">头像</label>
        <input type="file" accept="image/*" onChange={handleAvatarUpload} className="text-sm" />
        {data.avatar && (
          <img src={data.avatar} alt="头像预览" className="mt-2 w-16 h-16 rounded-full object-cover" />
        )}
      </div>
    </div>
  )
}

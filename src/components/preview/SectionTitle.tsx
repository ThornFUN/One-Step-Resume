interface Props {
  title: string
}

export default function SectionTitle({ title }: Props) {
  return (
    <div className="mb-2">
      <h2 className="text-base font-bold text-gray-900">{title}</h2>
      <div className="h-px bg-gray-300 mt-0.5" />
    </div>
  )
}

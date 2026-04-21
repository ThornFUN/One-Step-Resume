interface Props {
  title: string
}

export default function SectionTitle({ title }: Props) {
  return (
    <div className="mb-2">
      <h2 className="text-base font-bold" style={{ color: 'var(--resume-heading)' }}>{title}</h2>
      <div className="h-px mt-0.5" style={{ backgroundColor: 'var(--resume-divider)' }} />
    </div>
  )
}

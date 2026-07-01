interface Props {
  children: string
  size?: 'sm' | 'md'
}

export default function Pill({ children, size = 'md' }: Props) {
  const pad = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
  return (
    <span className={`font-mono ${pad} rounded-lg border border-line bg-white/[0.04] text-muted`}>
      {children}
    </span>
  )
}

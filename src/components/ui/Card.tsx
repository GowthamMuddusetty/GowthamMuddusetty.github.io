import type { ReactNode, MouseEvent } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  glow?: boolean
  hover?: boolean
}

export default function Card({ children, className = '', glow = false, hover = true }: CardProps) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!glow) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <div
      onMouseMove={onMove}
      className={
        'group relative overflow-hidden rounded-2xl border border-line bg-surface/70 backdrop-blur-xl shadow-soft ' +
        (hover ? 'transition-all duration-300 hover:border-line2 hover:shadow-card hover:-translate-y-1 ' : '') +
        className
      }
    >
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(460px 260px at var(--mx,50%) var(--my,0%), rgba(99,102,241,0.15), transparent 60%)',
          }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  )
}

import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  download?: boolean
  external?: boolean
  className?: string
}

export default function Button({
  children, href, onClick, variant = 'primary', download, external, className = '',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-mono text-sm font-medium px-6 py-3 rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60'
  const styles =
    variant === 'primary'
      ? 'grad-bg text-white font-semibold hover:-translate-y-0.5 hover:shadow-glow'
      : 'glass text-ink border border-line2 hover:-translate-y-0.5 hover:border-cyan/60'
  const cls = `${base} ${styles} ${className}`

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cls}
      >
        {children}
      </a>
    )
  }
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  )
}

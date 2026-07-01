import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LINKS: [string, string][] = [
  ['Home', '/'],
  ['About', '/about'],
  ['Experience', '/experience'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    'px-4 py-2 rounded-lg text-sm font-medium transition-colors ' +
    (isActive ? 'text-white grad-bg shadow-glow' : 'text-muted hover:text-ink')

  return (
    <header className="sticky top-4 z-50">
      <nav className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4 glass rounded-2xl px-5 py-3 shadow-soft">
        <Link to="/" className="font-mono font-bold text-[15px]">
          gowtham<span className="grad-text">.dev</span>
        </Link>
        <div className="hidden md:flex gap-1">
          {LINKS.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="md:hidden grid place-items-center w-10 h-10 rounded-lg glass border border-line"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mx-auto mt-2 w-full max-w-5xl flex flex-col gap-1.5 glass rounded-2xl p-2.5 shadow-soft">
          {LINKS.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                'px-4 py-3 rounded-lg text-base font-medium ' +
                (isActive ? 'text-white grad-bg' : 'text-muted')
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

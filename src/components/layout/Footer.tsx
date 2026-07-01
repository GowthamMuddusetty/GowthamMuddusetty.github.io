import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../../data'

export default function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    { Icon: Github, href: PROFILE.github, label: 'GitHub' },
    { Icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
    { Icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
  ]

  return (
    <footer className="border-t border-line mt-20">
      <div className="max-w-6xl mx-auto px-6 py-9 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="text-sm text-ink/90">
            Designed &amp; Developed by{' '}
            <span className="font-semibold grad-text">
              {PROFILE.name}
            </span>
          </p>

          <p className="font-mono text-[11px] text-faint mt-1.5">
            Built with React • TypeScript • Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="grid place-items-center w-10 h-10 rounded-xl glass border border-line text-faint transition-all duration-200 hover:text-cyan hover:border-cyan/60 hover:-translate-y-0.5"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-6">
        <p className="font-mono text-[11px] text-faint text-center sm:text-left">
          © {year} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
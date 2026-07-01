import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Download, Github, Linkedin, Mail, ArrowRight, MapPin,
  Briefcase, Activity, Gauge, Container, Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import useTyping from '../hooks/useTyping'
import Button from '../components/ui/Button'
import { PROFILE, HERO_ROLES, HERO_SUMMARY, HERO_STATS } from '../data'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } }

const ICONS: Record<string, LucideIcon> = { Briefcase, Activity, Gauge, Container, Workflow }

export default function Home() {
  const typed = useTyping(HERO_ROLES)
  const nav = useNavigate()

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center min-h-[calc(100vh-8rem)] py-12"
    >
      {/* ── Left column ─────────────────────────────── */}
      <div>
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2.5 rounded-full glass border border-line px-4 py-2 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs tracking-wide text-muted">Available for Backend Engineering Roles</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-[clamp(46px,7vw,80px)] leading-[1.0] font-extrabold tracking-tight"
        >
          Gowtham<br />
          <span className="grad-text bg-[length:200%_auto] animate-shine">Muddusetty</span>
        </motion.h1>

        {/* rotating professional title */}
        <motion.div
          variants={item}
          className="mt-6 font-mono text-[clamp(16px,2.4vw,22px)] text-ink min-h-[1.6em]"
        >
          <span className="text-cyan-soft">&gt;</span>{' '}
          <span>{typed}</span>
          <span className="inline-block w-[2px] h-[1.05em] bg-cyan ml-1 align-[-3px] animate-blink" />
        </motion.div>

        {/* resume-based summary, max 3 lines */}
        <motion.p variants={item} className="mt-6 max-w-xl text-muted text-[17px] leading-relaxed">
          {HERO_SUMMARY}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <Button href={PROFILE.resume} download><Download size={16} /> Download Resume</Button>
          <Button variant="ghost" onClick={() => nav('/contact')}>Contact Me <ArrowRight size={16} /></Button>
        </motion.div>

        {/* socials */}
        <motion.div variants={item} className="mt-5 flex items-center gap-2.5">
          {[
            { Icon: Github, href: PROFILE.github, label: 'GitHub' },
            { Icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
            { Icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="grid place-items-center w-11 h-11 rounded-xl glass border border-line text-muted transition-all duration-200 hover:text-ink hover:border-cyan/60 hover:-translate-y-0.5"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* engineering metrics with icons */}
        <motion.div variants={item} className="mt-12 flex flex-wrap gap-3">
          {HERO_STATS.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <div
                key={s.label}
                className="flex items-center gap-3 rounded-xl glass border border-line px-4 py-3"
              >
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.05] text-cyan-soft shrink-0">
                  {Icon && <Icon size={17} />}
                </span>
                <div>
                  <div className="font-mono text-base font-bold text-ink leading-none">{s.value}</div>
                  <div className="text-[11px] text-faint mt-1">{s.label}</div>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* ── Right column: profile image ─────────────── */}
      <motion.div variants={item} className="relative justify-self-center w-full max-w-[380px]">
        {/* layered ambient glow behind the card */}
        <div className="absolute -inset-6 -z-10 rounded-full bg-indigo/25 blur-[80px]" />
        <div className="absolute -bottom-8 -right-6 -z-10 w-48 h-48 rounded-full bg-cyan/20 blur-[70px]" />
        <div className="absolute -top-8 -left-6 -z-10 w-40 h-40 rounded-full bg-indigo/20 blur-[70px]" />

        {/* gradient ring frame */}
        <div className="relative rounded-[28px] p-[1.5px] grad-bg shadow-card">
          <div className="relative rounded-[26px] overflow-hidden bg-base">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="w-full block aspect-[1/1.12] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base/90" />

            {/* clean status chip (replaces the random p99 badge) */}
            <div className="absolute top-4 left-4 flex items-center gap-2 glass rounded-full border border-line2 px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] tracking-wide text-ink/90">Open to Work</span>
            </div>

            {/* compact identity card */}
            <div className="absolute inset-x-4 bottom-4 glass rounded-2xl border border-line2 px-4 py-3">
              <div className="font-semibold text-[15px] leading-tight">{PROFILE.name}</div>
              <div className="text-cyan-soft font-mono text-[11px] mt-1">Backend Software Engineer</div>
              <div className="flex items-center gap-1.5 text-faint text-[11px] mt-1.5">
                <MapPin size={11} /> Hyderabad, India
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}

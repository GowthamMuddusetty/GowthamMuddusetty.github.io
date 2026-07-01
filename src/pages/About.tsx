import { motion } from 'framer-motion'
import {
  Network, Boxes, Workflow, Cloud, Gauge, Building2,
  Zap, Radio, Server, Eye, ShieldCheck, Database,
  GraduationCap, Award, Quote, Check, MapPin, Briefcase, BadgeCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Card from '../components/ui/Card'
import Pill from '../components/ui/Pill'
import {
  ABOUT_INTRO, ABOUT_HIGHLIGHTS, ABOUT_APPROACH, ABOUT_INFO,
  WHAT_I_BUILD, CAREER_HIGHLIGHTS, STRENGTHS,
  PHILOSOPHY, SKILL_GROUPS, EDUCATION, CERTIFICATION,
} from '../data'

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.05 } }),
}

// icon lookups
const BUILD_ICONS: Record<string, LucideIcon> = { Network, Boxes, Workflow, Cloud, Gauge, Building2 }
const HIGHLIGHT_ICONS: Record<string, LucideIcon> = { Boxes, Workflow, Cloud, Building2, Eye, Gauge }
const STRENGTH_ICONS: LucideIcon[] = [Radio, Zap, Server, Eye, ShieldCheck, Database]

// local section heading (keeps shared SectionHeading untouched for other pages)
function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-5">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
        <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">{eyebrow}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.05 }}
        className="mt-2 text-2xl md:text-[28px] font-bold tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  )
}

export default function About() {
  return (
    <section className="py-12">
      {/* ── Page title ─────────────────────────────── */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="text-4xl md:text-5xl font-extrabold tracking-tight"
      >
        About
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.06 }}
        className="mt-3 text-muted max-w-2xl"
      >
        Backend Software Engineer building scalable, low-latency distributed systems in Go.
      </motion.p>

      {/* ── Intro card + profile card ──────────────── */}
      <div className="mt-10 grid lg:grid-cols-[1.55fr_1fr] gap-6 items-stretch">
        {/* Intro — scannable */}
        <Card className="p-7 sm:p-8" hover={false}>
          <p className="text-ink/90 text-base leading-relaxed">{ABOUT_INTRO[0]}</p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {ABOUT_HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                <Check size={16} className="text-cyan-soft mt-0.5 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 pt-5 border-t border-line text-muted text-[14px] leading-relaxed">
            {ABOUT_APPROACH}
          </p>
        </Card>

        {/* Profile card — modern, not a table */}
        <Card className="p-7 sm:p-8 flex flex-col" hover={false}>
          <div>
            <div className="text-xl font-bold tracking-tight">Gowtham Muddusetty</div>
            <div className="text-cyan-soft font-mono text-[13px] mt-1">Backend Software Engineer</div>
          </div>

          <div className="mt-6 space-y-3.5 text-[14px]">
            <div className="flex items-center gap-3 text-muted">
              <MapPin size={16} className="text-faint shrink-0" />
              <span>Hyderabad, India</span>
            </div>
            <div className="flex items-center gap-3 text-muted">
              <Briefcase size={16} className="text-faint shrink-0" />
              <span>LCS Prime</span>
            </div>
            <div className="flex items-center gap-3 text-muted">
              <BadgeCheck size={16} className="text-faint shrink-0" />
              <span>3+ Years Experience</span>
            </div>
          </div>

          <div className="mt-auto pt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] tracking-wide text-emerald-300/90">Open to Software Engineering Roles</span>
            </div>
          </div>
        </Card>
      </div>

      {/* ── What I Build ───────────────────────────── */}
      <div className="mt-14">
        <Heading eyebrow="What I Build" title="Systems, not just services" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHAT_I_BUILD.map((b, i) => {
            const Icon = BUILD_ICONS[b.icon] ?? Boxes
            return (
              <motion.div key={b.title} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Card glow className="p-4 h-full">
                  <div className="flex items-start gap-3">
                    <span className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.05] text-cyan-soft shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan">
                      <Icon size={17} />
                    </span>
                    <div>
                      <h4 className="font-semibold text-[14px] leading-tight">{b.title}</h4>
                      <p className="text-muted text-[12.5px] leading-relaxed mt-1">{b.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ── Career Highlights ──────────────────────── */}
      <div className="mt-14">
        <Heading eyebrow="Career Highlights" title="Impact I've delivered" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAREER_HIGHLIGHTS.map((h, i) => {
            const Icon = HIGHLIGHT_ICONS[h.icon] ?? Zap
            return (
              <motion.div key={h.title} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Card glow className="p-4 h-full">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center w-9 h-9 rounded-lg grad-bg text-white shrink-0 shadow-glow transition-transform duration-300 group-hover:scale-110">
                      <Icon size={16} />
                    </span>
                    <span className="text-[13.5px] font-medium text-ink/90 leading-snug">{h.title}</span>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ── Core Strengths ─────────────────────────── */}
      <div className="mt-14">
        <Heading eyebrow="Core Strengths" title="Where I add the most value" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STRENGTHS.map((s, i) => {
            const Icon = STRENGTH_ICONS[i % STRENGTH_ICONS.length]
            return (
              <motion.div key={s.title} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Card className="p-4 h-full" hover>
                  <div className="w-8 h-8 rounded-lg grad-bg grid place-items-center mb-3 shadow-glow transition-transform duration-300 group-hover:scale-110">
                    <Icon size={16} className="text-white" />
                  </div>
                  <h4 className="font-semibold text-[14px] mb-1">{s.title}</h4>
                  <p className="text-muted text-[12.5px] leading-relaxed">{s.desc}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ── Engineering Philosophy ─────────────────── */}
      <div className="mt-14">
        <Card className="p-7 sm:p-9 relative overflow-hidden" hover={false}>
          <div className="absolute -top-10 -right-6 opacity-[0.06]">
            <Quote size={140} />
          </div>
          <div className="relative">
            <Heading eyebrow="Engineering Philosophy" title="How I approach systems" />
            <p className="text-ink/90 text-lg sm:text-xl leading-relaxed max-w-3xl font-light">
              “{PHILOSOPHY}”
            </p>
          </div>
        </Card>
      </div>

      {/* ── Skills (compact grouped chips) ─────────── */}
      <div className="mt-14">
        <Heading eyebrow="Skills" title="Tools I work with" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div key={g.category} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="font-semibold text-[13px] text-ink mb-2.5">{g.category}</div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => <Pill key={it} size="sm">{it}</Pill>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Education & Certification (compact) ─────── */}
      <div className="mt-14">
        <Heading eyebrow="Background" title="Education & Certification" />
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="p-4 flex items-center gap-4" hover>
            <span className="grid place-items-center w-10 h-10 rounded-lg bg-white/[0.05] text-cyan-soft shrink-0 transition-transform duration-300 group-hover:scale-110">
              <GraduationCap size={18} />
            </span>
            <div>
              <div className="font-semibold text-[14px] leading-tight">{EDUCATION.degree}</div>
              <div className="text-muted text-[12.5px] mt-0.5">{EDUCATION.school}</div>
              <div className="font-mono text-[11px] text-faint mt-1">{EDUCATION.years}</div>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-4" hover>
            <span className="grid place-items-center w-10 h-10 rounded-lg bg-white/[0.05] text-cyan-soft shrink-0 transition-transform duration-300 group-hover:scale-110">
              <Award size={18} />
            </span>
            <div>
              <div className="font-semibold text-[14px] leading-tight">{CERTIFICATION.title}</div>
              <div className="text-muted text-[12.5px] mt-0.5">{CERTIFICATION.org}</div>
              <div className="font-mono text-[11px] text-faint mt-1">{CERTIFICATION.detail}</div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
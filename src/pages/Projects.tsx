import { motion } from 'framer-motion'
import { Github, Lock, ExternalLink, Check, Trophy, ShoppingCart, Building2, Gamepad2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Card from '../components/ui/Card'
import { PROJECTS, PROJECT_HIGHLIGHTS } from '../data'

const item = { hidden: { opacity: 0, y: 20 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }) }

const ICONS: Record<string, LucideIcon> = { ShoppingCart, Building2, Gamepad2 }

export default function Projects() {
  return (
    <section className="py-12 pb-24">
      {/* ── Heading ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex items-center gap-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
        <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">Projects</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight"
      >
        Projects
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-muted max-w-2xl leading-relaxed"
      >
        Selected production systems and personal projects demonstrating scalable backend engineering,
        distributed systems, cloud-native development, and modern Go architecture.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-5 flex flex-wrap gap-2"
      >
        {PROJECT_HIGHLIGHTS.map((h) => (
          <span key={h} className="font-mono text-[11px] px-3 py-1.5 rounded-lg border border-line bg-white/[0.03] text-muted">
            {h}
          </span>
        ))}
      </motion.div>

      {/* ── Cards ───────────────────────────────────── */}
      <div className="mt-12 grid md:grid-cols-2 gap-5 items-stretch">
        {PROJECTS.map((p, i) => {
          const Icon = ICONS[p.icon] ?? Building2
          return (
            <motion.div key={p.title} custom={i} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }} className="h-full">
              <Card glow className="p-5 sm:p-6 h-full flex flex-col transition-all duration-300 hover:border-cyan/40">
                {/* title + type + badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="grid place-items-center w-10 h-10 rounded-xl border border-line bg-white/[0.04] text-cyan-soft shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold leading-snug transition-colors duration-300 group-hover:text-cyan-soft">{p.title}</h3>
                      <div className="font-mono text-[11px] text-faint mt-1">{p.type}</div>
                    </div>
                  </div>
                  {p.company ? (
                    <span className="flex items-center gap-1 font-mono text-[10px] text-faint border border-line rounded-md px-2 py-1 shrink-0">
                      <Lock size={10} /> Production
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-mono text-[10px] text-cyan-soft border border-cyan/30 rounded-md px-2 py-1 shrink-0">
                      Open Source
                    </span>
                  )}
                </div>

                {/* summary */}
                <p className="text-muted text-[13.5px] mt-4 leading-relaxed">{p.desc}</p>

                {/* highlight chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10.5px] px-2 py-0.5 rounded-md border border-cyan/15 bg-cyan/[0.05] text-cyan-soft">{t}</span>
                  ))}
                </div>

                {/* features */}
                <ul className="mt-4 grid gap-2">
                  {p.highlights.map((h, k) => (
                    <li key={k} className="flex items-start gap-2 text-[13px] text-muted leading-relaxed">
                      <Check size={15} className="text-cyan-soft mt-0.5 shrink-0" /> {h}
                    </li>
                  ))}
                </ul>

                {/* key achievement */}
                <div className="mt-4 rounded-xl border border-cyan/20 bg-cyan/[0.05] px-4 py-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy size={13} className="text-cyan-soft shrink-0" />
                    <span className="font-mono text-[10.5px] tracking-wider uppercase text-cyan-soft">Key Achievement</span>
                  </div>
                  <span className="text-[13px] text-ink/90 leading-relaxed">{p.achievement}</span>
                </div>

                {/* tech stack */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span key={s} className="font-mono text-[10.5px] px-2 py-0.5 rounded-md border border-line bg-white/[0.04] text-muted">{s}</span>
                  ))}
                </div>

                {/* footer: links / status */}
                <div className="mt-7 pt-4 border-t border-line flex items-center gap-4">
                  {p.company ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-faint">
                      <Lock size={13} /> Production System
                    </span>
                  ) : (
                    <>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1.5 font-mono text-[11.5px] text-ink/90 hover:text-cyan transition-colors duration-200">
                          <Github size={14} className="transition-transform duration-200 group-hover/link:scale-110" /> GitHub Repository
                        </a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1.5 font-mono text-[11.5px] text-ink/90 hover:text-cyan transition-colors duration-200">
                          <ExternalLink size={14} className="transition-transform duration-200 group-hover/link:scale-110" /> Live Demo
                        </a>
                      )}
                    </>
                  )}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <p className="mt-10 text-center font-mono text-[11px] font-light text-faint/85 max-w-2xl mx-auto leading-relaxed">
        Continuously building production systems and open-source projects. More engineering work will be added over time.
      </p>
    </section>
  )
}

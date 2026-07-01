import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import Card from '../components/ui/Card'
import Pill from '../components/ui/Pill'
import { EXPERIENCE, EXPERIENCE_HIGHLIGHTS } from '../data'

const item = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
}

export default function Experience() {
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
        <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">Experience</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight"
      >
        Experience
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-muted max-w-2xl leading-relaxed"
      >
        Building scalable backend platforms, distributed systems, and cloud-native applications
        across enterprise SaaS and real-time gaming.
      </motion.p>

      {/* highlight chips */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-5 flex flex-wrap gap-2"
      >
        {EXPERIENCE_HIGHLIGHTS.map((h) => (
          <span
            key={h}
            className="font-mono text-[11px] px-3 py-1.5 rounded-lg border border-line bg-white/[0.03] text-muted"
          >
            {h}
          </span>
        ))}
      </motion.div>

      {/* ── Timeline ────────────────────────────────── */}
      <div className="relative mt-12 pl-7 sm:pl-9">
        {/* thin timeline line — softened brightness */}
        <div className="absolute left-[5px] top-4 bottom-4 w-px bg-gradient-to-b from-indigo/55 via-cyan/35 to-transparent" />

        {EXPERIENCE.map((job, i) => (
          <motion.div
            key={job.company}
            custom={i}
            variants={item}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-70px' }}
            className="relative mb-5 last:mb-0 -mr-[3%]"
          >
            {/* node — small, aligned with the role title, softer glow */}
            <div className="absolute -left-7 sm:-left-9 top-[26px] w-[11px] h-[11px] rounded-full bg-base border-2 border-cyan/80 shadow-[0_0_8px_rgba(34,211,238,0.4)] transition-all duration-300 group-hover:shadow-[0_0_14px_rgba(34,211,238,0.65)]" />

            <Card glow className="p-5 sm:p-6 transition-all duration-300 hover:border-cyan/40">
              {/* header: logo + role/company/location + date + badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  {/* company initial placeholder */}
                  <span className="hidden sm:grid place-items-center w-12 h-12 rounded-xl border border-line bg-white/[0.04] font-mono text-[12px] font-bold text-cyan-soft shrink-0">
                    {job.companyShort}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold leading-tight">{job.role}</h3>
                    <div className="text-[13.5px] text-muted mt-0.5">
                      <span className="text-ink font-medium">{job.company}</span>
                      <span className="text-faint"> • {job.location}</span>
                    </div>
                    <div className="font-mono text-[11.5px] text-faint mt-1">{job.date}</div>
                  </div>
                </div>

                {/* current role badge only (no badge for previous roles) */}
                {job.current && (
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-300/90 border border-emerald-400/25 bg-emerald-400/[0.07] rounded-full px-2.5 py-1 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Current Role
                  </span>
                )}
              </div>

              {/* project name — emphasized (slightly softened) */}
              <div className="mt-5 text-[17px] sm:text-lg font-bold tracking-tight grad-text inline-block opacity-[0.88]">
                {job.project}
              </div>
              <p className="text-muted text-[13.5px] mt-2.5 leading-relaxed">{job.desc}</p>

              {/* project scale chips */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.scale.map((s) => (
                  <span
                    key={s}
                    className="text-[10.5px] px-2 py-0.5 rounded-md border border-cyan/15 bg-cyan/[0.05] text-cyan-soft"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* bullets */}
              <ul className="mt-4 grid gap-2">
                {job.points.map((p, k) => (
                  <li key={k} className="relative pl-5 text-muted text-[13.5px] leading-relaxed">
                    <span className="absolute left-0 top-[2px] text-cyan">▹</span>
                    {p}
                  </li>
                ))}
              </ul>

              {/* key achievement */}
              {job.achievement && (
                <div className="mt-4 rounded-xl border border-cyan/20 bg-cyan/[0.05] px-4 py-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy size={13} className="text-cyan-soft shrink-0" />
                    <span className="font-mono text-[10.5px] tracking-wider uppercase text-cyan-soft">Key Achievement</span>
                  </div>
                  <span className="text-[13.5px] text-ink/90 leading-relaxed">{job.achievement}</span>
                </div>
              )}

              {/* grouped tech tags — slightly smaller chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10.5px] px-2 py-0.5 rounded-md border border-line bg-white/[0.04] text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Send, Download, Loader2, CheckCircle2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Card from '../components/ui/Card'
import { PROFILE, SHEET_ENDPOINT } from '../data'

const fade = { hidden: { opacity: 0, y: 18 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }) }

type Errors = { name?: string; email?: string; phone?: string; message?: string }

export default function Contact() {
  const [msg, setMsg] = useState<{ ok: boolean; txt: string } | null>(null)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const validate = (d: { name: string; email: string; phone: string; message: string }): Errors => {
    const e: Errors = {}
    if (!d.name) e.name = 'Please enter your name.'
    if (!d.email) e.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Enter a valid email address.'
    if (d.phone && !/^[+\d][\d\s()-]{6,}$/.test(d.phone)) e.phone = 'Enter a valid phone number.'
    if (!d.message) e.message = 'Please enter a message.'
    return e
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = e.currentTarget
    const data = {
      name: (f.elements.namedItem('name') as HTMLInputElement).value.trim(),
      email: (f.elements.namedItem('email') as HTMLInputElement).value.trim(),
      phone: (f.elements.namedItem('phone') as HTMLInputElement).value.trim(),
      message: (f.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }
    const errs = validate(data)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSending(true)
    setMsg(null)
    try {
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data),
      })
      setMsg({ ok: true, txt: "Thanks for reaching out. I'll get back to you soon." })
      f.reset()
    } catch {
      setMsg({ ok: false, txt: 'Something went wrong. Please email me directly.' })
    } finally {
      setSending(false)
    }
  }

  const links: { Icon: LucideIcon; label: string; value: string; href: string }[] = [
    { Icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { Icon: Phone, label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}` },
    { Icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/gowtham-muddusetty', href: PROFILE.linkedin },
    { Icon: Github, label: 'GitHub', value: 'github.com/GowthamMuddusetty', href: PROFILE.github },
  ]

  const inputCls =
    'w-full bg-black/25 border border-line rounded-xl px-4 py-3 text-ink text-[15px] placeholder:text-faint/70 transition-all duration-200 focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20 focus:bg-black/30'
  const errInputCls = 'border-red-400/60 focus:border-red-400 focus:ring-red-400/20'
  const labelCls = 'block font-mono text-[11px] text-muted tracking-wide uppercase mb-2'
  const clearErr = (k: keyof Errors) => setErrors((p) => ({ ...p, [k]: undefined }))

  return (
    <section className="py-12 pb-24">
      {/* ── Heading (matches other pages) ───────────── */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
        <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-soft uppercase">Contact</span>
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }} className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">
        Get in touch
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mt-3 text-muted max-w-2xl leading-relaxed">
        Have a role, a project, or a question? Drop your details and I'll get back to you.
      </motion.p>

      <div className="mt-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
        {/* Left: contact links */}
        <div className="grid gap-3">
          {links.map(({ Icon, label, value, href }, i) => (
            <motion.a
              key={href}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`${label}: ${value}`}
              className="group flex items-center gap-4 rounded-xl glass border border-line px-4 py-4 transition-all duration-300 hover:border-cyan/50 hover:-translate-y-0.5 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50"
            >
              <span className="grid place-items-center w-11 h-11 rounded-lg grad-bg shadow-glow shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Icon size={18} className="text-white" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10.5px] uppercase tracking-wider text-faint">{label}</span>
                <span className="block font-mono text-[13.5px] text-muted group-hover:text-ink transition-colors mt-1 break-all">{value}</span>
              </span>
            </motion.a>
          ))}
          <motion.div custom={4} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-1">
            <a
              href={PROFILE.resume}
              download
              className="group inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl grad-bg text-white font-mono font-semibold text-[15px] transition-all duration-200 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60"
            >
              <Download size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" /> Download Résumé
            </a>
          </motion.div>
        </div>

        {/* Right: form */}
        <motion.div custom={1} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Card className="p-6 sm:p-8" hover={false}>
            {msg?.ok ? (
              <div className="flex flex-col items-center justify-center text-center py-10 gap-3" role="status" aria-live="polite">
                <CheckCircle2 size={40} className="text-cyan-soft" />
                <p className="text-ink font-medium">{msg.txt}</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5">
                <div>
                  <label htmlFor="name" className={labelCls}>Name</label>
                  <input id="name" name="name" onInput={() => clearErr('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} placeholder="Your full name" className={`${inputCls} ${errors.name ? errInputCls : ''}`} />
                  {errors.name && <p id="err-name" className="mt-1.5 font-mono text-[11.5px] text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>Email</label>
                  <input id="email" name="email" type="email" onInput={() => clearErr('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} placeholder="you@example.com" className={`${inputCls} ${errors.email ? errInputCls : ''}`} />
                  {errors.email && <p id="err-email" className="mt-1.5 font-mono text-[11.5px] text-red-400">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>Phone / Contact</label>
                  <input id="phone" name="phone" type="tel" onInput={() => clearErr('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} placeholder="+91 ..." className={`${inputCls} ${errors.phone ? errInputCls : ''}`} />
                  {errors.phone && <p id="err-phone" className="mt-1.5 font-mono text-[11.5px] text-red-400">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="message" className={labelCls}>Message</label>
                  <textarea id="message" name="message" onInput={() => clearErr('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined} placeholder="Tell me about the opportunity..." className={`${inputCls} resize-y min-h-[120px] ${errors.message ? errInputCls : ''}`} />
                  {errors.message && <p id="err-message" className="mt-1.5 font-mono text-[11.5px] text-red-400">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl grad-bg text-white font-mono font-semibold text-[15px] transition-all duration-200 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                >
                  {sending ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send Message <Send size={16} /></>}
                </button>
                {msg && !msg.ok && (
                  <div className="font-mono text-[13px] text-center text-red-400" role="alert">{msg.txt}</div>
                )}
              </form>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

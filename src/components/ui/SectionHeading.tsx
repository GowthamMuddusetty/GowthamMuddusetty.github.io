import { motion } from 'framer-motion'

interface Props {
  index: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ index, title, subtitle }: Props) {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-3"
      >
        <span className="font-mono text-sm text-cyan-soft">{index}</span>
        <span className="h-px w-10 bg-line2" />
        <span className="font-mono text-xs tracking-widest text-faint uppercase">section</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="text-4xl md:text-5xl font-extrabold tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-muted mt-3 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

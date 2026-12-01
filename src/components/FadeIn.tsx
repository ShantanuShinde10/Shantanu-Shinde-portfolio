import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
type P = { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string; as?: 'div'|'h1'|'h2'|'p' }
const tags = { div: motion.div, h1: motion.h1, h2: motion.h2, p: motion.p }
export default function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className, as = 'div' }: P) {
  const Tag = tags[as]
  return (
    <Tag className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}>{children}</Tag>
  )
}

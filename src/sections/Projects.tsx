import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import Visual, { type Slot } from '../components/Visuals'
import { projects } from '../content'
const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'
const grads = ['linear-gradient(135deg,#0a2540,#0e7490)', 'linear-gradient(135deg,#2F6FED,#060B12)', 'linear-gradient(135deg,#0e7490,#0a2540)']
type Proj = (typeof projects)[number]
function Tile({ id, slot, h, g, className = '' }: { id: Proj['id']; slot: Slot; h?: string; g: string; className?: string }) {
  return <div className={`${R} relative overflow-hidden ${className}`} style={{ height: h, background: g }}><Visual id={id as 'iso'} slot={slot} /></div>
}
function Card({ p, i, total, progress }: { p: Proj; i: number; total: number; progress: MotionValue<number> }) {
  const target = 1 - (total - 1 - i) * 0.03
  const scale = useTransform(progress, [i / total, 1], [1, target])
  return (
    <div className="[@media(min-height:700px)]:sticky mb-[14vh] sm:mb-[18vh] last:mb-0" style={{ top: `calc(5.5rem + ${i * 28}px)` }}>
      <motion.div className={`${R} border-2 border-[#E6F1FF] bg-[#060B12] p-4 sm:p-6 md:p-8 origin-top shadow-[0_-20px_40px_rgba(0,0,0,0.6)]`} style={{ scale }}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="text-[#E6F1FF]">
              <p className="font-light uppercase tracking-widest text-xs sm:text-sm opacity-60">{p.category} · {p.kind}</p>
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{p.name}</h3>
              <p className="font-light text-sm opacity-60 max-w-sm hidden sm:block">{p.blurb}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 max-w-xs sm:justify-end">
            {p.tags.map(t => <span key={t} className="rounded-full border-2 border-[#E6F1FF] text-[#E6F1FF] uppercase tracking-widest text-[10px] sm:text-xs px-3 py-1.5">{t}</span>)}
          </div>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4">
            <Tile id={p.id} slot="tl" g={grads[i % 3]} h="clamp(130px, 16vw, 230px)" />
            <Tile id={p.id} slot="bl" g={grads[(i + 1) % 3]} h="clamp(160px, 22vw, 340px)" />
          </div>
          <Tile id={p.id} slot="r" g={grads[(i + 2) % 3]} className="w-[60%]" />
        </div>
      </motion.div>
    </div>
  )
}
export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="projects" className={`relative z-10 bg-[#060B12] -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32`}>
      <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Project</h2>
      <div ref={ref} className="max-w-7xl mx-auto">
        {projects.map((p, i) => <Card key={p.name} p={p} i={i} total={projects.length} progress={scrollYProgress} />)}
      </div>
    </section>
  )
}

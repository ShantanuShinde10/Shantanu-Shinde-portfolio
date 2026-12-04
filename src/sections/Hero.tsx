import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import DefenseGrid from '../components/DefenseGrid'
import { ContactButton } from '../components/Buttons'
import { profile } from '../content'
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const gScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const gOp = useTransform(scrollYProgress, [0, 0.9], [1, 0.1])
  const tY = useTransform(scrollYProgress, [0, 1], [0, -80])
  return (
    <section id="top" ref={ref} className="relative min-h-screen flex flex-col pt-16" style={{ overflowX: 'clip' }}>
      <motion.div className="overflow-hidden shrink-0" style={{ y: tY }}>
        <FadeIn y={40} delay={0.15}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[16vw] sm:text-[10.4vw] md:text-[11vw] lg:text-[11.8vw] mt-6 sm:mt-4 md:mt-2">
            <span className="block sm:inline">Hi, i&apos;m</span> <span className="block sm:inline">{profile.name}</span>
          </h1>
        </FadeIn>
      </motion.div>
      <FadeIn delay={0.4} y={30} className="flex-1 min-h-0 flex">
        <motion.div style={{ scale: gScale, opacity: gOp }} className="flex-1 min-h-0 flex px-2 sm:px-6"><DefenseGrid /></motion.div>
      </FadeIn>
      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 pt-2 relative z-20">
        <FadeIn y={20} delay={0.35}>
          <p className="text-[#E6F1FF] font-light uppercase tracking-wide leading-snug max-w-[150px] min-[400px]:max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>{profile.tagline}</p>
        </FadeIn>
        <FadeIn y={20} delay={0.5}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

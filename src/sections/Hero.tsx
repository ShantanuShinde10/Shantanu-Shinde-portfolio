import CyberGlobe from '../components/CyberGlobe'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import { ContactButton } from '../components/Buttons'
import { profile } from '../content'
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const gScale = useTransform(scrollYProgress, [0, 1], [1, 1.35])
  const gOp = useTransform(scrollYProgress, [0, 0.9], [1, 0.1])
  const tY = useTransform(scrollYProgress, [0, 1], [0, -80])
  return (
    <section id="top" ref={ref} className="relative h-screen flex flex-col pt-16" style={{ overflowX: 'clip' }}>
      <motion.div className="overflow-hidden" style={{ y: tY }}>
        <FadeIn y={40} delay={0.15}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center sm:mt-4 text-[16vw] sm:text-[10.4vw] md:text-[11vw] lg:text-[11.8vw] mt-6 sm:mt-4 md:mt-2">
            <span className="block sm:inline">Hi, i&apos;m</span> <span className="block sm:inline">{profile.name}</span>
          </h1>
        </FadeIn>
      </motion.div>
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"><FadeIn delay={0.6} y={30}>
        <motion.div style={{ scale: gScale, opacity: gOp }}><Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <div className="relative">
            <CyberGlobe className="w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] md:w-[540px] md:h-[540px] lg:w-[640px] lg:h-[640px]" />
            <p className="pointer-events-none absolute top-[4%] left-1/2 -translate-x-1/2 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/50 whitespace-nowrap">drag to spin · click to scan</p>
          </div>
        </Magnet></motion.div>
      </FadeIn></div>
      <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn y={20} delay={0.35}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[150px] min-[400px]:max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>{profile.tagline}</p>
        </FadeIn>
        <FadeIn y={20} delay={0.5}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

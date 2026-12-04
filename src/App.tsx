import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'framer-motion'
import RecruiterBar from './components/RecruiterBar'
import Hero from './sections/Hero'
import Glance from './sections/Glance'
import Marquee from './sections/Marquee'
import About from './sections/About'
import Journey from './sections/Journey'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    let raf = 0
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!
      const el = id === '#top' ? document.body : document.querySelector(id)
      if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: id === '#top' ? 0 : -64 }) }
    }
    document.addEventListener('click', click)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener('click', click) }
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#060B12]" style={{ overflowX: 'clip' }}>
        <RecruiterBar />
        <Hero /><Glance /><Marquee /><About /><Journey /><Projects /><Education /><Contact />
      </main>
    </MotionConfig>
  )
}

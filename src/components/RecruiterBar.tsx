import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { profile } from '../content'
const links = [['About', '#about'], ['Journey', '#journey'], ['Work', '#projects'], ['Education', '#education'], ['Contact', '#contact']]
export default function RecruiterBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-[#0C0C0C]/75 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="flex items-center justify-between gap-3 px-4 sm:px-8 h-14 sm:h-16">
        <a href="#top" className="flex items-baseline gap-3 text-[#D7E2EA] shrink-0">
          <span className="font-black uppercase tracking-tight text-sm sm:text-base">Shantanu Shinde</span>
          <span className="hidden md:inline text-[11px] uppercase tracking-widest opacity-60">GRC &amp; Cybersecurity</span>
        </a>
        <nav className="hidden lg:flex gap-8" aria-label="Main">
          {links.map(([l, h]) => <a key={l} href={h} className="text-[#D7E2EA] uppercase tracking-wider text-sm hover:opacity-70 transition-opacity">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/60 text-[#D7E2EA] uppercase tracking-widest text-[11px] sm:text-xs px-3 sm:px-4 py-2 hover:bg-[#D7E2EA]/10 transition-colors"><Download className="w-3.5 h-3.5" />Resume</a>
          <a href="#contact" className="hidden sm:inline-block rounded-full text-white uppercase tracking-widest text-xs px-4 py-2" style={{ background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)' }}>Contact</a>
          <button type="button" className="lg:hidden text-[#D7E2EA] p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden flex flex-col px-4 pb-4" aria-label="Mobile">
          {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="py-3 text-[#D7E2EA] uppercase tracking-widest text-sm border-t border-white/10">{l}</a>)}
        </nav>
      )}
      <motion.div className="h-[2px] origin-left" style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg,#7621B0,#B600A8,#BE4C00)' }} />
    </header>
  )
}

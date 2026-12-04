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
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-[#060B12]/75 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="flex items-center justify-between gap-3 px-4 sm:px-8 h-14 sm:h-16">
        <a href="#top" className="flex items-baseline gap-3 text-[#E6F1FF] shrink-0">
          <span className="font-black uppercase tracking-tight text-sm sm:text-base">Shantanu Shinde</span>
          <span className="hidden md:inline text-[11px] uppercase tracking-widest opacity-60">GRC &amp; Cybersecurity</span>
        </a>
        <nav className="hidden lg:flex gap-8" aria-label="Main">
          {links.map(([l, h]) => <a key={l} href={h} className="text-[#E6F1FF] uppercase tracking-wider text-sm hover:opacity-70 transition-opacity">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-[#E6F1FF]/60 text-[#E6F1FF] uppercase tracking-widest text-[11px] sm:text-xs px-3 sm:px-4 py-2 hover:bg-[#E6F1FF]/10 transition-colors"><Download className="w-3.5 h-3.5" />Resume</a>
          <a href="#contact" className="hidden sm:inline-block rounded-full text-white uppercase tracking-widest text-xs px-4 py-2" style={{ background: 'linear-gradient(120deg,#0b3a66 0%,#0891b2 50%,#2563EB 100%)' }}>Contact</a>
          <button type="button" className="lg:hidden text-[#E6F1FF] p-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden flex flex-col px-4 pb-4" aria-label="Mobile">
          {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="py-3 text-[#E6F1FF] uppercase tracking-widest text-sm border-t border-white/10">{l}</a>)}
        </nav>
      )}
      <motion.div className="h-[2px] origin-left" style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg,#2F6FED,#00D4FF,#F59E0B)' }} />
    </header>
  )
}

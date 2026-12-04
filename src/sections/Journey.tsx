import { useEffect, useRef, useState, type ComponentType } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { Card, Label } from '../components/ui'
import Applicability from '../demos/Applicability'
import RiskMatrix from '../demos/RiskMatrix'
import ControlExplorer from '../demos/ControlExplorer'
import VendorScorer from '../demos/VendorScorer'
import BreachClock from '../demos/BreachClock'
import AuditCycle from '../demos/AuditCycle'

type Stage = { k: string; title: string; hook: string; text: string; work: string[]; Demo: ComponentType }
const stages: Stage[] = [
  { k: 'Scope', title: 'Know which rules apply', hook: 'Every engagement starts with context.', text: 'What data is handled, in which markets, and is AI involved? The answers decide which laws, standards and guidelines matter. Try it.', work: ['Gap analysis', 'Statement of Applicability'], Demo: Applicability },
  { k: 'Risk', title: 'Make risk visible', hook: 'If it cannot be compared, it cannot be prioritised.', text: 'Score likelihood against impact, rank the results and decide what gets treated first. Place the risks yourself.', work: ['Risk assessments', 'Risk register updates'], Demo: RiskMatrix },
  { k: 'Controls', title: 'Turn requirements into controls', hook: 'A standard is only useful once it is practised.', text: 'Each ISO 27001 control has a plain-English meaning and evidence an auditor expects. Explore them and see where I have worked.', work: ['Control assessments', 'Policy documentation', 'DLP tooling evaluation'], Demo: ControlExplorer },
  { k: 'Third parties & AI', title: 'Trust, but verify', hook: 'Your risk includes your vendors and the AI they use.', text: 'Score a new vendor and see the due diligence I would ask for, including AI-specific questions.', work: ['Vendor security questionnaire', 'AI governance framework', 'AI security questionnaire'], Demo: VendorScorer },
  { k: 'Respond', title: 'The clock is already running', hook: 'Regulators set deadlines from the moment you know.', text: 'Slide time forward from detection and watch the notification deadlines of different regulations come due.', work: ['Incident Response Plan', 'SOC alert triage'], Demo: BreachClock },
  { k: 'Assure', title: 'Stay audit-ready all year', hook: 'Certification is a habit, not an event.', text: 'Audit readiness runs through the whole plan-do-check-act cycle. Here is what I do in each phase.', work: ['Audit evidence collection', 'Auditor coordination', 'Metrics'], Demo: AuditCycle },
]

function StageBlock({ s, i }: { s: Stage; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -120])
  const op = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.11, 0.11, 0])
  return (
    <div ref={ref} id={`stage-${i}`} data-stage={i} className="relative py-16 sm:py-24 lg:py-28">
      <motion.span aria-hidden style={{ y, opacity: op }} className="hero-heading pointer-events-none absolute -top-2 left-0 font-black leading-none select-none text-[40vw] lg:text-[22vw]">{String(i + 1).padStart(2, '0')}</motion.span>
      <div className="relative grid lg:grid-cols-[0.8fr_1.4fr] gap-8 lg:gap-12 items-start">
        <FadeIn y={40}>
          <Label>Stage {i + 1} · {s.k}</Label>
          <h3 className="hero-heading font-black uppercase leading-[0.95] tracking-tight mt-2" style={{ fontSize: 'clamp(2rem, 4.6vw, 4rem)' }}>{s.title}</h3>
          <p className="text-[#E6F1FF] font-medium mt-4">{s.hook}</p>
          <p className="text-[#E6F1FF]/70 font-light leading-relaxed mt-2 max-w-md">{s.text}</p>
          <div className="mt-5"><Label>From my work</Label>
            <ul className="mt-2 flex flex-wrap gap-2">{s.work.map(w => <li key={w} className="rounded-full border border-[#00D4FF]/50 bg-[#00D4FF]/10 text-white text-xs px-3 py-1.5">{w}</li>)}</ul>
          </div>
        </FadeIn>
        <FadeIn y={60} delay={0.1}><Card><s.Demo /></Card></FadeIn>
      </div>
    </div>
  )
}

export default function Journey() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(-1)
  useEffect(() => {
    const on = () => {
      const mid = window.innerHeight / 2
      const sec = ref.current?.getBoundingClientRect()
      if (!sec || sec.top > mid || sec.bottom < mid) { setActive(-1); return }
      const els = Array.from(ref.current!.querySelectorAll<HTMLElement>('[data-stage]'))
      const idx = els.findIndex(e => { const r = e.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid })
      setActive(idx)
    }
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return (
    <section id="journey" ref={ref} className="relative bg-[#060B12] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32" style={{ overflowX: 'clip' }}>
      <nav aria-label="Journey progress" className={`hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 transition-opacity duration-300 ${active >= 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {stages.map((s, i) => (
          <a key={s.k} href={`#stage-${i}`} className="group flex items-center gap-3 text-[11px] uppercase tracking-widest" aria-current={active === i} aria-label={s.k}>
            <span className={`h-2 rounded-full transition-all duration-300 ${active === i ? 'w-8 bg-[#00D4FF]' : 'w-2 bg-white/30 group-hover:bg-white/60'}`} />
            <span className={`hidden 2xl:inline transition-opacity ${active === i ? 'text-white opacity-100' : 'opacity-0 group-hover:opacity-70 text-[#E6F1FF]'}`}>{s.k}</span>
          </a>
        ))}
      </nav>
      <div className="max-w-7xl mx-auto xl:pl-16">
        <FadeIn y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(2.6rem, 10vw, 140px)' }}>The audit journey</h2>
          <p className="text-center text-[#E6F1FF]/70 font-light max-w-2xl mx-auto mt-6 text-base sm:text-lg">Six stages of how I turn security standards into practice. Every stage has something to try, using generic examples and public rules, never employer data.</p>
        </FadeIn>
        {stages.map((s, i) => <StageBlock key={s.k} s={s} i={i} />)}
      </div>
    </section>
  )
}

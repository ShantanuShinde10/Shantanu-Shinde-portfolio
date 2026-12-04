import { Check, X, GitCommit, Hammer, ScanSearch, PackageSearch, ShieldCheck, Rocket } from 'lucide-react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

const vp = { once: true, amount: 0.3 } as const

export type Slot = 'tl' | 'bl' | 'r'
const lab = 'text-[#E6F1FF]/60 uppercase tracking-widest text-[9px] sm:text-[11px]'
const txt = 'text-[#E6F1FF]'

const Big = ({ n, l }: { n: string; l: string }) => (
  <motion.div className="flex flex-col items-center justify-center h-full text-center px-3" initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
    <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}>{n}</span>
    <span className={`${lab} mt-2`}>{l}</span>
  </motion.div>
)
const Pad = ({ children, c = '' }: { children: ReactNode; c?: string }) => <div className={`h-full w-full p-4 sm:p-6 md:p-8 flex flex-col justify-center ${c}`}>{children}</div>
const Note = () => <span className="absolute bottom-3 right-5 sm:bottom-4 sm:right-8 text-[8px] sm:text-[10px] uppercase tracking-widest text-[#E6F1FF]/35">illustrative</span>

// deterministic pseudo-random so the grid never flickers between renders
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }

/* ---------- 1. ISO 27001 ---------- */
const themes: [string, number][] = [['Organizational', 37], ['People', 8], ['Physical', 14], ['Technological', 34]]
function ISO({ slot }: { slot: Slot }) {
  if (slot === 'tl') return <Big n="93" l="Annex A controls" />
  if (slot === 'bl') return (
    <Pad c="gap-2 sm:gap-3">
      {themes.map(([n, c], i) => (
        <div key={n}>
          <div className={`flex justify-between ${lab} mb-1`}><span>{n}</span><span>{c}</span></div>
          <div className="h-1.5 sm:h-2 rounded-full bg-white/10"><motion.div className="h-full rounded-full" initial={{ width: 0 }} whileInView={{ width: `${55 + rnd(i + 3) * 40}%` }} viewport={vp} transition={{ duration: 1, delay: 0.15 * i, ease: 'easeOut' }} style={{ background: 'linear-gradient(90deg,#2F6FED,#00D4FF)' }} /></div>
        </div>
      ))}
    </Pad>
  )
  const col = (i: number) => { const r = rnd(i); return r > 0.28 ? '#00B8D9' : r > 0.1 ? '#F59E0B' : 'rgba(230,241,255,0.18)' }
  return (
    <Pad c="items-center">
      <div className="grid grid-cols-[repeat(12,1fr)] gap-1 sm:gap-1.5 w-full max-w-[560px]">
        {Array.from({ length: 93 }, (_, i) => <motion.div key={i} className="aspect-square rounded-[3px] sm:rounded-md" style={{ background: col(i) }} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ duration: 0.25, delay: i * 0.012 }} />)}
      </div>
      <div className={`flex gap-4 mt-4 ${lab}`}>
        <span><i className="inline-block w-2 h-2 rounded-sm bg-[#00D4FF] mr-1.5" />Implemented</span>
        <span><i className="inline-block w-2 h-2 rounded-sm bg-[#F59E0B] mr-1.5" />Partial</span>
        <span><i className="inline-block w-2 h-2 rounded-sm bg-white/20 mr-1.5" />Gap</span>
      </div>
      <Note />
    </Pad>
  )
}

/* ---------- 2. TPRM & AI ---------- */
const checks: [string, boolean][] = [['Data protection controls', true], ['Access management', true], ['Incident notification', true], ['AI model usage policy', false]]
function TPRM({ slot }: { slot: Slot }) {
  if (slot === 'tl') return <Big n="3" l="Vendor risk tiers" />
  if (slot === 'bl') return (
    <Pad c="gap-1.5 sm:gap-2.5">
      {checks.map(([t, ok], k) => (
        <motion.div key={t} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ delay: 0.15 * k }} className={`flex items-center gap-2 ${txt} text-[10px] sm:text-sm`}>
          <span className={`shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center ${ok ? 'bg-[#2F6FED]' : 'bg-[#F59E0B]'}`}>{ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}</span>
          <span className="truncate">{t}</span>
        </motion.div>
      ))}
    </Pad>
  )
  const dots = [[1, 4], [2, 2], [3, 3], [4, 4], [4, 1], [2, 4]]
  const heat = (l: number, i: number) => { const s = l + i; return s >= 8 ? '#EF4444' : s >= 6 ? '#F59E0B' : s >= 4 ? '#0e7490' : '#12304a' }
  return (
    <Pad c="items-center">
      <div className="flex gap-2 sm:gap-3 items-stretch w-full justify-center">
        <span className={`${lab} [writing-mode:vertical-rl] rotate-180 text-center`}>Likelihood</span>
        <div className="min-w-0 flex-1" style={{ maxWidth: 'clamp(170px, 26vw, 400px)' }}>
          <div className="grid grid-cols-5 gap-1 sm:gap-1.5 w-full">
            {Array.from({ length: 25 }, (_, k) => { const row = 4 - Math.floor(k / 5), c = k % 5; const hit = dots.some(([x, y]) => x === c + 1 && y === row + 1)
              return <motion.div key={k} className="aspect-square rounded-md sm:rounded-lg flex items-center justify-center" style={{ background: heat(row + 1, c + 1) }} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ delay: k * 0.02 }}>{hit && <motion.span className="w-2/5 h-2/5 rounded-full bg-[#E6F1FF] shadow-[0_0_10px_#fff]" initial={{ scale: 0 }} whileInView={{ scale: [0, 1.4, 1] }} viewport={vp} transition={{ delay: 0.7 + k * 0.05, duration: 0.5 }} />}</motion.div> })}
          </div>
          <p className={`${lab} text-center mt-2`}>Impact</p>
        </div>
      </div>
      <Note />
    </Pad>
  )
}

/* ---------- 3. VAPT ---------- */
const sev: [string, string, number][] = [['Critical', '#EF4444', 2], ['High', '#F59E0B', 5], ['Medium', '#0e7490', 9], ['Low', '#5b6370', 14]]
function VAPT({ slot }: { slot: Slot }) {
  if (slot === 'tl') return (
    <Pad c="gap-1.5 sm:gap-2">
      <p className={lab}>CVSS severity</p>
      <div className="flex items-end gap-2 sm:gap-3 h-[60%]">
        {sev.map(([n, c, v], k) => <div key={n} className="flex-1 flex flex-col justify-end h-full"><motion.div className="rounded-md" initial={{ height: 0 }} whileInView={{ height: `${v / 14 * 100}%` }} viewport={vp} transition={{ duration: 0.8, delay: 0.12 * k, ease: 'easeOut' }} style={{ background: c }} /></div>)}
      </div>
    </Pad>
  )
  if (slot === 'bl') return (
    <Pad c="gap-2 sm:gap-3">
      {[['OWASP Top 10', 'Web / API'], ['MITRE ATT&CK', 'Techniques'], ['CIS Benchmarks', 'Hardening']].map(([a, b], k) => (
        <motion.div key={a} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ delay: 0.15 * k }} className="flex justify-between items-center border-b border-white/10 pb-1.5 sm:pb-2">
          <span className={`${txt} font-medium uppercase text-[9px] sm:text-sm`}>{a}</span><span className={`${lab} hidden sm:inline`}>{b}</span>
        </motion.div>
      ))}
    </Pad>
  )
  return (
    <Pad c="items-stretch">
      <div className="font-mono text-[#E6F1FF]/90 text-[7px] min-[420px]:text-[9px] sm:text-xs md:text-sm leading-relaxed overflow-hidden whitespace-pre">
        {[
          <><span className="text-[#00D4FF]">$</span> nmap -sV -T4 192.0.2.10</>,
          <>Starting Nmap scan...</>,
          <>PORT     STATE  SERVICE  VERSION</>,
          <>22/tcp   open   ssh      OpenSSH</>,
          <>80/tcp   open   http     nginx</>,
          <>443/tcp  open   https    nginx</>,
          <span className="text-[#F59E0B]">3389/tcp open   rdp      exposed</span>,
          <><span className="text-[#00D4FF]">$</span> <span className="animate-pulse">▍</span></>,
        ].map((l, k) => <motion.div key={k} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ delay: 0.25 * k, duration: 0.2 }}>{l}</motion.div>)}
      </div>
      <Note />
    </Pad>
  )
}

/* ---------- 4. DevSecOps ---------- */
const stages = [[GitCommit, 'Commit'], [Hammer, 'Build'], [ScanSearch, 'SAST'], [PackageSearch, 'SCA'], [ShieldCheck, 'Gate'], [Rocket, 'Deploy']] as const
function Dev({ slot }: { slot: Slot }) {
  if (slot === 'tl') return <Big n="2" l="Security scans per build" />
  if (slot === 'bl') return (
    <Pad c="gap-1.5 sm:gap-2.5">
      {[['SonarQube', 'SAST'], ['Snyk', 'SCA'], ['IRP', 'Documented']].map(([a, b], k) => (
        <motion.div key={a} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ delay: 0.15 * k }} className="flex items-center justify-between">
          <span className={`${txt} font-medium uppercase text-[10px] sm:text-sm flex items-center gap-2`}><i className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />{a}</span>
          <span className={`${lab} hidden sm:inline`}>{b}</span>
        </motion.div>
      ))}
    </Pad>
  )
  return (
    <Pad c="items-center">
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0 w-full justify-between">
        {stages.map(([I, n], i) => (
          <motion.div key={n} initial={{ opacity: 0, y: 14, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={vp} transition={{ delay: 0.16 * i, type: 'spring', stiffness: 140, damping: 14 }} className="flex sm:flex-col items-center gap-3 sm:gap-2 relative">
            <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-[#E6F1FF] border border-white/20"
              style={{ background: n === 'Gate' ? 'linear-gradient(135deg,#00D4FF,#2F6FED)' : 'rgba(255,255,255,0.06)', boxShadow: n === 'Gate' ? '0 0 24px #00D4FF' : undefined }}>
              <I className="w-1/2 h-1/2" />
            </div>
            <span className={lab}>{n}</span>
            {i < stages.length - 1 && <span className="hidden sm:block absolute top-5 md:top-6 -right-[28%] w-[28%] h-px bg-gradient-to-r from-white/40 to-transparent" />}
          </motion.div>
        ))}
      </div>
      <Note />
    </Pad>
  )
}

const map = { iso: ISO, tprm: TPRM, vapt: VAPT, devsecops: Dev }
export default function Visual({ id, slot }: { id: keyof typeof map; slot: Slot }) {
  const C = map[id]
  return <C slot={slot} />
}

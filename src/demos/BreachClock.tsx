import { useState } from 'react'
import { Chip, Label } from '../components/ui'
const regs = [
  { id: 'certin', n: 'CERT-In', h: 6, who: 'CERT-In', note: 'Report cyber incidents within 6 hours of noticing them.' },
  { id: 'gdpr', n: 'GDPR', h: 72, who: 'Supervisory authority', note: 'Notify within 72 hours where feasible, unless unlikely to risk people’s rights.' },
  { id: 'dpdpa', n: 'DPDPA Rules 2025', h: 72, who: 'Data Protection Board', note: 'Intimate without delay, then a detailed report within 72 hours. Phased in.' },
  { id: 'euai', n: 'EU AI Act', h: 360, who: 'Market surveillance authority', note: 'Serious incidents of high-risk AI: report within 15 days, sooner for severe cases.' },
  { id: 'hipaa', n: 'HIPAA', h: 1440, who: 'Individuals and HHS', note: 'Notify without unreasonable delay and within 60 days.' },
]
const fmt = (h: number) => h <= 72 ? `${h}h` : `${Math.round(h / 24)}d`
export default function BreachClock() {
  const [v, setV] = useState(0)
  const hours = Math.max(1, Math.round(Math.pow(1440, v / 100)))
  const set = (h: number) => setV(Math.log(h) / Math.log(1440) * 100)
  return (
    <div className="p-5 sm:p-8">
      <Label>Drag time forward from the moment you detect an incident</Label>
      <div className="flex items-center gap-4 mt-3">
        <span className="text-4xl sm:text-5xl font-black hero-heading leading-none whitespace-nowrap min-w-[8.5rem] pr-1">T+{fmt(hours)}</span>
        <input type="range" min={0} max={100} value={v} onChange={e => setV(+e.target.value)} aria-label="Time since detection" className="flex-1 accent-[#00D4FF]" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{[6, 72, 360, 1440].map(h => <Chip key={h} onClick={() => set(h)}>{fmt(h)}</Chip>)}</div>
      <ul className="mt-5 grid sm:grid-cols-2 gap-3" aria-live="polite">
        {regs.map(r => {
          const over = hours >= r.h, soon = !over && hours >= r.h * 0.7
          const st = over ? ['Overdue', '#EF4444', '#fff'] : soon ? ['Due soon', '#F59E0B', '#06121c'] : ['On track', '#0e7490', '#fff']
          return (
            <li key={r.id} className="rounded-2xl border bg-black/30 p-4" style={{ borderColor: st[1] + '99' }}>
              <div className="flex justify-between items-center gap-2">
                <span className="font-medium text-[#E6F1FF]">{r.n}</span>
                <span className="text-[10px] uppercase tracking-widest rounded-full px-2 py-1" style={{ background: st[1], color: st[2] }}>{st[0]}</span>
              </div>
              <p className="text-xs uppercase tracking-widest text-[#E6F1FF]/40 mt-1">Deadline {fmt(r.h)} · to {r.who}</p>
              <p className="text-sm font-light text-[#E6F1FF]/70 mt-2">{r.note}</p>
              <div className="h-1.5 rounded-full bg-white/10 mt-3 overflow-hidden"><div className="h-full" style={{ width: `${Math.min(100, hours / r.h * 100)}%`, background: st[1] }} /></div>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-[10px] uppercase tracking-widest text-[#E6F1FF]/30">Simplified summary of public rules, not legal advice. Check the current text before relying on it.</p>
    </div>
  )
}

import { useState } from 'react'
import { Chip, Label } from '../components/ui'

type R = { id: number; t: string; pos?: [number, number]; ex: [number, number] } // pos = [likelihood, impact]
const seed: R[] = [
  { id: 1, t: 'Phishing leads to credential theft', ex: [4, 4] },
  { id: 2, t: 'Unpatched internet-facing server', ex: [3, 5] },
  { id: 3, t: 'Vendor suffers a data breach', ex: [3, 4] },
  { id: 4, t: 'Ransomware on shared file storage', ex: [2, 5] },
  { id: 5, t: 'Staff paste data into an unapproved AI tool', ex: [4, 3] },
  { id: 6, t: 'Unencrypted laptop is lost', ex: [3, 2] },
]
const rate = (s: number) => s >= 17 ? ['Critical', '#EF4444', 'Escalate and treat immediately'] : s >= 10 ? ['High', '#F59E0B', 'Treat with an owner and a deadline'] : s >= 5 ? ['Medium', '#0e7490', 'Plan mitigation and monitor'] : ['Low', '#12304a', 'Accept and review periodically']
const ink = (c: string) => c === '#F59E0B' ? '#06121c' : '#ffffff'
export default function RiskMatrix() {
  const [risks, setRisks] = useState<R[]>(seed)
  const [sel, setSel] = useState<number | null>(1)
  const place = (l: number, i: number) => { if (sel == null) return; setRisks(rs => rs.map(r => r.id === sel ? { ...r, pos: [l, i] } : r)); const next = risks.find(r => !r.pos && r.id !== sel); setSel(next ? next.id : null) }
  const placed = risks.filter(r => r.pos).map(r => ({ ...r, s: r.pos![0] * r.pos![1] })).sort((a, b) => b.s - a.s)
  return (
    <div className="p-5 sm:p-8 grid lg:grid-cols-2 gap-6">
      <div>
        <Label>1. Pick a risk, 2. tap where it belongs</Label>
        <div className="mt-3 flex flex-col gap-2">
          {risks.map(r => (
            <button key={r.id} type="button" onClick={() => setSel(r.id)} aria-pressed={sel === r.id}
              className={`text-left rounded-xl border px-3 py-2 text-sm font-light transition-colors flex justify-between gap-2 ${sel === r.id ? 'border-[#00D4FF] bg-[#00D4FF]/15 text-white' : 'border-white/10 text-[#E6F1FF]/80 hover:bg-white/5'}`}>
              <span>{r.t}</span>{r.pos && <span className="shrink-0 font-medium" style={{ color: rate(r.pos[0] * r.pos[1])[1] as string }}>{r.pos[0] * r.pos[1]}</span>}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip onClick={() => { setRisks(rs => rs.map(r => ({ ...r, pos: r.ex }))); setSel(null) }}>Show example scoring</Chip>
          <Chip onClick={() => { setRisks(seed); setSel(1) }}>Reset</Chip>
        </div>
      </div>
      <div>
        <div className="flex gap-2 items-stretch">
          <span className="text-[10px] uppercase tracking-widest text-[#E6F1FF]/50 [writing-mode:vertical-rl] rotate-180 text-center">Likelihood</span>
          <div className="flex-1">
            <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
              {[5, 4, 3, 2, 1].flatMap(l => [1, 2, 3, 4, 5].map(i => {
                const here = risks.filter(r => r.pos && r.pos[0] === l && r.pos[1] === i)
                return (
                  <button key={`${l}${i}`} type="button" onClick={() => place(l, i)} aria-label={`Likelihood ${l}, impact ${i}, score ${l * i}`}
                    className="aspect-square rounded-md sm:rounded-lg flex flex-wrap items-center justify-center gap-0.5 p-0.5 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    style={{ background: rate(l * i)[1] as string, opacity: sel == null ? 0.9 : 1 }}>
                    {here.map(r => <span key={r.id} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#E6F1FF] text-[#060B12] text-[10px] font-bold flex items-center justify-center">{r.id}</span>)}
                  </button>
                )
              }))}
            </div>
            <p className="text-center text-[10px] uppercase tracking-widest text-[#E6F1FF]/50 mt-2">Impact</p>
          </div>
        </div>
        <ul className="mt-4 flex flex-col gap-1.5" aria-live="polite">
          {placed.length === 0 && <li className="text-[#E6F1FF]/50 font-light text-sm">Scored risks appear here, ranked.</li>}
          {placed.map(r => { const [n, c, a] = rate(r.s); return (
            <li key={r.id} className="flex items-center gap-2 text-sm text-[#E6F1FF]">
              <span className="w-5 h-5 shrink-0 rounded-full bg-[#E6F1FF] text-[#060B12] text-[10px] font-bold flex items-center justify-center">{r.id}</span>
              <span className="rounded-full px-2 py-0.5 text-[10px] uppercase tracking-widest" style={{ background: c as string, color: ink(c as string) }}>{n} {r.s}</span>
              <span className="font-light text-[#E6F1FF]/60 truncate">{a}</span>
            </li>) })}
        </ul>
      </div>
    </div>
  )
}

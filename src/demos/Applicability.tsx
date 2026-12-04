import { useState } from 'react'
import { frameworks } from '../content'
import { Chip, Label } from '../components/ui'

const qs = [
  { id: 'in', t: 'Handles personal data of people in India' },
  { id: 'eu', t: 'Handles personal data of people in the EU' },
  { id: 'us', t: 'Handles US patient health data (PHI)' },
  { id: 'ai', t: 'Builds or uses AI systems' },
  { id: 'euai', t: 'AI used in, or sold to, the EU market' },
  { id: 'corp', t: 'A company or IT service provider in India' },
  { id: 'cert', t: 'Wants a certifiable security management system' },
]
function applies(on: Set<string>): Record<string, string> {
  const r: Record<string, string> = {}
  if (on.has('in')) r.dpdpa = 'You process digital personal data of people in India.'
  if (on.has('eu')) r.gdpr = 'You process personal data of people in the EU.'
  if (on.has('us')) r.hipaa = 'You are a covered entity or business associate handling PHI.'
  if (on.has('corp')) r.certin = 'Applies to service providers, intermediaries, data centres and companies in India.'
  if (on.has('ai')) { r.inai = 'Principle-based guidance on responsible AI in India.'; r.iso42001 = 'A voluntary, certifiable way to run AI responsibly.' }
  if (on.has('ai') && on.has('euai')) r.euai = 'Obligations depend on your system’s risk tier.'
  if (on.has('cert')) r.iso27001 = 'A voluntary, certifiable ISMS. Often needed by customers.'
  return r
}
export default function Applicability() {
  const [on, setOn] = useState<Set<string>>(new Set())
  const toggle = (id: string) => setOn(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const res = applies(on)
  const hit = frameworks.filter(f => res[f.id])
  return (
    <div className="p-5 sm:p-8">
      <Label>Tap what is true for the business</Label>
      <div className="mt-3 flex flex-wrap gap-2">{qs.map(q => <Chip key={q.id} on={on.has(q.id)} onClick={() => toggle(q.id)}>{q.t}</Chip>)}</div>
      <div className="mt-6 min-h-[180px]" aria-live="polite">
        {hit.length === 0 ? <p className="text-[#E6F1FF]/50 font-light">Nothing selected yet. Pick one or more above.</p> : (
          <ul className="grid sm:grid-cols-2 gap-3">
            {hit.map(f => (
              <li key={f.id} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-[#E6F1FF]">{f.name}</span>
                  <span className={`text-[10px] uppercase tracking-widest rounded-full px-2 py-1 ${f.level === 'hands-on' ? 'bg-[#00D4FF]/30 text-white' : 'bg-white/10 text-[#E6F1FF]/70'}`}>{f.level === 'hands-on' ? 'Hands-on' : 'Familiar'}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-[#E6F1FF]/40 mt-1">{f.type}</p>
                <p className="text-sm font-light text-[#E6F1FF]/70 mt-2">{res[f.id]}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-4 text-[10px] uppercase tracking-widest text-[#E6F1FF]/30">Simplified for illustration, not legal advice</p>
    </div>
  )
}

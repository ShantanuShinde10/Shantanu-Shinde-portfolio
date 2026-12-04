import { useState } from 'react'
import { Chip, Label } from '../components/ui'
const qs = [
  { id: 'data', t: 'Will the vendor process personal or sensitive data?', w: 3 },
  { id: 'access', t: 'Will they have access to our network or systems?', w: 3 },
  { id: 'crit', t: 'Is the service critical to daily operations?', w: 2 },
  { id: 'ai', t: 'Does the vendor use AI on our data (including model training)?', w: 3 },
  { id: 'sub', t: 'Do they rely on sub-processors or fourth parties?', w: 1 },
  { id: 'cert', t: 'Do they hold a recognised certification (e.g. ISO 27001, SOC 2)?', w: -2 },
]
export default function VendorScorer() {
  const [a, setA] = useState<Record<string, boolean>>({})
  const raw = qs.reduce((s, q) => s + (a[q.id] ? q.w : 0), 0)
  const score = Math.max(0, raw)
  const tier = score >= 7 ? ['High', '#EF4444'] : score >= 3 ? ['Medium', '#F59E0B'] : ['Low', '#00D4FF']
  const asks = [
    score >= 7 && 'Full due diligence, security clauses in the contract and a right to audit',
    score >= 3 && score < 7 && 'Security questionnaire plus evidence review',
    score < 3 && 'Standard security questionnaire, then periodic review',
    a.ai && 'AI security questionnaire: training-data use, model access, retention and incident handling',
    a.data && 'Data processing terms, breach-notification timelines and deletion on exit',
    a.sub && 'List of sub-processors and flow-down of security terms',
    !a.cert && Object.keys(a).length > 0 && 'No certification: ask for evidence of controls directly',
  ].filter(Boolean) as string[]
  return (
    <div className="p-5 sm:p-8 grid md:grid-cols-2 gap-6">
      <div>
        <Label>Answer for a new vendor</Label>
        <div className="mt-3 flex flex-col gap-3">
          {qs.map(q => (
            <div key={q.id} className="flex items-center justify-between gap-3">
              <span className="text-sm font-light text-[#E6F1FF]/85" id={`q-${q.id}`}>{q.t}</span>
              <div className="flex gap-1.5 shrink-0" role="group" aria-labelledby={`q-${q.id}`}>
                <Chip on={a[q.id] === true} onClick={() => setA(s => ({ ...s, [q.id]: true }))}>Yes</Chip>
                <Chip on={a[q.id] === false} onClick={() => setA(s => ({ ...s, [q.id]: false }))}>No</Chip>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-black/30 p-5" aria-live="polite">
        <Label>Inherent vendor risk</Label>
        <div className="flex items-end gap-3 mt-2">
          <span className="text-5xl font-black leading-none" style={{ color: tier[1] }}>{tier[0]}</span>
          <span className="text-[#E6F1FF]/50 pb-1">score {score}</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 mt-3 overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, score / 11 * 100)}%`, background: tier[1] }} /></div>
        <p className="mt-5 text-[10px] uppercase tracking-widest text-[#E6F1FF]/50">What I would ask for</p>
        <ul className="mt-2 flex flex-col gap-2 text-sm font-light text-[#E6F1FF]/85 list-disc pl-4">{asks.map(x => <li key={x}>{x}</li>)}</ul>
        <p className="mt-4 text-[10px] uppercase tracking-widest text-[#E6F1FF]/30">Illustrative scoring, not a real methodology</p>
      </div>
    </div>
  )
}

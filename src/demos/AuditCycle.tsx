import { useState } from 'react'
import { Chip } from '../components/ui'
const phases = [
  { n: 'Plan', items: ['Gap analysis against the standard', 'Statement of Applicability drafting', 'Scope and risk criteria alignment'] },
  { n: 'Do', items: ['Control assessments with control owners', 'Policy and procedure documentation', 'Vendor and AI due diligence'] },
  { n: 'Check', items: ['Audit evidence collection', 'Coordination with external auditors', 'Metrics and benchmark scans (CIS)'] },
  { n: 'Act', items: ['Risk register updates', 'CVSS-ranked remediation reports', 'Policy refreshes after findings'] },
]
export default function AuditCycle() {
  const [i, setI] = useState(2)
  const p = phases[i]
  return (
    <div className="p-5 sm:p-8">
      <div className="flex flex-wrap gap-2">{phases.map((x, k) => <Chip key={x.n} on={i === k} onClick={() => setI(k)}>{k + 1}. {x.n}</Chip>)}</div>
      <div className="mt-6 flex items-center gap-2">{phases.map((x, k) => <div key={x.n} className="flex-1 h-1.5 rounded-full transition-colors duration-500" style={{ background: k <= i ? 'linear-gradient(90deg,#2F6FED,#00D4FF)' : 'rgba(255,255,255,0.1)' }} />)}</div>
      <ul className="mt-6 grid sm:grid-cols-3 gap-3" aria-live="polite">
        {p.items.map(t => <li key={t} className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm font-light text-[#E6F1FF]/85">{t}</li>)}
      </ul>
      <p className="mt-4 text-[10px] uppercase tracking-widest text-[#E6F1FF]/30">What my ISMS work looks like across the PDCA cycle</p>
    </div>
  )
}

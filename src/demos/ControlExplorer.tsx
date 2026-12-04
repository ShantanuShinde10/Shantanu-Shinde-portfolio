import { useState } from 'react'
import { Chip, Label } from '../components/ui'

type C = { id: string; n: string; plain: string; ev: string; used?: string }
const themes: Record<string, { count: number; items: C[] }> = {
  Organizational: { count: 37, items: [
    { id: '5.1', n: 'Policies for information security', plain: 'Written rules, approved by management and communicated to everyone.', ev: 'Approved policy set, version history, staff acknowledgements.', used: 'Policy documentation' },
    { id: '5.7', n: 'Threat intelligence', plain: 'Collect and use information about threats to make better decisions.', ev: 'Threat feed sources, review records, resulting actions.' },
    { id: '5.9', n: 'Inventory of information and other associated assets', plain: 'You cannot protect what you do not know you have.', ev: 'Asset register with owners and classification.' },
    { id: '5.15', n: 'Access control', plain: 'Only the right people get the right access, and no more.', ev: 'Access rules, approval records, periodic access reviews.' },
    { id: '5.19', n: 'Information security in supplier relationships', plain: 'Manage the security risk that suppliers bring in.', ev: 'Vendor assessments, contract clauses, onboarding checks.', used: 'Third-party risk management' },
    { id: '5.23', n: 'Information security for use of cloud services', plain: 'Set clear rules for choosing, using and leaving cloud services.', ev: 'Cloud policy, provider assessments, shared-responsibility mapping.' },
    { id: '5.24', n: 'Incident management planning and preparation', plain: 'Decide in advance who does what when something goes wrong.', ev: 'Incident response plan, roles, test records.', used: 'Incident Response Plan' },
    { id: '5.30', n: 'ICT readiness for business continuity', plain: 'Make sure IT can recover to support the business.', ev: 'Recovery objectives, backup tests, continuity plans.' },
  ] },
  People: { count: 8, items: [
    { id: '6.1', n: 'Screening', plain: 'Check people appropriately before they join.', ev: 'Screening policy and completed checks.' },
    { id: '6.3', n: 'Information security awareness, education and training', plain: 'Everyone knows their part in keeping information safe.', ev: 'Training content, attendance, test results.' },
    { id: '6.8', n: 'Information security event reporting', plain: 'Make it easy to report something suspicious, quickly.', ev: 'Reporting channel, logged reports, response times.' },
  ] },
  Physical: { count: 14, items: [
    { id: '7.1', n: 'Physical security perimeters', plain: 'Define and protect areas that hold sensitive information.', ev: 'Zone map, access controls, visitor logs.' },
    { id: '7.4', n: 'Physical security monitoring', plain: 'Watch premises for unauthorised access.', ev: 'CCTV and alarm records, review logs.' },
  ] },
  Technological: { count: 34, items: [
    { id: '8.8', n: 'Management of technical vulnerabilities', plain: 'Find weaknesses, rank them, and fix them in time.', ev: 'Scan reports, risk-ranked findings, remediation tracking.', used: 'Nmap and Nessus assessments with CVSS-based remediation' },
    { id: '8.9', n: 'Configuration management', plain: 'Systems are set up securely and stay that way.', ev: 'Baselines, benchmark scans, change records.', used: 'CIS benchmark profiles' },
    { id: '8.12', n: 'Data leakage prevention', plain: 'Stop sensitive data leaving where it should not.', ev: 'Data-flow maps, DLP rules, alert reviews.', used: 'Data flow analysis and DLP tooling evaluation' },
    { id: '8.15', n: 'Logging', plain: 'Record what happens so you can investigate later.', ev: 'Log sources, retention settings, protection of logs.', used: 'Log analysis in SOC work' },
    { id: '8.16', n: 'Monitoring activities', plain: 'Watch for unusual behaviour and act on it.', ev: 'Alert rules, triage records, escalations.', used: 'Splunk alert triage' },
    { id: '8.28', n: 'Secure coding', plain: 'Build security into software from the start.', ev: 'Coding standards, SAST and SCA results, gate rules.', used: 'CI/CD gating with SonarQube and Snyk' },
  ] },
}
export default function ControlExplorer() {
  const [theme, setTheme] = useState('Technological')
  const [sel, setSel] = useState('8.8')
  const t = themes[theme]
  const c = t.items.find(i => i.id === sel) ?? t.items[0]
  return (
    <div className="p-5 sm:p-8">
      <Label>ISO 27001:2022 Annex A · 93 controls in 4 themes</Label>
      <div className="mt-3 flex flex-wrap gap-2">{Object.entries(themes).map(([k, v]) => <Chip key={k} on={theme === k} onClick={() => { setTheme(k); setSel(v.items[0].id) }}>{k} · {v.count}</Chip>)}</div>
      <div className="mt-5 grid md:grid-cols-[0.9fr_1.1fr] gap-4">
        <div className="flex flex-col gap-1.5 max-h-[320px] overflow-auto pr-1">
          {t.items.map(i => (
            <button key={i.id} type="button" onClick={() => setSel(i.id)} aria-pressed={c.id === i.id}
              className={`text-left rounded-xl border px-3 py-2 text-sm transition-colors ${c.id === i.id ? 'border-[#B600A8] bg-[#B600A8]/15 text-white' : 'border-white/10 text-[#D7E2EA]/80 hover:bg-white/5'}`}>
              <span className="text-[#B600A8] font-medium mr-2">{i.id}</span><span className="font-light">{i.n}</span>
            </button>
          ))}
          <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/30 mt-1">A sample of {t.count} controls in this theme</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 p-5" aria-live="polite">
          <p className="text-[#B600A8] text-sm font-medium">Control {c.id}</p>
          <h4 className="text-[#D7E2EA] font-medium text-lg leading-snug mt-1">{c.n}</h4>
          <Label>In plain English</Label><p className="font-light text-[#D7E2EA]/80 mt-1 mb-3">{c.plain}</p>
          <Label>Evidence an auditor expects</Label><p className="font-light text-[#D7E2EA]/80 mt-1">{c.ev}</p>
          {c.used && <p className="mt-4 rounded-full bg-[#B600A8]/20 border border-[#B600A8]/50 text-white text-xs px-3 py-1.5 inline-block">I have worked on: {c.used}</p>}
        </div>
      </div>
    </div>
  )
}

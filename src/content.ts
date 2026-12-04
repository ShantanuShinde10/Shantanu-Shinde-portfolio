// Edit this file to personalise the portfolio.
export const profile = {
  name: 'Shantanu',
  tagline: 'a grc and cybersecurity analyst turning security standards into audit-ready practice',
  email: 'shantanu.kshinde@gmail.com',
  // Put a public PDF in /public (e.g. /resume.pdf) and set the path here to show a Download Resume button.
  resumeUrl: '/Shantanu_Shinde_Resume.pdf',
  links: { linkedin: 'https://linkedin.com/in/shantanu-shinde-680050263', github: '' },
}

// Marquee: two rows (11 + 11)
export const tools = [
  'ISO 27001:2022','Risk Register','Statement of Applicability','Gap Analysis','TPRM','AI Governance','NIST CSF','CIS Benchmarks','Audit Evidence','Security Policy','DLP',
  'Nmap','Nessus','OWASP Top 10','MITRE ATT&CK','CVSS','SonarQube','Snyk','GitHub Actions','Splunk','Python','Power BI',
]

export const about =
  "I'm Shantanu, a GRC and cybersecurity analyst based in Pune. I work on ISO/IEC 27001:2022 ISMS implementation, risk registers, third-party risk and AI governance. I'm also well read on data protection and AI regulation, from DPDPA and GDPR to the EU AI Act. I like turning dense standards into controls teams can actually follow and auditors can verify. Let's make security something you can prove!"

export const services = [
  { name: 'ISMS & ISO 27001', text: 'Control assessments, gap analysis, risk register updates and Statement of Applicability documentation to support certification and auditor coordination.' },
  { name: 'Third-Party Risk', text: 'End-to-end vendor security risk assessments, onboarding due diligence and standardised security requirement questionnaires.' },
  { name: 'AI Governance', text: 'Frameworks and AI security questionnaires to identify, evaluate and manage risks from AI tool adoption and AI vendors.' },
  { name: 'VAPT & Infrastructure', text: 'Application and network assessments using Nmap and Nessus, mapped to OWASP Top 10, MITRE ATT&CK and CIS benchmarks with CVSS-scored remediation.' },
  { name: 'Data Protection & DevSecOps', text: 'Data flow analysis and DLP controls, plus CI/CD security gating with SAST and SCA, and incident response documentation.' },
]

export const projects = [
  { id: 'iso', category: 'ISO 27001:2022', name: 'ISMS Governance & Compliance', kind: 'Professional',
    blurb: 'Audit evidence, control assessments, risk register updates, gap analysis and Statement of Applicability work.',
    tags: ['ISMS', 'SoA', 'Risk Register', 'Gap Analysis'] },
  { id: 'tprm', category: 'TPRM & AI', name: 'Vendor & AI Risk Framework', kind: 'Professional',
    blurb: 'A security requirement questionnaire for vendors and a governance framework with an AI security questionnaire.',
    tags: ['TPRM', 'AI Governance', 'Due Diligence'] },
  { id: 'vapt', category: 'VAPT', name: 'Infrastructure Security Assessment', kind: 'Professional',
    blurb: 'Network and application assessments with Nmap and Nessus, mapped to OWASP, MITRE ATT&CK and CIS benchmarks.',
    tags: ['Nmap', 'Nessus', 'CIS', 'CVSS'] },
  { id: 'devsecops', category: 'DevSecOps', name: 'Secure CI/CD Pipeline & IRP', kind: 'Professional',
    blurb: 'A GitHub Actions pipeline with SAST and SCA gating, plus incident response plan documentation.',
    tags: ['GitHub Actions', 'SonarQube', 'Snyk', 'IRP'] },
]

export const education = [
  { years: '2022 – 2025', degree: 'B.Tech — Computer Science & IT', focus: 'Cyber Security Specialisation', school: 'Symbiosis Skills and Professional University, Pune' },
  { years: '2024 – 2025', degree: 'Diploma in Cyber Law', focus: 'Law & regulation of cyberspace', school: 'Savitribai Phule Pune University' },
  { years: '2019 – 2022', degree: 'Diploma in Computer Science', focus: 'Computer science foundations', school: 'Pimpri Chinchwad Polytechnic, Pune' },
]

export type Level = 'hands-on' | 'familiar'
export const frameworks = [
  { id: 'iso27001', name: 'ISO/IEC 27001:2022', type: 'Standard', level: 'hands-on' as Level, text: 'The certifiable standard for an information security management system (ISMS).' },
  { id: 'iso42001', name: 'ISO/IEC 42001', type: 'Standard', level: 'familiar' as Level, text: 'The certifiable standard for an AI management system.' },
  { id: 'dpdpa', name: 'DPDPA 2023', type: 'Law · India', level: 'familiar' as Level, text: 'India\u2019s digital personal data protection law: consent, Data Fiduciary duties and Data Principal rights. Rules notified in 2025 and phased in.' },
  { id: 'gdpr', name: 'GDPR', type: 'Law · EU', level: 'familiar' as Level, text: 'EU data protection regulation: lawful basis, data-subject rights and breach notification.' },
  { id: 'hipaa', name: 'HIPAA', type: 'Law · US', level: 'familiar' as Level, text: 'US rules protecting health information (PHI) held by covered entities and their business associates.' },
  { id: 'certin', name: 'CERT-In Directions', type: 'Directions · India', level: 'familiar' as Level, text: 'Issued in 2022 under the IT Act: 6-hour incident reporting and log retention duties.' },
  { id: 'euai', name: 'EU AI Act', type: 'Law · EU', level: 'familiar' as Level, text: 'Risk-tiered regulation of AI systems: prohibited, high-risk, limited and minimal risk.' },
  { id: 'inai', name: 'India AI Governance Guidelines', type: 'Guidelines · India', level: 'familiar' as Level, text: 'Principle-based, light-touch guidance from MeitY (Nov 2025). India has no standalone AI law.' },
]

export const glance = {
  role: 'GRC & Cybersecurity Analyst',
  place: 'Pune, India',
  handsOn: ['ISO 27001:2022 ISMS', 'Risk assessment', 'Third-party risk', 'AI governance', 'VAPT', 'DevSecOps gating'],
}

// Edit this file to personalise the portfolio.
export const profile = {
  name: 'Shantanu',
  tagline: 'a grc and cybersecurity analyst building audit-ready security programmes',
  email: 'shantanu.kshinde@gmail.com',
  // Put a public PDF in /public (e.g. /resume.pdf) and set the path here to show a Download Resume button.
  resumeUrl: '',
  links: { linkedin: 'https://linkedin.com/in/shantanu-shinde-680050263', github: '' },
}

// Marquee: two rows (11 + 11)
export const tools = [
  'ISO 27001:2022','Risk Register','Statement of Applicability','Gap Analysis','TPRM','AI Governance','NIST CSF','CIS Benchmarks','Audit Evidence','Security Policy','DLP',
  'Nmap','Nessus','OWASP Top 10','MITRE ATT&CK','CVSS','SonarQube','Snyk','GitHub Actions','Splunk','Python','Power BI',
]

export const about =
  "I'm Shantanu, a GRC and cybersecurity analyst based in Pune. I work on ISO/IEC 27001:2022 ISMS implementation, risk registers, third-party risk and AI governance in an enterprise environment. With a B.Tech in Cyber Security and a Diploma in Cyber Law, I like bridging the technical and the legal side of security. Let's make security something you can prove!"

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

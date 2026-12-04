import { Download, Mail, Linkedin } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import { Card, Label } from '../components/ui'
import { frameworks, glance, profile } from '../content'
const hands = frameworks.filter(f => f.level === 'hands-on')
const fam = frameworks.filter(f => f.level === 'familiar')
export default function Glance() {
  return (
    <section id="glance" className="px-5 sm:px-8 md:px-10 pt-10 pb-4">
      <div className="max-w-6xl mx-auto grid gap-4 md:grid-cols-6">
        <FadeIn className="md:col-span-2" delay={0}><Card className="p-6 h-full">
          <Label>Role</Label>
          <p className="hero-heading font-black uppercase leading-tight mt-2 text-3xl">{glance.role}</p>
          <p className="text-[#D7E2EA]/60 font-light mt-2">{glance.place}</p>
        </Card></FadeIn>
        <FadeIn className="md:col-span-4" delay={0.08}><Card className="p-6 h-full">
          <Label>Hands-on experience</Label>
          <ul className="flex flex-wrap gap-2 mt-3">{glance.handsOn.map(h => <li key={h} className="rounded-full border border-[#B600A8]/60 bg-[#B600A8]/15 text-white text-xs sm:text-sm px-3 py-1.5">{h}</li>)}</ul>
          <p className="text-[#D7E2EA]/50 text-xs mt-4">Frameworks used in practice: {hands.map(h => h.name).join(', ')}, NIST CSF, CIS Benchmarks</p>
        </Card></FadeIn>
        <FadeIn className="md:col-span-4" delay={0.12}><Card className="p-6 h-full">
          <Label>Working knowledge of regulations and standards</Label>
          <ul className="flex flex-wrap gap-2 mt-3">{fam.map(f => <li key={f.id} className="rounded-full border border-white/20 text-[#D7E2EA] text-xs sm:text-sm px-3 py-1.5">{f.name}</li>)}</ul>
        </Card></FadeIn>
        <FadeIn className="md:col-span-2" delay={0.16}><Card className="p-6 h-full">
          <Label>Education</Label>
          <p className="text-[#D7E2EA] font-medium mt-2">B.Tech, Cyber Security</p>
          <p className="text-[#D7E2EA]/60 font-light text-sm">Diploma in Cyber Law</p>
        </Card></FadeIn>
        <FadeIn className="md:col-span-6" delay={0.2}>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-white uppercase tracking-widest text-sm font-medium" style={{ background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)' }}><Download className="w-4 h-4" />Download resume</a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] px-6 py-3 uppercase tracking-widest text-sm hover:bg-[#D7E2EA]/10 transition-colors"><Mail className="w-4 h-4" />Email</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] px-6 py-3 uppercase tracking-widest text-sm hover:bg-[#D7E2EA]/10 transition-colors"><Linkedin className="w-4 h-4" />LinkedIn</a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

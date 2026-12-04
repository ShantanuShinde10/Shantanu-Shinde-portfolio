import { Mail, Github, Linkedin, Download } from 'lucide-react'
import { ContactButton } from '../components/Buttons'
import { profile } from '../content'
export default function Contact() {
  return (
    <footer id="contact" className="bg-[#060B12] px-5 py-24 flex flex-col items-center gap-10 text-[#E6F1FF]">
      <h2 className="hero-heading font-black uppercase leading-none text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Contact</h2>
      <ContactButton label="Email Me" href={`mailto:${profile.email}`} />
      {profile.resumeUrl && (
        <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border-2 border-[#E6F1FF] px-8 py-3 uppercase tracking-widest text-sm hover:bg-[#E6F1FF]/10 transition-colors"><Download className="w-4 h-4" />Download Resume</a>
      )}
      <div className="flex gap-8">
        <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:opacity-70"><Mail /></a>
        {profile.links.github && <a href={profile.links.github} aria-label="GitHub" className="hover:opacity-70"><Github /></a>}
        <a href={profile.links.linkedin} aria-label="LinkedIn" className="hover:opacity-70"><Linkedin /></a>
      </div>
      <p className="font-light text-sm opacity-50">&copy; {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}

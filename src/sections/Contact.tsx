import { Mail, Github, Linkedin } from 'lucide-react'
import { ContactButton } from '../components/Buttons'
import { profile } from '../content'
export default function Contact() {
  return (
    <footer id="contact" className="bg-[#0C0C0C] px-5 py-24 flex flex-col items-center gap-10 text-[#D7E2EA]">
      <h2 className="hero-heading font-black uppercase leading-none text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Contact</h2>
      <ContactButton label="Email Me" href={`mailto:${profile.email}`} />
      <div className="flex gap-8">
        <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:opacity-70"><Mail /></a>
        <a href={profile.links.github} aria-label="GitHub" className="hover:opacity-70"><Github /></a>
        <a href={profile.links.linkedin} aria-label="LinkedIn" className="hover:opacity-70"><Linkedin /></a>
      </div>
      <p className="font-light text-sm opacity-50">&copy; {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}

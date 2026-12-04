import { Moon, Bug, Fingerprint, Network } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import { ContactButton } from '../components/Buttons'
import { about } from '../content'
const Orb = ({ children }: { children: React.ReactNode }) => (
  <div className="aspect-square w-full rounded-[28%] flex items-center justify-center text-[#E6F1FF]" style={{ background: 'linear-gradient(135deg,#2F6FED,#0a2540)', boxShadow: '4px 4px 20px #2F6FED inset' }}>{children}</div>
)
export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-28 sm:py-20" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0.1} x={-30} y={0} duration={0.9} className="absolute top-[3%] left-[5%] sm:left-[2%] md:left-[4%] w-[52px] sm:w-[110px] md:w-[180px]"><Orb><Moon className="w-1/2 h-1/2" strokeWidth={1.2} /></Orb></FadeIn>
      <FadeIn delay={0.25} x={-30} y={0} duration={0.9} className="absolute bottom-[3%] left-[5%] sm:left-[6%] md:left-[10%] w-[52px] sm:w-[110px] md:w-[180px]"><Orb><Bug className="w-1/2 h-1/2" strokeWidth={1.2} /></Orb></FadeIn>
      <FadeIn delay={0.15} x={30} y={0} duration={0.9} className="absolute top-[3%] right-[5%] sm:right-[2%] md:right-[4%] w-[52px] sm:w-[110px] md:w-[180px]"><Orb><Fingerprint className="w-1/2 h-1/2" strokeWidth={1.2} /></Orb></FadeIn>
      <FadeIn delay={0.3} x={30} y={0} duration={0.9} className="absolute bottom-[3%] right-[5%] sm:right-[6%] md:right-[10%] w-[52px] sm:w-[110px] md:w-[180px]"><Orb><Network className="w-1/2 h-1/2" strokeWidth={1.2} /></Orb></FadeIn>
      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24 relative z-10">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}><h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>About me</h2></FadeIn>
          <AnimatedText text={about} className="text-[#E6F1FF] font-medium text-center leading-relaxed max-w-[560px]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }} />
        </div>
        <ContactButton />
      </div>
    </section>
  )
}

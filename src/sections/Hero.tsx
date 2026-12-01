import CyberGlobe from '../components/CyberGlobe'
import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import { ContactButton } from '../components/Buttons'
import { profile } from '../content'
const links = [['About','#about'],['Services','#services'],['Projects','#projects'],['Education','#education'],['Contact','#contact']]
export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn y={-20} delay={0}>
        <nav className="flex justify-between px-6 md:px-10 pt-6 md:pt-8">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200">{l}</a>
          ))}
        </nav>
      </FadeIn>
      <div className="overflow-hidden">
        <FadeIn y={40} delay={0.15}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center sm:mt-4 text-[16vw] sm:text-[10.4vw] md:text-[11vw] lg:text-[11.8vw] mt-10 sm:mt-4 md:-mt-5">
            <span className="block sm:inline">Hi, i&apos;m</span> <span className="block sm:inline">{profile.name}</span>
          </h1>
        </FadeIn>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"><FadeIn delay={0.6} y={30}>
        <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <div className="relative">
            <CyberGlobe className="w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] md:w-[540px] md:h-[540px] lg:w-[640px] lg:h-[640px]" />
            <p className="pointer-events-none absolute top-[4%] left-1/2 -translate-x-1/2 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/50 whitespace-nowrap">drag to spin · click to scan</p>
          </div>
        </Magnet>
      </FadeIn></div>
      <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn y={20} delay={0.35}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[150px] min-[400px]:max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>{profile.tagline}</p>
        </FadeIn>
        <FadeIn y={20} delay={0.5}><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

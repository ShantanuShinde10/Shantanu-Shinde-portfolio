import FadeIn from '../components/FadeIn'
import { education } from '../content'
export default function Education() {
  return (
    <section id="education" className="bg-[#060B12] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Education</h2>
      </FadeIn>
      <div className="max-w-5xl mx-auto">
        {education.map((e, i) => (
          <FadeIn key={e.degree} delay={i * 0.1}>
            <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-10 py-8 sm:py-10 md:py-12 text-[#E6F1FF]"
              style={{ borderTop: '1px solid rgba(230,241,255,0.2)', borderBottom: i === education.length - 1 ? '1px solid rgba(230,241,255,0.2)' : undefined }}>
              <span className="hero-heading font-black leading-none whitespace-nowrap sm:w-[40%] sm:shrink-0" style={{ fontSize: 'clamp(2rem, 4.4vw, 64px)' }}>{e.years}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{e.degree}</h3>
                <p className="font-light uppercase tracking-widest text-xs sm:text-sm opacity-60">{e.focus}</p>
                <p className="font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{e.school}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

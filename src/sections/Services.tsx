import FadeIn from '../components/FadeIn'
import { services } from '../content'
export default function Services() {
  return (
    <section id="services" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2 className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Services</h2>
      <div className="max-w-5xl mx-auto">
        {services.map((s, i) => (
          <FadeIn key={s.name} delay={i * 0.1}>
            <div className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10 md:py-12 text-[#0C0C0C]" style={{ borderTop: '1px solid rgba(12,12,12,0.15)', borderBottom: i === services.length - 1 ? '1px solid rgba(12,12,12,0.15)' : undefined }}>
              <span className="font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-3">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{s.name}</h3>
                <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{s.text}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

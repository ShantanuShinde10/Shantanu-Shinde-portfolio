import { useEffect, useRef, useState } from 'react'
import { tools } from '../content'
const row1 = tools.slice(0, 11), row2 = tools.slice(11)
function Row({ items, offset, dir }: { items: string[]; offset: number; dir: 1 | -1 }) {
  const all = [...items, ...items, ...items]
  return (
    <div className="flex gap-2 sm:gap-3 w-max" style={{ transform: `translateX(${dir * (offset - 200)}px)`, willChange: 'transform' }}>
      {all.map((t, i) => (
        <div key={i} className="shrink-0 w-[150px] h-[84px] sm:w-[280px] sm:h-[180px] md:w-[420px] md:h-[270px] rounded-xl sm:rounded-2xl flex items-center justify-center text-center px-2 sm:px-6 border border-[#E6F1FF]/15"
          style={{ background: `linear-gradient(${(i * 37) % 360}deg, #0a2540, #0e2a47 50%, #060B12)` }}>
          <span className="hero-heading font-black uppercase tracking-tight text-[15px] leading-tight sm:text-2xl md:text-4xl">{t}</span>
        </div>
      ))}
    </div>
  )
}
export default function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const on = () => {
      if (!ref.current) return
      const top = ref.current.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - top + window.innerHeight) * 0.3)
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <section ref={ref} className="bg-[#060B12] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
      <Row items={row1} offset={offset} dir={1} />
      <Row items={row2} offset={offset} dir={-1} />
    </section>
  )
}

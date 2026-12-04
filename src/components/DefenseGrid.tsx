import { useEffect, useRef, useState } from 'react'

type Node = { id: string; label: string; ctl: string; name: string; plain: string }
const nodes: Node[] = [
  { id: 'web', label: 'Web app', ctl: '8.28', name: 'Secure coding', plain: 'Build security into software from the start.' },
  { id: 'end', label: 'Endpoints', ctl: '8.7', name: 'Protection against malware', plain: 'Detect and stop malicious code on devices.' },
  { id: 'cloud', label: 'Cloud', ctl: '5.23', name: 'Cloud services security', plain: 'Clear rules for choosing and using cloud services.' },
  { id: 'vendor', label: 'Vendors', ctl: '5.19', name: 'Supplier relationships', plain: 'Manage the security risk that suppliers bring in.' },
  { id: 'ai', label: 'AI tools', ctl: '42001', name: 'AI governance', plain: 'Approved, assessed and monitored use of AI.' },
  { id: 'iam', label: 'Identity', ctl: '5.15', name: 'Access control', plain: 'The right people get the right access, and no more.' },
  { id: 'data', label: 'Crown jewels', ctl: '8.12', name: 'Data leakage prevention', plain: 'Stop sensitive data leaving where it should not.' },
]
const CYAN = '0,212,255', RED = '239,68,68', AMBER = '245,158,11'
const N = nodes.length // 7, index 6 = core

type Atk = { sx: number; sy: number; to: number; from: number; t: number; v: number; lateral: boolean }
type Rip = { x: number; y: number; t: number; c: string }

export default function DefenseGrid() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [prot, setProt] = useState<boolean[]>(Array(N).fill(false))
  const [blocked, setBlocked] = useState(0)
  const [incidents, setIncidents] = useState(0)
  const [info, setInfo] = useState<number>(-1)
  const sim = useRef({ prot: Array(N).fill(false) as boolean[], hover: -1, reset: 0 })

  const toggle = (i: number) => {
    setProt(p => { const n = [...p]; n[i] = !n[i]; sim.current.prot = n; return n })
    setInfo(i)
  }
  const reset = () => { const n = Array(N).fill(false); sim.current.prot = n; sim.current.reset++; setProt(n); setBlocked(0); setIncidents(0); setInfo(-1) }

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, last = performance.now(), time = 0, spawn = 0.6, visible = true, seenReset = 0
    const atks: Atk[] = [], rips: Rip[] = []
    const comp = Array(N).fill(0) as number[]
    const resize = () => { const r = canvas.getBoundingClientRect(); w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    resize(); const ro = new ResizeObserver(resize); ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)

    const pos = (i: number) => {
      if (i === 6) return { x: w / 2, y: h / 2 }
      const a = -Math.PI / 2 + i * (Math.PI / 3)
      return { x: w / 2 + Math.cos(a) * w * 0.34, y: h / 2 + Math.sin(a) * h * 0.31 }
    }
    const R = () => Math.max(13, Math.min(24, Math.min(w, h) * 0.05))

    const hit = (mx: number, my: number) => {
      let best = -1, bd = R() * 2.3
      for (let i = 0; i < N; i++) { const p = pos(i); const d = Math.hypot(p.x - mx, p.y - my); if (d < bd) { bd = d; best = i } }
      return best
    }
    const local = (e: PointerEvent | MouseEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
    const move = (e: PointerEvent) => { const m = local(e); const i = hit(m.x, m.y); sim.current.hover = i; canvas.style.cursor = i >= 0 ? 'pointer' : 'default'; if (i >= 0) setInfo(i) }
    const click = (e: MouseEvent) => { const m = local(e); const i = hit(m.x, m.y); if (i >= 0) toggle(i) }
    const leave = () => { sim.current.hover = -1; canvas.style.cursor = 'default' }
    canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click); canvas.addEventListener('pointerleave', leave)

    const hex = (x: number, y: number, r: number, rot: number) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = rot + k * Math.PI / 3; k ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r) } ctx.closePath() }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!visible || document.hidden) return
      time += dt
      if (seenReset !== sim.current.reset) { seenReset = sim.current.reset; atks.length = 0; comp.fill(0) }
      const P = sim.current.prot, r = R(), cx = w / 2, cy = h / 2
      ctx.clearRect(0, 0, w, h)

      // radar rings + sweep
      ctx.lineWidth = 1
      for (const k of [0.34, 0.62, 0.9]) { ctx.strokeStyle = `rgba(${CYAN},0.07)`; ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.5 * k * 1.15, h * 0.5 * k * 1.15, 0, 0, 7); ctx.stroke() }
      if (!reduce) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.5 * 0.9 * 1.15, h * 0.5 * 0.9 * 1.15, 0, 0, 7); ctx.clip(); const a0 = time * 0.7, rr = Math.max(w, h) * 0.6; for (let k = 0; k < 18; k++) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rr, a0 - (k + 1) * 0.04, a0 - k * 0.04); ctx.closePath(); ctx.fillStyle = `rgba(${CYAN},${0.07 * (1 - k / 18)})`; ctx.fill() } ctx.restore() }

      // spawn + move attackers
      spawn -= dt
      if (spawn <= 0 && atks.length < 7) {
        spawn = (reduce ? 2.4 : 1.1) + Math.random() * 1.0
        const a = Math.random() * Math.PI * 2, to = Math.floor(Math.random() * 6)
        atks.push({ sx: cx + Math.cos(a) * w * 0.58, sy: cy + Math.sin(a) * h * 0.58, from: -1, to, t: 0, v: 0.32 + Math.random() * 0.14, lateral: false })
      }
      for (let i = atks.length - 1; i >= 0; i--) {
        const a = atks[i]; a.t += dt * a.v * (reduce ? 0.5 : 1)
        if (a.t < 1) continue
        const p = pos(a.to); atks.splice(i, 1)
        if (P[a.to]) { rips.push({ x: p.x, y: p.y, t: 0, c: CYAN }); setBlocked(b => b + 1) }
        else if (!a.lateral) {
          rips.push({ x: p.x, y: p.y, t: 0, c: RED }); comp[a.to] = 3; setIncidents(n => n + 1)
          atks.push({ sx: p.x, sy: p.y, from: a.to, to: 6, t: 0, v: 0.5, lateral: true })
        } else { rips.push({ x: p.x, y: p.y, t: 0, c: RED }); comp[6] = 3; setIncidents(n => n + 1) }
      }
      // fix lateral target blocked when core protected (handled above via P[a.to])
      for (let i = 0; i < N; i++) if (comp[i] > 0) comp[i] -= dt

      // links
      for (let i = 0; i < 6; i++) {
        const a = pos(i), b = pos((i + 1) % 6), c = pos(6)
        ctx.strokeStyle = `rgba(${CYAN},0.12)`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        ctx.strokeStyle = comp[i] > 0 ? `rgba(${RED},0.7)` : P[i] ? `rgba(${CYAN},0.45)` : `rgba(${CYAN},0.16)`
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke()
      }

      // nodes
      ctx.textAlign = 'center'
      for (let i = 0; i < N; i++) {
        const p = pos(i), n = nodes[i], big = i === 6 ? r * 1.35 : r, hov = sim.current.hover === i, bad = comp[i] > 0
        if (bad) { const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, big * 3); g.addColorStop(0, `rgba(${RED},${0.35 + 0.15 * Math.sin(time * 14)})`); g.addColorStop(1, `rgba(${RED},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, big * 3, 0, 7); ctx.fill() }
        if (P[i]) { hex(p.x, p.y, big * 1.65, time * 0.4); ctx.fillStyle = `rgba(${CYAN},0.08)`; ctx.fill(); ctx.strokeStyle = `rgba(${CYAN},0.9)`; ctx.lineWidth = 1.5; ctx.stroke() }
        ctx.beginPath(); ctx.arc(p.x, p.y, big * (hov ? 1.12 : 1), 0, 7)
        ctx.fillStyle = '#0a2540'; ctx.fill(); ctx.lineWidth = 2
        ctx.strokeStyle = bad ? `rgba(${RED},1)` : P[i] ? `rgba(${CYAN},1)` : hov ? '#E6F1FF' : `rgba(${AMBER},0.9)`; ctx.stroke()
        // glyph: small dot or DATA mark
        ctx.fillStyle = bad ? `rgba(${RED},1)` : P[i] ? `rgba(${CYAN},1)` : `rgba(${AMBER},1)`
        if (i === 6) { ctx.font = `700 ${Math.round(big * 0.45)}px Kanit, sans-serif`; ctx.fillText('DATA', p.x, p.y + big * 0.16) } else { ctx.beginPath(); ctx.arc(p.x, p.y, big * 0.28, 0, 7); ctx.fill() }
        ctx.font = `500 ${w < 420 ? 10 : 12}px Kanit, sans-serif`; ctx.fillStyle = hov || P[i] ? '#E6F1FF' : 'rgba(230,241,255,0.7)'
        ctx.fillText(P[i] ? `${n.label} · ${n.ctl}` : n.label, p.x, p.y + big * 1.65 + 14)
      }

      // attackers (diamond + trail)
      for (const a of atks) {
        const tp = pos(a.to), e = a.t * a.t * (3 - 2 * a.t)
        const sx = a.lateral ? a.sx : a.sx, sy = a.lateral ? a.sy : a.sy
        for (let k = 5; k >= 0; k--) { const tt = Math.max(0, a.t - k * 0.025), ee = tt * tt * (3 - 2 * tt); const x = sx + (tp.x - sx) * ee, y = sy + (tp.y - sy) * ee; ctx.fillStyle = `rgba(${RED},${0.5 - k * 0.08})`; ctx.beginPath(); ctx.arc(x, y, 3.2 - k * 0.3, 0, 7); ctx.fill() }
        const x = sx + (tp.x - sx) * e, y = sy + (tp.y - sy) * e
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = `rgb(${RED})`; ctx.shadowColor = `rgb(${RED})`; ctx.shadowBlur = 10; ctx.fillRect(-4, -4, 8, 8); ctx.restore()
      }
      // ripples
      for (let i = rips.length - 1; i >= 0; i--) { const q = rips[i]; q.t += dt * 1.6; if (q.t > 1) { rips.splice(i, 1); continue } ctx.strokeStyle = `rgba(${q.c},${1 - q.t})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.x, q.y, r * (1 + q.t * 2.6), 0, 7); ctx.stroke() }
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('click', click); canvas.removeEventListener('pointerleave', leave) }
  }, [])

  const on = prot.filter(Boolean).length, posture = Math.round(on / N * 100)
  const col = posture >= 85 ? '#00D4FF' : posture >= 40 ? '#F59E0B' : '#EF4444'
  const cur = info >= 0 ? nodes[info] : null
  return (
    <div className="relative w-full max-w-[1100px] mx-auto flex flex-col flex-1 min-h-0">
      <div className="relative flex-1 min-h-[250px]">
        <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-label="Interactive network defence map. Select an asset to switch on its security control." />
        <div className="absolute left-2 top-1 sm:left-4 sm:top-2 flex gap-4 sm:gap-6 uppercase tracking-widest text-[10px] sm:text-xs text-[#E6F1FF]/60 pointer-events-none" aria-live="off">
          <div>Posture<b className="block text-xl sm:text-3xl font-black leading-none mt-1" style={{ color: col }}>{posture}%</b></div>
          <div>Blocked<b className="block text-xl sm:text-3xl font-black leading-none mt-1 text-[#00D4FF]">{blocked}</b></div>
          <div>Incidents<b className="block text-xl sm:text-3xl font-black leading-none mt-1 text-[#EF4444]">{incidents}</b></div>
        </div>
        <button type="button" onClick={reset} className="absolute right-2 top-1 sm:right-4 sm:top-2 rounded-full border border-white/25 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-widest text-[#E6F1FF]/80 hover:bg-white/10">Reset</button>
      </div>
      <p className="text-center text-xs sm:text-sm font-light text-[#E6F1FF]/70 min-h-[2.4em] px-2" aria-live="polite">
        {cur ? <><b className="font-medium text-[#00D4FF]">{cur.ctl} {cur.name}.</b> {cur.plain}</> : <>Attackers are probing your assets. <b className="font-medium text-[#E6F1FF]">Select an asset to switch on its control.</b></>}
      </p>
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mt-1 mb-2" role="group" aria-label="Security controls">
        {nodes.map((n, i) => (
          <button key={n.id} type="button" aria-pressed={prot[i]} onClick={() => toggle(i)}
            className={`rounded-full border px-2.5 py-1 text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${prot[i] ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-white' : 'border-white/20 text-[#E6F1FF]/80 hover:bg-white/10'}`}>{n.label} · {n.ctl}</button>
        ))}
      </div>
    </div>
  )
}

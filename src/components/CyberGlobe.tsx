import { useEffect, useRef } from 'react'

const LABELS = ['ISO 27001', 'SoA', 'TPRM', 'VAPT', 'NIST CSF', 'DLP', 'AI GOVERNANCE', 'IRP', 'RISK REGISTER', 'CIS']
const N = 260

type P = { x: number; y: number; z: number; label?: string; hot: number }

export default function CyberGlobe({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    // points on a fibonacci sphere
    const pts: P[] = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = Math.PI * (3 - Math.sqrt(5)) * i
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, hot: 0 }
    })
    LABELS.forEach((l, i) => { pts[Math.floor((i + 0.5) * (N / LABELS.length))].label = l })

    let rotY = 0, rotX = -0.25, velY = 0.003, velX = 0
    let dragging = false, lx = 0, ly = 0
    const mouse = { x: -999, y: -999 }
    const pulses: { t: number; dir: [number, number, number] }[] = []
    let proj: { sx: number; sy: number; z: number; p: P }[] = []

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId) }
    const up = (e: PointerEvent) => {
      // a click (not much movement) triggers a scan pulse from the nearest front-facing point
      if (dragging && Math.hypot(e.clientX - lx, e.clientY - ly) < 4) {
        const m = local(e)
        let best: typeof proj[number] | null = null, bd = 1e9
        for (const q of proj) { if (q.z < 0) continue; const d = Math.hypot(q.sx - m.x, q.sy - m.y); if (d < bd) { bd = d; best = q } }
        const b = best ?? proj[0]
        if (b) pulses.push({ t: 0, dir: [b.p.x, b.p.y, b.p.z] })
      }
      dragging = false
    }
    const move = (e: PointerEvent) => {
      const m = local(e); mouse.x = m.x; mouse.y = m.y
      if (dragging) {
        velY = (e.clientX - lx) * 0.0006; velX = (e.clientY - ly) * 0.0006
        rotY += (e.clientX - lx) * 0.008; rotX += (e.clientY - ly) * 0.008
        lx = e.clientX; ly = e.clientY
      }
    }
    const leave = () => { mouse.x = mouse.y = -999 }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointerleave', leave)
    const cancel = () => { dragging = false }
    canvas.addEventListener('pointercancel', cancel)
    // auto-scan every few seconds so it feels alive without interaction
    const auto = setInterval(() => {
      const p = pts[Math.floor(Math.random() * N)]
      pulses.push({ t: 0, dir: [p.x, p.y, p.z] })
    }, 3500)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const R = Math.min(w, h) * 0.36, cx = w / 2, cy = h / 2
      if (!dragging) { rotY += velY; velY += (0.003 - velY) * 0.02; rotX += velX; velX *= 0.95; rotX += (-0.25 - rotX) * 0.01 }
      rotX = Math.max(-1.2, Math.min(1.2, rotX))
      const cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX)

      // soft glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.5)
      g.addColorStop(0, 'rgba(118,33,176,0.35)'); g.addColorStop(0.6, 'rgba(182,0,168,0.08)'); g.addColorStop(1, 'rgba(12,12,12,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)

      // advance pulses
      for (let i = pulses.length - 1; i >= 0; i--) { pulses[i].t += 0.018; if (pulses[i].t > 1.4) pulses.splice(i, 1) }

      proj = pts.map(p => {
        const x1 = p.x * cY + p.z * sY, z1 = -p.x * sY + p.z * cY
        const y2 = p.y * cX - z1 * sX, z2 = p.y * sX + z1 * cX
        // pulse heat: angular distance from pulse origin vs expanding ring
        let heat = 0
        for (const pu of pulses) {
          const dot = p.x * pu.dir[0] + p.y * pu.dir[1] + p.z * pu.dir[2]
          const ang = Math.acos(Math.max(-1, Math.min(1, dot))) / Math.PI * 1.6
          heat = Math.max(heat, Math.max(0, 1 - Math.abs(ang - pu.t) * 6))
        }
        p.hot = Math.max(heat, p.hot * 0.94)
        return { sx: cx + x1 * R * (1 + z2 * 0.08), sy: cy + y2 * R * (1 + z2 * 0.08), z: z2, p }
      })

      // links between nearby nodes
      ctx.lineWidth = 1
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = proj[i], b = proj[j]
          const d3 = (pts[i].x - pts[j].x) ** 2 + (pts[i].y - pts[j].y) ** 2 + (pts[i].z - pts[j].z) ** 2
          if (d3 > 0.085) continue
          const depth = (a.z + b.z) / 2
          const hot = Math.max(a.p.hot, b.p.hot)
          const alpha = (0.07 + (depth + 1) * 0.1) + hot * 0.6
          ctx.strokeStyle = hot > 0.15 ? `rgba(255,80,230,${Math.min(alpha, 0.95)})` : `rgba(187,204,215,${alpha})`
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke()
        }
      }

      // nodes (back to front)
      const order = [...proj].sort((a, b) => a.z - b.z)
      ctx.font = '600 11px Kanit, sans-serif'
      for (const q of order) {
        const near = Math.hypot(q.sx - mouse.x, q.sy - mouse.y) < 70
        const hot = Math.max(q.p.hot, near ? 1 : 0)
        const r = (1.2 + (q.z + 1) * 1.1) + hot * 3.2 + (q.p.label ? 1.5 : 0)
        ctx.beginPath(); ctx.arc(q.sx, q.sy, r, 0, 7)
        ctx.fillStyle = hot > 0.1 ? `rgba(255,${120 - hot * 40},240,${0.6 + hot * 0.4})` : q.p.label ? 'rgba(190,76,0,0.95)' : `rgba(215,226,234,${0.25 + (q.z + 1) * 0.35})`
        if (hot > 0.1) { ctx.shadowColor = '#B600A8'; ctx.shadowBlur = 14 * hot } else ctx.shadowBlur = 0
        ctx.fill(); ctx.shadowBlur = 0
        if (q.p.label && q.z > -0.15) {
          ctx.fillStyle = `rgba(215,226,234,${0.45 + q.z * 0.55})`
          ctx.fillText(q.p.label, q.sx + r + 5, q.sy + 4)
        }
      }

      // expanding scan rings on the sphere outline
      for (const pu of pulses) {
        ctx.strokeStyle = `rgba(255,80,230,${Math.max(0, 0.35 - pu.t * 0.25)})`
        ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(cx, cy, R * (1 + pu.t * 0.35), 0, 7); ctx.stroke()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf); clearInterval(auto); ro.disconnect()
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('pointercancel', cancel)
    }
  }, [])

  return <canvas ref={ref} className={`[touch-action:pan-y] cursor-grab active:cursor-grabbing ${className}`} aria-label="Interactive 3D security network globe. Drag to rotate, click to scan." />
}

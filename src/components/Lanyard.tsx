import { useEffect, useRef } from 'react'
import { idCard, profile } from '../data/data'

/**
 * Hanging ID card on a lanyard (ported from PORTOFOLIO.html).
 * The strap is a small verlet rope: the top point is pinned, the card hangs from the last point,
 * and the visitor can grab the card and swing it around.
 */
export default function Lanyard() {
  const box = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const rope = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const lan = box.current!, cd = card.current!, svg = rope.current!
    const shine = cd.querySelector<HTMLElement>('.id-frame')!
    const N = 7
    let P: { x: number; y: number; ox: number; oy: number }[] = []
    let W = 0, L = 30, drag = false, raf = 0
    const off = { x: 0, y: 0 }, ptr = { x: 0, y: 0 }

    const init = () => {
      const w = lan.clientWidth, h = lan.clientHeight
      if (w < 60 || h < 120) return false
      W = w
      L = Math.max(14, Math.min(34, (h - cd.offsetHeight - 24) / (N - 1)))
      // start bent to one side so the card swings in on load
      P = Array.from({ length: N }, (_, i) => {
        const x = W / 2 + i * 10
        return { x, y: i * L, ox: x, oy: i * L }
      })
      return true
    }

    const down = (e: PointerEvent) => {
      if (!P.length) return
      drag = true
      cd.classList.add('grab')
      const b = lan.getBoundingClientRect(), q = P[N - 1]
      ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top
      off.x = ptr.x - q.x; off.y = ptr.y - q.y
      cd.setPointerCapture(e.pointerId)
      e.preventDefault()
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const b = lan.getBoundingClientRect()
      ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top
    }
    const up = () => { drag = false; cd.classList.remove('grab') }
    cd.addEventListener('pointerdown', down)
    cd.addEventListener('pointermove', move)
    cd.addEventListener('pointerup', up)
    cd.addEventListener('pointercancel', up)

    const step = () => {
      raf = requestAnimationFrame(step)
      // posisi rusak (NaN) atau kartu terlempar jauh -> gantung ulang dari awal
      const bad = P.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y) || Math.abs(p.y) > 4000)
      if (!P.length || bad || Math.abs(lan.clientWidth - W) > 1) { if (!init()) return }
      lan.classList.add('live')
      for (let i = 1; i < N; i++) {
        const p = P[i], vx = (p.x - p.ox) * 0.994, vy = (p.y - p.oy) * 0.994
        p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + 0.55
      }
      const pin = () => { if (drag) { const q = P[N - 1]; q.x = ptr.x - off.x; q.y = ptr.y - off.y } }
      pin()
      for (let k = 0; k < 12; k++) {
        P[0].x = W / 2; P[0].y = 0
        for (let i = 1; i < N; i++) {
          const a = P[i - 1], b = P[i], dx = b.x - a.x, dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 1, df = (d - L) / d
          if (i === 1) { b.x -= dx * df; b.y -= dy * df }
          else { const h = df / 2; a.x += dx * h; a.y += dy * h; b.x -= dx * h; b.y -= dy * h }
        }
        pin()
      }
      // keep the card inside the screen
      const mg = cd.offsetWidth / 2 + 4, lr = lan.getBoundingClientRect().left
      const mn = mg - lr, mx = document.documentElement.clientWidth - lr - mg
      for (let j = 1; j < N; j++) P[j].x = Math.max(mn, Math.min(mx, P[j].x))

      const e = P[N - 1], f = P[N - 2], th = Math.atan2(-(e.x - f.x), e.y - f.y)
      cd.style.transform = `translate(${e.x - cd.offsetWidth / 2}px, ${e.y}px) rotate(${th}rad)`
      shine.style.setProperty('--sh', `${50 + th * 90}%`)
      const d = 'M' + P.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')
      svg.innerHTML =
        `<path d="${d}" fill="none" stroke="#2b3d58" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="${d}" fill="none" stroke="#9fd0ff" stroke-opacity=".85" stroke-width="1.2" stroke-dasharray="3 6"/>`
    }
    step()

    return () => {
      cancelAnimationFrame(raf)
      cd.removeEventListener('pointerdown', down)
      cd.removeEventListener('pointermove', move)
      cd.removeEventListener('pointerup', up)
      cd.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="lanyard hero-fade" ref={box}>
      <svg ref={rope} aria-hidden />
      <div className="id-card" ref={card} role="img" aria-label="Kartu ID yang bisa ditarik dan diayun">
        <div className="id-clip" />
        <div className="id-frame">
          <div className="id-photo"><img src={idCard.photo} alt="" draggable={false} /></div>
          <p><b>{profile.name}</b><span>{idCard.id}</span></p>
          <p className="id-role"><span>{idCard.role}</span><span>{new Date().getFullYear()}</span></p>
        </div>
      </div>
      <p className="mono id-hint">tarik &amp; mainkan kartunya</p>
    </div>
  )
}

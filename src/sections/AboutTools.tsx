import AlienButton from '../components/AlienButton'
import { useEffect, useRef, type ReactNode } from 'react'
import { about, profile, skills, toolset } from '../data/data'
import { motion } from 'motion/react'
import { soft } from '../utils/springs'

const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v))

/* ------------------------------------------------------------------ */
/*  Tool icons (drawn as SVG so they need no image files)              */
/* ------------------------------------------------------------------ */
const V = (children: ReactNode) => <svg viewBox="0 0 64 64" aria-hidden>{children}</svg>
const adobe = (bg: string, fg: string, t: string) => V(<>
  <rect x="3" y="3" width="58" height="58" rx="13" fill={bg} stroke={fg} strokeWidth="3" />
  <text x="32" y="43" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="28" fill={fg}>{t}</text>
</>)
const shield = (a: string, b: string, n: string) => V(<>
  <rect width="64" height="64" rx="14" fill="#14161c" />
  <path d="M13 8l4 45 15 5 15-5 4-45z" fill={a} /><path d="M32 12v42l12-4 3-38z" fill={b} />
  <text x="31" y="40" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="24" fill="#fff">{n}</text>
</>)
const square = (bg: string, fg: string, t: string) => V(<>
  <rect width="64" height="64" rx="14" fill={bg} />
  <text x="55" y="55" textAnchor="end" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="24" fill={fg}>{t}</text>
</>)

const ICONS: [RegExp, ReactNode][] = [
  [/photoshop|^ps$/, adobe('#001e36', '#31a8ff', 'Ps')],
  [/illustrator|^ai$/, adobe('#330000', '#ff9a00', 'Ai')],
  [/after ?effects|^ae$/, adobe('#00005b', '#9999ff', 'Ae')],
  [/premiere|^pr$/, adobe('#00005b', '#9999ff', 'Pr')],
  [/figma/, V(<>
    <rect width="64" height="64" rx="14" fill="#1e1e1e" />
    <g transform="translate(15 6.5) scale(.9)">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
    </g>
  </>)],
  [/canva/, V(<>
    <defs><linearGradient id="canva-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00c4cc" /><stop offset="1" stopColor="#7d2ae8" /></linearGradient></defs>
    <rect width="64" height="64" rx="14" fill="url(#canva-g)" />
    <text x="32" y="38" textAnchor="middle" fontFamily="Trebuchet MS,Arial,sans-serif" fontStyle="italic" fontWeight="700" fontSize="17" fill="#fff">Canva</text>
  </>)],
  [/^html/, shield('#e44d26', '#f16529', '5')],
  [/^css/, shield('#1572b6', '#33a9dc', '3')],
  [/^(js|javascript)$/, square('#f7df1e', '#000', 'JS')],
  [/^(ts|typescript)$/, square('#3178c6', '#fff', 'TS')],
  [/react/, V(<>
    <rect width="64" height="64" rx="14" fill="#20232a" />
    <g fill="none" stroke="#61dafb" strokeWidth="3">
      <ellipse cx="32" cy="32" rx="22" ry="8.5" />
      <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" />
      <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" />
    </g>
    <circle cx="32" cy="32" r="4" fill="#61dafb" />
  </>)],
  [/tailwind/, V(<>
    <rect width="64" height="64" rx="14" fill="#0f172a" />
    <g transform="translate(15.8 22.1) scale(.6)"><path fill="#38bdf8" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C16.244 29.29 19.308 32.4 26 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" /></g>
  </>)],
]
const iconFor = (name: string) => ICONS.find(([re]) => re.test(name.trim().toLowerCase()))?.[1]

/* ------------------------------------------------------------------ */
/*  Spring physics shared by the profile card and the tool icons      */
/* ------------------------------------------------------------------ */
type Body = { x: number; y: number; vx: number; vy: number; ox: number; oy: number; drag: boolean }
const body = (): Body => ({ x: 0, y: 0, vx: 0, vy: 0, ox: 0, oy: 0, drag: false })

/** Profile card: drag it, let go and it springs back; tilts toward the cursor with a moving shine. */
function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const c = ref.current!
    const b = body()
    let hx = 0, hy = 0, tx = 0, ty = 0, raf = 0
    const tick = () => {
      if (!b.drag) { b.vx += -0.1 * b.x - 0.12 * b.vx; b.vy += -0.1 * b.y - 0.12 * b.vy; b.x += b.vx; b.y += b.vy }
      hx += (tx - hx) * 0.12; hy += (ty - hy) * 0.12
      const rz = clamp(b.vx * 1.2 + b.x * 0.04, 22), ry = clamp(b.x * 0.1 + hx * 14, 28), rx = clamp(-b.y * 0.1 - hy * 14, 28)
      c.style.transform = `translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px) perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`
      c.style.setProperty('--gx', `${50 + hx * 50}%`)
      c.style.setProperty('--gy', `${50 + hy * 50}%`)
      const moving = Math.abs(b.x) + Math.abs(b.y) + Math.abs(b.vx) + Math.abs(b.vy) > 0.05 || Math.abs(tx - hx) + Math.abs(ty - hy) > 0.01
      if (b.drag || moving) raf = requestAnimationFrame(tick)
      else { raf = 0; c.style.transform = '' }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const hover = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, 1)
      ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, 1)
    }
    const down = (e: PointerEvent) => {
      b.drag = true; b.ox = e.clientX - b.x; b.oy = e.clientY - b.y
      c.classList.add('grabbing'); c.setPointerCapture(e.pointerId); hover(e); kick(); e.preventDefault()
    }
    const move = (e: PointerEvent) => {
      if (b.drag) {
        const nx = clamp(e.clientX - b.ox, 900), ny = clamp(e.clientY - b.oy, 700)
        b.vx = clamp(nx - b.x, 40); b.vy = clamp(ny - b.y, 40); b.x = nx; b.y = ny
      }
      hover(e); kick()
    }
    const up = () => { if (!b.drag) return; b.drag = false; c.classList.remove('grabbing'); kick() }
    const leave = () => { if (!b.drag) { tx = 0; ty = 0; kick() } }
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move)
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move)
      c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); c.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="pcard" ref={ref}>
      <div className="pbg" aria-hidden>&lt;/&gt;</div>
      <img className="pim" src="avatar.png" alt={`Foto ${profile.name}`} draggable={false} />
      <div className="gls" aria-hidden />
      <span className="hnt">tarik &amp; mainkan</span>
      <div className="pin">
        <b>{profile.name}</b>
        <small>{about.role}</small>
        <span className="on2"><i />Online</span>
      </div>
    </div>
  )
}

/** Tool grid: each icon can be thrown around and springs back into place. */
function ToolGrid() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const grid = ref.current!
    const live = new Map<HTMLElement, Body>()
    let cur: Body | null = null, el: HTMLElement | null = null, raf = 0
    const tick = () => {
      let any = false
      live.forEach((o, node) => {
        if (o !== cur) { o.vx += -0.1 * o.x - 0.12 * o.vx; o.vy += -0.1 * o.y - 0.12 * o.vy; o.x += o.vx; o.y += o.vy }
        node.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) rotate(${clamp(o.vx * 1.4 + o.x * 0.03, 28).toFixed(1)}deg) scale(${o === cur ? 1.12 : 1})`
        if (o === cur || Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.vx) + Math.abs(o.vy) > 0.05) any = true
        else { node.style.transform = ''; node.style.zIndex = ''; live.delete(node) }
      })
      raf = any ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const down = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('.tl')
      if (!t) return
      const o = live.get(t) ?? body()
      o.ox = e.clientX - o.x; o.oy = e.clientY - o.y
      live.set(t, o); cur = o; el = t
      t.style.zIndex = '30'; t.classList.add('dg')
      try { t.setPointerCapture(e.pointerId) } catch { /* ignore */ }
      kick(); e.preventDefault()
    }
    const move = (e: PointerEvent) => {
      if (!cur) return
      const nx = clamp(e.clientX - cur.ox, 1200), ny = clamp(e.clientY - cur.oy, 900)
      cur.vx = clamp(nx - cur.x, 40); cur.vy = clamp(ny - cur.y, 40); cur.x = nx; cur.y = ny; kick()
    }
    const up = () => { if (!cur) return; el?.classList.remove('dg'); cur = null; el = null; kick() }
    grid.addEventListener('pointerdown', down); grid.addEventListener('pointermove', move)
    grid.addEventListener('pointerup', up); grid.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(raf)
      grid.removeEventListener('pointerdown', down); grid.removeEventListener('pointermove', move)
      grid.removeEventListener('pointerup', up); grid.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="tg2" ref={ref}>
      {toolset.map((name) => {
        const icon = iconFor(name)
        return (
          <div className="tl" key={name}>
            <i className={`ico ${icon ? 'ib' : ''}`}>{icon ?? name.slice(0, 2)}</i>
            {name}
          </div>
        )
      })}
    </div>
  )
}

export function About() {
  return (
    <section className="block" id="tentang">
      <p className="mono label">(01) — tentang</p>
      <div className="ch reveal"><h2>About</h2><p>Sedikit tentang saya dan cara saya bekerja.</p></div>
      <div className="gl ab reveal">
        <ProfileCard />
        <div className="atx">
          <h3>About Me</h3>
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <div className="sts">
            {about.stats.map((s) => <div key={s.label}><b>{s.value}</b><small>{s.label}</small></div>)}
          </div>
          <div className="bt">
            <AlienButton href="#karya" width="190px">Lihat Project</AlienButton>
            <AlienButton href="#kontak" width="190px">Contact Me</AlienButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ToolsSkills() {
  return (
    <section className="block" id="tools">
      <div className="ch reveal"><h2>Tools &amp; Skills</h2><p>Perangkat yang saya pakai dan kemampuan yang saya asah.</p></div>
      <div className="gl tk reveal">
        <div>
          <h3>Tools</h3>
          <p className="nt2x">tarik &amp; mainkan ikonnya</p>
          <ToolGrid />
        </div>
        <div>
          <h3>Skills</h3>
          <ul className="sk">{skills.map((s, i) => (
            <motion.li
              key={s} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }} transition={{ ...soft, delay: i * 0.06 }}
              whileHover={{ x: 6 }}
            >{s}</motion.li>
          ))}</ul>
        </div>
      </div>
    </section>
  )
}

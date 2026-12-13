import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { heroIntro, journey, now, profile, tools } from './data/data'
import Lanyard from './components/Lanyard'
import AlienButton from './components/AlienButton'
import HoverAlien from './components/HoverAlien'
import { MotionConfig, motion } from 'motion/react'
import { snappy } from './utils/springs'
import { About, ToolsSkills } from './sections/AboutTools'
import Showcase from './sections/Showcase'
import Pertemuan from './sections/Pertemuan'
import { intro } from './utils/intro'

gsap.registerPlugin(ScrollTrigger, useGSAP)
const HeroScene = lazy(() => import('./three/HeroScene'))

/** Live local clock, e.g. "19:42". */
function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 10_000)
    return () => clearInterval(id)
  })
  return t.replace('.', ':')
}

const Split = ({ text, className = '' }: { text: string; className?: string }) => (
  <span className={`split ${className}`} aria-label={text}>
    {[...text].map((c, i) => <span key={i} aria-hidden>{c === ' ' ? ' ' : c}</span>)}
  </span>
)

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const clock = useClock()
  // nama panjang dipecah dua baris: dua kata terakhir di baris kedua
  const words = profile.name.split(' ')
  const cut = words.length > 2 ? words.length - 2 : 1
  const first = words.slice(0, cut).join(' ')
  const last = words.slice(cut).join(' ')
  const month = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date())

  // smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
    lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const start = () => lenis.start()
    const stop = () => lenis.stop()
    window.addEventListener('intro-done', start)
    window.addEventListener('scroll-lock', stop)
    window.addEventListener('scroll-unlock', start)
    // tombol alien minta scroll setelah animasinya muncul
    const go = (e: Event) => lenis.scrollTo((e as CustomEvent<string>).detail, { duration: 1.6 })
    window.addEventListener('scroll-to', go)
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([data-alien])').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault()
        lenis.scrollTo(a.getAttribute('href')!, { duration: 1.6 })
      }),
    )
    return () => { gsap.ticker.remove(tick); lenis.destroy()
      window.removeEventListener('intro-done', start)
      window.removeEventListener('scroll-lock', stop)
      window.removeEventListener('scroll-unlock', start)
      window.removeEventListener('scroll-to', go)
    }
  }, [])

  useGSAP(
    () => {
      // ---------- cursor ----------
      const cur = root.current!.querySelector('.cursor')!
      const cx = gsap.quickTo(cur, 'x', { duration: 0.25, ease: 'power3' })
      const cy = gsap.quickTo(cur, 'y', { duration: 0.25, ease: 'power3' })
      const move = (e: PointerEvent) => {
        cx(e.clientX); cy(e.clientY)
        // grow over anything clickable, including elements rendered later (tabs, modal, pagination)
        const t = e.target as Element | null
        cur.classList.toggle('big', !!t?.closest?.('a, button, [role="button"], .tl, .pcard'))
      }
      window.addEventListener('pointermove', move)

      // ---------- opening ----------
      const count = { v: 0 }
      const num = root.current!.querySelector('.loader-num')!
      gsap.set('.hero-copy .split > span', { yPercent: 110 })
      gsap.set('.hero-fade', { autoAlpha: 0 })
      gsap.from('.loader-name .split > span', { yPercent: 110, duration: 1, stagger: 0.04, ease: 'expo.out', delay: 0.2 })

      const open = gsap.timeline({ paused: true })
      open
        .to('.loader-name .split > span', { yPercent: -110, duration: 0.6, stagger: 0.02, ease: 'expo.in' })
        .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.2')
        .add(() => { intro.start = performance.now() }, '<0.2')
        .to('.hero-copy .split > span', { yPercent: 0, duration: 1.4, stagger: 0.025, ease: 'expo.out' }, '-=0.3')
        .to('.hero-fade', { autoAlpha: 1, duration: 1.2, stagger: 0.1, ease: 'power2.out' }, '-=1.1')
        .add(() => {
          document.documentElement.classList.remove('locked')
          window.dispatchEvent(new Event('intro-done'))
        })

      gsap.timeline()
        .to(count, {
          v: 100, duration: 2.4, ease: 'power3.inOut',
          onUpdate: () => { num.textContent = String(Math.round(count.v)).padStart(3, '0') },
        })
        .add(() => { document.fonts.ready.then(() => open.play()) })

      // ---------- hero: copy leaves, camera dives into the monitor ----------
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true } })
        .to('.hero-copy', { autoAlpha: 0, y: -60, duration: 0.35 }, 0)
        .to('.hero-bottom', { autoAlpha: 0, duration: 0.2 }, 0)
        .to('.lanyard', { autoAlpha: 0, yPercent: -40, duration: 0.3 }, 0)
        .to('.hero-flash', { autoAlpha: 1, duration: 0.25 }, 0.75)

      // ---------- generic reveals ----------
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      gsap.utils.toArray<HTMLElement>('.line-in').forEach((el) => {
        gsap.from(el, {
          scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })
      gsap.utils.toArray<HTMLElement>('.big-title .split').forEach((el) => {
        gsap.from(el.children, {
          yPercent: 110, duration: 1.2, stagger: 0.03, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })

      return () => window.removeEventListener('pointermove', move)
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <MotionConfig reducedMotion="user">
      <div className="cursor" aria-hidden />
      <div className="grain" aria-hidden />
      <div className="bg-panels" aria-hidden><i /><i /><i /><i /><i /><i /></div>

      {/* ---------- LOADER ---------- */}
      <div className="loader">
        <p className="mono loader-top">portofolio — {new Date().getFullYear()}</p>
        <h2 className="loader-name"><span className="loader-welcome"><Split text="Welcome to my Portofolio" /></span><span className="loader-me"><Split text={profile.name} /></span></h2>
        <div className="loader-foot mono">
          <span>menyiapkan meja kerja…</span>
          <span className="loader-num">000</span>
        </div>
      </div>

      {/* ---------- NAV ---------- */}
      <header className="nav hero-fade">
        <a href="#top" className="logo">{profile.short}<i>.</i></a>
        <span className="mono nav-time">{profile.city} · {clock} {profile.tzLabel}</span>
        <nav className="mono">
          <HoverAlien href="#karya">karya</HoverAlien>
          <HoverAlien href="#tugas">tugas</HoverAlien>
          <HoverAlien href="#tentang">tentang</HoverAlien>
          <HoverAlien href="#kontak" className="cta">kontak</HoverAlien>
        </nav>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero" id="top">
        <div className="stage">
          <div className="canvas"><Suspense fallback={null}><HeroScene /></Suspense></div>
          <div className="hero-copy">
            <div className="hero-left">
              <p className="mono hero-fade">(halo, saya)</p>
              <h1>
                <Split text={first} className="serif" />
                <Split text={last || ' '} className="serif" />
              </h1>
              <p className="hero-desc hero-fade">{heroIntro.text}</p>
              <div className="hero-chips hero-fade">{heroIntro.chips.map((c) => (
                <motion.span key={c} whileHover={{ y: -4, scale: 1.06 }} whileTap={{ scale: 0.95 }} transition={snappy}>{c}</motion.span>
              ))}</div>
              <div className="hero-cta hero-fade"><AlienButton href="#kontak" width="240px">Hubungi Saya</AlienButton></div>
              <p className="mono hero-note hero-fade">{heroIntro.note.map((n) => <span key={n}>{n}<br /></span>)}</p>
            </div>
            <div className="hero-right">
              <p className="mono hero-fade">(yang saya kerjakan)</p>
              <h2>{profile.role.split(' ').map((w, i) => (
                <span key={i}><Split text={w} className="serif" /><br /></span>
              ))}</h2>
              <p className="hero-fade hero-tools">{tools.slice(0, 4).join(' · ')}</p>
            </div>
          </div>
          <Lanyard />
          <div className="hero-bottom hero-fade">
            <span className="status"><i /> {profile.status}</span>
            <span className="mono scroll-cue">scroll untuk masuk ke layar <b>↓</b></span>
          </div>
          <div className="hero-flash" />
        </div>
      </section>

      {/* ---------- ABOUT + TOOLS & SKILLS (from PORTOFOLIO.html) ---------- */}
      <About />
      <ToolsSkills />

      {/* ---------- PORTFOLIO SHOWCASE (from PORTOFOLIO.html) ---------- */}
      <Showcase />

      {/* ---------- TUGAS PERTEMUAN (Rekayasa Web) ---------- */}
      <Pertemuan />

      {/* ---------- NOW ---------- */}
      <section className="block">
        <p className="mono label">(04) — sekarang</p>
        <div className="now">
          {now.map((n) => (
            <div key={n.label} className="now-item reveal">
              <span className="mono">{n.label}</span>
              <p>{n.text}</p>
            </div>
          ))}
        </div>
        <p className="mono updated reveal">terakhir diperbarui — {month}</p>
      </section>

      {/* ---------- JOURNEY ---------- */}
      <section className="block">
        <p className="mono label">(05) — perjalanan</p>
        <ul className="journey">
          {journey.map((j) => (
            <li key={j.year} className="reveal">
              <span className="line-in" />
              <span className="mono">{j.year}</span>
              <p>{j.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section className="block contact" id="kontak">
        <p className="mono label">(06) — kontak</p>
        <h2 className="big-title"><Split text="Mau ngobrol?" /><br /><Split text="Kirim email aja." className="serif" /></h2>
        <div className="reveal">
          <AlienButton href={`mailto:${profile.email}`} width="clamp(260px, 24vw, 360px)" className="mail-btn">{profile.email}</AlienButton>
        </div>
        <div className="contact-row reveal">
          <div className="mono">
            <p>biasanya saya balas dalam 1–2 hari.</p>
            <p>di {profile.city}, sekarang jam {clock} {profile.tzLabel}.</p>
          </div>
          <nav className="socials">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>
            ))}
          </nav>
        </div>
      </section>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>dibuat sendiri dengan three.js & gsap</span>
        <span>
          terinspirasi dari <a href="https://github.com/MoncyDev/Portfolio-Website" target="_blank" rel="noreferrer">Moncy Yohannan</a>
        </span>
      </footer>
      </MotionConfig>
    </div>
  )
}

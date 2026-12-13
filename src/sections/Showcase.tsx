import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { certificates, projects } from '../data/data'
import HoverAlien from '../components/HoverAlien'
import { snappy, soft } from '../utils/springs'

type Project = (typeof projects)[number]
type Cert = (typeof certificates)[number]

/** One phone mock-up: a screenshot if given, otherwise an animated fake screen. */
function Phone({ src, k }: { src: string; k: 1 | 2 | 3 }) {
  return (
    <div className={`dw d${k}`}>
      <div className="dv">
        {src ? <img src={src} alt="" draggable={false} /> : (
          <div className={`fk f${k}`}><i /><b /><b /><u /><u /></div>
        )}
      </div>
    </div>
  )
}

/** Modal used for both project and certificate details. */
function Modal({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const closeBtn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const last = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    window.dispatchEvent(new Event('scroll-lock'))
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      window.dispatchEvent(new Event('scroll-unlock'))
      last?.focus()
    }
  }, [onClose])
  return (
    <motion.div
      id="md" role="dialog" aria-modal="true"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        className="mb" data-lenis-prevent
        initial={{ opacity: 0, y: 40, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }} transition={soft}
      >
        <motion.button id="mx" ref={closeBtn} aria-label="Tutup" onClick={onClose} whileHover={{ rotate: 90, scale: 1.1 }} whileTap={{ scale: 0.9 }} transition={snappy}>×</motion.button>
        {children}
      </motion.div>
    </motion.div>
  )
}

const Tags = ({ list }: { list: string[] }) =>
  list.length ? <div className="tgs">{list.map((t) => <span key={t}>{t}</span>)}</div> : null

function ProjectDetail({ p }: { p: Project }) {
  return (
    <>
      <div className="cv mi">{p.cover || p.image ? <img src={p.cover || p.image} alt="" /> : "◧"}</div>
      <div className="mt2">
        <small>{p.type}</small>
        <h3>{p.title}</h3>
        {p.long.map((t, i) => <p key={i}>{t}</p>)}
        {p.features.length > 0 && <><h4>Fitur utama</h4><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></>}
        {p.tags.length > 0 && <><h4>Teknologi</h4><Tags list={p.tags} /></>}
        {(p.demo || p.repo) && (
          <div className="lk">
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Demo ↗</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Kode ↗</a>}
          </div>
        )}
      </div>
    </>
  )
}

function CertDetail({ c }: { c: Cert }) {
  return (
    <>
      <div className={`cv mi ${c.image ? 'ctf' : ''}`}>{c.image ? <img src={c.image} alt="" /> : '✓'}</div>
      <div className="mt2">
        <small>{c.issuer} · {c.year}</small>
        <h3>{c.title}</h3>
        {c.desc && <p>{c.desc}</p>}
        {c.id && <><h4>ID kredensial</h4><p>{c.id}</p></>}
        {c.tags.length > 0 && <><h4>Skill yang diperoleh</h4><Tags list={c.tags} /></>}
        {c.url && <div className="lk"><a href={c.url} target="_blank" rel="noopener noreferrer">Lihat sertifikat ↗</a></div>}
      </div>
    </>
  )
}

/** Tab panels fade up out of a soft blur; project slides glide in the direction you moved. */
const panel = {
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(6px)' },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
} as const
const slide = {
  enter: (d: number) => ({ opacity: 0, x: 60 * d }),
  center: { opacity: 1, x: 0, transition: soft },
  exit: (d: number) => ({ opacity: 0, x: -60 * d, transition: { duration: 0.2 } }),
}

export default function Showcase() {
  const [tab, setTab] = useState<'p' | 'c'>('p')
  const [[pi, dir], setSlide] = useState<[number, number]>([0, 1])
  const [open, setOpen] = useState<{ kind: 'p' | 'c'; i: number } | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const swipeX = useRef<number | null>(null)
  const swiped = useRef(false)
  const n = projects.length
  const go = (i: number, d = i > pi ? 1 : -1) => setSlide([((i % n) + n) % n, d])
  const p = projects[pi]

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const t = e.currentTarget, r = t.getBoundingClientRect()
    t.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    t.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }

  return (
    <section className="block" id="karya">
      <p className="mono label">(02) — karya</p>
      <div className="ch reveal">
        <h2>Portfolio Showcase</h2>
        <p>Proyek web yang saya bangun selama kuliah, dari HTML dasar sampai React.</p>
      </div>
      <div className="tabs reveal" role="tablist">
        {(certificates.length ? [['p', 'Projects'], ['c', 'Certificates']] as const : [['p', 'Projects']] as const).map(([k, label]) => (
          <HoverAlien as="button" key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {tab === k && <motion.span layoutId="tab-pill" className="tab-pill" transition={snappy} aria-hidden />}
            <span>{label}</span>
          </HoverAlien>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
      {tab === 'p' ? (
        <motion.div key="p" className="pn" {...panel}>
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            className="sc" key={pi} style={{ '--c1': p.colors[0], '--c2': p.colors[1] } as CSSProperties}
            custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
          >
            <div
              className="stg" role="button" tabIndex={0} aria-label={`Lihat detail ${p.title}`}
              onPointerMove={tilt}
              onPointerDown={(e) => { swipeX.current = e.clientX }}
              onPointerUp={(e) => {
                if (swipeX.current === null) return
                const dx = e.clientX - swipeX.current
                swipeX.current = null
                if (Math.abs(dx) > 60) { swiped.current = true; go(pi + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1) }
              }}
              onClick={() => { if (swiped.current) { swiped.current = false; return } setOpen({ kind: 'p', i: pi }) }}
              onKeyDown={(e) => { if (e.key === 'Enter') setOpen({ kind: 'p', i: pi }) }}
            >
              <div className="dvs">
                <Phone src={p.image2} k={1} />
                <Phone src={p.image3} k={3} />
                <Phone src={p.image} k={2} />
              </div>
            </div>
            <div className="inf">
              <div>
                <small>{p.type} · {pi + 1}/{n}</small>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <Tags list={p.tags.slice(0, 5)} />
              </div>
              <div className="bt">
                <HoverAlien as="button" className="b1" onClick={() => setOpen({ kind: 'p', i: pi })}>Lihat detail</HoverAlien>
                {p.demo && <HoverAlien className="b2" href={p.demo} target="_blank" rel="noopener noreferrer">Demo ↗</HoverAlien>}
                {p.repo && <HoverAlien className="b2" href={p.repo} target="_blank" rel="noopener noreferrer">Kode ↗</HoverAlien>}
              </div>
            </div>
            <div className="pg">
              <motion.button className="ar" aria-label="Proyek sebelumnya" onClick={() => go(pi - 1, -1)} whileHover={{ x: -3 }} whileTap={{ scale: 0.88 }} transition={snappy}>‹</motion.button>
              {projects.map((x, i) => (
                <HoverAlien as="button" key={x.title} className={i === pi ? 'on3' : ''} aria-current={i === pi} onClick={() => go(i)}>
                  {i === pi && <motion.span layoutId="pg-pill" className="pg-pill" transition={snappy} aria-hidden />}
                  <span>{x.title}</span>
                </HoverAlien>
              ))}
              <motion.button className="ar" aria-label="Proyek berikutnya" onClick={() => go(pi + 1, 1)} whileHover={{ x: 3 }} whileTap={{ scale: 0.88 }} transition={snappy}>›</motion.button>
            </div>
          </motion.div>
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div key="c" className="pn cg" {...panel}>
          {certificates.map((c, i) => (
            <motion.article
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...soft, delay: 0.08 * i }}
              whileHover={{ y: -8, transition: snappy }} whileTap={{ scale: 0.98 }}
              key={c.title} className="cc cr" tabIndex={0} role="button" aria-label={`Lihat detail ${c.title}`}
              onClick={() => setOpen({ kind: 'c', i })}
              onKeyDown={(e) => { if (e.key === 'Enter') setOpen({ kind: 'c', i }) }}
            >
              <div className="ci">
                <div className="cv">{c.image ? <img src={c.image} alt="" /> : '✓'}</div>
                <div className="cb">
                  <small>{c.issuer} · {c.year}</small>
                  <h3>{c.title}</h3>
                  <span className="mr">Lihat detail ↗</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <Modal key="modal" onClose={close}>
            {open.kind === 'p' ? <ProjectDetail p={projects[open.i]} /> : <CertDetail c={certificates[open.i]} />}
          </Modal>
        )}
      </AnimatePresence>
    </section>
  )
}

import { motion } from 'motion/react'
import { pertemuan } from '../data/data'
import { snappy } from '../utils/springs'

/** Section "Rekayasa Web": satu kotak kaca untuk setiap tugas pertemuan. */
export default function Pertemuan() {
  return (
    <section className="block" id="tugas">
      <p className="mono label">(03) — tugas kuliah</p>
      <div className="ch reveal">
        <h2>Tugas Pertemuan</h2>
        <p>Kumpulan latihan mata kuliah pemrograman web, dari HTML dasar sampai JavaScript. Klik kotak untuk membuka hasilnya.</p>
      </div>
      <ul className="pt-grid">
        {pertemuan.map((p, i) => (
          <motion.li
            key={p.no}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ ...snappy, delay: (i % 4) * 0.06 }}
          >
            <motion.a className="pt-box" href={p.url} target="_blank" rel="noreferrer" whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} transition={snappy}>
              <div className="pt-top">
                <span className="pt-no">P{String(p.no).padStart(2, '0')}</span>
                <span className="mono">pertemuan {p.no}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="pt-foot">
                <div className="pt-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <b aria-hidden>↗</b>
              </div>
            </motion.a>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

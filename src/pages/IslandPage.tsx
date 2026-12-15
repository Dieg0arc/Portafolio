import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ISLANDS } from '../data/islands'
import { EASE } from '../lib/constants'

// Estructura común al "entrar" a una isla: portada con la escena completa de
// la isla y, debajo, todo el contenido de esa parte de la vida de Diego.

export default function IslandPage({ id, children }: { id: string; children: React.ReactNode }) {
  const idx = ISLANDS.findIndex(i => i.id === id)
  const island = ISLANDS[idx]
  const next = ISLANDS[idx + 1]
  return (
    <main className="island-page">
      <header className="ip-hero">
        {/* La imagen sigue por debajo del contenido y se desvanece: sin corte */}
        <div className="ip-hero-bg" aria-hidden="true">
          <motion.img
            src={island.img}
            alt=""
            className="ip-hero-img"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          <div className="ip-hero-shade" />
        </div>
        <Link to="/#mapa" className="ip-back"><ArrowLeft size={15} /> Volver al mapa</Link>
        <motion.div
          className="ip-hero-text"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        >
          <p className="chapter-meta"><span>{island.n}</span> {island.place}</p>
          <h1>{island.title}</h1>
          <p>{island.summary}</p>
        </motion.div>
      </header>
      <div className="ip-body">
        {children}
        {next ? (
          <Link to={next.to} className="ip-next">
            {next.cut && <img src={next.cut.img} alt="" loading="lazy" />}
            <span className="ip-next-text">
              <small>Siguiente isla · {next.n}</small>
              <strong>{next.title}</strong>
              <em>{next.place}</em>
            </span>
            <ArrowRight className="ip-next-arrow" size={26} />
          </Link>
        ) : (
          <Link to="/#mapa" className="ip-next">
            <span className="ip-next-text">
              <small>Fin del recorrido</small>
              <strong>Volver al mapa</strong>
              <em>Este soy yo.</em>
            </span>
            <ArrowRight className="ip-next-arrow" size={26} />
          </Link>
        )}
      </div>
    </main>
  )
}

/** Bloque de contenido con título, para las páginas de isla */
export function IpSection({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      className="ip-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <div className="ip-section-body">{children}</div>
    </motion.section>
  )
}

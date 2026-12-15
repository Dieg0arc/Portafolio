import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion, AnimatePresence, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import TechIcon from '../components/TechIcon'
import { IpSection } from './IslandPage'
import { PROJECTS, KINDS, type Project } from '../data/proyectos'
import { TECH } from '../data/skills'

// Isla 03 · El taller.
//   1. Cifras rápidas.
//   2. Mazo de destacados: cada sitio en línea se apila sobre el anterior al
//      bajar, y el de atrás se encoge.
//   3. Archivo con filtros: al pasar el mouse por una fila, la vista previa
//      sigue al cursor.

const EASE = [0.16, 1, 0.3, 1] as const
const tech = (id: string) => TECH.find(t => t.id === id)
const FEATURED = PROJECTS.filter(p => p.featured)

export default function Proyectos() {
  const live = PROJECTS.filter(p => p.live).length
  const stack = new Set(PROJECTS.flatMap(p => p.tech)).size
  return (
    <div className="pj-page">
      <section className="ip-section">
        <div className="pj-stats">
          <div><strong>{live}</strong><span>sitios en línea</span></div>
          <div><strong>{PROJECTS.length}</strong><span>proyectos</span></div>
          <div><strong>{stack}</strong><span>tecnologías usadas</span></div>
        </div>
      </section>

      <section className="ip-section pj-deck-head">
        <p className="eyebrow">En línea</p>
        <h2 className="section-title">Sitios que ya están vivos.</h2>
      </section>
      <Deck />

      <IpSection eyebrow="Archivo" title="Todo lo que he construido.">
        <Archive />
      </IpSection>
    </div>
  )
}

/* ── Mazo de destacados ──────────────────────────────────────────── */

function Deck() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <div ref={ref} className="pj-deck">
      {FEATURED.map((p, i) => (
        <DeckCard key={p.id} p={p} i={i} n={FEATURED.length} progress={scrollYProgress} still={!!reduce} />
      ))}
    </div>
  )
}

function DeckCard({ p, i, n, progress, still }: { p: Project; i: number; n: number; progress: MotionValue<number>; still: boolean }) {
  // Mientras las siguientes tarjetas suben, esta se encoge y se oscurece un poco
  const start = i / n
  const k = (v: number) => Math.min(1, Math.max(0, (v - start) / (1 - start)))
  const target = 1 - (n - 1 - i) * 0.045
  const scale = useTransform(progress, v => (still ? 1 : 1 - (1 - target) * k(v)))
  const dim = useTransform(progress, v => (still ? 0 : 0.45 * k(v) * ((n - 1 - i) / (n - 1 || 1))))

  return (
    /* Las tarjetas son hermanas dentro del mazo: así todas se quedan pegadas
       (sticky) hasta que termina el mazo, y cada una tapa a la anterior. */
      <motion.article className="pj-card" style={{ scale, zIndex: i + 1, top: `calc(5.5rem + ${i * 1.1}rem)` }}>
        <div className="pj-card-info">
          <div className="pj-card-top">
            <span className="pj-card-n">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
            <span className="pj-card-year">{p.year}</span>
          </div>
          <p className="pj-card-tag">{p.tag}</p>
          <h3>{p.name}</h3>
          <p className="pj-card-what">{p.what}</p>
          <div className="pj-card-tech">
            {p.tech.map(id => {
              const t = tech(id)
              return t && <span key={id} title={t.name}><TechIcon icon={t.icon} size={20} /> {t.name}</span>
            })}
          </div>
          <div className="pj-card-actions">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="chapter-cta">Ver sitio <ArrowUpRight size={15} /></a>}
            {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="pill-link"><TechIcon icon={tech('github')!.icon} size={15} /> Código</a>}
          </div>
        </div>
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="pj-browser" aria-label={`Abrir ${p.name}`}>
          <div className="pj-browser-bar">
            <i /><i /><i />
            <span>{p.live?.replace('https://', '')}</span>
          </div>
          <div className="pj-browser-shot">
            <img src={p.img} alt={`Captura de ${p.name}`} loading="lazy" />
          </div>
        </a>
        <motion.div className="pj-card-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
  )
}

/* ── Archivo con vista previa que sigue al cursor ─────────────────── */

function Archive() {
  const [kind, setKind] = useState<string>('todo')
  const [hover, setHover] = useState<Project | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28 })
  const sy = useSpring(y, { stiffness: 260, damping: 28 })
  const list = kind === 'todo' ? PROJECTS : PROJECTS.filter(p => p.kind === kind)

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <div className="pj-archive" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <div className="ip-tabs" role="tablist" aria-label="Tipo de proyecto">
        {KINDS.map(k => {
          const count = k.id === 'todo' ? PROJECTS.length : PROJECTS.filter(p => p.kind === k.id).length
          return (
            <button key={k.id} role="tab" aria-selected={kind === k.id} data-on={kind === k.id} onClick={() => setKind(k.id)}>
              {k.label} <small>{count}</small>
            </button>
          )
        })}
      </div>

      <motion.ul layout className="pj-rows">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: i * 0.02, ease: EASE }}
            >
              <Row p={p} onEnter={() => setHover(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <motion.div
        className="pj-preview"
        style={{ x: sx, y: sy }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.85 }}
        transition={{ duration: 0.25 }}
        aria-hidden="true"
      >
        {hover && <Preview p={hover} />}
      </motion.div>
    </div>
  )
}

function Row({ p, onEnter }: { p: Project; onEnter: () => void }) {
  const href = p.to ?? p.live ?? p.code
  const inner = (
    <>
      <span className="pj-row-year">{p.year}</span>
      <span className="pj-row-main">
        <strong>{p.name}</strong>
        <em>{p.tag}</em>
        <span className="pj-row-what">{p.what}</span>
      </span>
      <span className="pj-row-tech">
        {p.tech.slice(0, 4).map(id => {
          const t = tech(id)
          return t && <TechIcon key={id} icon={t.icon} size={18} />
        })}
      </span>
      <span className="pj-row-go">
        {p.live ? 'En línea' : p.to ? 'Ver' : 'Código'} <ArrowUpRight size={15} />
      </span>
    </>
  )
  if (p.to) return <Link to={p.to} className="pj-row" onPointerEnter={onEnter}>{inner}</Link>
  return <a href={href} target="_blank" rel="noopener noreferrer" className="pj-row" onPointerEnter={onEnter}>{inner}</a>
}

function Preview({ p }: { p: Project }) {
  if (p.img) return <img src={p.img} alt="" />
  return (
    <div className="pj-preview-code">
      <div className="pj-preview-logos">
        {p.tech.map(id => {
          const t = tech(id)
          return t && <TechIcon key={id} icon={t.icon} size={36} />
        })}
      </div>
      <strong>{p.name}</strong>
      <span>{p.tag}</span>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import TechIcon, { readableColor } from '../components/TechIcon'
import { IpSection } from './IslandPage'
import { TECH, PLACES, CATS, WAYS, CERTS, type Tech } from '../data/skills'
import { EASE } from '../lib/constants'

// Isla 02 · El árbol. Los logos mandan (la gente mira logos, no lee), pero
// cada logo cuenta dónde se usó de verdad.
//   1. Cinta de logos que corre sola, en dos filas opuestas.
//   2. Explorador: tocas un logo y se enciende su historia + sus "compañeros".
//   3. Recorrido horizontal con el scroll: del aula a la empresa, año a año.
//   4. Cómo trabajo + certificados.

const byId = (id: string) => TECH.find(t => t.id === id)
const brand = (t: Tech) => readableColor(t.icon.hex)

export default function Habilidades() {
  const [sel, setSel] = useState('react')
  const explorerRef = useRef<HTMLDivElement>(null)

  const pick = (id: string, scroll = false) => {
    setSel(id)
    if (scroll) explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="sk-page">
      <Marquee onPick={id => pick(id, true)} />

      <div ref={explorerRef} className="sk-anchor">
        <IpSection eyebrow="Explorador" title="Toca un logo. Te cuento dónde lo usé.">
          <Explorer sel={sel} onPick={pick} />
        </IpSection>
      </div>

      <Journey onPick={id => pick(id, true)} />

      <IpSection eyebrow="Cómo trabajo" title="Más allá del lenguaje.">
        <Ways />
      </IpSection>

      <IpSection eyebrow="Certificados" title="Lo que he validado.">
        <ul className="sk-certs">
          {CERTS.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 24, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              <span className="sk-cert-seal">
                {c.icon ? <TechIcon icon={c.icon} size={26} /> : c.org.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <strong>{c.name}</strong>
                <span>{c.org} · {c.year}</span>
              </div>
            </motion.li>
          ))}
        </ul>
        <div className="ip-ctas">
          <Link to="/logros" className="pill-link">Ver todos mis logros <ArrowUpRight size={15} /></Link>
          <span className="sk-lang">Español nativo · Inglés B2</span>
        </div>
      </IpSection>
    </div>
  )
}

/* ── 1. Cinta de logos ───────────────────────────────────────────── */

function Marquee({ onPick }: { onPick: (id: string) => void }) {
  const rows = [TECH.filter((_, i) => i % 2 === 0), TECH.filter((_, i) => i % 2 === 1)]
  return (
    <section className="sk-marquee" aria-label="Tecnologías que uso">
      <p className="sk-marquee-count"><strong>{TECH.length}</strong> tecnologías · <strong>{PLACES.length}</strong> lugares donde las usé</p>
      {rows.map((row, r) => (
        <div key={r} className="sk-marquee-row" data-dir={r ? 'right' : 'left'}>
          <div className="sk-marquee-track">
            {[...row, ...row].map((t, i) => (
              <button
                key={i}
                className="sk-chip"
                style={{ '--brand': brand(t) } as React.CSSProperties}
                onClick={() => onPick(t.id)}
                tabIndex={i >= row.length ? -1 : 0}
                aria-hidden={i >= row.length}
              >
                <TechIcon icon={t.icon} size={26} />
                <span>{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

/* ── 2. Explorador ───────────────────────────────────────────────── */

function Explorer({ sel, onPick: pickTech }: { sel: string; onPick: (id: string) => void }) {
  const [cat, setCat] = useState<string>('todo')
  const detailRef = useRef<HTMLDivElement>(null)
  // En celular la ficha queda arriba de los logos: si no se ve, subir a ella
  const onPick = (id: string) => {
    pickTech(id)
    const el = detailRef.current
    if (el && window.innerWidth <= 860 && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  const list = cat === 'todo' ? TECH : TECH.filter(t => t.cat === cat)
  const tech = byId(sel)!
  const places = PLACES.filter(p => p.tech.includes(sel))
  const related = new Set(places.flatMap(p => p.tech))
  related.delete(sel)
  const catLabel = CATS.find(c => c.id === tech.cat)?.label

  return (
    <div className="sk-explorer">
      <div className="ip-tabs" role="tablist" aria-label="Categorías">
        {CATS.map(c => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} data-on={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="sk-explorer-grid">
        <motion.ul layout className="sk-tiles">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map(t => (
              <motion.li
                key={t.id}
                layout
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <button
                  className="sk-tile"
                  data-on={t.id === sel}
                  data-rel={related.has(t.id)}
                  data-dim={places.length > 0 && t.id !== sel && !related.has(t.id)}
                  style={{ '--brand': brand(t) } as React.CSSProperties}
                  onClick={() => onPick(t.id)}
                  aria-pressed={t.id === sel}
                >
                  <TechIcon icon={t.icon} size={34} />
                  <span>{t.name}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div ref={detailRef} className="sk-detail-wrap">
          <AnimatePresence mode="wait">
            <motion.article
              key={sel}
              className="sk-detail"
              style={{ '--brand': brand(tech) } as React.CSSProperties}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className="sk-detail-logo"><TechIcon icon={tech.icon} size={52} /></div>
              <p className="sk-detail-cat">{catLabel}</p>
              <h3>{tech.name}</h3>

              {places.length > 0 ? (
                <>
                  <p className="sk-detail-sub">Dónde la usé</p>
                  <ul className="sk-uses">
                    {places.map((p, i) => (
                      <motion.li
                        key={p.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.1 + i * 0.07, ease: EASE }}
                      >
                        <span className="sk-uses-when">{p.when}</span>
                        <div>
                          <strong>{p.name}</strong>
                          <p>{p.detail?.[sel] ?? p.what}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="sk-detail-note">Hace parte de mi caja de herramientas.</p>
              )}

              {related.size > 0 && (
                <div className="sk-related">
                  <p className="sk-detail-sub">La usé junto con</p>
                  <div>
                    {[...related].map(id => {
                      const r = byId(id)
                      return r && (
                        <button key={id} onClick={() => onPick(id)} title={r.name} aria-label={r.name}>
                          <TechIcon icon={r.icon} size={20} />
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/* ── 3. Recorrido horizontal ─────────────────────────────────────── */

function Journey({ onPick }: { onPick: (id: string) => void }) {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, v => -v * dist)
  const bar = useTransform(scrollYProgress, v => v)

  return (
    <section
      ref={ref}
      className="sk-journey"
      data-static={!!reduce}
      style={{ height: reduce ? 'auto' : `calc(100svh + ${dist}px)` }}
    >
      <div className="sk-journey-sticky">
        <div className="sk-journey-sky" aria-hidden="true" />
        <div className="sk-journey-head">
          <p className="eyebrow">Dónde lo apliqué</p>
          <h2 className="section-title">Del aula a la empresa.</h2>
          <div className="sk-journey-bar"><motion.span style={{ scaleX: bar }} /></div>
        </div>

        <motion.div ref={track} className="sk-journey-track" style={{ x: reduce ? 0 : x }}>
          {PLACES.map((p, i) => (
            <article key={p.id} className="sk-stop">
              <div className="sk-stop-top">
                <span className="sk-stop-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="sk-stop-dates">{p.dates}</span>
              </div>
              <div className="sk-stop-logos">
                {p.tech.map(id => {
                  const t = byId(id)
                  return t && (
                    <button
                      key={id}
                      onClick={() => onPick(id)}
                      title={t.name}
                      aria-label={`${t.name}: ver dónde la usé`}
                      style={{ '--brand': brand(t) } as React.CSSProperties}
                    >
                      <TechIcon icon={t.icon} size={30} />
                    </button>
                  )
                })}
              </div>
              <h3>{p.name}</h3>
              <p className="sk-stop-role">{p.role}</p>
              <p className="sk-stop-what">{p.what}</p>
              {p.to && <Link to={p.to} className="sk-stop-link">Ver más <ArrowUpRight size={14} /></Link>}
              <span className="sk-stop-year" aria-hidden="true">{p.when}</span>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── 4. Cómo trabajo ─────────────────────────────────────────────── */

function Ways() {
  return (
    <ul className="sk-ways">
      {WAYS.map((w, i) => (
        <motion.li
          key={w}
          initial={{ opacity: 0.12 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: '-35% 0px -35% 0px' }}
          transition={{ duration: 0.4 }}
        >
          {w}
          {i < WAYS.length - 1 && <span aria-hidden="true"> ✦ </span>}
        </motion.li>
      ))}
    </ul>
  )
}

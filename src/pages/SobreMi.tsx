import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion, AnimatePresence, animate, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Briefcase, BrainCircuit, Dumbbell, FlaskConical, Volleyball, Waves } from 'lucide-react'
import IslandPage, { IpSection } from './IslandPage'
import { PENSUM, LEARNED } from '../data/pensum'
import { EXPERIENCIA } from '../data/experiencia'

// Isla 01 · La cabaña. Cada bloque se mueve distinto:
//   1. La presentación se enciende palabra por palabra con el scroll.
//   2. Las cifras cuentan solas al aparecer.
//   3. La carrera semestre a semestre: pantalla fija, número romano gigante,
//      créditos que se llenan, materias que salen y la empresa de cada práctica.
//   4. Lo aprendido en paneles que se abren.
//   5. Lo que me mueve en tarjetas que se inclinan con el mouse.

const BIRTH = new Date(2006, 5, 16)
function age() {
  const now = new Date()
  let a = now.getFullYear() - BIRTH.getFullYear()
  if (now < new Date(now.getFullYear(), BIRTH.getMonth(), BIRTH.getDate())) a--
  return a
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
// Entró en febrero de 2023 y terminó en diciembre de 2026 (CV v2)
const PERIOD = ['2023 · 1', '2023 · 2', '2024 · 1', '2024 · 2', '2025 · 1', '2025 · 2', '2026 · 1', '2026 · 2']
const TOTAL = PENSUM.flat().reduce((a, c) => a + c.credits, 0)
const jobFor = (i: number) => EXPERIENCIA.find(j => j.sem.split('–').map(s => s.trim()).includes(ROMAN[i]))

export default function SobreMi() {
  return (
    <IslandPage id="sobre-mi">
      <section className="ip-section">
        <p className="eyebrow">Quién soy</p>
        <h2 className="section-title">Soy Diego Ramírez.</h2>
        <RevealText
          text={`Tengo ${age()} años, soy de Armenia, Quindío, y ya terminé los 8 semestres de Ingeniería de Software en la Universidad Alexander von Humboldt. Me gradúo en marzo de 2027. Me gusta construir cosas que se vean bien y funcionen bien: interfaces, apps web, APIs y automatización con IA.`}
        />
        <div className="ip-stats sm-stats">
          <Counter to={age()} label="años" />
          <Counter to={8} label="de 8 semestres" ring />
          <Counter to={4.1} decimals={1} label="promedio / 5.0" />
          <Counter to={TOTAL} label="créditos" />
          <div><strong>Mar 2027</strong><span>grado</span></div>
        </div>
      </section>

      <Carrera />

      <IpSection eyebrow="Lo que aprendí" title="De la teoría al código.">
        <Areas />
      </IpSection>

      <IpSection eyebrow="Fuera del aula" title="Lo que me mueve.">
        <Moves />
        <div className="ip-ctas">
          <Link to="/jupiter" className="pill-link">Conoce a Júpiter</Link>
          <a href="mailto:diegoarc.dev@gmail.com" className="chapter-cta">Escríbeme <ArrowUpRight size={15} /></a>
        </div>
      </IpSection>
    </IslandPage>
  )
}

/* ── 1. Texto que se enciende ────────────────────────────────────── */

function RevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  if (reduce) return <p className="ip-lead sm-reveal">{text}</p>
  return (
    <p ref={ref} className="ip-lead sm-reveal" aria-label={text}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>{w}</Word>
      ))}
    </p>
  )
}

function Word({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(p, v => 0.15 + 0.85 * Math.min(1, Math.max(0, (v - from) / (to - from))))
  return <motion.span aria-hidden="true" style={{ opacity }}>{children} </motion.span>
}

/* ── 2. Cifras que cuentan ───────────────────────────────────────── */

function Counter({ to, label, decimals = 0, ring }: { to: number; label: string; decimals?: number; ring?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setN })
    return () => c.stop()
  }, [inView, to])
  return (
    <div ref={ref} className={ring ? 'sm-ring-stat' : undefined}>
      {ring && (
        <svg viewBox="0 0 40 40" className="sm-ring" aria-hidden="true">
          <circle cx="20" cy="20" r="17" />
          <motion.circle
            cx="20" cy="20" r="17" pathLength={1}
            initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      )}
      <strong>{n.toFixed(decimals)}</strong>
      <span>{label}</span>
    </div>
  )
}

/* ── 3. La carrera semestre a semestre ───────────────────────────── */

function Carrera() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [sem, setSem] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const s = Math.min(7, Math.max(0, Math.floor(v * 8)))
    setSem(prev => (prev === s ? prev : s))
  })

  const goTo = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / 8)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  if (reduce) {
    return (
      <IpSection eyebrow="La carrera" title="Ocho semestres, cuatro empresas.">
        {PENSUM.map((_, i) => <Semestre key={i} i={i} />)}
      </IpSection>
    )
  }

  const done = PENSUM.slice(0, sem + 1).flat().reduce((a, c) => a + c.credits, 0)

  return (
    <section ref={ref} className="sm-carrera">
      <div className="sm-carrera-sticky">
        <div className="sm-carrera-left">
          <p className="eyebrow">La carrera · modelo dual</p>
          <h2 className="sm-carrera-title">Ocho semestres,<br />cuatro empresas.</h2>
          <div className="sm-numeral-wrap" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={sem}
                className="sm-numeral"
                initial={{ y: '60%', opacity: 0, rotateX: -60 }}
                animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                exit={{ y: '-60%', opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                {ROMAN[sem]}
              </motion.span>
            </AnimatePresence>
            <span className="sm-period">Semestre · {PERIOD[sem]}</span>
          </div>
          <div className="sm-credits">
            <div className="sm-credits-bar"><motion.span animate={{ scaleX: done / TOTAL }} transition={{ duration: 0.6 }} /></div>
            <span><strong>{done}</strong> / {TOTAL} créditos</span>
          </div>
          <ol className="sm-rail" aria-label="Semestres">
            {ROMAN.map((r, i) => (
              <li key={r}>
                <button data-on={i === sem} data-done={i < sem} data-job={!!jobFor(i)} onClick={() => goTo(i)} aria-label={`Semestre ${r}`}>
                  {r}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="sm-carrera-right">
          {/* Sin "wait": al bajar rápido nunca se queda pegado un semestre viejo */}
          <motion.div key={sem} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <Semestre i={sem} animated />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Semestre({ i, animated }: { i: number; animated?: boolean }) {
  const job = jobFor(i)
  const courses = PENSUM[i].filter(c => !c.practice)
  const practice = PENSUM[i].find(c => c.practice)
  return (
    <div className="sm-sem">
      {!animated && <h3 className="sm-sem-static">Semestre {ROMAN[i]} · {PERIOD[i]}</h3>}

      {job && practice && (
        <motion.article
          className="sm-job"
          initial={animated ? { opacity: 0, x: 40, rotate: 1.5 } : false}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sm-job-head">
            <span className="sm-job-tag"><Briefcase size={13} /> Práctica en empresa</span>
            <span className="sm-job-dates">{job.dates}</span>
          </div>
          <h3>{job.company}</h3>
          <p className="sm-job-role">{job.role}</p>
          <ul>{job.did.map(d => <li key={d}>{d}</li>)}</ul>
          <div className="map-chips">{job.stack.map(t => <span key={t}>{t}</span>)}</div>
        </motion.article>
      )}

      {i === 4 && (
        <motion.div
          className="sm-event"
          initial={animated ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <FlaskConical size={15} /> Entré al semillero HORUS: después llegamos a la etapa nacional de InnovaTecNM 2025 en México.
        </motion.div>
      )}

      <p className="sm-courses-label">{job ? 'Y en el aula' : 'En el aula'}</p>
      <ul className="sm-courses">
        {courses.map((c, k) => (
          <motion.li
            key={c.name}
            initial={animated ? { opacity: 0, y: 14, scale: 0.94 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, delay: (job ? 0.2 : 0) + k * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >
            {c.name}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

/* ── 4. Paneles de lo aprendido ──────────────────────────────────── */

function Areas() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <div className="sm-areas">
        {LEARNED.map((g, i) => (
          <button
            key={g.area}
            className="sm-area"
            data-open={open === i}
            aria-expanded={open === i}
            onClick={() => setOpen(i)}
            onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setOpen(i)}
          >
            <span className="sm-area-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="sm-area-title">{g.area}</span>
            <ul className="sm-area-items">
              {g.items.map((it, k) => (
                <li key={it} style={{ transitionDelay: open === i ? `${0.15 + k * 0.05}s` : '0s' }}>{it}</li>
              ))}
            </ul>
          </button>
        ))}
      </div>
      <p className="ip-note">
        Basado en el plan de estudios oficial ·{' '}
        <a href="https://unihumboldt.edu.co/es/pregrados/facultad-de-ingenierias/ingenieria-de-software-dual" target="_blank" rel="noopener noreferrer">
          Ver pensum <ArrowUpRight size={12} />
        </a>
      </p>
    </>
  )
}

/* ── 5. Tarjetas que se inclinan ─────────────────────────────────── */

const MOVES = [
  { icon: Volleyball, title: 'Voleibol', text: 'Mi deporte: jugar en equipo y pelear cada punto.' },
  { icon: Waves, title: 'Natación', text: 'La hago desde que tengo memoria. En el agua me relajo.' },
  { icon: Dumbbell, title: 'Gym', text: 'Disciplina de todos los días.' },
  { icon: BrainCircuit, title: 'Inteligencia artificial', text: 'Construyo a Júpiter, mi propio asistente, y en el semillero HORUS hicimos un videojuego para aprender lengua de señas con visión por computadora.' },
]

function Moves() {
  return (
    <div className="sm-moves">
      {MOVES.map((m, i) => (
        <motion.div
          key={m.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <TiltCard>
            <m.icon className="sm-move-icon" size={44} strokeWidth={1.4} />
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  )
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-y * 10}deg`)
    el.style.setProperty('--ry', `${x * 12}deg`)
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }
  return (
    <div ref={ref} className="sm-move" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  )
}

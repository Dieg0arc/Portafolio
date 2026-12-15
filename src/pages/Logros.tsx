import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Award, BadgeCheck, GraduationCap, MapPin, Trophy, Users, Briefcase, FlaskConical, Rocket } from 'lucide-react'
import { siPython, siTensorflow, siOpencv } from 'simple-icons'
import { CERTS } from '../data/skills'
import TechIcon from '../components/TechIcon'

// Isla 05 · El faro. Distinta a las demás:
//   1. El haz del faro barre con el scroll e ilumina un hito a la vez.
//   2. HORUS: la foto en Pachuca, el camino del proyecto y lo que reconoce.
//   3. Certificados que se voltean para mostrar el detalle.
//   4. La cuenta regresiva al grado.
// Fuentes: CV v2, constancia y dictamen de InnovaTecNM 2025, artículo de HORUS y los PDF de certificados.

type Mark = { when: string; title: string; text: string; icon: typeof Trophy; big?: boolean }
const MARKS: Mark[] = [
  { when: '2023', icon: GraduationCap, title: 'Empecé Ingeniería de Software', text: 'Ingeniería de Software Dual en la Corporación Universitaria Alexander von Humboldt, en Armenia: estudiar y trabajar en empresas al mismo tiempo.' },
  { when: '2024', icon: Briefcase, title: 'Mi primera empresa', text: 'Financiera Cofincafe: el frontend de un sistema de eventos en Angular y TypeScript.' },
  { when: '2024', icon: FlaskConical, title: 'Entré al semillero HORUS', text: 'Investigación en deep learning y visión por computadora. Ahí nació el proyecto que me llevó a México.' },
  { when: '2025', icon: Briefcase, title: 'Dos prácticas más', text: 'Portal del Saber: gestión documental que automatiza más de 300 documentos al mes. Koop Tecnológica: el MVP de autenticación de candidatos.' },
  { when: 'Oct 2025', icon: BadgeCheck, title: 'Clasificados por el jurado', text: 'El jurado del Tecnológico Nacional de México acreditó a HORUS para la etapa nacional (dictamen 790/2025).', big: true },
  { when: 'Nov 2025', icon: Trophy, title: 'Etapa nacional en México', text: 'InnovaTecNM 2025 en Pachuca, Hidalgo: presenté HORUS en la categoría Servicios para la Salud Humana.', big: true },
  { when: '2026', icon: Rocket, title: 'Yampi.ai', text: 'Mi cuarta empresa: la web pública en Astro, Strapi como CMS e integraciones con APIs.' },
  { when: '2026', icon: Users, title: 'Mis primeros clientes', text: 'Sitios reales y en línea para CR Salón, Gregorio Rey y Golden Goal.' },
  { when: 'Dic 2026', icon: Award, title: 'Terminé la carrera', text: 'Ocho semestres, cuatro empresas y promedio de 4.1. El grado es en marzo de 2027.', big: true },
]

export default function Logros() {
  return (
    <>
      <Beam />
      <Horus />
      <Certs />
      <Countdown />
    </>
  )
}

/* ---------- 1. El haz del faro ---------- */

const SWEEP = 62 // grados a cada lado

function Beam() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const rotate = useTransform(scrollYProgress, v => `rotate(${-SWEEP + 2 * SWEEP * Math.min(1, Math.max(0, v))}deg)`)
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const i = Math.round(Math.min(1, Math.max(0, v)) * (MARKS.length - 1))
    setActive(a => (a === i ? a : i))
  })

  if (reduce) {
    return (
      <section className="ip-section">
        <p className="eyebrow">El camino</p>
        <h2 className="section-title">Lo que he logrado.</h2>
        <ol className="lg-static">
          {MARKS.map(m => <li key={m.title}><span>{m.when}</span><strong>{m.title}</strong><p>{m.text}</p></li>)}
        </ol>
      </section>
    )
  }

  const m = MARKS[active]
  const Icon = m.icon
  const goTo = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + span * (i / (MARKS.length - 1)) + 2, behavior: 'smooth' })
  }

  return (
    <section className="lg-beam" ref={ref} style={{ height: `calc(100svh + ${MARKS.length * 42}svh)` }}>
      <div className="lg-sticky">
        <div className="lg-head">
          <p className="eyebrow">El camino</p>
          <h2 className="section-title">La luz va pasando por cada logro.</h2>
        </div>

        <motion.div key={active} className="lg-card" data-big={m.big || undefined}
          initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
          <span className="lg-card-icon"><Icon size={24} /></span>
          <p className="lg-card-when">{m.when} · {String(active + 1).padStart(2, '0')}/{MARKS.length}</p>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
        </motion.div>

        <div className="lg-arc">
          <motion.div className="lg-ray" style={{ transform: rotate }} aria-hidden />
          {MARKS.map((mk, i) => {
            const a = (-SWEEP + (2 * SWEEP * i) / (MARKS.length - 1)) * (Math.PI / 180)
            return (
              <button key={mk.title} type="button" className="lg-mark" data-on={i === active || undefined} data-past={i < active || undefined}
                data-big={mk.big || undefined}
                style={{ left: `${50 + 46 * Math.sin(a)}%`, top: `${100 - 92 * Math.cos(a)}%` }}
                onClick={() => goTo(i)} aria-label={`${mk.when}: ${mk.title}`}>
                <i />
                <span>{mk.when}</span>
              </button>
            )
          })}
          <div className="lg-lamp" aria-hidden><i /></div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 2. HORUS ---------- */

const STEPS = [
  { n: '~1.000', t: 'imágenes propias', d: 'Etiquetadas en Roboflow para entrenar un modelo YOLO con señas estáticas.' },
  { n: '~100', t: 'videos de «Hola»', d: 'Para reconocer el movimiento con MediaPipe Hands y Random Forest.' },
  { n: 'En vivo', t: 'con una cámara normal', d: 'Un juego que te dice al instante si hiciste bien la seña.' },
]
const SIGNS = ['A', 'E', 'I', 'O', 'U', 'Hola']

function Horus() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()
  const [lit, setLit] = useState(0)
  useEffect(() => {
    if (!inView || reduce) return
    const t = window.setInterval(() => setLit(i => (i + 1) % SIGNS.length), 900)
    return () => clearInterval(t)
  }, [inView, reduce])

  return (
    <section className="ip-section" ref={ref}>
      <p className="eyebrow">El logro más grande</p>
      <h2 className="section-title">De Armenia a Pachuca con HORUS.</h2>
      <div className="lg-horus">
        <motion.figure className="lg-photo" initial={{ rotate: -6, y: 40, opacity: 0 }} whileInView={{ rotate: -3, y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} whileHover={{ rotate: 0, scale: 1.02 }}>
          <img src="/logros/innovatecnm.jpg" alt="Diego en InnovaTecNM 2025, en Pachuca, México" loading="lazy" />
          <figcaption><MapPin size={14} /> Pachuca, México · noviembre de 2025</figcaption>
        </motion.figure>

        <div className="lg-horus-body">
          <p className="ip-lead">
            HORUS es mi trabajo de grado con el semillero: un software que <strong>reconoce la Lengua de Señas Colombiana</strong> con
            visión por computadora, para que cualquiera la pueda aprender jugando. Lo hicimos tres estudiantes con dos asesores y
            nos llevó a la etapa nacional de InnovaTecNM 2025.
          </p>

          <div className="lg-signs" aria-label="Lo que reconoce: las cinco vocales y la palabra Hola">
            {SIGNS.map((s, i) => (
              <span key={s} data-on={(reduce || i === lit) || undefined}>{s}</span>
            ))}
          </div>

          <div className="lg-steps">
            {STEPS.map((s, i) => (
              <motion.div key={s.t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <strong>{s.n}</strong>
                <span>{s.t}</span>
                <p>{s.d}</p>
              </motion.div>
            ))}
          </div>

          <div className="lg-tags">
            {[siPython, siTensorflow, siOpencv].map(ic => <TechIcon key={ic.slug} icon={ic} size={18} />)}
            <span>YOLO · MediaPipe · Random Forest</span>
          </div>
          <p className="lg-note">El artículo científico y la ponencia del proyecto están en preparación.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Certificados ---------- */

const CERT_INFO: Record<string, { what: string; date: string; url?: string }> = {
  'Claude Code in Action': { what: 'Trabajar con Claude Code: agentes, contexto, herramientas y flujos reales de programación.', date: '7 de mayo de 2026', url: 'https://verify.skilljar.com/c/zf4fp3qwqb8y' },
  'Python Essentials 1': { what: 'Fundamentos de Python: tipos, control de flujo, funciones y manejo de errores.', date: '5 de mayo de 2026' },
  'Curso básico de RPA': { what: 'Automatización robótica de procesos: bots que hacen tareas repetitivas.', date: '2025' },
  'Scrum Foundation Professional (SFPC™)': { what: 'Marco ágil: roles, eventos, artefactos, sprints y backlog.', date: '2024' },
}

function Certs() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="ip-section">
      <p className="eyebrow">Certificados</p>
      <h2 className="section-title">Lo que he validado.</h2>
      <p className="ip-lead lg-lead">Pasa el mouse o toca una tarjeta para darle la vuelta.</p>
      <div className="lg-certs">
        {CERTS.map((c, i) => {
          const info = CERT_INFO[c.name]
          const toggle = () => setOpen(o => (o === i ? null : i))
          return (
            <motion.div key={c.name} className="lg-cert" data-open={open === i || undefined}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.1 }}
              onClick={toggle}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }}
              role="button" tabIndex={0} aria-pressed={open === i}>
              <div className="lg-cert-in">
                <div className="lg-cert-face">
                  <span className="lg-cert-seal">{c.icon ? <TechIcon icon={c.icon} size={26} /> : <Award size={26} />}</span>
                  <p className="lg-cert-org">{c.org}</p>
                  <h3>{c.name}</h3>
                  <p className="lg-cert-year">{c.year}</p>
                </div>
                <div className="lg-cert-face lg-cert-back">
                  <p className="lg-cert-org">{c.org}</p>
                  <p>{info?.what}</p>
                  <p className="lg-cert-year">Emitido: {info?.date ?? c.year}</p>
                  {info?.url && (
                    <a href={info.url} target="_blank" rel="noopener noreferrer" className="lg-cert-link" onClick={e => e.stopPropagation()}>
                      Verificar <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- 4. Cuenta regresiva ---------- */

const GRADO = new Date(2027, 2, 1)

function Countdown() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const days = Math.max(0, Math.ceil((GRADO.getTime() - Date.now()) / 86400000))
  const [n, setN] = useState(reduce ? days : 0)
  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 1400)
      setN(Math.round(days * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, days])

  return (
    <section className="ip-section">
      <div className="lg-count" ref={ref}>
        <p className="eyebrow">Lo que sigue</p>
        {days > 0 ? (
          <>
            <p className="lg-count-n">{n}</p>
            <p className="lg-count-t">días para marzo de 2027, cuando me gradúo de ingeniero de software.</p>
          </>
        ) : (
          <p className="lg-count-t">Ingeniero de software, graduado en marzo de 2027.</p>
        )}
        <a href="mailto:diegoarc.dev@gmail.com" className="pill-link">Escríbeme <ArrowUpRight size={14} /></a>
      </div>
    </section>
  )
}

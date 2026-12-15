import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE } from '../lib/constants'

// La isla de noche: todo está oscuro y el cursor es una linterna.
// Los objetos escondidos llevan a las otras páginas.
//
// Imagen nocturna generada en Gemini (1344×756). Las posiciones x/y están
// en % de la imagen, así que caen siempre sobre el objeto.

const SCENE = '/isla-noche.jpeg'

type Spot = { id: string; label: string; object: string; to: string; x: number; y: number }

const SPOTS: Spot[] = [
  { id: 'proyectos', label: 'Proyectos', object: 'El portátil', to: '/proyectos', x: 50.6, y: 54 },
  { id: 'sobre-mi', label: 'Sobre mí', object: 'La cabaña', to: '/sobre-mi', x: 25.7, y: 45.5 },
  { id: 'stack', label: 'Stack', object: 'Los postes', to: '/stack', x: 34.4, y: 26.5 },
  { id: 'logros', label: 'Logros', object: 'El cofre', to: '/logros', x: 40.4, y: 39.4 },
  { id: 'contacto', label: 'Contacto', object: 'La fogata', to: '/contacto', x: 67.3, y: 54.5 },
]

// Luces propias de la escena que se ven a través de la oscuridad (pistas)
const GLOWS = [
  { x: 52, y: 51.5, r: 2.6, c: 'rgba(150,200,255,0.45)', flicker: false }, // pantalla
  { x: 67.3, y: 55, r: 5, c: 'rgba(255,150,60,0.65)', flicker: true },  // fogata
  { x: 27.2, y: 47, r: 2.4, c: 'rgba(255,170,80,0.4)', flicker: false }, // ventana cabaña
]

const RADIUS = 230 // radio de la luz en px

export default function IslandNight() {
  const stageRef = useRef<HTMLDivElement>(null)
  const spotRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const target = useRef({ x: 0.5, y: 0.45, active: false })
  const [found, setFound] = useState<Set<string>>(new Set())
  const foundRef = useRef(found)
  const [touch] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let cx = 0.5, cy = 0.45
    const t0 = performance.now()

    const tick = (now: number) => {
      const rect = stage.getBoundingClientRect()
      let tx = target.current.x, ty = target.current.y
      // Mientras nadie la mueva, la luz deambula sola para invitar a jugar
      if (!target.current.active && !reduce) {
        const t = (now - t0) / 1000
        tx = 0.5 + Math.sin(t * 0.45) * 0.22
        ty = 0.42 + Math.sin(t * 0.7) * 0.12
      }
      const k = reduce ? 1 : 0.14
      cx += (tx - cx) * k
      cy += (ty - cy) * k
      stage.style.setProperty('--lx', `${cx * rect.width}px`)
      stage.style.setProperty('--ly', `${cy * rect.height}px`)

      // Solo se enciende el objeto más cercano a la luz (nunca varias etiquetas a la vez)
      let near = -1, best = RADIUS * 0.6
      SPOTS.forEach((s, i) => {
        const d = Math.hypot((s.x / 100 - cx) * rect.width, (s.y / 100 - cy) * rect.height)
        if (d < best) { best = d; near = i }
      })
      SPOTS.forEach((_, i) => {
        const el = spotRefs.current[i]
        if (el) el.dataset.lit = String(i === near)
      })
      if (near >= 0 && target.current.active && !foundRef.current.has(SPOTS[near].id)) {
        const next = new Set(foundRef.current).add(SPOTS[near].id)
        foundRef.current = next
        setFound(next)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const move = (e: React.PointerEvent) => {
    const rect = stageRef.current!.getBoundingClientRect()
    target.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    }
  }

  const all = found.size === SPOTS.length

  return (
    <section id="explora" aria-labelledby="explora-title" style={{ background: 'linear-gradient(to bottom, #0b1020, #050403 40%)', padding: 'clamp(4rem, 9vw, 8rem) 1rem' }}>
      <div
        style={{
          display: 'flex', flexWrap: 'wrap', gap: '1.5rem',
          justifyContent: 'space-between', alignItems: 'flex-end',
          padding: '0 clamp(0.25rem, 5vw, 5rem)', marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
        }}
      >
        <div>
          <p className="eyebrow">La fogata · Explora la isla</p>
          <h2
            id="explora-title"
            style={{
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 4.6vw, 4.25rem)',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              maxWidth: '16ch',
            }}
          >
            Cada rincón guarda algo.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.6rem' }}>
          <p style={{ fontSize: '0.875rem', color: 'rgba(237,234,219,0.55)', textAlign: 'right', maxWidth: '30ch' }}>
            {touch ? 'Toca la isla para iluminarla.' : 'Mueve la luz con el cursor.'} Haz clic en lo que encuentres.
          </p>
          <div className="found-counter" aria-live="polite">
            <span style={{ display: 'flex', gap: '0.3rem' }}>
              {SPOTS.map(s => (
                <span key={s.id} className="found-dot" data-on={found.has(s.id)} />
              ))}
            </span>
            {all ? '¡Encontraste todo!' : `${found.size} de ${SPOTS.length} encontrados`}
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className="island-stage"
        data-touch={touch}
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => { target.current.active = false }}
      >
        <img
          src={SCENE}
          alt=""
          loading="lazy"
          draggable={false}
          className="island-img"
        />
        <div className="island-dark" aria-hidden="true" />
        {GLOWS.map((g, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="island-glow"
            data-flicker={g.flicker}
            style={{ left: `${g.x}%`, top: `${g.y}%`, width: `${g.r * 2}%`, background: `radial-gradient(closest-side, ${g.c}, transparent)` }}
          />
        ))}
        <div className="island-warm" aria-hidden="true" />

        {SPOTS.map((s, i) => (
          <Link
            key={s.id}
            to={s.to}
            ref={el => { spotRefs.current[i] = el }}
            className="island-spot"
            data-found={found.has(s.id)}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={`${s.label} — ${s.object}`}
          >
            <span className="island-spot-ring" />
            <span className="island-spot-label">
              <small>{s.object}</small>
              {s.label} →
            </span>
          </Link>
        ))}

        <AnimatePresence>
          {all && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="island-toast"
            >
              Ya conoces toda la isla. Elige por dónde empezar.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

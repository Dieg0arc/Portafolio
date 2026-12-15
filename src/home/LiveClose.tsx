import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

// Cierre: Armenia en vivo (hora y clima) y un llamado final con un botón
// que se pega al cursor como un imán.

const WEATHER: Record<number, string> = {
  0: 'Despejado', 1: 'Casi despejado', 2: 'Parcialmente nublado', 3: 'Nublado',
  45: 'Neblina', 48: 'Neblina', 51: 'Llovizna', 53: 'Llovizna', 55: 'Llovizna',
  61: 'Lluvia suave', 63: 'Lluvia', 65: 'Lluvia fuerte', 80: 'Chubascos', 81: 'Chubascos',
  82: 'Aguacero', 95: 'Tormenta', 96: 'Tormenta', 99: 'Tormenta',
}

function useArmeniaClock() {
  const fmt = () => new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

function useArmeniaWeather() {
  const [w, setW] = useState<{ temp: number; text: string } | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    fetch('https://api.open-meteo.com/v1/forecast?latitude=4.5339&longitude=-75.6811&current=temperature_2m,weather_code&timezone=America%2FBogota', { signal: ctrl.signal })
      .then(r => r.json())
      .then(d => setW({ temp: Math.round(d.current.temperature_2m), text: WEATHER[d.current.weather_code] ?? 'Clima variable' }))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])
  return w
}

function MagneticButton({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 })
  return (
    <motion.a
      ref={ref}
      href={href}
      className="magnet"
      style={{ x: sx, y: sy }}
      onPointerMove={e => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.a>
  )
}

export default function LiveClose() {
  const time = useArmeniaClock()
  const weather = useArmeniaWeather()

  return (
    <section aria-labelledby="cierre-title" style={{ background: '#050403', padding: 'clamp(3rem, 7vw, 6rem) clamp(1.25rem, 6vw, 6rem) 2rem' }}>
      <div className="live-strip">
        <span className="live-item"><span className="live-dot" /> Disponible para proyectos</span>
        <span className="live-item">Armenia, Quindío</span>
        <span className="live-item" style={{ fontVariantNumeric: 'tabular-nums' }}>{time}</span>
        <span className="live-item">{weather ? `${weather.temp}° · ${weather.text}` : 'Consultando el clima…'}</span>
      </div>

      <div style={{ padding: 'clamp(4rem, 10vw, 9rem) 0 clamp(3rem, 7vw, 6rem)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'clamp(2rem, 4vw, 3rem)' }}>
        <h2
          id="cierre-title"
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(3rem, 10vw, 10rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.055em',
          }}
        >
          ¿Construimos<br />algo <span style={{ color: '#c8903a' }}>juntos?</span>
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <MagneticButton href="mailto:diegoarc.dev@gmail.com">
            Escríbeme <span className="magnet-circle"><ArrowUpRight size={18} /></span>
          </MagneticButton>
          <a href="https://github.com/Dieg0arc" target="_blank" rel="noopener noreferrer" className="pill-link">
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid #2c2924', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.8125rem', color: 'rgba(237,234,219,0.45)' }}>
        <span>© {new Date().getFullYear()} Diego Ramírez</span>
        <span>Hecho a mano en Armenia, Colombia</span>
      </footer>
    </section>
  )
}

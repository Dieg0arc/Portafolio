import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Hero from '../components/Hero'
import { CloudLayer, MAP_SKY } from './clouds'

// El hero se queda fijo mientras haces scroll: la cámara se acerca a la isla
// y una capa de nubes sube hasta cubrir la pantalla. Se siente como lanzarse
// desde el acantilado. El hero en sí no cambia.

export default function HeroDive() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const scale = useTransform(p, [0, 1], [1, 1.32])
  const dim = useTransform(p, [0, 0.7], [0, 0.45])
  const backY = useTransform(p, [0.05, 0.75], ['105%', '-5%'])
  const frontY = useTransform(p, [0.12, 0.92], ['115%', '-25%'])
  // al final quedan las mismas nubes doradas con las que arranca el mapa
  const toNight = useTransform(p, v => Math.min(1, Math.max(0, (v - 0.8) / 0.2)))
  const nightBack = useTransform(p, () => '-5%')
  const nightFront = useTransform(p, () => '-25%')
  // mientras es transparente no se dibuja (en el celular pesaba aunque no se viera)
  const nightVis = useTransform(toNight, v => (v > 0 ? 'visible' : 'hidden'))

  if (reduce) return <Hero />

  return (
    <div ref={ref} style={{ height: '240vh', position: 'relative', zIndex: 1 }}>
      {/* Alto "grande" (lvh): cuando el celular esconde la barra de direcciones
          las nubes siguen tapando hasta abajo, sin una franja negra. El hero
          sigue midiendo el alto visible (svh), así nada queda debajo de la barra. */}
      <motion.div className="hero-dive-stage" style={{ position: 'sticky', top: 0, overflow: 'hidden', background: '#000' }}>
        {/* capa propia en la tarjeta gráfica: el zoom no vuelve a pintar el video en cada cuadro */}
        <motion.div style={{ scale, transformOrigin: '50% 58%', height: '100svh', willChange: 'transform' }}>
          <Hero />
        </motion.div>

        <motion.div style={{ position: 'absolute', inset: 0, background: '#000', opacity: dim, pointerEvents: 'none' }} />

        <CloudLayer layer="back" y={backY} />
        <CloudLayer layer="front" y={frontY} />

        <motion.div style={{ position: 'absolute', inset: 0, opacity: toNight, visibility: nightVis, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, background: MAP_SKY }} />
          <CloudLayer layer="back" y={nightBack} />
          <CloudLayer layer="front" y={nightFront} />
        </motion.div>

      </motion.div>
    </div>
  )
}

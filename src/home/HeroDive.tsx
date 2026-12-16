import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Hero from '../components/Hero'
import { CloudLayer, MAP_SKY } from './clouds'

// El hero se queda fijo mientras haces scroll: la cámara se acerca a la isla
// y una capa de nubes sube hasta cubrir la pantalla. Se siente como lanzarse
// desde el acantilado. El hero en sí no cambia.

export default function HeroDive() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  // en el celular el hero es más bajo: las nubes ya asoman debajo de él
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const scale = useTransform(p, [0, 1], [1, 1.32])
  const dim = useTransform(p, [0, 0.7], [0, 0.45])
  const backY = useTransform(p, [0.05, 0.75], [mobile ? '41%' : '105%', '-5%'])
  const frontY = useTransform(p, [0.12, 0.92], [mobile ? '52%' : '115%', '-25%'])
  // al final quedan las mismas nubes doradas con las que arranca el mapa
  const toNight = useTransform(p, v => Math.min(1, Math.max(0, (v - 0.8) / 0.2)))
  const nightBack = useTransform(p, () => '-5%')
  const nightFront = useTransform(p, () => '-25%')

  if (reduce) return <Hero />

  return (
    <div ref={ref} style={{ height: '240vh', position: 'relative', zIndex: 1 }}>
      <motion.div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', background: mobile ? MAP_SKY : undefined }}>
        <motion.div style={{ scale, transformOrigin: '50% 58%', height: '100%' }}>
          <Hero />
        </motion.div>

        <motion.div style={{ position: 'absolute', inset: 0, background: '#000', opacity: dim, pointerEvents: 'none' }} />

        <CloudLayer layer="back" y={backY} />
        <CloudLayer layer="front" y={frontY} />

        <motion.div style={{ position: 'absolute', inset: 0, opacity: toNight, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, background: MAP_SKY }} />
          <CloudLayer layer="back" y={nightBack} />
          <CloudLayer layer="front" y={nightFront} />
        </motion.div>

      </motion.div>
    </div>
  )
}

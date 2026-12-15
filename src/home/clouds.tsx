import { motion, useTransform, type MotionValue } from 'framer-motion'

// Capa de nubes para las transiciones (hero → islas → vista final).
// Es una imagen real recortada del "mar de nubes" (misma luz que el hero), con
// los bordes de arriba y abajo difuminados. Una imagen cuesta muchísimo menos
// que dibujar nubes con filtros, y se ve mejor.

/** Color del cielo detrás de las nubes: el hero termina con este mismo fondo */
export const MAP_SKY = '#2a1e16'

export function CloudLayer({ layer, y }: { layer: 'back' | 'front'; y: MotionValue<string> }) {
  const back = layer === 'back'
  // fuera de pantalla no se dibuja (ahorra memoria de la tarjeta gráfica)
  const visibility = useTransform(y, v => { const n = parseFloat(v); return n > 99 || n < -160 ? 'hidden' : 'visible' })
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10%', width: '120%', height: '160%', top: 0, y, visibility, pointerEvents: 'none' }}
    >
      <img
        src="/islas/nubes-capa.webp"
        alt=""
        draggable={false}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: back ? '30% 50%' : '60% 50%',
          transform: back ? 'scaleX(-1)' : undefined,
          filter: back ? 'brightness(0.72)' : undefined,
        }}
      />
    </motion.div>
  )
}

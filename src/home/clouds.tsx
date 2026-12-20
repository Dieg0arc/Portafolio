import { motion, useTransform, type MotionValue } from 'framer-motion'

// Capa de nubes para las transiciones (hero → islas → vista final).
// Es una imagen real recortada del "mar de nubes" (misma luz que el hero), con
// los bordes de arriba y abajo difuminados. Una imagen cuesta muchísimo menos
// que dibujar nubes con filtros, y se ve mejor.

// La capa de atrás usa su propia imagen, ya volteada y oscurecida: así no hace
// falta un filtro CSS, que el celular tendría que recalcular en cada cuadro.
const CLOUD_IMGS = ['/islas/nubes-capa.webp', '/islas/nubes-capa-atras.webp']

// Se decodifican apenas carga este archivo (antes de que aparezcan): si no, el
// celular las decodifica en el mismo cuadro en que empiezan a subir y da un tirón.
CLOUD_IMGS.forEach(src => { const im = new Image(); im.src = src; im.decode?.().catch(() => {}) })

function CloudImg({ back }: { back: boolean }) {
  return (
    <img
      src={back ? CLOUD_IMGS[1] : CLOUD_IMGS[0]}
      alt=""
      draggable={false}
      decoding="async"
      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: back ? '70% 50%' : '60% 50%' }}
    />
  )
}

/** Color del cielo detrás de las nubes: el hero termina con este mismo fondo */
export const MAP_SKY = '#2a1e16'

export function CloudLayer({ layer, y }: { layer: 'back' | 'front'; y: MotionValue<string> }) {
  const back = layer === 'back'
  // fuera de pantalla no se dibuja (ahorra memoria de la tarjeta gráfica)
  const visibility = useTransform(y, v => { const n = parseFloat(v); return n > 99 || n < -160 ? 'hidden' : 'visible' })
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10%', width: '120%', height: '160%', top: 0, y, visibility, pointerEvents: 'none', willChange: 'transform' }}
    >
      <CloudImg back={back} />
    </motion.div>
  )
}

/** Telón de nubes: sube como una capa normal y luego se abre por la mitad
 *  (la mitad izquierda se va a la izquierda y la derecha a la derecha).
 *  Las dos mitades se traslapan con bordes suaves, así cerrado no deja rendija. */
export function CloudCurtain({ layer, y, open }: { layer: 'back' | 'front'; y: MotionValue<string>; open: MotionValue<number> }) {
  const back = layer === 'back'
  const visibility = useTransform([y, open] as MotionValue[], ([v, o]) => {
    const n = parseFloat(v as string)
    return n > 99 || (o as number) > 0.995 ? 'hidden' : 'visible'
  })
  const leftX = useTransform(open, o => `${-o * (back ? 62 : 75)}%`)
  const rightX = useTransform(open, o => `${o * (back ? 62 : 75)}%`)
  const half = (side: 'left' | 'right', x: MotionValue<string>) => (
    <motion.div className={`cloud-half cloud-half-${side}`} style={{ x }}>
      <CloudImg back={back} />
    </motion.div>
  )
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10%', width: '120%', height: '160%', top: 0, y, visibility, pointerEvents: 'none' }}
    >
      {half('left', leftX)}
      {half('right', rightX)}
    </motion.div>
  )
}

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid } from 'lucide-react'
import { ISLANDS, ISLAND_BOX as BOX } from '../data/islands'
import { CloudLayer, CloudCurtain, MAP_SKY } from './clouds'
import IslandSpots from './IslandSpots'
import { EASE } from '../lib/constants'

// El pasillo en el cielo. Al hacer scroll avanzas HACIA ADELANTE: las islas
// vienen hacia ti, una a la derecha y la siguiente a la izquierda; cada una se
// detiene a tu lado para que la veas y luego pasa. Al final suben las nubes y
// aparecen todas juntas, "acostaditas", con el letrero "Este soy yo".
//
// Cómo funciona: cada isla está a una distancia (z) en el pasillo. La cámara
// avanza por z y cada isla se dibuja con perspectiva: tamaño = P / distancia.

const VH_PER_UNIT = 75
const INTRO = 1.1
const TRAVEL = 1.15
const HOLD = 1.0
const EXIT = 1.2
const OUTRO = 1.8

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const rnd = (i: number, n: number) => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v) }

// Cambiar el orden de capas en cada cuadro obliga al navegador a reordenar todo:
// solo se escribe cuando el orden de verdad cambia (de a 50 unidades basta).
function setZ(el: HTMLElement, z: number) {
  const v = String(Math.round(z / 50))
  if (el.dataset.z !== v) { el.dataset.z = v; el.style.zIndex = v }
}

type Seg = { kind: 'hold' | 'travel'; units: number; from: number; to: number; stop: number }

// En el celular la barra de direcciones se esconde al empezar a bajar (y vuelve
// al subir): eso dispara "resize" solo con el alto un poco distinto. Recalcular
// todo el pasillo en ese instante costaba ~130 ms (un tirón justo al arrancar).
// Solo se recalcula si cambia el ancho o el alto cambia de verdad (girar el celular).
function useViewport() {
  const [v, setV] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  useEffect(() => {
    const on = () => setV(prev => {
      const w = window.innerWidth, h = window.innerHeight
      if (w === prev.w && Math.abs(h - prev.h) < prev.h * 0.25) return prev
      return { w, h }
    })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

// En cada parada la cámara no se congela: sigue avanzando despacito (fracción de F)
const DRIFT = 0.07

// Nubes que pasan a tu lado mientras avanzas (posición en el pasillo, 0..1 en z)
const PUFFS = Array.from({ length: 16 }, (_, i) => ({
  x: (rnd(i, 1) - 0.5) * 3.2,   // en anchos de pantalla
  y: 0.1 + rnd(i, 2) * 0.55,    // debajo del horizonte (en altos de pantalla)
  z: rnd(i, 3),
  w: 0.7 + rnd(i, 4) * 0.9,
  a: 0.35 + rnd(i, 5) * 0.4,
}))

// Posición de cada isla en la vista final "acostadita" (en % de la pantalla)
// En el celular: cuadrícula limpia 2 + 2 + 1, islas del mismo tamaño y sin pisarse
const DIORAMA_MOBILE = [
  { x: 27, y: 45, s: 0.48 },
  { x: 73, y: 45, s: 0.48 },
  { x: 27, y: 66, s: 0.48 },
  { x: 73, y: 66, s: 0.48 },
  { x: 50, y: 86.5, s: 0.48 },
]

const DIORAMA = [
  { x: 19, y: 74, s: 0.29 },
  { x: 50, y: 77, s: 0.31 },
  { x: 81, y: 74, s: 0.29 },
  { x: 33, y: 53, s: 0.22 },
  { x: 67, y: 53, s: 0.22 },
]

function Birds() {
  return (
    <div className="map-birds" aria-hidden="true">
      {[0, 1, 2].map(g => (
        <svg key={g} className="map-bird-group" style={{ top: `${14 + g * 16}%`, animationDelay: `${g * -9}s`, animationDuration: `${26 + g * 7}s` }} width="90" height="40" viewBox="0 0 90 40">
          {[[10, 20], [32, 10], [52, 24], [70, 14]].slice(0, 2 + g).map(([x, y], k) => (
            <path key={k} className="map-bird" style={{ animationDelay: `${k * 0.15}s` }} d={`M${x - 8} ${y} q4 -5 8 0 q4 -5 8 0`} />
          ))}
        </svg>
      ))}
    </div>
  )
}

export default function SkyCorridor() {
  const ref = useRef<HTMLElement>(null)
  const islandRefs = useRef<(HTMLDivElement | null)[]>([])
  const puffRefs = useRef<(HTMLSpanElement | null)[]>([])
  const backdropRef = useRef<HTMLImageElement>(null)
  const vp = useViewport()
  const mobile = vp.w < 760
  const reduce = useReducedMotion()
  const n = ISLANDS.length

  // Geometría del pasillo según el tamaño de la pantalla
  const g = useMemo(() => {
    const P = mobile ? vp.h * 0.7 : vp.w * 0.8          // "lente" de la cámara
    const sStop = mobile ? 0.78 : 0.8                    // tamaño de la isla en la parada (lejos: no te metes en ella)
    const F = P / sStop                                  // distancia a la que te detienes junto a una isla
    const D = F * 3                                      // distancia entre islas
    const BW = mobile ? vp.w * 0.98 : vp.w * 0.64         // ancho de la caja de la isla a escala 1
    return {
      P, F, D, BW, BH: BW * (BOX.h / BOX.w), sStop,
      cx: vp.w / 2,
      cy: mobile ? vp.h * 0.33 : vp.h * 0.44,             // horizonte
      side: mobile ? vp.w * 0.55 : vp.w * 0.6,           // qué tan a la derecha/izquierda queda cada isla (zigzag)
      look: mobile ? 0 : vp.w * 0.2,                     // dónde queda la isla en pantalla cuando la miras
      drop: mobile ? vp.h * 0.02 : vp.h * 0.07,          // las islas quedan un poco debajo de tus ojos
      far: F * 6,
    }
  }, [vp.w, vp.h, mobile])

  const islandZ = (i: number) => (i + 1) * g.D
  const focus = (i: number) => islandZ(i) - g.F
  const endZ = islandZ(n - 1) + g.F * 0.6
  // Hacia dónde mira la cámara en cada parada (en px de pantalla): gira a la
  // derecha para ver una isla, a la izquierda para la siguiente… zigzag.
  const yawOf = (i: number) => {
    if (i < 0 || i >= n) return 0
    const dir = i % 2 === 0 ? 1 : -1
    return dir * (g.side * g.sStop - g.look)
  }

  // Línea de tiempo: intro → (volar, detenerse) × islas → salir → vista final
  const { segs, total, stopsAt } = useMemo(() => {
    const list: Seg[] = [{ kind: 'hold', units: INTRO, from: 0, to: 0, stop: -1 }]
    let prev = 0
    const dr = g.F * DRIFT
    ISLANDS.forEach((_, i) => {
      list.push({ kind: 'travel', units: TRAVEL, from: prev, to: focus(i) - dr, stop: i })
      list.push({ kind: 'hold', units: HOLD, from: focus(i) - dr, to: focus(i) + dr, stop: i })
      prev = focus(i) + dr
    })
    list.push({ kind: 'travel', units: EXIT, from: prev, to: endZ, stop: n })
    list.push({ kind: 'hold', units: OUTRO, from: endZ, to: endZ, stop: n })
    const tot = list.reduce((a, s) => a + s.units, 0)
    const at: number[] = []
    let acc = 0
    list.forEach(s => { if (s.kind === 'hold') at.push((acc + s.units * 0.5) / tot); acc += s.units })
    return { segs: list, total: tot, stopsAt: at }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g])

  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // La rueda del mouse avanza a saltos; el resorte hace que la cámara se deslice entre salto y salto
  const smooth = useSpring(raw, { stiffness: 120, damping: 26, mass: 0.6, restDelta: 0.00002 })
  const p = reduce ? raw : smooth
  // El pasillo está debajo del final del hero (margen -100vh) pero invisible hasta
  // el instante en que el hero termina. En ese instante los dos muestran el mismo
  // cielo con las mismas nubes, así que el cambio no se nota.
  const { scrollYProgress: entering } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  // (0.001 y no 0: así el navegador ya lo tiene dibujado y el cambio es instantáneo)
  const shown = useTransform(entering, v => (reduce || v >= 0.999 ? 1 : 0.001))
  // Antes de eso ni se dibuja: solo se prepara en el último tramo del hero, así
  // el celular no pinta las islas mientras tú sigues viendo las nubes del hero.
  const prepared = useTransform(entering, v => (reduce || v >= 0.85 ? 'visible' : 'hidden'))

  const sample = useCallback((v: number) => {
    let u = clamp01(v) * total
    for (const s of segs) {
      if (u <= s.units) {
        const r = u / s.units
        // viajar: arranca y frena suave · parada: avanza parejo y lento (no se siente trabado)
        return { cam: s.from + (s.to - s.from) * (s.kind === 'hold' ? r : easeInOut(r)), seg: s, r }
      }
      u -= s.units
    }
    const last = segs[segs.length - 1]
    return { cam: last.to, seg: last, r: 1 }
  }, [segs, total])

  // Dibuja cada isla y cada nube con perspectiva (directo al DOM: rápido)
  const render = useCallback((v: number) => {
    const { cam, seg, r } = sample(v)
    // giro de la cámara: quieta en cada parada, gira suave mientras avanza
    let yaw = 0
    if (seg.kind === 'hold') yaw = yawOf(seg.stop)
    else {
      const from = seg.stop >= n ? n - 1 : seg.stop - 1
      yaw = yawOf(from) + (yawOf(seg.stop) - yawOf(from)) * easeInOut(r)
    }
    ISLANDS.forEach((it, i) => {
      const el = islandRefs.current[i]
      if (!el) return
      const d = islandZ(i) - cam
      if (d < g.F * 0.42) { el.style.opacity = '0'; el.style.visibility = 'hidden'; return }
      const s = g.P / d
      const dir = i % 2 === 0 ? 1 : -1
      const x = g.cx + dir * g.side * s - yaw
      const y = g.cy + g.drop * s
      const ax = it.cut?.ax ?? BOX.ax
      const ay = it.cut?.ay ?? BOX.ay
      const fog = clamp01((g.far - d) / (g.F * 2))
      const near = clamp01((d - g.F * 0.42) / (g.F * 0.38))
      el.style.visibility = 'visible'
      el.style.opacity = String(fog * near)
      setZ(el, 100000 - d)
      el.style.transform = `translate3d(${x - ax * g.BW * s}px, ${y - ay * g.BH * s}px, 0) scale(${s})`
    })
    const span = endZ + g.F
    PUFFS.forEach((c, i) => {
      const el = puffRefs.current[i]
      if (!el) return
      const d = c.z * span + g.F * 0.6 - cam
      if (d < g.F * 0.5) { el.style.opacity = '0'; el.style.visibility = 'hidden'; return }
      const s = g.P / d
      const w = c.w * vp.w
      el.style.visibility = 'visible'
      el.style.opacity = String(c.a * clamp01((g.far - d) / (g.F * 2)) * clamp01((d - g.F * 0.5) / (g.F * 0.45)))
      setZ(el, 100000 - d)
      el.style.transform = `translate3d(${g.cx + c.x * vp.w * s - yaw - (w * s) / 2}px, ${g.cy + c.y * vp.h * s - (w * 0.32 * s) / 2}px, 0) scale(${s})`
      const wpx = `${w}px`
      if (el.style.width !== wpx) { el.style.width = wpx; el.style.height = `${w * 0.32}px` }
    })
    if (backdropRef.current) {
      // avanzar = el fondo se acerca muy despacio
      // al girar, el fondo (lejísimos) se corre un poco al otro lado
      backdropRef.current.style.transform = `translate3d(${-yaw * 0.35}px, 0, 0) scale(${1.3 + 0.18 * clamp01(cam / endZ)})`
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sample, g, endZ, vp.w, vp.h])

  useLayoutEffect(() => { render(p.get()) }, [render, p])

  // Decodifica todas las islas para que ninguna dé un tirón al aparecer, pero
  // después de que cargó la página: así no le quitan red ni CPU al video y a
  // las nubes del hero justo cuando el celular está arrancando.
  useEffect(() => {
    let idle = 0
    const decode = () => ISLANDS.forEach(it => { const im = new Image(); im.src = it.cut?.img ?? it.img; im.decode?.().catch(() => {}) })
    const later = () => { idle = window.setTimeout(decode, 400) }
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })
    return () => { window.removeEventListener('load', later); clearTimeout(idle) }
  }, [])

  const [stop, setStop] = useState(-1)
  // Mientras vuela: hacia qué isla va (para decir «Volando a…»)
  const [flying, setFlying] = useState<number | null>(null)
  useMotionValueEvent(p, 'change', v => {
    render(v)
    const { seg, r } = sample(v)
    const next = seg.kind === 'hold' ? seg.stop : -2
    setStop(s => (s === next ? s : next))
    const fly = seg.kind === 'travel' && seg.stop < n && r > 0.08 && r < 0.85 ? seg.stop : null
    setFlying(f => (f === fly ? f : fly))
  })
  // La isla que va «en curso»
  const current = stop === n ? -1 : stop >= 0 ? stop : flying ?? -1
  // Le dice al menú de arriba qué isla estás viendo (se pinta en blanco)
  useEffect(() => {
    const to = current >= 0 ? ISLANDS[current].to : null
    window.dispatchEvent(new CustomEvent('island-focus', { detail: to }))
  }, [current])
  useEffect(() => () => { window.dispatchEvent(new CustomEvent('island-focus', { detail: null })) }, [])

  // Nubes de entrada: las mismas del final del hero, que ahora se abren
  const introShare = (INTRO * 0.8) / total
  const k = (v: number, end: number) => clamp01(v / end)
  const inFrontY = useTransform(p, v => `${-25 - 150 * k(v, introShare)}%`)
  const inBackY = useTransform(p, v => `${-5 - 145 * k(v, introShare * 0.8)}%`)
  const inSolid = useTransform(p, v => 1 - k(v, introShare * 0.3))

  const exitStart = 1 - (EXIT + OUTRO) / total
  const exitEnd = 1 - OUTRO / total
  const outClear = exitEnd + (OUTRO * 0.45) / total
  // Las nubes suben hasta tapar todo y se quedan; luego se abren por la mitad como un telón
  const outY = (cover: number) => (v: number) => {
    if (v < exitStart) return '120%'
    if (v < exitEnd) return `${120 + (cover - 120) * easeInOut((v - exitStart) / (exitEnd - exitStart))}%`
    return `${cover}%`
  }
  const outFrontY = useTransform(p, outY(-25))
  const outBackY = useTransform(p, outY(-5))
  const openAt = (lag: number) => (v: number) => easeInOut(clamp01((v - exitEnd - lag) / (outClear - exitEnd)))
  const openFront = useTransform(p, openAt(0))
  const openBack = useTransform(p, openAt((OUTRO * 0.06) / total))
  // Las islas se acercan un poquito mientras se abre el telón
  const finalScale = useTransform(p, v => 1.1 - 0.1 * openAt(0)(v))
  const corridorOpacity = useTransform(p, v => (v < exitEnd ? 1 : 0))
  const finalOpacity = useTransform(p, v => (v < exitEnd ? 0 : 1))

  const island = stop >= 0 && stop < n ? ISLANDS[stop] : null

  const goTo = (i: number) => {
    const el = ref.current!
    const at = stopsAt[i + 1]
    window.scrollTo({ top: el.offsetTop + at * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }
  const goToAll = () => goTo(n)

  return (
    <section
      ref={ref}
      id="mapa"
      aria-label="Recorrido por las islas"
      style={{ height: `${total * VH_PER_UNIT + 100}vh`, position: 'relative', zIndex: 2, marginTop: reduce ? 0 : '-100vh' }}
    >
      <motion.div className="map-sticky" style={{ opacity: shown, visibility: prepared }}>
        <img ref={backdropRef} src="/islas/mar-nubes.jpg" alt="" aria-hidden="true" className="sky-backdrop" />
        <div className="map-shade" aria-hidden="true" />

        {/* el pasillo: islas y nubes en profundidad */}
        <motion.div className="sky-corridor" style={{ opacity: corridorOpacity }}>
          {PUFFS.map((_, i) => (
            <span key={i} ref={el => { puffRefs.current[i] = el }} className="sky-puff" />
          ))}
          {ISLANDS.map((it, i) => {
            const spots = it.cut?.spots ?? it.spots
            const fx = it.cut?.fx
            const fxStyle = fx ? { left: `${fx.x}%`, top: `${fx.y}%` } : undefined
            return (
              <div
                key={it.id}
                ref={el => { islandRefs.current[i] = el }}
                className="sky-island"
                data-active={stop === i}
                style={{ width: g.BW, height: g.BH }}
              >
                <img src={it.cut?.img ?? it.img} alt="" draggable={false} fetchPriority="low" decoding="async" />
                {it.effect === 'planet' && <span className="fx-planet" style={fxStyle} aria-hidden="true" />}
                {it.effect === 'beam' && stop === i && <span className="fx-beam" style={fxStyle} aria-hidden="true" />}
                {stop === i && spots && <IslandSpots spots={spots} />}
              </div>
            )
          })}
        </motion.div>

        {/* vista final: todas las islas "acostaditas" */}
        <motion.div className="sky-final" style={{ opacity: finalOpacity, scale: finalScale }} data-on={stop === n}>
          <div className="sky-final-sign">
            <h2>Este soy yo.</h2>
            <p>Diego Ramírez · 20 años · Ingeniero de Software · Armenia, Colombia</p>
            <div className="map-outro-actions">
              <a href="mailto:diegoarc.dev@gmail.com" className="chapter-cta">Escríbeme <ArrowUpRight size={15} /></a>
            </div>
          </div>
          {ISLANDS.map((it, i) => {
            const d = (mobile ? DIORAMA_MOBILE : DIORAMA)[i]
            return (
              <Link
                key={it.id}
                to={it.to}
                className="sky-final-island"
                style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.s * 100}vw`, zIndex: Math.round(d.y), animationDelay: `${i * -1.3}s` }}
              >
                <img src={it.cut?.img ?? it.img} alt="" draggable={false} fetchPriority="low" decoding="async" />
                <span className="map-tag" data-show="true"><small>{it.n}</small> {it.title}</span>
              </Link>
            )
          })}
        </motion.div>

        <motion.div style={{ opacity: corridorOpacity }}><Birds /></motion.div>
        <div className="map-film" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {stop === -1 && (
            <motion.div
              key="intro"
              className="map-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="eyebrow">Mi mundo</p>
              <h2>Cada isla es una parte de mí.</h2>
              <p>Son {n} islas. Baja y el cielo te lleva de una en una; en cada parada puedes entrar a conocerla.</p>
              <button type="button" className="map-skip" onClick={goToAll}><LayoutGrid size={14} /> Ver las {n} islas de una vez</button>
            </motion.div>
          )}

          {island && (
            <motion.div
              key={island.id}
              className="chapter-card map-card"
              data-side={stop % 2 === 0 ? 'left' : 'right'}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <p className="chapter-meta"><span>Isla {stop + 1} de {n}</span> · {island.place}</p>
              <h2 className="chapter-title">{island.title}</h2>
              <p className="chapter-text">{island.summary}</p>
              <div className="map-chips">
                {island.highlights.map(h => <span key={h}>{h}</span>)}
              </div>
              <div className="chapter-actions">
                <Link to={island.to} className="chapter-cta">
                  Entrar a la isla <ArrowRight size={15} />
                </Link>
                {island.spots && <span className="chapter-hint map-hint-spots">✦ Toca los objetos</span>}
              </div>
              <p className="map-next">
                <ChevronDown size={15} />
                {stop < n - 1 ? <>Sigue bajando: <strong>{ISLANDS[stop + 1].title}</strong></> : <>Sigue bajando para verlas todas juntas</>}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Volando entre islas (y, al empezar, la flecha de «baja») */}
        <AnimatePresence>
            {stop === -1 && (
              <motion.div key="cue" className="map-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.4 }} aria-hidden="true">
                <span>Baja para empezar el viaje</span>
                <ChevronDown size={22} />
              </motion.div>
            )}

          {flying !== null && (
            <motion.p key={`fly${flying}`} className="map-flying" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              Volando a <strong>{ISLANDS[flying].title}</strong>…
            </motion.p>
          )}
        </AnimatePresence>

        <nav className="map-rail" aria-label="Islas" data-hide={stop === n}>
          {ISLANDS.map((it, i) => (
            <button key={it.id} type="button" data-on={stop === i} onClick={() => goTo(i)}>
              <span className="map-rail-label">{it.title}</span>
              <span className="map-rail-dot" />
            </button>
          ))}
        </nav>

        {/* nubes: las del hero que se abren y las que suben antes de la vista final */}
        <motion.div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: MAP_SKY, opacity: inSolid, pointerEvents: 'none' }} />
        <CloudLayer layer="back" y={inBackY} />
        <CloudLayer layer="front" y={inFrontY} />
        <CloudCurtain layer="back" y={outBackY} open={openBack} />
        <CloudCurtain layer="front" y={outFrontY} open={openFront} />
      </motion.div>
    </section>
  )
}

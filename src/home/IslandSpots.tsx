import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

// Puntos interactivos sobre la imagen de una isla. Las posiciones x/y están en
// % de la imagen (1344×756), así que siempre caen sobre el objeto.
// Con mouse se abren al pasar por encima; en celular, al tocarlos.

export type IslandSpot = {
  x: number
  y: number
  label: string
  title: string
  lines: string[]
  /** escribe las líneas letra por letra, como una terminal */
  typing?: boolean
  img?: string
  href?: string
}

function Typed({ lines }: { lines: string[] }) {
  const full = lines.join('\n')
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(full.length); return }
    const id = setInterval(() => setN(v => (v >= full.length ? v : v + 1)), 22)
    return () => clearInterval(id)
  }, [full])
  return (
    <p className="spot-typed" aria-label={full}>
      <span aria-hidden="true">{full.slice(0, n)}</span>
      <span className="spot-caret" aria-hidden="true" />
    </p>
  )
}

export default function IslandSpots({ spots }: { spots: IslandSpot[] }) {
  const [open, setOpenState] = useState<number | null>(null)
  const [place, setPlace] = useState<{ side: string; below: boolean }>({ side: 'center', below: false })
  const refs = useRef<(HTMLDivElement | null)[]>([])

  // Antes de abrir, mira dónde está el punto en la pantalla y abre la tarjeta
  // hacia donde haya espacio (nunca cortada por el borde ni bajo el menú)
  const setOpen = (i: number | null) => {
    if (i !== null) {
      const r = refs.current[i]!.getBoundingClientRect()
      const need = spots[i].img ? 380 : 240
      setPlace({
        below: r.top < need,
        side: r.left < 180 ? 'left' : r.left > window.innerWidth - 180 ? 'right' : 'center',
      })
    }
    setOpenState(i)
  }
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

  return (
    <>
      {spots.map((s, i) => {
        const isOpen = open === i
        return (
          <div
            key={s.label}
            ref={el => { refs.current[i] = el }}
            className="spot"
            data-open={isOpen}
            style={{ left: `${s.x}%`, top: `${s.y}%`, zIndex: isOpen ? 4 : 3 }}
            onPointerEnter={() => canHover && setOpen(i)}
            onPointerLeave={() => canHover && setOpen(null)}
          >
            <button
              type="button"
              className="spot-dot"
              aria-expanded={isOpen}
              aria-label={s.label}
              onClick={() => setOpen(isOpen ? null : i)}
              onFocus={() => setOpen(i)}
            >
              <span />
            </button>
            {isOpen && (
              <div className="spot-card" data-side={place.side} data-below={place.below} role="dialog" aria-label={s.title}>
                <small>{s.label}</small>
                <strong>{s.title}</strong>
                {s.img && <img src={s.img} alt="" />}
                {s.typing ? <Typed lines={s.lines} /> : s.lines.map(l => <p key={l}>{l}</p>)}
                {s.href && (
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    Abrir <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            )}
          </div>
        )
      })}
    </>
  )
}

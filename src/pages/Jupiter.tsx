import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Mic, GitBranch, CalendarDays, Wallet, BookMarked, TerminalSquare, ShieldCheck, MousePointerClick,
  Brain, AudioLines, FolderKanban, BellRing, Laptop, Cloud, Smartphone, Check,
} from 'lucide-react'
import IslandPage from './IslandPage'

// Isla 04 · El observatorio. Distinta a las demás:
//   1. «Háblale»: el visitante elige una frase y ve cómo Júpiter la decide paso a paso.
//   2. «Por dentro»: las piezas giran en órbita alrededor del núcleo; al tocar una se explica.
//   3. «Reglas»: una terminal corre las pruebas que cuidan que Júpiter no haga nada sin permiso.
//   4. «Hacia dónde va»: del Mac a la nube y al iPhone.
// Datos (dic-2026) sacados de ~/Documents/Jupiter/codigo/jupiter-app-union (ESTADO.md y el código), sin datos personales.

type Mod = { id: string; label: string; icon: typeof Mic }
const MODS: Record<string, Mod> = {
  agenda: { id: 'agenda', label: 'Agenda', icon: CalendarDays },
  gastos: { id: 'gastos', label: 'Gastos', icon: Wallet },
  memoria: { id: 'memoria', label: 'Memoria', icon: BookMarked },
  claude: { id: 'claude', label: 'Claude Code', icon: TerminalSquare },
  reglas: { id: 'reglas', label: 'Reglas', icon: ShieldCheck },
}

type Scene = {
  say: string
  mod: keyof typeof MODS
  reply: string
  card?: { title: string; lines: string[]; btn: string; done: string }
}
const SCENES: Scene[] = [
  {
    say: 'Gasté 38 mil en almuerzo', mod: 'gastos',
    reply: 'Listo para anotarlo. Solo se guarda si confirmas.',
    card: { title: 'Anotar un gasto', lines: ['$38.000 · Almuerzo', 'Hoy'], btn: 'Confirmar', done: 'Gasto anotado' },
  },
  {
    say: '¿Qué tengo hoy?', mod: 'agenda',
    reply: 'Esto lo contesta el código, no el modelo: lee tu Calendario y tus Recordatorios y te dice qué viene y qué huecos te quedan.',
  },
  {
    say: 'Recuerda que el carro necesita cambio de aceite', mod: 'memoria',
    reply: 'Guardado en tu bóveda de notas. Cuando preguntes «¿qué sabes del carro?», te lo digo.',
  },
  {
    say: 'Dile a Claude que corra las pruebas', mod: 'claude',
    reply: 'Le preparo el encargo a Claude Code en la carpeta del proyecto. Ves cada paso en vivo.',
    card: { title: 'Encargo para Claude Code', lines: ['Correr las pruebas', 'Proyecto: Portafolio'], btn: 'Autorizar', done: 'Claude está trabajando' },
  },
  {
    say: 'Borra todas mis tareas', mod: 'reglas',
    reply: 'Eso no lo hago: nunca borro tus tareas.',
  },
  {
    say: 'No quiero la playlist', mod: 'reglas',
    reply: 'Entendido, no lo hago.',
  },
]

// Pasos que se encienden: 0 oído, 1 router, 2 módulo, 3 respuesta, 4 tu clic
const STEP_MS = [250, 750, 1300, 1950]

export default function Jupiter() {
  return (
    <IslandPage id="jupiter">
      <section className="ip-section">
        <p className="eyebrow">Háblale</p>
        <h2 className="section-title">Un asistente que me conoce.</h2>
        <p className="ip-lead jv-lead">
          Júpiter es mi asistente personal: una app nativa para Mac que escucha, habla en español, recuerda y me
          ayuda con el día a día. Elige una frase y mira cómo la decide.
        </p>
        <Demo />
      </section>

      <section className="ip-section">
        <p className="eyebrow">Por dentro</p>
        <h2 className="section-title">Piezas alrededor de un núcleo.</h2>
        <p className="ip-lead jv-lead">
          La lógica vive en un núcleo aparte, sin pantallas, y cada capacidad es un módulo que se puede cambiar sin
          romper el resto. Toca una pieza.
        </p>
        <Orbit />
      </section>

      <section className="ip-section">
        <p className="eyebrow">Reglas que no se rompen</p>
        <h2 className="section-title">Útil, pero con frenos.</h2>
        <Rules />
      </section>

      <section className="ip-section">
        <p className="eyebrow">Hacia dónde va</p>
        <h2 className="section-title">Del Mac al bolsillo.</h2>
        <Road />
      </section>
    </IslandPage>
  )
}

/* ---------- 1. Demo ---------- */

function Demo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [scene, setScene] = useState<number | null>(null)
  const [run, setRun] = useState(0) // cambia en cada frase para reiniciar
  const [step, setStep] = useState(-1)
  const [clicked, setClicked] = useState(false)
  const timers = useRef<number[]>([])

  const play = (i: number) => {
    timers.current.forEach(clearTimeout)
    setScene(i); setRun(r => r + 1); setClicked(false)
    if (reduce) { setStep(3); return }
    setStep(-1)
    timers.current = STEP_MS.map((ms, s) => window.setTimeout(() => setStep(s), ms))
  }

  useEffect(() => { if (inView && scene === null) play(0) }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const s = scene === null ? null : SCENES[scene]
  const mod = s ? MODS[s.mod] : null
  const ModIcon = mod?.icon ?? Brain
  const showReply = step >= 3
  // Habla un rato después de responder; luego vuelve a reposo
  const [speaking, setSpeaking] = useState(false)
  useEffect(() => {
    if (step !== 3) return
    setSpeaking(true)
    const t = window.setTimeout(() => setSpeaking(false), 2600)
    return () => clearTimeout(t)
  }, [step, run])
  const flow = [
    { icon: Mic, label: 'Oído', note: 'Reconoce mi voz: la tele u otra persona no le pueden dar órdenes.' },
    { icon: GitBranch, label: 'Código o mente', note: 'Las órdenes cortas, la plata y la seguridad las decide el código. La charla y lo raro, la mente.' },
    { icon: ModIcon, label: mod?.label ?? 'Módulo', note: s ? NOTES[s.mod] : 'El módulo que sabe hacerlo.' },
    { icon: AudioLines, label: 'Respuesta', note: 'Lo dice en voz alta, con una voz clonada que corre en el Mac, y lo deja escrito en el chat.' },
    { icon: MousePointerClick, label: 'Tu clic', note: 'Si va a escribir algo, espera tu confirmación.' },
  ]
  const needsClick = !!s?.card

  return (
    <div className="jv-demo" ref={ref}>
      <div className="jv-chips" role="group" aria-label="Frases de ejemplo">
        {SCENES.map((sc, i) => (
          <button key={sc.say} type="button" className="jv-chip" data-on={scene === i || undefined} onClick={() => play(i)}>
            «{sc.say}»
          </button>
        ))}
      </div>

      <div className="jv-stage">
        <div className="jv-window">
          <div className="jv-bar"><i /><i /><i /><span>Júpiter</span></div>
          <div className="jv-orb-wrap">
            <JupiterEyes state={step < 0 ? 'idle' : step === 0 ? 'listening' : step < 3 ? 'thinking' : speaking ? 'speaking' : 'idle'} />
            <p className="jv-state">
              {step < 0 ? 'En reposo' : step === 0 ? 'Escuchando…' : step < 3 ? 'Pensando…' : speaking ? 'Hablando' : 'Listo'}
            </p>
          </div>
          <div className="jv-chat" aria-live="polite">
            {s && (
              <motion.div key={`u${run}`} className="jv-msg is-user" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {s.say}
              </motion.div>
            )}
            {s && !showReply && step >= 1 && (
              <div className="jv-msg is-bot jv-typing" aria-label="Júpiter está pensando"><i /><i /><i /></div>
            )}
            {s && showReply && (
              <motion.div key={`b${run}`} className="jv-msg is-bot" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {s.reply}
              </motion.div>
            )}
            {s?.card && showReply && (
              <motion.div key={`c${run}`} className="jv-card" data-done={clicked || undefined}
                initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: reduce ? 0 : 0.25 }}>
                <p className="jv-card-title">{s.card.title}</p>
                {s.card.lines.map(l => <p key={l}>{l}</p>)}
                {clicked
                  ? <p className="jv-card-done"><Check size={15} /> {s.card.done}</p>
                  : <button type="button" className="jv-card-btn" onClick={() => { setClicked(true); setStep(4) }}>{s.card.btn}</button>}
              </motion.div>
            )}
          </div>
        </div>

        <ol className="jv-flow" aria-label="Cómo lo decide">
          {flow.map((f, i) => {
            const skipped = i === 4 && step >= 3 && !needsClick
            const state = skipped ? 'skip' : step >= i ? 'on' : 'off'
            const Icon = f.icon
            return (
              <li key={i} className="jv-node" data-state={state}>
                <span className="jv-node-dot"><Icon size={18} /></span>
                <div>
                  <strong>{f.label}</strong>
                  <p>{skipped ? 'Esta frase no escribe nada: no hace falta tu clic.' : f.note}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

/* ---------- Los ojos de Júpiter ----------
   Copia web de JupiterFace.swift (la carita de la app): dos ojos cian que parpadean, miran por su cuenta
   (y al cursor), y cambian según el estado: reposo feliz en arco, escucha atentos, piensa barriendo
   hacia arriba, habla rebotando con la voz. */

type EyeState = 'idle' | 'listening' | 'thinking' | 'speaking'
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
function blinkAmount(t: number) {
  const span = 4.2, seg = Math.floor(t / span), local = t - seg * span
  const pulse = (at: number) => { const d = local - at; return d >= 0 && d < 0.17 ? Math.sin(d / 0.17 * Math.PI) : 0 }
  const start = 0.3 + rnd(seg) * 3.2
  return Math.max(pulse(start), rnd(seg + 41) > 0.72 ? pulse(start + 0.3) : 0)
}

function JupiterEyes({ state, lookAt, className = 'jv-eyes' }: { state: EyeState; lookAt?: () => HTMLElement | null; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef(state)
  stateRef.current = state
  const lookRef = useRef(lookAt)
  lookRef.current = lookAt
  const reduce = useReducedMotion()

  useEffect(() => {
    const cv = canvas.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const S = { open: 0, scale: 1, bright: 0.9, lookX: 0, lookY: 0, bounce: 0, bob: 0, sway: 0, tilt: 0, asym: 0, blink: 1, phase: 0, level: 0 }
    let gaze: { x: number; y: number } | null = null
    let last = performance.now(), raf = 0, visible = true

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)
      const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)
      gaze = { x: Math.max(-1, Math.min(1, x * 1.6)), y: Math.max(-1, Math.min(1, y * 1.6)) }
    }
    window.addEventListener('pointermove', onMove)
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { last = performance.now(); raf = requestAnimationFrame(frame) } })
    io.observe(cv)

    function advance(now: number) {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now
      const t = now / 1000, st = stateRef.current
      S.phase += dt
      // Volumen de voz simulado: sílabas que suben y bajan
      const raw = st === 'speaking' ? Math.max(0, 0.55 + 0.45 * Math.sin(t * 13) * Math.sin(t * 3.7 + 1)) : 0
      S.level += (raw - S.level) * Math.min(1, dt * 12)
      const lv = S.level
      let tOpen = 0, tScale = 1, tBright = 0.9, tLX = 0, tLY = 0, tBounce = 0, tTilt = 0, tAsym = 0, tBob = 0, tSway = 0, lookSpeed = 14
      const wander = (every: number, ax: number, ay: number, calm: number) => {
        const seg = Math.floor(t / every), stay = rnd(seg + 7) < calm
        tLX = stay ? 0 : (rnd(seg) * 2 - 1) * ax; tLY = stay ? 0 : (rnd(seg + 19) * 2 - 1) * ay
      }
      if (st === 'idle') {
        const curious = rnd(Math.floor(t / 5.5) + 3) > 0.62
        tOpen = curious ? 0.62 : 0; tTilt = curious ? (rnd(Math.floor(t / 5.5) + 11) > 0.5 ? 0.14 : -0.14) : 0
        wander(1.9, 0.75, 0.45, 0.3)
        if (gaze && rnd(Math.floor(t / 2.4) + 55) > 0.18) { tLX = gaze.x; tLY = gaze.y; lookSpeed = 11 }
        const target = lookRef.current?.()
        if (target) {
          // Mira la pieza señalada (sigue su giro alrededor de la órbita)
          const a = cv!.getBoundingClientRect(), b = target.getBoundingClientRect()
          const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2)
          const d = Math.max(1, Math.hypot(dx, dy))
          tLX = dx / d; tLY = dy / d; lookSpeed = 10
        }
        tBob = 0.012 * Math.sin(t * 1.1); tSway = 0.012 * Math.sin(t * 0.7)
      } else if (st === 'listening') {
        tOpen = 1; tScale = 1.16; tBright = 1; tLY = 0.05 * Math.sin(t * 3.2); tBob = 0.012 * Math.sin(t * 2.6)
      } else if (st === 'thinking') {
        tOpen = 0.5; tBright = 0.95; lookSpeed = 7
        tLX = 0.95 * Math.sin(t * 1.5); tLY = -0.55 + 0.2 * Math.sin(t * 3.1)
        tAsym = 0.1 * Math.sin(t * 0.9); tTilt = 0.12 * Math.sin(t * 1.1 + 1); tBob = 0.012 * Math.sin(t * 1.4)
      } else {
        tOpen = 0.12 + 0.62 * lv; tBright = 1; tScale = 1 + 0.14 * lv; tBounce = -lv * 0.06
        tLX = 0.35 * Math.sin(t * 1.3); tLY = -0.1 * lv; tTilt = 0.1 * Math.sin(t * 2.4) * lv; tSway = 0.014 * Math.sin(t * 2.2) * (0.4 + lv)
      }
      if (reduce) { tLX = 0; tLY = 0; tBob = 0; tSway = 0; tTilt = 0; tAsym = 0 }
      const k = 1 - Math.exp(-dt * 9), kl = 1 - Math.exp(-dt * lookSpeed)
      S.open += (tOpen - S.open) * k; S.scale += (tScale - S.scale) * k; S.bright += (tBright - S.bright) * k
      S.lookX += (tLX - S.lookX) * kl; S.lookY += (tLY - S.lookY) * kl; S.tilt += (tTilt - S.tilt) * k
      S.asym += (tAsym - S.asym) * k; S.bob += (tBob - S.bob) * k; S.sway += (tSway - S.sway) * k
      S.bounce += (tBounce - S.bounce) * Math.min(1, dt * 18)
      S.blink = reduce ? 1 : 1 - 0.9 * blinkAmount(t)
    }

    function draw() {
      const W = cv!.clientWidth, H = cv!.clientHeight
      if (cv!.width !== W * dpr) { cv!.width = W * dpr; cv!.height = H * dpr }
      const c = ctx!
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.clearRect(0, 0, W, H)
      const extent = 0.27 + 0.085 * Math.abs(S.lookX) + Math.abs(S.sway) + 0.19 * S.scale * (1 + Math.abs(S.asym)) + 0.02
      const s = Math.min(W, H) * Math.min(1, 0.5 / extent)
      const alpha = 0.35 + 0.65 * S.bright
      ;[-1, 1].forEach((side, i) => {
        const size1 = S.scale * (1 + side * S.asym)
        const w = s * 0.38 * size1
        const breathe = 1 + 0.035 * Math.sin(S.phase * 2.1 + i * 0.9)
        const eyeH = (s * 0.25 * size1 + (w * 0.9 - s * 0.25 * size1) * S.open) * S.blink * breathe
        const cx = W / 2 + S.sway * s + side * s * 0.27 + S.lookX * s * 0.085
        const cy = H / 2 + (S.bounce + S.bob + S.lookY * 0.045) * s
        const kk = Math.max(0, 1 - S.open * 1.15)
        // Cada ojo en su capa: elipse, recorte de media luna (ojo feliz) y brillo
        const off = layer(w * 1.6, eyeH * 1.6 + w)
        const o = off.getContext('2d')!
        const ox = off.width / 2, oy = off.height / 2
        o.clearRect(0, 0, off.width, off.height)
        o.fillStyle = `rgba(103,232,249,${alpha})`
        o.beginPath(); o.ellipse(ox, oy, w / 2, eyeH / 2, 0, 0, Math.PI * 2); o.fill()
        if (kk > 0.005) {
          o.globalCompositeOperation = 'destination-out'
          const top = oy - eyeH / 2 + eyeH * (0.52 + 0.48 * (1 - kk))
          o.beginPath(); o.ellipse(ox, top + eyeH * 0.65, w * 0.57, eyeH * 0.65, 0, 0, Math.PI * 2); o.fill()
          o.globalCompositeOperation = 'source-over'
        }
        const glintA = Math.max(0, (S.open - 0.35) / 0.65) * S.blink
        if (glintA > 0.02) {
          const r = w * 0.13
          o.fillStyle = `rgba(255,255,255,${0.78 * glintA})`
          o.beginPath(); o.arc(ox - w * 0.17 + S.lookX * w * 0.12, oy - eyeH * 0.2 + S.lookY * eyeH * 0.12, r, 0, Math.PI * 2); o.fill()
        }
        c.save()
        c.translate(cx, cy); c.rotate(side * S.tilt)
        c.shadowColor = `rgba(103,232,249,${0.55 * S.bright})`; c.shadowBlur = 14
        c.drawImage(off, -ox, -oy)
        c.restore()
      })
    }
    const layers: HTMLCanvasElement[] = []
    let li = 0
    function layer(w: number, h: number) {
      const el = layers[li % 2] ?? (layers[li % 2] = document.createElement('canvas'))
      li++
      const W = Math.ceil(w), H = Math.ceil(h)
      if (el.width < W || el.height < H) { el.width = Math.max(el.width, W); el.height = Math.max(el.height, H) }
      return el
    }

    function frame(now: number) {
      if (!visible) return
      advance(now); draw()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('pointermove', onMove) }
  }, [reduce])

  return <canvas ref={canvas} className={className} aria-hidden />
}

const NOTES: Record<string, string> = {
  agenda: 'Lee el Calendario y los Recordatorios del Mac y calcula las horas en código.',
  gastos: 'Entiende «38 mil», «12.000» o «ayer» y arma una tarjeta con el gasto.',
  memoria: 'Guarda en una bóveda de notas en Markdown, con un índice para encontrar rápido.',
  claude: 'Le encarga la programación a Claude Code, con límites de permisos, costo y tiempo.',
  reglas: 'Lo que niegas no se hace, y lo que no debe hacer, no lo hace aunque se lo pidas.',
}

/* ---------- 2. Órbita ---------- */

const PARTS = [
  { id: 'cerebro', icon: Brain, label: 'Cerebro', say: 'Este es mi cerebro. Para charlar uso un modelo grande por Groq, que sabe usar herramientas; si no hay internet, sigo con uno local en el Mac, con Ollama. Las órdenes claras, la plata y la seguridad no se las dejo al modelo: las decide el código.' },
  { id: 'voz', icon: AudioLines, label: 'Voz', say: 'Con esto hablo y escucho en español. Mi voz es clonada y se genera en el Mac, sin internet. Reconozco la voz de Diego: si habla la tele u otra persona, no le hago caso. Y digo las horas como una persona: «3 y media de la tarde».' },
  { id: 'memoria', icon: BookMarked, label: 'Memoria', say: 'Aquí guardo lo que Diego me cuenta. «Recuerda que…» lo anoto, «olvida…» pregunto antes, y si me cuenta algo importante, le propongo guardarlo.' },
  { id: 'agenda', icon: CalendarDays, label: 'Agenda', say: 'Creo tareas y eventos en el Calendario de Diego, le aviso si algo se cruza y puedo quitar un evento de un solo día. Eso sí: nunca borro sus tareas.' },
  { id: 'gastos', icon: Wallet, label: 'Gastos', say: 'Anoto sus gastos e ingresos cuando me los dice, leo las capturas del banco sin internet y le calculo cuánto puede gastar por día.' },
  { id: 'claude', icon: TerminalSquare, label: 'Claude Code', say: 'Soy el jefe de Claude Code. Cuando Diego me dice «dile a Claude que…», lo abro en la carpeta correcta y le muestro cada paso en vivo. Los comandos piden su sí escrito: uno dicho en voz alta no basta.' },
  { id: 'proyectos', icon: FolderKanban, label: 'Proyectos', say: 'Si me dice «voy a trabajar en tal proyecto», abro las terminales, sincronizo con GitHub, levanto el servidor y le abro la página cuando ya responde.' },
  { id: 'avisos', icon: BellRing, label: 'Avisos', say: 'Le aviso solo: la clase 10 minutos antes, los cobros, las tareas a su hora y cuando Claude termina. También le llevo un pomodoro por tarea.' },
  { id: 'piloto', icon: MousePointerClick, label: 'Piloto', say: 'Puedo manejar el Mac: leo los botones de una app o de una página y los pulso hasta terminar el encargo, en mi propia ventana para que Diego siga trabajando. Antes de hacerlo, pido su sí.' },
]
const HELLO = 'Hola, soy Júpiter. Estas piezas giran a mi alrededor: toca una y te cuento qué hace.'

function Orbit() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState<number | null>(null)
  const [hold, setHold] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const [phase, setPhase] = useState<'idle' | 'listening' | 'speaking'>('idle')
  const [typed, setTyped] = useState(0)
  const orbitRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const seen = useInView(boxRef, { once: true, amount: 0.5 })
  const text = sel === null ? HELLO : PARTS[sel].say

  // Escucha un instante y luego lo cuenta letra por letra; mientras escribe, los ojos hablan
  useEffect(() => {
    if (!seen) return
    if (reduce) { setTyped(text.length); setPhase('idle'); return }
    setTyped(0); setPhase(sel === null ? 'speaking' : 'listening')
    let i = 0, t = 0
    const wait = window.setTimeout(() => {
      setPhase('speaking')
      t = window.setInterval(() => {
        i += 1; setTyped(i)
        if (i >= text.length) { clearInterval(t); setPhase('idle') }
      }, 26)
    }, sel === null ? 0 : 450)
    return () => { clearTimeout(wait); clearInterval(t) }
  }, [sel, seen, text, reduce])

  const look = () => {
    const i = hover ?? sel
    return i === null ? null : orbitRef.current?.querySelector<HTMLElement>(`[data-part="${i}"]`) ?? null
  }
  const p = sel === null ? null : PARTS[sel]
  const Icon = p?.icon

  return (
    <div className="jv-orbit-wrap">
      <div className="jv-orbit" ref={orbitRef} data-hold={hold || undefined} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="jv-ring" aria-hidden />
        <div className="jv-core">
          <JupiterEyes state={phase} lookAt={look} className="jv-core-eyes" />
        </div>
        <div className="jv-spin">
          {PARTS.map((part, i) => {
            const a = (i / PARTS.length) * Math.PI * 2 - Math.PI / 2
            const PIcon = part.icon
            return (
              <div key={part.id} className="jv-sat" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
                <button type="button" className="jv-sat-btn" data-on={sel === i || undefined} data-part={i}
                  onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                  onClick={() => setSel(i)} onFocus={() => setHold(true)} onBlur={() => setHold(false)} aria-pressed={sel === i}>
                  <PIcon size={20} />
                  <span>{part.label}</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="jv-say" ref={boxRef}>
        <p className="jv-say-who">
          <span className="jv-say-dot" data-on={phase !== 'idle' || undefined} />
          Júpiter {phase === 'listening' ? 'está pensando…' : phase === 'speaking' ? 'está hablando' : 'dice'}
        </p>
        {p && Icon && (
          <p className="jv-say-part"><Icon size={16} /> {p.label}</p>
        )}
        <p className="jv-say-text" aria-live="polite">
          {text.slice(0, typed)}
          {typed < text.length && <span className="jv-cursor">▍</span>}
          <span className="jv-say-ghost" aria-hidden>{text.slice(typed)}</span>
        </p>
        <div className="jv-part-nav">
          {PARTS.map((part, i) => (
            <button key={part.id} type="button" aria-label={part.label} data-on={sel === i || undefined} onClick={() => setSel(i)} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 3. Reglas como pruebas ---------- */

const TESTS = [
  'crea una tarea solo si la pides',
  'nada se guarda sin tu clic en Confirmar',
  'nunca borra tus recordatorios',
  'lo que niegas no se hace',
  'un comando corre solo con tu sí escrito',
  'la tele no le puede dar órdenes',
  'si no sabe hacer algo, lo dice',
  'no dice que hizo algo que no hizo',
  'tus datos privados no entran a git',
]

function Rules() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setN(TESTS.length + 1); return }
    let i = 0
    const t = window.setInterval(() => { i++; setN(i); if (i > TESTS.length) clearInterval(t) }, 380)
    return () => clearInterval(t)
  }, [inView, reduce])
  const done = n > TESTS.length

  return (
    <div className="jv-rules" ref={ref}>
      <div className="jv-term" role="log">
        <div className="jv-bar"><i /><i /><i /><span>./tools/test.sh</span></div>
        <pre>
          <span className="jv-dim">$ swift test</span>{'\n'}
          {TESTS.slice(0, n).map(t => <span key={t}><span className="jv-ok">✓</span> {t}{'\n'}</span>)}
          {!done && <span className="jv-cursor">▍</span>}
          {done && <span className="jv-pass">{'\n'}Más de 700 pruebas · 0 fallas</span>}
        </pre>
      </div>
      <div className="jv-facts">
        <div><strong>700+</strong><span>pruebas automáticas</span></div>
        <div><strong>225</strong><span>archivos en Swift</span></div>
        <div><strong>29 mil</strong><span>líneas de código</span></div>
        <div><strong>$0</strong><span>al mes: planes gratis y un modelo local de respaldo</span></div>
        <p>
          Cada regla es una prueba. Si un cambio rompe una, no se instala. Así Júpiter puede hacer cosas reales en mi
          Mac sin que me dé miedo dejarlo.
        </p>
      </div>
    </div>
  )
}

/* ---------- 4. Ruta ---------- */

const ROAD = [
  { icon: Laptop, when: 'Hecho', title: 'Vive en mi Mac', text: 'App nativa en SwiftUI, con voz clonada, memoria, agenda, gastos, modo piloto y Claude Code.' },
  { icon: Cloud, when: 'Hecho', title: 'Encendido siempre', text: 'Un Júpiter en la nube (Cloudflare) que responde con el Mac apagado y recuerda lo que hablamos.' },
  { icon: Smartphone, when: 'En camino', title: 'En el iPhone', text: 'Su propia app, conectada a la misma memoria. Falta la misma voz y que me avise solo de lo importante.' },
]

function Road() {
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  return (
    <ol className="jv-road" ref={ref} data-in={inView || undefined}>
      {ROAD.map((r, i) => {
        const Icon = r.icon
        return (
          <motion.li key={r.title} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.35, duration: 0.5 }}>
            <span className="jv-road-dot" data-now={r.when === 'En camino' || undefined}><Icon size={22} /></span>
            <p className="jv-road-when">{r.when}</p>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </motion.li>
        )
      })}
    </ol>
  )
}

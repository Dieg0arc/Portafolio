import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import StickyNav from './components/StickyNav'
import Home from './pages/Home'
import IslandPage from './pages/IslandPage'

// Cada página se descarga solo cuando la abres: Inicio carga mucho más liviano.
const Proyectos = lazy(() => import('./pages/Proyectos'))
const Habilidades = lazy(() => import('./pages/Habilidades'))
const Logros = lazy(() => import('./pages/Logros'))
const Contact = lazy(() => import('./components/Contact'))
const SobreMi = lazy(() => import('./pages/SobreMi'))
const Jupiter = lazy(() => import('./pages/Jupiter'))
const IslandNight = lazy(() => import('./home/IslandNight'))

// Mientras llega una página: fondo negro (sin parpadeo blanco)
const Loading = () => <div style={{ minHeight: '100svh', background: '#000' }} />

// Contacto todavía usa las secciones antiguas.
function LegacyPage({ children }: { children: React.ReactNode }) {
  return <main style={{ paddingTop: '6rem', minHeight: '100svh' }}>{children}</main>
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // con #ancla (p. ej. /#mapa) baja hasta esa parte; si no, arranca arriba
    const el = hash ? document.getElementById(hash.slice(1)) : null
    if (el) requestAnimationFrame(() => window.scrollTo({ top: el.offsetTop + window.innerHeight * 0.4, behavior: 'instant' }))
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div style={{ backgroundColor: '#000', color: '#edeadb', fontFamily: 'Figtree, system-ui, sans-serif' }}>
      <ScrollToTop />
      <StickyNav />
      <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jupiter" element={<Jupiter />} />
        <Route path="/jarvis" element={<Navigate to="/jupiter" replace />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/proyectos" element={<IslandPage id="proyectos"><Proyectos /></IslandPage>} />
        <Route path="/logros" element={<IslandPage id="logros"><Logros /></IslandPage>} />
        <Route path="/stack" element={<IslandPage id="habilidades"><Habilidades /></IslandPage>} />
        <Route path="/contacto" element={<LegacyPage><IslandNight /><Contact /></LegacyPage>} />
        <Route path="*" element={<Home />} />
      </Routes>
      </Suspense>
    </div>
  )
}

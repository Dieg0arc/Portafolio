import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import StickyNav from './components/StickyNav'
import Home from './pages/Home'
import Proyectos from './pages/Proyectos'
import Habilidades from './pages/Habilidades'
import Logros from './pages/Logros'
import Contact from './components/Contact'
import IslandPage from './pages/IslandPage'
import SobreMi from './pages/SobreMi'
import Jarvis from './pages/Jarvis'
import IslandNight from './home/IslandNight'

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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jarvis" element={<Jarvis />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/proyectos" element={<IslandPage id="proyectos"><Proyectos /></IslandPage>} />
        <Route path="/logros" element={<IslandPage id="logros"><Logros /></IslandPage>} />
        <Route path="/stack" element={<IslandPage id="habilidades"><Habilidades /></IslandPage>} />
        <Route path="/contacto" element={<LegacyPage><IslandNight /><Contact /></LegacyPage>} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  )
}

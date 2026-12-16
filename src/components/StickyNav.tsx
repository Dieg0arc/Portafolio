import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { EASE, navItems as links } from '../lib/constants'

export default function StickyNav() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const visible = pathname !== '/' || scrolled
  // En el Inicio, el pasillo avisa qué isla estás viendo; en las demás páginas manda la ruta
  const [focus, setFocus] = useState<string | null>(null)
  useEffect(() => {
    const on = (e: Event) => setFocus((e as CustomEvent<string | null>).detail)
    window.addEventListener('island-focus', on)
    return () => window.removeEventListener('island-focus', on)
  }, [])
  const active = pathname === '/' ? focus : links.find(l => pathname.startsWith(l.href))?.href ?? null
  // En el celular el menú se desliza de lado: que la isla activa quede a la vista
  const activeRef = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const el = activeRef.current
    const bar = el?.parentElement
    if (!el || !bar || bar.scrollWidth <= bar.clientWidth) return
    bar.scrollTo({ left: el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [active, visible])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: EASE }}
          style={{
            position: 'fixed',
            top: '1rem',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 100,
          }}
        >
          <div className="site-nav" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            backgroundColor: 'rgba(12,11,9,0.94)',
            border: '1px solid rgba(237,234,219,0.1)',
            borderRadius: '999px',
            padding: '0.4rem 0.5rem',
          }}>
            <Link
              to="/"
              className="site-nav-home"
              style={{
                fontFamily: '"Bricolage Grotesque", sans-serif',
                fontWeight: 700,
                fontSize: '0.875rem',
                color: '#edeadb',
                textDecoration: 'none',
                letterSpacing: '-0.03em',
                padding: '0.3rem 0.75rem',
                marginRight: '0.5rem',
              }}
            >
              DR
            </Link>
            {links.map(link => {
              const on = link.href === active
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="site-nav-link"
                  data-path={link.href}
                  data-on={on || undefined}
                  aria-current={on ? 'page' : undefined}
                  ref={on ? activeRef : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
            <a
              href="https://github.com/Dieg0arc"
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav-gh"
              style={{
                color: '#000',
                background: '#edeadb',
                textDecoration: 'none',
                fontSize: '0.8125rem',
                fontWeight: 600,
                padding: '0.3rem 0.875rem',
                borderRadius: '999px',
                marginLeft: '0.25rem',
                transition: 'opacity 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
            >
              GitHub
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

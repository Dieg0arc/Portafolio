// Proyectos de Diego. Fuente: sus repos públicos en github.com/Dieg0arc
// (descripción, lenguajes y URL publicada) y su CV v2. Las capturas de los
// sitios en línea están en public/projects/.

export type Kind = 'web' | 'backend' | 'movil' | 'ia' | 'lab'

export const KINDS: { id: Kind | 'todo'; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'web', label: 'Sitios web' },
  { id: 'backend', label: 'Sistemas y APIs' },
  { id: 'movil', label: 'Móvil' },
  { id: 'ia', label: 'IA' },
  { id: 'lab', label: 'Experimentos' },
]

export type Project = {
  id: string
  name: string
  kind: Kind
  /** Etiqueta corta: para quién o qué es */
  tag: string
  year: string
  what: string
  /** ids de TECH en src/data/skills.ts */
  tech: string[]
  live?: string
  code?: string
  img?: string
  /** Página interna en vez de enlace externo */
  to?: string
  featured?: boolean
}

const gh = (repo: string) => `https://github.com/Dieg0arc/${repo}`

export const PROJECTS: Project[] = [
  // ── Destacados: en línea y con captura ──
  {
    id: 'webture', name: 'WebTure', kind: 'web', tag: 'Agencia de desarrollo web', year: '2026', featured: true,
    what: 'Mi proyecto insignia: la agencia con la que ofrezco sitios web a negocios locales en Colombia. Diseño editorial y animaciones con GSAP.',
    tech: ['astro', 'gsap', 'tailwind'], live: 'https://webture.vercel.app', code: gh('WebTure'), img: '/projects/webture.jpg',
  },
  {
    id: 'cr-salon', name: 'CR Salón', kind: 'web', tag: 'Salón de belleza · Armenia', year: '2026', featured: true,
    what: 'Cliente real: sitio para un salón de color y cortes en Armenia: servicios, historia, reseñas, ubicación y reservas por WhatsApp.',
    tech: ['react', 'ts', 'vite', 'tailwind'], live: 'https://cr-salon.vercel.app', code: gh('cr-salon'), img: '/projects/cr-salon.jpg',
  },
  {
    id: 'gregorio-rey', name: 'Gregorio Rey', kind: 'web', tag: 'Diseñador de imagen · Armenia', year: '2026', featured: true,
    what: 'Cliente real: landing para un salón con más de treinta años en Armenia: diagnóstico de imagen, servicios y agenda de citas.',
    tech: ['react', 'ts', 'vite', 'tailwind'], live: 'https://gregorio-rey.vercel.app', code: gh('Gregorio-Rey'), img: '/projects/gregorio-rey.jpg',
  },
  {
    id: 'tibuchina', name: 'Tibuchina', kind: 'web', tag: 'Corporación ambiental y cultural', year: '2025', featured: true,
    what: 'Web institucional con historia, misión, servicios y proyectos de una corporación ambiental, cultural y social del Quindío.',
    tech: ['react', 'ts', 'tailwind'], live: 'https://tibuchina.vercel.app', code: gh('Tibuchina-Web'), img: '/projects/tibuchina.jpg',
  },
  {
    id: 'sylva', name: 'Sylva', kind: 'web', tag: 'Landing de producto', year: '2026', featured: true,
    what: 'Landing de bolsas compostables con animaciones que avanzan al hacer scroll. Diseño natural y orgánico.',
    tech: ['astro', 'tailwind'], live: 'https://landing-sylva.vercel.app', code: gh('Landing-Sylva'), img: '/projects/sylva.jpg',
  },
  {
    id: 'goldengoal', name: 'Golden Goal', kind: 'web', tag: 'Tienda de ropa', year: '2026', featured: true,
    what: 'Cliente real: e-commerce de ropa con catálogo, carrusel de destacados, modo oscuro y diseño responsivo.',
    tech: ['ts', 'js'], live: 'https://golden-goal-nine.vercel.app', code: gh('GoldenGoal'), img: '/projects/goldengoal.jpg',
  },

  // ── El resto ──
  {
    id: 'jupiter', name: 'Júpiter', kind: 'ia', tag: 'Asistente personal con IA', year: '2026',
    what: 'App nativa para Mac con voz clonada, memoria, agenda y modo piloto, con más de 700 pruebas. Le delega programación a Claude Code.',
    tech: ['swift', 'ollama', 'claude'], to: '/jupiter',
  },
  {
    id: 'horus', name: 'HORUS', kind: 'ia', tag: 'Semillero de investigación', year: '2025',
    what: 'Modelos de deep learning para clasificar y detectar imágenes. Base del videojuego de lengua de señas que llegó a InnovaTecNM 2025.',
    tech: ['python', 'tensorflow', 'opencv'], code: gh('HORUS'),
  },
  {
    id: 'social-cue', name: 'Social-Cue', kind: 'backend', tag: 'Red social del conocimiento', year: '2025',
    what: 'Proyecto nuclear de quinto semestre: una red social académica para la Humboldt, con frontend en Nuxt y backend en Go.',
    tech: ['nuxt', 'vue', 'go', 'mongo', 'docker'], code: gh('Social-Cue'),
  },
  {
    id: 'cafe', name: 'Café Nigredo', kind: 'backend', tag: 'Sistema de gestión', year: '2026',
    what: 'Sistema para un café: productos, pedidos, clientes e inventario desde una interfaz web.',
    tech: ['astro', 'ts', 'sqlite', 'drizzle'], code: gh('cafe-nigredo-sistema'),
  },
  {
    id: 'geo', name: 'Easy Parking · Geolocalización', kind: 'backend', tag: 'Microservicio', year: '2025',
    what: 'Microservicio que gestiona parqueaderos, calcula cercanía con la fórmula de Haversine y expone una API REST con disponibilidad en tiempo real.',
    tech: ['python', 'docker'], code: gh('Microservicio-Geolocalizacion'),
  },
  {
    id: 'docs', name: 'Gestor documental', kind: 'backend', tag: 'Portal del Saber', year: '2025',
    what: 'App de escritorio para registrar y consultar documentos de estudiantes, acudientes y profesores de un preescolar.',
    tech: ['java', 'mysql'], code: gh('document-manager-app'),
  },
  {
    id: 'react-spa', name: 'React SPA', kind: 'backend', tag: 'Despliegue con contenedores', year: '2025',
    what: 'Aplicación de una sola página con su propio contenedor y pipeline de integración continua.',
    tech: ['react', 'vite', 'docker', 'actions'], code: gh('react-spa'),
  },
  {
    id: 'prestamo', name: 'Simulador de préstamo', kind: 'movil', tag: 'App Android', year: '2026',
    what: 'Calcula un préstamo con amortización francesa: un formulario y una tabla con el plan de pagos.',
    tech: ['kotlin', 'compose', 'android'], code: gh('SimuladorPrestamo'),
  },
  {
    id: 'productos', name: 'Registro de productos', kind: 'movil', tag: 'App Android', year: '2026',
    what: 'Registrar y consultar productos con formulario validado, lista y navegación entre pantallas.',
    tech: ['kotlin', 'compose', 'android'], code: gh('Navegacion-Kotiln'),
  },
  {
    id: 'scroll3d', name: '3D Scroll', kind: 'lab', tag: 'Experimento 3D', year: '2026',
    what: 'Un producto en 3D que gira al ritmo del scroll, con textos por capas y revelado circular. Sin frameworks.',
    tech: ['three', 'gsap', 'js'], live: 'https://3-d-scrolling-practice.vercel.app', code: gh('3D-scrolling-practice'), img: '/projects/scroll3d.jpg',
  },
  {
    id: 'devbooks', name: 'Dev Books', kind: 'lab', tag: 'Libros para programadores', year: '2026',
    what: 'Libros recomendados con enlaces de compra que cambian según el país del visitante.',
    tech: ['astro'], live: 'https://dev-books-diegoarc.vercel.app', code: gh('Astro-dev-books'), img: '/projects/devbooks.jpg',
  },
]

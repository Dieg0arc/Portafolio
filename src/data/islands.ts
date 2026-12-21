import type { IslandSpot } from '../home/IslandSpots'

// El archipiélago: cada isla es una parte de la vida de Diego, en el orden
// en que se recorren: Sobre mí → Habilidades → Proyectos → Júpiter → Logros.
// En Inicio forman un mapa que la cámara recorre con el scroll; al "entrar"
// a una isla se abre su página con toda la información.
//
// Las imágenes salen de Gemini (public/islas/). Mientras no estén las versiones
// recortadas sin fondo, se usan las escenas completas con el borde difuminado.

export type Island = {
  id: string
  n: string
  title: string
  place: string
  summary: string
  highlights: string[]
  to: string
  img: string
  /** posición del centro de la isla en el mapa (unidades del mundo) */
  map: { x: number; y: number }
  spots?: IslandSpot[]
  effect?: 'planet' | 'beam'
  /** versión recortada sin fondo para el mapa (con su propio encuadre) */
  cut?: {
    img: string
    /** punto de la imagen (0..1) que queda en la posición del mapa */
    ax: number
    ay: number
    /** posición del efecto de luz en % de la imagen */
    fx?: { x: number; y: number }
    spots?: IslandSpot[]
  }
}

export const ISLANDS: Island[] = [
  {
    id: 'sobre-mi', n: '01', title: 'Sobre mí', place: 'La cabaña',
    summary: 'Tengo 20 años, terminé Ingeniería de Software en la Humboldt con promedio de 4.1 y me gradúo en marzo de 2027. Más de año y medio de prácticas en empresas.',
    highlights: ['Promedio 4.1', '4 empresas', 'Grado 2027'],
    to: '/sobre-mi', img: '/islas/sobre-mi.jpg',
    map: { x: 2320, y: 700 },
    spots: [
      { x: 57, y: 47.2, label: 'El balón', title: 'Voleibol', lines: ['Mi deporte: me enseñó a jugar en equipo y a pelear cada punto.'] },
      { x: 42, y: 50.3, label: 'Las pesas', title: 'Gym', lines: ['Disciplina diaria. Lo mismo que aplico al código: constancia antes que talento.'] },
      { x: 70.8, y: 50.3, label: 'Los libros', title: 'Carrera terminada', lines: ['Ingeniería de Software Dual en la Humboldt: 8 semestres.', 'Me gradúo en marzo de 2027.'] },
      { x: 74, y: 27.5, label: 'La cabaña', title: 'Armenia, Quindío', lines: ['Aquí vivo y desde aquí trabajo con clientes de cualquier lugar.'] },
    ],
    cut: {
      img: '/islas/sobre-mi-mapa.webp', ax: 0.53, ay: 0.52,
      spots: [
          { x: 44, y: 37.2, label: 'El balón', title: 'Voleibol', lines: ['Mi deporte: me enseñó a jugar en equipo y a pelear cada punto.'] },
          { x: 24.5, y: 40.4, label: 'Las pesas', title: 'Gym', lines: ['Disciplina diaria. Lo mismo que aplico al código: constancia antes que talento.'] },
          { x: 62, y: 41.4, label: 'Los libros', title: 'Carrera terminada', lines: ['Ingeniería de Software Dual en la Humboldt: 8 semestres.', 'Me gradúo en marzo de 2027.'] },
          { x: 65.6, y: 14.9, label: 'La cabaña', title: 'Armenia, Quindío', lines: ['Aquí vivo y desde aquí trabajo con clientes de cualquier lugar.'] },
      ],
    },
  },
  {
    id: 'habilidades', n: '02', title: 'Habilidades', place: 'El árbol',
    summary: 'Lo que sé hacer, del frontend al backend, apps móviles y las herramientas para que todo funcione junto.',
    highlights: ['React', 'TypeScript', 'Python', 'Kotlin'],
    to: '/stack', img: '/islas/habilidades.jpg',
    map: { x: 2060, y: 1420 },
    spots: [
      { x: 65.3, y: 22.5, label: 'Farol 1', title: 'Frontend', lines: ['React · TypeScript · Astro · Vue · Nuxt', 'Tailwind CSS · Three.js · GSAP · Framer Motion'] },
      { x: 75.5, y: 27, label: 'Farol 2', title: 'Backend', lines: ['Python · Java · Go · Ruby on Rails'] },
      { x: 59.2, y: 31.7, label: 'Farol 3', title: 'Móvil', lines: ['Kotlin · Jetpack Compose · Android'] },
      { x: 79.2, y: 31.7, label: 'Farol 4', title: 'Herramientas', lines: ['Git · GitHub · Docker · Actions', 'MongoDB · PostgreSQL'] },
      { x: 65.3, y: 50, label: 'La banca', title: 'Cómo aprendo', lines: ['Construyendo: cada tecnología la aprendí haciendo un proyecto real.'] },
    ],
    cut: {
      img: '/islas/habilidades-mapa.webp', ax: 0.52, ay: 0.5,
      spots: [
          { x: 53.2, y: 28.7, label: 'Farol 1', title: 'Frontend', lines: ['React · TypeScript · Astro · Vue · Nuxt', 'Tailwind CSS · Three.js · GSAP · Framer Motion'] },
          { x: 61, y: 24.4, label: 'Farol 2', title: 'Backend', lines: ['Python · Java · Go · Ruby on Rails'] },
          { x: 46.7, y: 27.6, label: 'Farol 3', title: 'Móvil', lines: ['Kotlin · Jetpack Compose · Android'] },
          { x: 65.2, y: 30.8, label: 'Farol 4', title: 'Herramientas', lines: ['Git · GitHub · Docker · Actions', 'MongoDB · PostgreSQL'] },
          { x: 54.4, y: 45.7, label: 'La banca', title: 'Cómo aprendo', lines: ['Construyendo: cada tecnología la aprendí haciendo un proyecto real.'] },
      ],
    },
  },
  {
    id: 'proyectos', n: '03', title: 'Proyectos', place: 'El taller',
    summary: 'Sitios y apps que ya están en línea, hechos para negocios y organizaciones reales.',
    highlights: ['WebTure', 'Tibuchina', 'Sylva'],
    to: '/proyectos', img: '/islas/proyectos.jpg',
    map: { x: 1500, y: 430 },
    spots: [
      { x: 62.9, y: 33.5, label: 'Pantalla 1', title: 'WebTure', img: '/projects/webture.jpg', lines: ['Sitio para una agencia de desarrollo. Astro + GSAP.'], href: 'https://webture.vercel.app' },
      { x: 68.4, y: 34.8, label: 'Pantalla 2', title: 'Tibuchina', img: '/projects/tibuchina.jpg', lines: ['Web institucional de una corporación del Quindío. React + TypeScript.'], href: 'https://tibuchina.vercel.app' },
      { x: 60.2, y: 39.8, label: 'Pantalla 3', title: 'Sylva', img: '/projects/sylva.jpg', lines: ['Landing de producto con animaciones al hacer scroll. Astro.'], href: 'https://landing-sylva.vercel.app' },
    ],
    cut: {
      img: '/islas/proyectos-mapa.webp', ax: 0.52, ay: 0.52,
      spots: [
          { x: 49.6, y: 25.5, label: 'Pantalla 1', title: 'WebTure', img: '/projects/webture.jpg', lines: ['Sitio para una agencia de desarrollo. Astro + GSAP.'], href: 'https://webture.vercel.app' },
          { x: 55, y: 26.6, label: 'Pantalla 2', title: 'Tibuchina', img: '/projects/tibuchina.jpg', lines: ['Web institucional de una corporación del Quindío. React + TypeScript.'], href: 'https://tibuchina.vercel.app' },
          { x: 47.2, y: 31.9, label: 'Pantalla 3', title: 'Sylva', img: '/projects/sylva.jpg', lines: ['Landing de producto con animaciones al hacer scroll. Astro.'], href: 'https://landing-sylva.vercel.app' },
      ],
    },
  },
  {
    id: 'jupiter', n: '04', title: 'Júpiter', place: 'El observatorio',
    summary: 'Mi asistente personal con IA: reconoce mi voz, habla con voz propia, recuerda y maneja el Mac. El proyecto más grande que he construido.',
    highlights: ['IA', 'Voz propia', 'Memoria'],
    to: '/jupiter', img: '/islas/jupiter.jpg',
    map: { x: 700, y: 650 },
    effect: 'planet',
    cut: {
      img: '/islas/jupiter-mapa.webp', ax: 0.5, ay: 0.52,
      fx: { x: 41.9, y: 13 },
      spots: [
        {
          x: 41.9, y: 13, label: 'El planeta', title: 'Júpiter · en línea', typing: true,
          lines: [
            '> Hola, soy Júpiter.',
            '> Diego me construyó para que lo conozca de verdad.',
            '> Escucho, respondo con voz propia y guardo memoria de lo que hablamos.',
            '> Vivo en su Mac, sigo en la nube y voy camino al iPhone.',
          ],
        },
        {
          x: 57, y: 27, label: 'El observatorio', title: 'Cómo está hecho',
          lines: ['Un núcleo con módulos separados: voz, memoria y cerebro.', 'Lo delicado lo decide el código; la charla, el modelo.'],
        },
      ],
    },
    spots: [
      {
        x: 59.2, y: 20.5, label: 'El planeta', title: 'Júpiter · en línea', typing: true,
        lines: [
          '> Hola, soy Júpiter.',
          '> Diego me construyó para que lo conozca de verdad.',
          '> Escucho, respondo con voz propia y guardo memoria de lo que hablamos.',
          '> Vivo en su Mac, sigo en la nube y voy camino al iPhone.',
        ],
      },
      {
        x: 72.5, y: 38, label: 'El observatorio', title: 'Cómo está hecho',
        lines: ['Un núcleo con módulos separados: voz, memoria y cerebro.', 'Lo delicado lo decide el código; la charla, el modelo.'],
      },
    ],
  },
  {
    id: 'logros', n: '05', title: 'Logros', place: 'El faro',
    summary: 'La carrera, el semillero HORUS (etapa nacional de InnovaTecNM 2025 en México) y certificaciones en Scrum, Python y Claude Code.',
    highlights: ['InnovaTecNM 2025', 'HORUS', 'Scrum'],
    to: '/logros', img: '/islas/logros.jpg',
    map: { x: 1120, y: 1360 },
    effect: 'beam',
    cut: {
      img: '/islas/logros-mapa.webp', ax: 0.54, ay: 0.55,
      fx: { x: 55.1, y: 9.3 },
      spots: [
        { x: 55.1, y: 9.3, label: 'La luz del faro', title: 'Ingeniería de Software', lines: ['Corporación Universitaria Alexander von Humboldt.', 'Carrera terminada · grado en marzo de 2027.'] },
        { x: 67, y: 40.4, label: 'El estante', title: 'Certificados', lines: ['Claude Code in Action · Anthropic', 'Scrum Foundation (SFPC) · CertiProf', 'Python Essentials 1 · Cisco', 'Curso básico de RPA · PIX Robotics'] },
        { x: 70.6, y: 14.9, label: 'La bandera', title: 'Semillero HORUS', lines: ['Videojuego para aprender lengua de señas con visión por computadora.', 'Etapa nacional de InnovaTecNM 2025 (Pachuca, México).'] },
      ],
    },
    spots: [
      { x: 65.5, y: 14, label: 'La luz del faro', title: 'Ingeniería de Software', lines: ['Corporación Universitaria Alexander von Humboldt.', 'Carrera terminada · grado en marzo de 2027.'] },
      { x: 76.6, y: 47, label: 'El estante', title: 'Certificados', lines: ['Claude Code in Action · Anthropic', 'Scrum Foundation (SFPC) · CertiProf', 'Python Essentials 1 · Cisco', 'Curso básico de RPA · PIX Robotics'] },
      { x: 81, y: 20.5, label: 'La bandera', title: 'Semillero HORUS', lines: ['Videojuego para aprender lengua de señas con visión por computadora.', 'Etapa nacional de InnovaTecNM 2025 (Pachuca, México).'] },
    ],
  },
]

/** Tamaño del mundo y de cada isla en el mapa */
export const WORLD = { w: 3000, h: 1900 }
export const ISLAND_BOX = { w: 1000, h: 562.5, ax: 0.66, ay: 0.5 }

import {
  siReact, siTypescript, siJavascript, siAstro, siAngular, siNextdotjs, siVuedotjs, siNuxt, siTailwindcss,
  siBootstrap, siVite, siFramer, siThreedotjs, siGreensock,
  siOpenjdk, siSpringboot, siPython, siDjango, siFlask, siNodedotjs, siRubyonrails, siGo, siStrapi, siSwift,
  siPostgresql, siMysql, siMongodb, siSqlite, siDrizzle, siSupabase,
  siClaude, siOllama, siTensorflow, siOpencv,
  siKotlin, siJetpackcompose, siAndroid,
  siGit, siGithub, siGithubactions, siDocker, siKubernetes, siRailway, siJenkins, siGitlab, siLinux,
} from 'simple-icons'

// Todo sale de la hoja de vida vigente de Diego (CV v2) y de su portafolio
// anterior. Nada inventado: si una tecnología no tiene un lugar concreto
// donde se usó, se muestra como "caja de herramientas", sin adornos.

type Icon = { path: string; hex: string }
export type Cat = 'frontend' | 'backend' | 'datos' | 'ia' | 'movil' | 'devops'

export const CATS: { id: Cat | 'todo'; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'datos', label: 'Datos' },
  { id: 'ia', label: 'IA' },
  { id: 'movil', label: 'Móvil' },
  { id: 'devops', label: 'DevOps' },
]

export type Tech = { id: string; name: string; icon: Icon; cat: Cat }

export const TECH: Tech[] = [
  { id: 'react', name: 'React', icon: siReact, cat: 'frontend' },
  { id: 'ts', name: 'TypeScript', icon: siTypescript, cat: 'frontend' },
  { id: 'astro', name: 'Astro', icon: siAstro, cat: 'frontend' },
  { id: 'angular', name: 'Angular', icon: siAngular, cat: 'frontend' },
  { id: 'js', name: 'JavaScript', icon: siJavascript, cat: 'frontend' },
  { id: 'next', name: 'Next.js', icon: siNextdotjs, cat: 'frontend' },
  { id: 'vue', name: 'Vue', icon: siVuedotjs, cat: 'frontend' },
  { id: 'nuxt', name: 'Nuxt', icon: siNuxt, cat: 'frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: siTailwindcss, cat: 'frontend' },
  { id: 'bootstrap', name: 'Bootstrap', icon: siBootstrap, cat: 'frontend' },
  { id: 'vite', name: 'Vite', icon: siVite, cat: 'frontend' },
  { id: 'framer', name: 'Framer Motion', icon: siFramer, cat: 'frontend' },
  { id: 'three', name: 'Three.js', icon: siThreedotjs, cat: 'frontend' },
  { id: 'gsap', name: 'GSAP', icon: siGreensock, cat: 'frontend' },

  { id: 'java', name: 'Java', icon: siOpenjdk, cat: 'backend' },
  { id: 'spring', name: 'Spring Boot', icon: siSpringboot, cat: 'backend' },
  { id: 'python', name: 'Python', icon: siPython, cat: 'backend' },
  { id: 'rails', name: 'Ruby on Rails', icon: siRubyonrails, cat: 'backend' },
  { id: 'strapi', name: 'Strapi', icon: siStrapi, cat: 'backend' },
  { id: 'swift', name: 'Swift', icon: siSwift, cat: 'backend' },
  { id: 'go', name: 'Go', icon: siGo, cat: 'backend' },
  { id: 'node', name: 'Node.js', icon: siNodedotjs, cat: 'backend' },
  { id: 'django', name: 'Django', icon: siDjango, cat: 'backend' },
  { id: 'flask', name: 'Flask', icon: siFlask, cat: 'backend' },

  { id: 'postgres', name: 'PostgreSQL', icon: siPostgresql, cat: 'datos' },
  { id: 'mysql', name: 'MySQL', icon: siMysql, cat: 'datos' },
  { id: 'mongo', name: 'MongoDB', icon: siMongodb, cat: 'datos' },
  { id: 'sqlite', name: 'SQLite', icon: siSqlite, cat: 'datos' },
  { id: 'drizzle', name: 'Drizzle ORM', icon: siDrizzle, cat: 'datos' },
  { id: 'supabase', name: 'Supabase', icon: siSupabase, cat: 'datos' },

  { id: 'claude', name: 'Claude Code', icon: siClaude, cat: 'ia' },
  { id: 'ollama', name: 'Ollama', icon: siOllama, cat: 'ia' },
  { id: 'tensorflow', name: 'TensorFlow', icon: siTensorflow, cat: 'ia' },
  { id: 'opencv', name: 'OpenCV', icon: siOpencv, cat: 'ia' },

  { id: 'kotlin', name: 'Kotlin', icon: siKotlin, cat: 'movil' },
  { id: 'compose', name: 'Jetpack Compose', icon: siJetpackcompose, cat: 'movil' },
  { id: 'android', name: 'Android', icon: siAndroid, cat: 'movil' },

  { id: 'git', name: 'Git', icon: siGit, cat: 'devops' },
  { id: 'github', name: 'GitHub', icon: siGithub, cat: 'devops' },
  { id: 'docker', name: 'Docker', icon: siDocker, cat: 'devops' },
  { id: 'actions', name: 'GitHub Actions', icon: siGithubactions, cat: 'devops' },
  { id: 'gitlab', name: 'GitLab CI', icon: siGitlab, cat: 'devops' },
  { id: 'jenkins', name: 'Jenkins', icon: siJenkins, cat: 'devops' },
  { id: 'k8s', name: 'Kubernetes', icon: siKubernetes, cat: 'devops' },
  { id: 'railway', name: 'Railway', icon: siRailway, cat: 'devops' },
  { id: 'linux', name: 'Linux', icon: siLinux, cat: 'devops' },
]

export type Place = {
  id: string
  name: string
  role: string
  when: string
  dates: string
  what: string
  tech: string[]
  /** Texto específico de una tecnología en este lugar (si no, se usa `what`) */
  detail?: Record<string, string>
  to?: string
}

// En orden cronológico: es el recorrido horizontal de la página
export const PLACES: Place[] = [
  {
    id: 'cofincafe', name: 'Financiera Cofincafe', role: 'Práctica · Desarrollo de Software',
    when: '2024', dates: 'Jun – Sep 2024',
    what: 'Hice el frontend de un sistema de gestión de eventos para asociados y no asociados.',
    tech: ['angular', 'ts', 'bootstrap', 'postgres'],
    detail: { postgres: 'Trabajé con la base de datos PostgreSQL del sistema de eventos.' },
    to: '/sobre-mi',
  },
  {
    id: 'portal', name: 'Portal del Saber', role: 'Práctica · Modelación y Arquitectura de Datos',
    when: '2025', dates: 'Ene – Abr 2025',
    what: 'Módulos de gestión documental en JavaFX que registran más de 300 documentos académicos al mes.',
    tech: ['java', 'mysql'],
    detail: { mysql: 'Conecté MySQL para que la información siempre esté disponible y consistente.' },
    to: '/sobre-mi',
  },
  {
    id: 'horus', name: 'Semillero HORUS', role: 'Investigador · Desarrollador principal',
    when: '2025', dates: 'Mar 2025 – Dic 2026',
    what: 'Videojuego para aprender lengua de señas con visión por computadora. Llegamos a la etapa nacional de InnovaTecNM 2025 en México.',
    tech: ['python', 'opencv', 'tensorflow'],
    to: '/logros',
  },
  {
    id: 'koop', name: 'Koop Tecnológica', role: 'Práctica · Buenas Prácticas de Software',
    when: '2025', dates: 'Jul – Sep 2025',
    what: 'MVP de autenticación con creación y envío de credenciales temporales, en un equipo 100% remoto.',
    tech: ['github', 'git'],
    detail: { github: 'Control de versiones en equipo, 100% remoto.', git: 'Control de versiones en equipo, 100% remoto.' },
    to: '/sobre-mi',
  },
  {
    id: 'yampi', name: 'Yampi.ai · El Hub Ventures', role: 'Práctica · Desarrollo de Software',
    when: '2026', dates: 'Ene – Sep 2026',
    what: 'Mejoré la web pública de Yampi.ai, configuré un CMS headless e integré APIs y SDKs externos.',
    tech: ['astro', 'ts', 'strapi', 'rails', 'github'],
    detail: {
      astro: 'Desarrollé y mejoré la web pública de Yampi.ai: más rápida y responsiva.',
      ts: 'Toda la web pública de Yampi.ai.',
      strapi: 'Lo configuré como CMS headless para manejar el contenido.',
      rails: 'Módulos del backend con Clean Code.',
      github: 'Control de versiones del equipo.',
    },
    to: '/sobre-mi',
  },
  {
    id: 'jarvis', name: 'Jarvis', role: 'Proyecto propio · Asistente con IA',
    when: '2026', dates: '2026',
    what: 'App nativa para Mac con voz, memoria y agenda. Usa un modelo local y le delega programación a Claude Code.',
    tech: ['swift', 'ollama', 'claude'],
    detail: {
      swift: 'App nativa para Mac con 256 pruebas automatizadas.',
      ollama: 'El modelo de lenguaje corre local, en el mismo Mac.',
      claude: 'Jarvis le delega tareas de programación con límites de permisos, costo y tiempo.',
    },
    to: '/jarvis',
  },
  {
    id: 'proyectos', name: 'Proyectos en línea', role: 'Sitios y apps reales',
    when: 'Hoy', dates: 'WebTure · Sylva · Tibuchina · Social-Cue',
    what: 'Sitios para negocios de Armenia y organizaciones, una red social y un sistema de gestión para un café.',
    tech: ['react', 'astro', 'nuxt', 'vue', 'go', 'mongo', 'sqlite', 'drizzle', 'gsap'],
    detail: {
      react: 'CR Salón, Gregorio Rey y Tibuchina, en producción.',
      vue: 'El frontend de Social-Cue, con Nuxt.',
      gsap: 'Las animaciones de WebTure.',
      astro: 'WebTure, Landing Sylva y el sistema de gestión para un café.',
      nuxt: 'Social-Cue, con Nuxt 3.',
      go: 'El backend de Social-Cue.',
      mongo: 'La base de datos de Social-Cue.',
      sqlite: 'El sistema de gestión para un café.',
      drizzle: 'El sistema de gestión para un café.',
    },
    to: '/proyectos',
  },
  {
    id: 'laboratorio', name: 'Apps y experimentos', role: 'Android, 3D y servicios',
    when: 'Hoy', dates: 'Simulador de préstamo · 3D Scroll · Easy Parking',
    what: 'Apps Android con Jetpack Compose, un producto 3D que gira con el scroll y un microservicio de geolocalización en contenedores.',
    tech: ['kotlin', 'compose', 'android', 'three', 'gsap', 'python', 'docker', 'actions'],
    detail: {
      kotlin: 'Un simulador de préstamos con amortización francesa y una app de registro de productos.',
      compose: 'Las pantallas del simulador de préstamos y del registro de productos.',
      android: 'Un simulador de préstamos y una app de registro de productos.',
      three: '3D Scroll: un producto en 3D que gira al ritmo del scroll.',
      gsap: '3D Scroll: textos por capas y revelado circular con ScrollTrigger.',
      python: 'Microservicio de geolocalización para Easy Parking, con API REST.',
      docker: 'Social-Cue, el microservicio de Easy Parking y una SPA en React.',
      actions: 'Integración continua de una SPA en React con Docker.',
    },
    to: '/proyectos',
  },
  {
    id: 'portafolio', name: 'Este portafolio', role: 'Lo que estás viendo',
    when: 'Hoy', dates: 'portafolio-diegodev.vercel.app',
    what: 'Las islas, las nubes y cada animación de este sitio.',
    tech: ['react', 'ts', 'vite', 'tailwind', 'framer'],
  },
]

export const WAYS = [
  'Arquitectura Limpia', 'Arquitectura Hexagonal', 'Microservicios', 'Patrones de diseño',
  'APIs REST', 'Clean Code', 'Scrum', 'QA y pruebas', 'CI/CD', 'Prompt Engineering',
]

export const CERTS: { name: string; org: string; year: string; icon?: Icon }[] = [
  { name: 'Claude Code in Action', org: 'Anthropic', year: '2026', icon: siClaude },
  { name: 'Python Essentials 1', org: 'Cisco', year: '2026', icon: siPython },
  { name: 'Curso básico de RPA', org: 'PIX Robotics LATAM', year: '2025' },
  { name: 'Scrum Foundation Professional (SFPC™)', org: 'CertiProf', year: '2024' },
]

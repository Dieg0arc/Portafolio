// Plan de estudios oficial de Ingeniería de Software Dual (U. Alexander von Humboldt)
// Fuente: unihumboldt.edu.co/es/pregrados/facultad-de-ingenierias/ingenieria-de-software-dual
// SNIES 109285 · 8 semestres · 176 créditos. Las prácticas en empresa (modelo dual) van de 4º a 8º.

export type Course = { name: string; credits: number; practice?: boolean }

export const PENSUM: Course[][] = [
  [
    { name: 'Cátedra Alexander von Humboldt', credits: 2 }, { name: 'Razonamiento Cuantitativo', credits: 2 },
    { name: 'TICS', credits: 2 }, { name: 'Lectoescritura', credits: 2 }, { name: 'Matemáticas Básicas', credits: 3 },
    { name: 'Introducción a la Ingeniería', credits: 2 }, { name: 'Inglés I', credits: 2 }, { name: 'Cálculo Diferencial', credits: 3 },
    { name: 'Algoritmos y Lógica Computacional', credits: 2 }, { name: 'Teoría General de Sistemas', credits: 2 },
  ],
  [
    { name: 'Inglés II', credits: 2 }, { name: 'Cálculo Integral', credits: 3 }, { name: 'Álgebra Lineal', credits: 2 },
    { name: 'Física Mecánica', credits: 3 }, { name: 'Administración para ingenieros', credits: 2 }, { name: 'Ecuaciones Diferenciales', credits: 2 },
    { name: 'Física de Electricidad', credits: 3 }, { name: 'Fundamentos de Electrónica y Telecomunicaciones', credits: 2 }, { name: 'Programación I', credits: 3 },
  ],
  [
    { name: 'Fundamentos de Investigación', credits: 2 }, { name: 'Inglés III', credits: 2 }, { name: 'Estadística I', credits: 2 },
    { name: 'Programación II', credits: 3 }, { name: 'Análisis Numérico', credits: 2 }, { name: 'Formación de Instructores', credits: 2 },
    { name: 'Formulación de Proyectos de Ingeniería de Software', credits: 2 }, { name: 'Ingeniería de Software I', credits: 3 },
    { name: 'Bases de Datos I', credits: 2 }, { name: 'Metodología de Desarrollo I', credits: 2 },
  ],
  [
    { name: 'Práctica en Desarrollo de Software', credits: 10, practice: true }, { name: 'Análisis y Diseño de Sistemas', credits: 2 },
    { name: 'Estructuras de Datos', credits: 3 }, { name: 'Ingeniería de Software II', credits: 3 }, { name: 'Bases de Datos II', credits: 2 },
    { name: 'Metodología de Desarrollo II', credits: 2 },
  ],
  [
    { name: 'Práctica en Modelación y Arquitectura de Datos', credits: 10, practice: true }, { name: 'Inglés IV', credits: 2 },
    { name: 'Estadística II', credits: 2 }, { name: 'Arquitectura de Software I', credits: 2 }, { name: 'Programación con Tecnologías Web', credits: 2 },
    { name: 'Tendencias de la Ingeniería de Software', credits: 2 }, { name: 'Pruebas', credits: 2 },
  ],
  [
    { name: 'Práctica en buenas prácticas de ingeniería y arquitectura de software', credits: 10, practice: true }, { name: 'Ciudadanía', credits: 2 },
    { name: 'Inglés V', credits: 2 }, { name: 'Sistemas Operativos', credits: 3 }, { name: 'Arquitectura de Software II', credits: 2 }, { name: 'Modelos de Calidad', credits: 3 },
  ],
  [
    { name: 'Práctica en Modelos de Calidad y Metodologías de Desarrollo', credits: 10, practice: true }, { name: 'Métodos de Investigación', credits: 3 },
    { name: 'Inglés VI', credits: 2 }, { name: 'Construcción de Aplicaciones Móviles', credits: 2 }, { name: 'Aseguramiento de la Calidad del Software', credits: 3 },
    { name: 'Big Data', credits: 2 },
  ],
  [
    { name: 'Práctica en Aseguramiento de la Calidad del Software', credits: 10, practice: true }, { name: 'Investigación Disciplinar', credits: 2 },
    { name: 'Inglés VII', credits: 2 }, { name: 'Ética Profesional del Ingeniero', credits: 2 }, { name: 'Gestión de Proyectos de Software', credits: 2 },
    { name: 'Electiva I', credits: 2 }, { name: 'Electiva II', credits: 2 },
  ],
]

// Lo aprendido, agrupado por área a partir del pensum
export const LEARNED: { area: string; items: string[] }[] = [
  { area: 'Desarrollo', items: ['Algoritmos y lógica', 'Programación I y II', 'Estructuras de datos', 'Tecnologías web', 'Aplicaciones móviles'] },
  { area: 'Arquitectura y calidad', items: ['Arquitectura de software I y II', 'Pruebas', 'Modelos de calidad', 'Aseguramiento de la calidad'] },
  { area: 'Datos', items: ['Bases de datos I y II', 'Modelación de datos', 'Big Data', 'Estadística I y II'] },
  { area: 'Proyectos y equipo', items: ['Metodologías de desarrollo', 'Análisis y diseño de sistemas', 'Gestión de proyectos', 'Ética profesional'] },
  { area: 'Bases de ingeniería', items: ['Cálculo, álgebra y ecuaciones', 'Física', 'Análisis numérico', 'Sistemas operativos'] },
]

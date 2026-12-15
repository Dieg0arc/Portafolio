// Prácticas en empresa del modelo dual (fuente: CV de Diego, v2, dic-2026)
export type Job = { sem: string; company: string; role: string; dates: string; stack: string[]; did: string[] }

export const EXPERIENCIA: Job[] = [
  {
    sem: 'VII – VIII', company: 'Fundación El Hub Ventures · Yampi.ai', role: 'Practicante de Desarrollo de Software',
    dates: 'Ene 2026 – Sep 2026', stack: ['Astro', 'TypeScript', 'Strapi', 'Ruby on Rails'],
    did: ['Desarrollé y mejoré la web pública de Yampi.ai.', 'Configuré Strapi como CMS headless e integré APIs y SDKs externos.', 'Pruebas de QA y modelos de aseguramiento de la calidad.'],
  },
  {
    sem: 'VI', company: 'Koop Tecnológica', role: 'Practicante, Buenas Prácticas de Software',
    dates: 'Jul 2025 – Sep 2025', stack: ['100% remoto', 'Clean Code', 'GitHub'],
    did: ['MVP del módulo de autenticación para el ingreso seguro de candidatos.', 'Creación y envío de credenciales temporales desde el backend.'],
  },
  {
    sem: 'V', company: 'Portal del Saber', role: 'Practicante, Modelación y Arquitectura de Datos',
    dates: 'Ene 2025 – Abr 2025', stack: ['Java', 'JavaFX', 'MySQL'],
    did: ['Módulos de gestión documental que automatizan el registro de más de 300 documentos al mes.'],
  },
  {
    sem: 'IV', company: 'Financiera Cofincafe', role: 'Practicante de Desarrollo de Software',
    dates: 'Jun 2024 – Sep 2024', stack: ['Angular', 'TypeScript', 'Bootstrap', 'PostgreSQL'],
    did: ['Frontend de un sistema de gestión de eventos para asociados y no asociados.'],
  },
]

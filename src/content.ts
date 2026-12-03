export const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`;

export const profile = {
  name: 'Jesús Anselmo Morales Alvarado',
  email: 'moralesalvaradojesus1@gmail.com',
  github: 'https://github.com/jessusmorales',
  linkedin: 'https://www.linkedin.com/in/jes%C3%BAs-anselmo-morales-alvarado-6912aa294/',
  cv: media('cv-jesus-morales.pdf'),
};

export type Category = 'Frontend' | 'Full stack' | 'Backend';

type Capture = { file: string; alt: string; label: string };

export type Project = {
  id: string;
  name: string;
  category: Category;
  context: string;
  summary: string;
  challenge: string;
  implementation: string;
  contribution?: string;
  stack: string[];
  captures: Capture[];
  code?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: 'bidtech', name: 'BidTech', category: 'Frontend', context: 'Inteligencia de negocios',
    summary: 'Dashboard que convierte indicadores comerciales en señales para decidir dónde actuar.',
    challenge: 'Reunir ingresos, conversión y riesgo comercial en una vista que permita pasar del seguimiento a una decisión.',
    implementation: 'La interfaz agrupa métricas, filtros por año y servicio, visualizaciones y un simulador de escenarios. El tablero usa datos de demostración.',
    contribution: 'Trabajé en el rediseño visual del tablero y preparé la compilación interactiva para el despliegue en Vercel.',
    stack: ['React', 'TypeScript', 'Recharts'],
    captures: [
      { file: 'bidtech.webp', alt: 'Panel de BidTech con métricas, filtros y gráficos de ingresos', label: 'Pulso ejecutivo' },
      { file: 'bidtech-simulador.webp', alt: 'Simulador comercial de BidTech con controles y resultados proyectados', label: 'Simulador' },
    ],
    code: 'https://github.com/jessusmorales/bidtech-dashboard', demo: 'https://bidtech-dashboard.vercel.app/',
  },
  {
    id: 'especializate', name: 'EspecIAliza.te', category: 'Full stack', context: 'Orientación académica',
    summary: 'Aplicación que guía a estudiantes de Ingeniería Informática en la elección de sus electivos.',
    challenge: 'Entender qué opciones permite la malla y cuáles se acercan mejor a los intereses de cada estudiante.',
    implementation: 'El flujo importa una ficha académica, valida prerrequisitos con reglas explícitas y muestra recomendaciones. Gemini apoya las consultas sobre el catálogo y los sílabos.',
    contribution: 'Implementé mejoras en la selección de intereses, el flujo de planificación, la exportación del plan en PDF y las respuestas del asistente académico.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini'],
    captures: [
      { file: 'especializate.webp', alt: 'Página inicial de EspecIAliza.te con la ruta guiada para elegir electivos', label: 'Inicio de la ruta' },
    ],
    demo: 'https://especializate.vercel.app/',
  },
  {
    id: 'trust', name: 'TRUST dev', category: 'Frontend', context: 'Desarrollo Profesional I',
    summary: 'Prototipo que convierte evidencias de aprendizaje en un perfil profesional compartible.',
    challenge: 'Mostrar cómo un estudiante sin experiencia laboral formal podría presentar evidencias de sus habilidades técnicas.',
    implementation: 'El MVP conecta una evaluación simulada, un tablero de proyectos y una credencial cuya huella SHA-256 se genera en el navegador mediante Web Crypto API.',
    contribution: 'Publiqué la implementación inicial de la demo navegable para mostrar el recorrido desde la evaluación hasta la credencial.',
    stack: ['JavaScript', 'CSS', 'Web Crypto API'],
    captures: [
      { file: 'trust.webp', alt: 'Escritorio de TRUST dev con perfil profesional y flujo de evidencias', label: 'Panel de demostración' },
      { file: 'trust-badge.webp', alt: 'Pantalla de TRUST dev para generar la credencial TrustBadge', label: 'TrustBadge' },
    ],
    code: 'https://github.com/jessusmorales/Trust-dev', demo: 'https://trust-dev.vercel.app/',
  },
  {
    id: 'hiraoka', name: 'Hiraoka Services', category: 'Backend', context: 'Oficina de Proyectos de Informática · UPCH',
    summary: 'Portal de posventa desarrollado en equipo para digitalizar flujos operativos.',
    challenge: 'Organizar el acceso y la persistencia de información en una plataforma de servicios de posventa.',
    implementation: 'El repositorio documenta un servicio de autenticación en Node.js, una puerta de enlace para las APIs y un entorno reproducible con Docker Compose.',
    contribution: 'Participé en el desarrollo backend, con lógica de negocio, persistencia y flujos para usuarios. Trabajé con servicios contenerizados y una base de datos relacional.',
    stack: ['Node.js', 'PostgreSQL', 'Docker', 'REST'],
    captures: [{ file: 'hiraoka.webp', alt: 'Formulario de consulta de servicio del portal Hiraoka', label: 'Consulta de servicio' }],
    code: 'https://github.com/jessusmorales/hiraoka-services',
  },
];

export const certificates = [
  { name: 'Business Intelligence Foundation', code: 'BIFPC™', date: '16 oct. 2026', type: 'Inteligencia de negocios', file: 'certiprof-bifpc.pdf' },
  { name: 'Remote Work', code: 'RWPC™', date: '19 nov. 2026', type: 'Colaboración remota', file: 'certiprof-rwpc.pdf' },
];

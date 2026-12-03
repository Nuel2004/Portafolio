export const figmaPortfolio =
  'https://www.figma.com/design/UjgsUQFK17huB4rYTz3hyB/Portafolio-y-Gu%C3%ADa-de-estilos'

// `colors` define el degradado de la portada de cada proyecto.
// `highlight` es la frase grande que aparece en la portada.
export const projects = [
  {
    title: 'JHS — Cofradía Jesús Salvador',
    description:
      'Plataforma digital para la Cofradía Jesús Salvador de los Hombres (Montijo, Badajoz): gestión de hermanos, seguimiento GPS en tiempo real de la procesión, tienda oficial con pago online y panel de administración.',
    highlight: 'La procesión, en directo en el móvil',
    tech: ['TypeScript', 'React', 'Supabase', 'Stripe', 'Tailwind CSS'],
    repo: 'https://github.com/Nuel2004/JHS',
    demo: 'https://jhs-woad.vercel.app',
    figma: null,
    status: 'En desarrollo',
    colors: ['#7b5cff', '#f0479a'],
  },
  {
    title: 'IES Albarregas — Web 3D',
    description:
      'Web promocional del instituto con un modelo 3D interactivo, construida con React Three Fiber y Tailwind CSS.',
    highlight: 'El instituto, en 3D y a un clic',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Three.js'],
    repo: 'https://github.com/Nuel2004/Diseno',
    demo: null,
    figma: null,
    status: null,
    colors: ['#f0479a', '#ff7a45'],
  },
  {
    title: 'AventuraJS',
    description:
      'Juego de aventura conversacional en JavaScript, con animaciones GSAP y diseño propio en Figma.',
    highlight: 'Una aventura que se juega hablando',
    tech: ['JavaScript', 'GSAP', 'Figma'],
    repo: 'https://github.com/Nuel2004/AventuraJS',
    demo: 'https://nuel2004.github.io/AventuraJS/',
    figma: 'https://www.figma.com/proto/tWktZty5KYJtcd8Oe2Zt9q/AventuraJS?node-id=0-1',
    status: null,
    colors: ['#ff7a45', '#ffc24b'],
  },
  {
    title: 'Tablero Kanban',
    description:
      'Tablero Kanban con arrastrar y soltar para organizar tareas, hecho con JavaScript vanilla.',
    highlight: 'Arrastra, suelta y organiza',
    tech: ['JavaScript', 'CSS'],
    repo: 'https://github.com/Nuel2004/Kanban',
    demo: 'https://nuel2004.github.io/Kanban/',
    figma: null,
    status: null,
    colors: ['#ffc24b', '#7b5cff'],
  },
]

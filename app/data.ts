export interface NavLink {
  href: string;
  label: string;
  description: string;
}

export interface SocialLink {
  href: string;
  label: string;
  description: string;
  kind: "linkedin" | "github" | "email";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "Backend & Datos";
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  imageSrc: string;
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  status: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  imageSrc: string;
  icon: "code" | "api" | "database" | "layout" | "backend";
}

export interface SkillGroup {
  id: "all" | "frontend" | "backend" | "database";
  label: string;
  skills: { name: string; level: string }[];
}

export const profile = {
  name: "Juan David Avila",
  shortName: "JDA",
  role: "Desarrollador de Software",
  tagline:
    "Convierto ideas complejas en productos digitales modulares, rápidos y centrados en el usuario.",
  bio: "Desarrollador de software enfocado en arquitectura modular, validación robusta y experiencias web de alto impacto. Trabajo de punta a punta con React, Next.js, Node.js, Python y bases de datos SQL/NoSQL para transformar necesidades de negocio en software mantenible.",
  location: "Colombia · Remoto",
  availability: "Disponible para proyectos y colaboraciones",
  email: "juannausan123@gmail.com",
  linkedin: "https://www.linkedin.com/in/juan-avila-a36006375/",
  github: "https://github.com/locodavid123",
  cvPath: "/Hoja de Vida.pdf",
  avatarUrl:
    "https://scontent.fvvc3-1.fna.fbcdn.net/v/t1.6435-9/99123250_10158361674883808_6736650525829234688_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHUd2qJQg2ApaaVCe5JEi8I0P_PEpqRo4fQ_88SmpGjh7lqsXq6FNk_-Vpuf40Wy1k&_nc_ohc=7l47WvFOK5EQ7kNvwGQp8TM&_nc_oc=Adm9Z1i6fwhZ-V_ttLQgYG7R-_byAKC89ZAZTKHv39lO6-oXc-0XQmPjPJ6KdxpDTBw&_nc_zt=23&_nc_ht=scontent.fvvc3-1.fna&_nc_gid=AccgGt7J7ftXWSi4gZ-XTg&oh=00_Afe_DCNsedxAsP-8bHge3iE6DZZhyRNlklgGb9v3vFTapA&oe=6925C090",
};

export const navigationLinks: NavLink[] = [
  { href: "/", label: "Inicio", description: "Resumen y enfoque" },
  { href: "/#sobre-mi", label: "Sobre mí", description: "Perfil y stack" },
  { href: "/portafolio", label: "Portafolio", description: "Proyectos realizados" },
  { href: "/servicios", label: "Servicios", description: "Soluciones a medida" },
  { href: "/contact", label: "Contacto", description: "Hablemos de tu idea" },
];

export const socialLinks: SocialLink[] = [
  {
    href: profile.linkedin,
    label: "LinkedIn",
    description: "Perfil profesional",
    kind: "linkedin",
  },
  {
    href: profile.github,
    label: "GitHub",
    description: "Repositorios y código",
    kind: "github",
  },
  {
    href: `mailto:${profile.email}`,
    label: "Correo",
    description: profile.email,
    kind: "email",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "Next.js", level: "App Router & SSR" },
      { name: "React", level: "UI Modular" },
      { name: "TypeScript", level: "Tipado estricto" },
      { name: "Tailwind CSS", level: "Diseño responsivo" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    skills: [
      { name: "Node.js", level: "Servicios REST" },
      { name: "Express", level: "Middlewares & Auth" },
      { name: "Python", level: "Scripting & Automatización" },
    ],
  },
  {
    id: "database",
    label: "Bases de Datos",
    skills: [
      { name: "PostgreSQL", level: "Modelado relacional" },
      { name: "MySQL", level: "Consultas optimizadas" },
      { name: "MongoDB", level: "Esquemas flexibles" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ecommerce-platform",
    title: "Plataforma E-commerce",
    category: "Full Stack",
    summary:
      "Tienda online completa con catálogo filtrable, carrito persistente y gestión de pedidos.",
    description:
      "Aplicación web orientada a comercio electrónico con arquitectura modular, flujo de compra intuitivo, control de inventario y panel administrativo para productos y órdenes.",
    highlights: [
      "Catálogo dinámico con búsqueda y filtros por categoría",
      "Carrito de compras persistente y cálculo de totales",
      "Panel de administración para gestión de productos",
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/iniciodele-commerce.git",
    featured: true,
    status: "Repositorio activo",
  },
  {
    id: "analytics-dashboard",
    title: "Dashboard de Analíticas",
    category: "Frontend",
    summary:
      "Panel interactivo para monitoreo de métricas en tiempo real, KPIs y reportes filtrables.",
    description:
      "Interfaz analítica pensada para equipos de producto y operación, con tarjetas KPI, visualización comparativa por rango de fechas y exportación estructurada de datos.",
    highlights: [
      "Componentes de métricas reutilizables y responsivos",
      "Filtros dinámicos por periodo y segmento",
      "Arquitectura preparada para consumo de APIs REST",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
    repoUrl: profile.github,
    featured: true,
    status: "Showcase UI",
  },
  {
    id: "task-manager-pro",
    title: "Task Manager Pro",
    category: "Full Stack",
    summary:
      "Gestor colaborativo de tareas con tableros Kanban, prioridades y estados personalizables.",
    description:
      "Sistema de productividad diseñado para organizar flujos de trabajo de equipos ágiles con seguimiento de avance, filtros por responsable y persistencia en base de datos.",
    highlights: [
      "Vista Kanban organizada por estados de ejecución",
      "Validación de formularios y estados optimistas",
      "Diseño enfocado en velocidad de captura",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    imageSrc: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800",
    repoUrl: profile.github,
    featured: true,
    status: "Proyecto conceptual",
  },
  {
    id: "cms-editorial",
    title: "Blog & Gestor de Contenidos",
    category: "Backend & Datos",
    summary:
      "Plataforma de publicación con API de artículos, categorías y renderizado optimizado para SEO.",
    description:
      "Solución editorial construida para publicar artículos técnicos con rutas dinámicas, metadatos automáticos y panel de edición estructurado.",
    highlights: [
      "Rutas optimizadas para indexación y lectura",
      "Modelado de categorías, etiquetas y borradores",
      "API REST con validación de payloads",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800",
    repoUrl: profile.github,
    status: "Arquitectura base",
  },
  {
    id: "corporate-web",
    title: "Sitio Web Corporativo",
    category: "Frontend",
    summary:
      "Presencia digital moderna de alto rendimiento con animaciones sutiles y formulario integrado.",
    description:
      "Sitio institucional diseñado con enfoque en velocidad de carga, jerarquía visual clara y conversión de visitantes hacia canales de contacto directo.",
    highlights: [
      "Diseño responsivo adaptado a móvil y escritorio",
      "Integración con endpoint de contacto y validación",
      "Optimización de imágenes y tipografías",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
    repoUrl: profile.github,
    status: "Plantilla productiva",
  },
  {
    id: "api-automation-suite",
    title: "Suite Backend & Automatización",
    category: "Backend & Datos",
    summary:
      "Servicios RESTful y scripts en Python para integración de datos, colas y reportes automáticos.",
    description:
      "Conjunto de microservicios y herramientas CLI orientadas a conectar bases de datos SQL/NoSQL, automatizar procesos repetitivos y exponer endpoints seguros.",
    highlights: [
      "Endpoints REST documentados y validados",
      "Consultas eficientes sobre MySQL y PostgreSQL",
      "Scripts en Python para procesamiento por lotes",
    ],
    technologies: ["Node.js", "Python", "MySQL", "PostgreSQL"],
    imageSrc: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800",
    repoUrl: profile.github,
    status: "Backend core",
  },
];

export const services: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Desarrollo Web a Medida",
    category: "Frontend & Full Stack",
    summary:
      "Aplicaciones web modernas, rápidas y escalables con Next.js, React y TypeScript.",
    description:
      "Construyo interfaces claras, responsivas y mantenibles desde la arquitectura de componentes hasta el despliegue en producción.",
    deliverables: [
      "Arquitectura modular con App Router",
      "Diseño responsivo y accesible",
      "Optimización de carga y SEO técnico",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800",
    icon: "code",
  },
  {
    id: "api-rest",
    title: "Desarrollo de APIs RESTful",
    category: "Integraciones",
    summary:
      "Diseño e implementación de APIs seguras para conectar aplicaciones web, móviles y servicios externos.",
    description:
      "Creo endpoints bien estructurados con validación estricta de datos, manejo consistente de errores y autenticación.",
    deliverables: [
      "Contratos de API claros y predecibles",
      "Validación de entradas y manejo de errores",
      "Integración con pasarelas y servicios terceros",
    ],
    technologies: ["Node.js", "Express", "Next.js API", "REST"],
    imageSrc: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800",
    icon: "api",
  },
  {
    id: "databases",
    title: "Gestión de Bases de Datos",
    category: "Datos & Modelado",
    summary:
      "Modelado eficiente y consultas optimizadas en motores relacionales y NoSQL.",
    description:
      "Diseño esquemas sólidos pensados para integridad referencial, rendimiento en consultas y crecimiento ordenado de los datos.",
    deliverables: [
      "Modelado entidad-relación o documental",
      "Índices y optimización de consultas",
      "Estrategia de migraciones y respaldos",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB"],
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800",
    icon: "database",
  },
  {
    id: "ui-layout",
    title: "Maquetación y Sistemas UI",
    category: "Diseño Técnico",
    summary:
      "Transformación de prototipos en interfaces limpias con HTML5 semántico y Tailwind CSS.",
    description:
      "Implemento sistemas de componentes coherentes con especial cuidado en jerarquía visual, espaciado y microinteracciones.",
    deliverables: [
      "Librería de componentes reutilizables",
      "Estados interactivos y feedback visual",
      "Consistencia móvil y escritorio",
    ],
    technologies: ["HTML5", "CSS3", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?q=80&w=800",
    icon: "layout",
  },
  {
    id: "backend-scripting",
    title: "Backend y Automatización",
    category: "Lógica de Servidor",
    summary:
      "Automatización de procesos, flujos de datos y lógica de negocio en Node.js y Python.",
    description:
      "Desarrollo scripts, tareas programadas y servicios backend para reducir trabajo manual y dar confiabilidad a la operación.",
    deliverables: [
      "Scripts de automatización y ETL",
      "Procesamiento asíncrono y reportes",
      "Código limpio y documentado",
    ],
    technologies: ["Python", "Node.js", "JavaScript ES6+"],
    imageSrc: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800",
    icon: "backend",
  },
];

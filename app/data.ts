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

export type ProjectCategory =
  | "Full Stack"
  | "Móvil & IA"
  | "Backend & Datos"
  | "Frontend";

export interface ProjectItem {
  id: string;
  repoName?: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  imageSrc: string;
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  status: string;
  updatedAt?: string;
  stars?: number;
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
  id: "frontend" | "backend" | "database" | "mobile";
  label: string;
  skills: { name: string; level: string }[];
}

export const profile = {
  name: "Juan David Avila",
  shortName: "JDA",
  githubUsername: "locodavid123",
  role: "Desarrollador de Software",
  tagline:
    "Convierto ideas complejas en productos digitales modulares, rápidos y centrados en el usuario.",
  bio: "Desarrollador de software enfocado en arquitectura modular, validación robusta y experiencias web y móviles de alto impacto. Trabajo con Next.js, React, TypeScript, Node.js, Java/Spring Boot, Flutter y bases de datos PostgreSQL, MySQL y Firebase.",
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
  { href: "/portafolio", label: "Portafolio", description: "Mis repositorios" },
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
      { name: "Node.js", level: "Express & REST" },
      { name: "Java / Spring Boot", level: "APIs empresariales" },
      { name: "Prisma ORM", level: "Modelado y auth JWT" },
      { name: "Python", level: "Scripting & Datos" },
    ],
  },
  {
    id: "database",
    label: "Bases de Datos",
    skills: [
      { name: "PostgreSQL", level: "Modelado relacional" },
      { name: "MySQL", level: "Consultas optimizadas" },
      { name: "Firestore / MongoDB", level: "NoSQL en tiempo real" },
    ],
  },
  {
    id: "mobile",
    label: "Móvil & DevOps",
    skills: [
      { name: "Flutter / Dart", level: "Apps multiplataforma" },
      { name: "Firebase", level: "Auth & Reglas" },
      { name: "Docker", level: "Contenedores y Compose" },
      { name: "Gemini AI", level: "Visión y NLP" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ecopost-pos",
    repoName: "post",
    title: "EcoPost Gastro POS",
    category: "Full Stack",
    summary:
      "Plataforma web multi-negocio de punto de venta para restaurantes con roles, mesas, pedidos y reportes.",
    description:
      "Sistema POS integral diseñado para restaurantes y negocios gastronómicos. Soporta múltiples empresas en una sola instalación con autenticación JWT en cookie HttpOnly, control de mesas, productos, ventas, reportes y módulo Jukebox integrado.",
    highlights: [
      "Autenticación con JWT HttpOnly y roles USER, ADMIN y SUPERADMIN",
      "Arquitectura multi-negocio con aislamiento por empresa",
      "Persistencia con PostgreSQL y Prisma 7 + generación de QR",
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "JWT"],
    imageSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/post",
    featured: true,
    status: "Full Stack · PostgreSQL",
    updatedAt: "2026-09-03T04:51:01Z",
  },
  {
    id: "tutorias-matching",
    repoName: "testing-parcial",
    title: "Tutorías entre Pares — Matching",
    category: "Full Stack",
    summary:
      "Sistema web que registra tutores y solicitudes, calcula un score ponderado y recomienda al mejor tutor.",
    description:
      "Monorepo con arquitectura de monolito modular y documentación arquitectónica (ADR). Evalúa compatibilidad entre estudiantes y tutores mediante criterios ponderados y entrega una justificación clara de la recomendación.",
    highlights: [
      "Monorepo con npm workspaces (React + Vite y Node.js + Express)",
      "Motor de scoring ponderado con PostgreSQL 17",
      "Entorno reproducible con Docker Compose y documentación ADR",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/testing-parcial",
    featured: true,
    status: "Monorepo · Docker",
    updatedAt: "2026-11-11T15:12:13Z",
  },
  {
    id: "shih-tzu-ai-suite",
    repoName: "beta",
    title: "Shih Tzu Grooming & AI Suite",
    category: "Móvil & IA",
    summary:
      "App móvil en Flutter con simulador de cortes y diagnóstico estético-veterinario usando Google Gemini 2.5 Flash.",
    description:
      "Aplicación móvil integral en Dart/Flutter especializada en el cuidado y estilismo de perros Shih Tzu. Integra visión artificial con Gemini 2.5 Flash para simular 5 estilos de corte oficiales y apoyar el cuidado diario.",
    highlights: [
      "Simulador de 5 estilos de corte impulsado por Gemini 2.5 Flash",
      "Integración con Firebase y reglas de seguridad en Firestore",
      "Compilación multiplataforma Android / iOS desde Flutter",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Firestore", "Gemini AI"],
    imageSrc: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/beta",
    featured: true,
    status: "Móvil · IA",
    updatedAt: "2026-11-07T05:28:44Z",
  },
  {
    id: "tiendaya-api",
    repoName: "tiendas-ya-parcial2",
    title: "Tiendaya — API REST de Pedidos",
    category: "Backend & Datos",
    summary:
      "API REST en Java 21 y Spring Boot para administrar productos, carrito, cálculo de totales e inventario.",
    description:
      "Servicio backend robusto para comercio electrónico que calcula subtotales y totales en el servidor, preserva el precio vigente al añadir productos al carrito y descuenta inventario de forma atómica al confirmar la compra.",
    highlights: [
      "Construida con Java 21 y Spring Boot 4",
      "Cálculo de precios y control de stock desde el servidor",
      "Colección de pruebas en Postman y despliegue con Docker Compose",
    ],
    technologies: ["Java", "Spring Boot", "REST API", "Docker", "Postman"],
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/tiendas-ya-parcial2",
    featured: true,
    status: "Backend · Java 21",
    updatedAt: "2026-10-20T02:41:18Z",
  },
  {
    id: "sentiment-analysis",
    repoName: "my-app",
    title: "Plataforma de Análisis de Sentimiento",
    category: "Full Stack",
    summary:
      "Aplicación web con NLP para clasificar comentarios de usuarios a escala mediante datasets estructurados.",
    description:
      "Solución orientada a procesar grandes volúmenes de reseñas y comentarios mediante procesamiento de lenguaje natural, reduciendo el tiempo y subjetividad del análisis manual con visualización clara en Next.js.",
    highlights: [
      "Clasificación automatizada de comentarios con enfoque NLP",
      "Carga y análisis de datasets CSV de presentación",
      "Desplegada en producción sobre Vercel",
    ],
    technologies: ["Next.js", "TypeScript", "NLP", "Tailwind CSS"],
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/my-app",
    demoUrl: "https://my-app-y3zz.vercel.app",
    featured: true,
    status: "En producción · Vercel",
    updatedAt: "2026-05-20T01:23:39Z",
  },
  {
    id: "cyber-games-ahorcado",
    repoName: "juego-ahorcado",
    title: "Cyber Games: Ahorcado Retro",
    category: "Frontend",
    summary:
      "Juego clásico del Ahorcado reinventado con estética Synthwave de los 80s, pistas y estado desacoplado.",
    description:
      "Aplicación interactiva desarrollada con Next.js, React y Tailwind CSS con estética retrofuturista neón, efectos CRT Scanline, sistema de pistas tecnológicas y arquitectura lista para contenedores con Docker y Nginx.",
    highlights: [
      "Custom Hook dedicado para desacoplar la lógica del juego",
      "Sistema interactivo de pistas y estética Outrun/Synthwave",
      "Configuración completa con Dockerfile, Compose y Nginx",
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Docker"],
    imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/juego-ahorcado",
    demoUrl: "https://juego-ahorcado-nine.vercel.app",
    featured: true,
    status: "En producción · Vercel",
    updatedAt: "2026-05-12T15:51:33Z",
  },
  {
    id: "oliva-y-pimienta",
    repoName: "proyecto-aplicativomovil-tienda",
    title: "Oliva y Pimienta — App Restaurante",
    category: "Móvil & IA",
    summary:
      "App móvil en Flutter con Material Design 3, Slivers, notificaciones locales y consumo de TheMealDB API.",
    description:
      "Aplicación móvil para restaurante con navegación fluida basada en CustomScrollView y SliverAppBar, pantallas de autenticación con validaciones, menú dinámico conectado a API externa y notificaciones multiplataforma.",
    highlights: [
      "Interfaz moderna con Material Design 3 y SliverAppBar",
      "Consumo en vivo de categorías y recetas desde TheMealDB",
      "Notificaciones locales para Android, iOS y Windows",
    ],
    technologies: ["Flutter", "Dart", "Material 3", "REST API"],
    imageSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/proyecto-aplicativomovil-tienda",
    status: "App Móvil · Flutter",
    updatedAt: "2026-05-23T00:51:59Z",
  },
  {
    id: "inicio-ecommerce",
    repoName: "iniciodele-commerce",
    title: "E-commerce & Persistencia SQL",
    category: "Full Stack",
    summary:
      "Base de tienda online en Next.js conectada directamente a PostgreSQL mediante esquema SQL propio.",
    description:
      "Proyecto web enfocado en la integración directa entre Next.js y PostgreSQL (`pg`) con scripts de base de datos (`ecomerce.sql`) para catálogo y operaciones comerciales.",
    highlights: [
      "Esquema relacional definido en ecomerce.sql",
      "Conexión directa a PostgreSQL desde Next.js",
      "Estructura modular App Router",
    ],
    technologies: ["Next.js", "React", "JavaScript", "PostgreSQL"],
    imageSrc: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/iniciodele-commerce",
    status: "Web + PostgreSQL",
    updatedAt: "2025-11-16T20:12:08Z",
  },
  {
    id: "creacion-productos",
    repoName: "creacion_productos",
    title: "Products API & CRUD PostgreSQL",
    category: "Backend & Datos",
    summary:
      "API y módulo de creación y gestión de productos respaldado por PostgreSQL y scripts SQL.",
    description:
      "Aplicación enfocada en operaciones CRUD de inventario y catálogo de productos con endpoints en Next.js y modelado SQL en `creacion_productos.sql`.",
    highlights: [
      "Endpoints API para alta y consulta de productos",
      "Integración con PostgreSQL mediante pg y dotenv",
      "Esquema SQL reproducible incluido en el repositorio",
    ],
    technologies: ["Next.js", "JavaScript", "PostgreSQL", "REST API"],
    imageSrc: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800",
    repoUrl: "https://github.com/locodavid123/creacion_productos",
    status: "API + SQL",
    updatedAt: "2025-10-22T23:49:54Z",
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
      "Diseño e implementación de APIs seguras en Node.js o Java Spring Boot para conectar web y móvil.",
    description:
      "Creo endpoints bien estructurados con validación estricta de datos, manejo consistente de errores y autenticación.",
    deliverables: [
      "Contratos de API claros y predecibles",
      "Validación de entradas y manejo de errores",
      "Documentación con Postman y Docker",
    ],
    technologies: ["Node.js", "Express", "Java", "Spring Boot"],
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
      "Modelado entidad-relación con Prisma o SQL",
      "Índices y optimización de consultas",
      "Reglas y seguridad en Firestore / MongoDB",
    ],
    technologies: ["PostgreSQL", "MySQL", "Prisma", "Firestore"],
    imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800",
    icon: "database",
  },
  {
    id: "ui-layout",
    title: "Maquetación y Apps Móviles",
    category: "Web & Flutter",
    summary:
      "Interfaces web con Tailwind CSS y aplicaciones móviles multiplataforma en Flutter.",
    description:
      "Implemento experiencias visuales cuidadas tanto en navegador como en dispositivos Android e iOS con Material Design 3.",
    deliverables: [
      "Librería de componentes reutilizables",
      "Estados interactivos y feedback visual",
      "Apps multiplataforma con Flutter y Firebase",
    ],
    technologies: ["Tailwind CSS", "Flutter", "Dart", "Material 3"],
    imageSrc: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?q=80&w=800",
    icon: "layout",
  },
  {
    id: "backend-scripting",
    title: "Backend, IA y Automatización",
    category: "Lógica de Servidor",
    summary:
      "Automatización de procesos, análisis de datos e integración con modelos de IA como Gemini.",
    description:
      "Desarrollo servicios backend, contenedores Docker y flujos inteligentes para automatizar tareas y potenciar productos digitales.",
    deliverables: [
      "Integración con APIs de IA (Gemini / NLP)",
      "Contenerización con Docker Compose",
      "Código limpio, probado y documentado",
    ],
    technologies: ["Python", "Node.js", "Docker", "Gemini AI"],
    imageSrc: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800",
    icon: "backend",
  },
];

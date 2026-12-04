import projectsData from './projects.json';

export interface ServiceItem {
  category: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  label: string;
  client: string;
  authorizedLabel: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  problem: string;
  solution: string;
  scope: string[];
  technologies: string[];
  results: string[];
}

export const COMPANY = {
  brandShort: 'M&G',
  name: 'M&G Consultoría Informática EIRL',
  tagline: 'Consultoría Informática, Software & Datos',
  email: 'contacto@mgconsultoria.example',
  whatsappUrl: 'https://wa.me/5491100000000',
  location: 'Consultoría Tecnológica · Atención Remota y Presencial',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  siteUrl: 'https://mgconsultoria.example',
};

export const HERO_DATA = {
  eyebrow: 'M&G Consultoría Informática EIRL / Ingeniería & Producto Digital',
  titleTop: 'M&G',
  titleAccent: 'CONSULTORÍA',
  subtitlePrefix: 'Software a medida.',
  subtitleAccent: 'Resultados verificables.',
  summary:
    'En M&G Consultoría Informática EIRL diseñamos y construimos plataformas web, automatizaciones e integraciones con IA para organizaciones que necesitan sistemas confiables, rápidos y fáciles de operar.',
  highlights: [
    'Arquitectura web & APIs',
    'Automatización & Datos',
    'Proyectos llave en mano',
  ],
  primaryCta: 'Explorar servicios',
  secondaryCta: 'Consultar proyecto',
};

export const ABOUT_DATA = {
  heading: 'Tecnología pensada para operar.',
  number: '01 / Nosotros',
  lead: 'Somos un equipo de <strong>ingeniería y producto</strong> enfocado en resolver problemas operativos reales — combinando arquitectura sólida, diseño claro y entregas medibles.',
  body: 'Trabajamos con ciclos cortos, alcance transparente y documentación técnica desde el primer día para que cada sistema siga funcionando cuando el proyecto pasa a producción.',
  criteria: [
    {
      index: '01',
      title: 'Claridad antes que complejidad',
      detail: 'Elegimos la arquitectura más simple que resuelva el problema real sin deuda técnica innecesaria.',
    },
    {
      index: '02',
      title: 'Alcance y métricas verificables',
      detail: 'Cada entrega se valida con criterios concretos de rendimiento, seguridad y uso operativo.',
    },
    {
      index: '03',
      title: 'Propiedad total del cliente',
      detail: 'Código limpio, repositorios ordenados y transferencia técnica completa sin dependencias ocultas.',
    },
  ],
};

export const SERVICES_DATA = {
  heading: 'Soluciones tecnológicas.',
  number: '02 / Servicios',
  note: 'VÍAS DE CONSULTA / Diagnóstico inicial sin cargo · Propuesta cerrada por etapas · Soporte evolutivo',
  items: [
    {
      category: '01 / Desarrollo Web',
      title: 'Plataformas & Sitios de Alto Rendimiento',
      description: 'Sitios institucionales, portales de clientes y aplicaciones web livianas optimizadas para velocidad y SEO.',
      deliverables: ['Arquitectura Astro / Next.js', 'Integración con CMS o APIs', 'Optimización Core Web Vitals'],
    },
    {
      category: '02 / Backend & APIs',
      title: 'Sistemas Internos e Integraciones',
      description: 'Servicios backend robustos para conectar ERPs, CRMs, pasarelas de pago y flujos de negocio.',
      deliverables: ['APIs REST y webhooks', 'Autenticación y roles', 'Bases SQLite / PostgreSQL'],
    },
    {
      category: '03 / Datos & IA',
      title: 'Clasificación, Visión y Automatización',
      description: 'Pipelines de análisis, detección de anomalías y asistentes conectados a documentos o bases propias.',
      deliverables: ['Modelos scikit-learn / OpenCV', 'Extracción y tableros', 'Automatización de reportes'],
    },
    {
      category: '04 / Infraestructura',
      title: 'Despliegue, Observabilidad y Soporte',
      description: 'Puesta en producción segura, monitoreo continuo y mantenimiento evolutivo de sistemas críticos.',
      deliverables: ['CI/CD y contenedores', 'Backups y monitoreo', 'Auditoría de rendimiento'],
    },
  ] satisfies ServiceItem[],
};

export const PROJECTS: ProjectItem[] = projectsData;

export const PHILOSOPHY_DATA = {
  eyebrow: 'CRITERIO DE TRABAJO',
  quote: 'LA MEJOR FORMA DE PREDECIR EL FUTURO ES CONSTRUIRLO BIEN.',
};

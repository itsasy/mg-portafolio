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
  artworkClass: 'artwork-signal' | 'artwork-identity' | 'artwork-cinema';
  client: string;
  authorizedLabel: string;
  title: string;
  summary: string;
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

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'deteccion-amenazas-red',
    number: 'PROYECTO 01',
    label: 'CIBERSEGURIDAD & IA',
    artworkClass: 'artwork-signal',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'DETECCIÓN DE AMENAZAS DE RED',
    summary:
      'Aplicación para clasificar registros de tráfico de red en tiempo real como normales o sospechosos mediante un pipeline Random Forest.',
    tags: ['Python', 'Flask', 'scikit-learn', 'SQLite'],
    problem:
      'El equipo de operaciones recibía miles de registros diarios de tráfico sin priorización automática, generando revisiones manuales lentas y alertas tardías.',
    solution:
      'Se implementó un pipeline de preprocesamiento y clasificación con Random Forest expuesto mediante una interfaz web liviana para auditar eventos y puntajes de confianza.',
    scope: [
      'Ingesta y limpieza de logs históricos de tráfico de red',
      'Entrenamiento y validación del modelo de clasificación binaria',
      'Panel web de inspección con historial persistente en SQLite',
    ],
    technologies: ['Python 3', 'Flask', 'scikit-learn (Random Forest)', 'SQLite', 'HTML / CSS'],
    results: [
      'Reducción del tiempo de triaje inicial de registros sospechosos de horas a segundos',
      'Trazabilidad completa de cada lote evaluado con nivel de confianza',
      'Despliegue liviano ejecutable en infraestructura interna sin GPU',
    ],
  },
  {
    slug: 'control-asistencia-inteligente',
    number: 'PROYECTO 02',
    label: 'VISIÓN POR COMPUTADORA',
    artworkClass: 'artwork-identity',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'SISTEMA DE ASISTENCIA INTELIGENTE',
    summary:
      'Plataforma FastAPI para registro facial, marcación automática de asistencia y tablero mensual de métricas en vivo.',
    tags: ['Python', 'FastAPI', 'OpenCV', 'PostgreSQL'],
    problem:
      'La toma de asistencia manual en sedes presenciales generaba demoras al ingreso, errores de carga y consolidación tardía de reportes mensuales.',
    solution:
      'Se desarrolló un servicio FastAPI integrado con OpenCV y NumPy para registro de perfiles, validación biométrica rápida y exportación automática de resúmenes mensuales.',
    scope: [
      'Flujo guiado de alta y actualización de perfiles',
      'API asíncrona de reconocimiento y registro con marca temporal',
      'Tablero mensual con filtros por sede y exportación CSV',
    ],
    technologies: ['Python 3', 'FastAPI', 'OpenCV', 'NumPy & Pandas', 'PostgreSQL'],
    results: [
      'Marcación promedio por persona por debajo de 2 segundos',
      'Eliminación de carga manual de planillas mensuales',
      'Base relacional auditada en PostgreSQL con respaldo diario',
    ],
  },
  {
    slug: 'motor-recomendacion-catalogo',
    number: 'PROYECTO 03',
    label: 'DESCUBRIMIENTO & API',
    artworkClass: 'artwork-cinema',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'MOTOR DE RECOMENDACIÓN DE CATÁLOGO',
    summary:
      'Experiencia web liviana que combina catálogo navegable, recomendación por similitud de texto y API serverless.',
    tags: ['Python', 'Flask', 'Pandas', 'scikit-learn'],
    problem:
      'Los usuarios abandonaban la búsqueda cuando no conocían el título exacto, desaprovechando gran parte del catálogo disponible.',
    solution:
      'Se construyó un motor de similitud coseno sobre descripciones y géneros con vectorización TF-IDF servido desde una API rápida y caché de respuestas.',
    scope: [
      'Indexación textual y matriz de similitud sobre metadatos del catálogo',
      'Endpoints JSON optimizados para respuestas rápidas',
      'Interfaz de búsqueda instantánea y fichas relacionadas',
    ],
    technologies: ['Python 3', 'Flask', 'Pandas', 'scikit-learn (TF-IDF)', 'API REST'],
    results: [
      'Respuestas de recomendación por debajo de 120 ms en catálogo de prueba',
      'Arquitectura sin estado lista para despliegue serverless',
      'Aumento de navegación cruzada entre ítems relacionados',
    ],
  },
  {
    slug: 'portal-gestion-operativa',
    number: 'PROYECTO 04',
    label: 'GESTIÓN INTERNA',
    artworkClass: 'artwork-signal',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'PORTAL DE GESTIÓN OPERATIVA',
    summary:
      'Sistema web centralizado para seguimiento de órdenes de servicio, asignación de técnicos y control de estados en tiempo real.',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'REST API'],
    problem:
      'La coordinación de órdenes dependía de planillas compartidas y mensajería dispersa, dificultando el seguimiento de demoras y responsables.',
    solution:
      'Se implementó un portal unificado con tablero por estados, historial de auditoría y alertas automáticas por vencimiento.',
    scope: [
      'Modelado de flujo operativo y permisos por rol',
      'API de órdenes, adjuntos y bitácora de cambios',
      'Panel de métricas diarias y exportación de reportes',
    ],
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'API REST'],
    results: [
      'Visibilidad completa del estado de cada orden sin consultar planillas paralelas',
      'Reducción de tiempos de cierre administrativo semanal',
      'Trazabilidad histórica por cliente y técnico asignado',
    ],
  },
  {
    slug: 'integracion-facturacion-erp',
    number: 'PROYECTO 05',
    label: 'INTEGRACIÓN & API',
    artworkClass: 'artwork-identity',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'INTEGRACIÓN ERP Y FACTURACIÓN',
    summary:
      'Servicio de sincronización automática entre tienda web, ERP contable y emisión de comprobantes electrónicos.',
    tags: ['Python', 'FastAPI', 'Webhooks', 'SQLite'],
    problem:
      'Cada venta requería carga manual duplicada en el sistema contable, generando diferencias de stock y demoras en facturación.',
    solution:
      'Se desarrolló un middleware con cola de reintentos idempotente que valida pedidos, actualiza inventario y registra comprobantes.',
    scope: [
      'Conectores bidireccionales mediante webhooks y API REST',
      'Cola de reintentos y registro de errores recuperables',
      'Conciliación diaria automática con resumen por correo',
    ],
    technologies: ['Python 3', 'FastAPI', 'Webhooks', 'SQLite'],
    results: [
      'Eliminación de doble carga manual entre ventas y contabilidad',
      'Sincronización de stock en menos de 30 segundos por operación',
      'Registro auditable ante caídas temporales de servicios externos',
    ],
  },
  {
    slug: 'tablero-indicadores-comerciales',
    number: 'PROYECTO 06',
    label: 'ANALÍTICA & DATOS',
    artworkClass: 'artwork-cinema',
    client: 'Caso demostrativo autorizado',
    authorizedLabel: 'Publicado con autorización',
    title: 'TABLERO DE INDICADORES COMERCIALES',
    summary:
      'Consolidación automatizada de fuentes de venta y costos en un tablero ejecutivo liviano y consultable desde cualquier dispositivo.',
    tags: ['Python', 'Pandas', 'PostgreSQL', 'Astro'],
    problem:
      'La gerencia tardaba días en consolidar reportes de distintas sucursales para evaluar márgenes y rotación.',
    solution:
      'Se automatizó la extracción nocturna de datos y se publicó un tablero web rápido con filtros por período, línea y sucursal.',
    scope: [
      'Pipeline ETL de limpieza y normalización de planillas y bases',
      'Cálculo estandarizado de KPIs comerciales y márgenes',
      'Interfaz web liviana con exportación directa a CSV',
    ],
    technologies: ['Python 3', 'Pandas', 'PostgreSQL', 'Astro'],
    results: [
      'Disponibilidad diaria de indicadores a primera hora sin armado manual',
      'Criterio único de cálculo compartido entre administración y gerencia',
      'Carga inicial instantánea incluso en conexiones móviles',
    ],
  },
];

export const PHILOSOPHY_DATA = {
  eyebrow: 'CRITERIO DE TRABAJO',
  quote: 'LA MEJOR FORMA DE PREDECIR EL FUTURO ES CONSTRUIRLO BIEN.',
};

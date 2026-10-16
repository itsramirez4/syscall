/**
 * Spanish UI dictionary (default locale). Every other dictionary must match
 * this shape: see `Dictionary` and `en.ts`.
 * Placeholders use {name} syntax and are filled with `format()`.
 */
const es = {
  meta: {
    siteTitle: "Syscall — Entiende la tecnología",
    siteDescription:
      "Historias interactivas, formación y recursos para explorar el mundo de la informática.",
  },
  common: {
    skipToContent: "Saltar al contenido",
    primaryNav: "Navegación principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    changeLanguage: "Cambiar idioma",
    availableIn: "Disponible en",
    minutes: "{n} min",
    breadcrumb: "Ruta de navegación",
    externalLink: "(se abre en una nueva pestaña)",
    editorialNote: "Nota editorial (solo vista previa)",
    status: {
      draft: "Borrador",
      review: "En revisión",
      published: "Publicado",
      archived: "Archivado",
    },
    previewBanner: {
      title: "Vista previa editorial",
      text: "Este contenido tiene el estado «{status}» y no es público. No se incluye en catálogos, sitemap ni buscadores.",
    },
    filters: {
      all: "Todas",
      results: "{n} resultados",
      noResults: "No hay elementos para este filtro.",
    },
  },
  nav: {
    home: "Inicio",
    nexora: "Nexora",
    clases: "Clases",
    videos: "Vídeos",
    recursos: "Recursos",
    sobre: "Sobre Syscall",
  },
  home: {
    metaTitle: "Syscall — Entiende la tecnología",
    hero: {
      eyebrow: "Plataforma de divulgación informática",
      title: "Entiende la tecnología. Descubre lo que hay detrás.",
      lead: "Historias interactivas, formación y recursos para explorar el mundo de la informática.",
      ctaNexora: "Explorar Nexora",
      ctaClases: "Descubrir las clases",
      terminalLabel: "Terminal decorativa con las secciones de Syscall",
      terminalCommand: "syscall --explorar",
      terminalLines: [
        { key: "nexora", text: "historias interactivas" },
        { key: "clases", text: "formación estructurada" },
        { key: "recursos", text: "biblioteca técnica" },
        { key: "videos", text: "contenido audiovisual" },
      ],
    },
    nexora: {
      eyebrow: "Nexora · Un proyecto de Syscall",
      title: "La tecnología tiene historias que merecen ser vividas, no solo leídas.",
      text: "Documentales interactivos sobre informática, ciencia y tecnología: narrativa, visualizaciones y animaciones que trabajan juntas para explicar cada tema.",
      cta: "Explorar las historias",
      firstStory: "Primera historia",
      upcoming: "Las primeras historias están en preparación.",
    },
    clases: {
      eyebrow: "Clases",
      title: "Aprende paso a paso, con estructura y claridad.",
      text: "Cursos organizados en módulos y lecciones, con explicaciones, diagramas y ejemplos de código.",
      steps: ["Fundamentos", "Práctica guiada", "Profundización"],
      emptyTitle: "Estamos preparando los primeros cursos",
      emptyText: "Mientras tanto, puedes descubrir las historias de Nexora.",
      emptyCta: "Ir a Nexora",
      cta: "Ver todas las clases",
    },
    more: {
      title: "Vídeos y recursos",
      videosTitle: "Vídeos",
      videosText: "Contenido audiovisual de Syscall y vídeos complementarios de las historias de Nexora.",
      recursosTitle: "Recursos",
      recursosText: "Guías, referencias y documentación técnica seleccionada.",
      count: "{n} publicados",
      none: "Próximamente",
    },
    ecosystem: {
      title: "Un único ecosistema",
      text: "Syscall es la marca matriz. Nexora cuenta historias, Clases enseña con método y Recursos y Vídeos acompañan el aprendizaje. Todo comparte identidad, dominio y propósito: entender la tecnología.",
      items: {
        nexora: "Divulgación narrativa e interactiva.",
        clases: "Formación estructurada en cursos y lecciones.",
        videos: "Contenido audiovisual complementario.",
        recursos: "Biblioteca de referencias y materiales.",
      },
    },
  },
  nexora: {
    metaTitle: "Nexora — Historias interactivas",
    metaDescription:
      "Documentales interactivos sobre informática, ciencia y tecnología. Un proyecto de Syscall.",
    endorsement: "Un proyecto de Syscall",
    hero: {
      title: "Historias de la tecnología, contadas como experiencias.",
      lead: "Cada historia combina narrativa, ilustración, animación e interacción para explicar una idea. Desplázate, explora y descubre lo que hay detrás.",
    },
    howItWorks: {
      title: "Cómo funcionan las historias",
      items: [
        {
          title: "Avanza con el scroll",
          text: "El desplazamiento hace avanzar la narración. El índice de capítulos te permite saltar a cualquier punto.",
        },
        {
          title: "Explora e interactúa",
          text: "Cronologías, diagramas y comparaciones que puedes manipular, también con teclado.",
        },
        {
          title: "Consulta las fuentes",
          text: "Cada historia muestra sus fuentes y distingue hechos documentados de interpretaciones.",
        },
      ],
    },
    catalog: {
      title: "Catálogo",
      categoriesLabel: "Categorías",
      emptyTitle: "Las primeras historias están en preparación",
      emptyText: "Estamos investigando y verificando el contenido antes de publicarlo.",
    },
    story: {
      chapters: "Capítulos",
      sources: "Fuentes y bibliografía",
      sourcesEmpty: "Esta historia todavía no tiene fuentes configuradas.",
      backToCatalog: "Volver a Nexora",
      updated: "Actualizado el {date}",
    },
    callouts: {
      fact: "Hecho documentado",
      interpretation: "Interpretación",
      debated: "Cuestión debatida",
      uncertain: "Incertidumbre",
    },
    explorer: {
      criteriaLegend: "Criterios de la definición",
      yes: "Cumple",
      no: "No cumple",
      partial: "Con matices",
      matches: "{n} de {total} máquinas cumplen todos los criterios seleccionados",
      staticSummary: "Exigiendo los {criteria} criterios a la vez, {n} de {total} máquinas los cumplen todos.",
      noScript:
        "Para elegir criterios hace falta JavaScript. La tabla siguiente muestra todos los criterios y veredictos.",
      noneSelected: "Selecciona al menos un criterio para comparar.",
      tableCaption: "Comparativa de máquinas según cada criterio",
      machine: "Máquina",
    },
  },
  categories: {
    "historia-informatica": "Historia de la informática",
    hardware: "Hardware",
    "sistemas-operativos": "Sistemas operativos",
    redes: "Redes e Internet",
    programacion: "Programación",
    ciberseguridad: "Ciberseguridad",
    ia: "Inteligencia artificial",
    ciencia: "Ciencia y tecnología",
  },
  clases: {
    metaTitle: "Clases — Formación de Syscall",
    metaDescription: "Cursos estructurados de informática: módulos, lecciones, diagramas y ejemplos.",
    hero: {
      title: "Clases",
      lead: "Aprendizaje estructurado: cursos divididos en módulos y lecciones, pensados para avanzar con claridad.",
    },
    catalog: {
      title: "Cursos",
      emptyTitle: "Estamos preparando los primeros cursos",
      emptyText: "Todavía no hay cursos publicados. Mientras tanto, puedes explorar las historias de Nexora.",
      emptyCta: "Explorar Nexora",
      lessons: "{n} lecciones",
      modules: "{n} módulos",
    },
    levels: {
      inicial: "Nivel inicial",
      intermedio: "Nivel intermedio",
      avanzado: "Nivel avanzado",
    },
    course: {
      contents: "Contenido del curso",
      module: "Módulo {n}",
      start: "Empezar el curso",
      materials: "Materiales y fuentes",
      backToCatalog: "Volver a Clases",
    },
    lesson: {
      previous: "Lección anterior",
      next: "Lección siguiente",
      lessonOf: "Lección {n} de {total}",
      courseIndex: "Índice del curso",
      lessonNav: "Navegación entre lecciones",
    },
  },
  videos: {
    metaTitle: "Vídeos — Syscall",
    metaDescription: "Contenido audiovisual de Syscall y vídeos complementarios de Nexora.",
    hero: {
      title: "Vídeos",
      lead: "El contenido audiovisual de Syscall reunido en un solo lugar, enlazado a sus plataformas de publicación.",
    },
    emptyTitle: "Todavía no hay vídeos publicados",
    emptyText: "Cuando se publiquen, aparecerán aquí con enlace a su plataforma original.",
    watch: "Ver en {platform}",
    relatedStory: "Complementa la historia",
  },
  recursos: {
    metaTitle: "Recursos — Syscall",
    metaDescription: "Biblioteca de guías, referencias y documentación técnica seleccionada por Syscall.",
    hero: {
      title: "Recursos",
      lead: "Guías, referencias, diagramas y documentación técnica seleccionada para aprender informática.",
    },
    emptyTitle: "La biblioteca está en preparación",
    emptyText: "Estamos seleccionando y revisando los primeros recursos.",
    categoryLabel: "Categoría",
    typeLabel: "Tipo",
    by: "Fuente: {source}",
    license: "Licencia: {license}",
    language: "Idioma: {language}",
    types: {
      guia: "Guía",
      referencia: "Referencia",
      documentacion: "Documentación",
      herramienta: "Herramienta",
      diagrama: "Diagrama",
      descarga: "Descargable",
    },
  },
  about: {
    metaTitle: "Sobre Syscall",
    metaDescription: "Qué es Syscall, cómo se organiza y qué principios sigue.",
    title: "Sobre Syscall",
    lead: "Syscall es una plataforma tecnológica modular que reúne divulgación informática, documentales interactivos, formación y recursos bajo una misma identidad.",
    sections: [
      {
        title: "Qué hacemos",
        text: "Explicamos cómo funciona la tecnología: desde la historia de los primeros computadores hasta las redes, los sistemas operativos o la seguridad. Lo hacemos con historias interactivas (Nexora), cursos (Clases), vídeos y una biblioteca de recursos.",
      },
      {
        title: "Rigor",
        text: "Solo publicamos contenido revisado. Cada historia indica sus fuentes y distingue entre hechos documentados, interpretaciones y cuestiones debatidas. Si detectas un error, queremos corregirlo.",
      },
      {
        title: "Privacidad",
        text: "Esta web no utiliza cookies publicitarias, analítica invasiva ni scripts de seguimiento de terceros.",
      },
    ],
  },
  footer: {
    tagline: "Entiende la tecnología. Descubre lo que hay detrás.",
    sections: "Secciones",
    languages: "Idiomas",
    project: "Proyecto",
    nexoraNote: "Nexora es un proyecto de Syscall.",
    rights: "© {year} Syscall.",
  },
  notFound: {
    metaTitle: "Página no encontrada",
    code: "404",
    title: "Esta ruta no existe",
    text: "La página que buscas no está disponible o ha cambiado de dirección. Prueba con alguna de estas secciones:",
    home: "Volver al inicio",
  },
  error: {
    title: "Algo ha fallado",
    text: "No se ha podido cargar esta página. Puedes intentarlo de nuevo o volver al inicio.",
    retry: "Reintentar",
    home: "Ir al inicio",
  },
};

export default es;

export type Dictionary = typeof es;

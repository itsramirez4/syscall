import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * Pilot story. STATUS: draft — must be checked against the cited sources
 * (pages, dates and figures) before switching to "review"/"published".
 */
export default defineContent(
  storySchema,
  {
    id: "primer-computador",
    category: "historia-informatica",
    sources: [
      {
        id: "chm-timeline",
        kind: "web",
        title: "Timeline of Computer History — Computers",
        publisher: "Computer History Museum",
        url: "https://www.computerhistory.org/timeline/computers/",
        editorialNote: "Pendiente de consulta para verificar fechas y descripciones.",
      },
      {
        id: "ceruzzi-2003",
        kind: "book",
        title: "A History of Modern Computing (2.ª ed.)",
        author: "Paul E. Ceruzzi",
        publisher: "MIT Press",
        year: 2003,
        editorialNote: "Pendiente de verificar capítulos y páginas concretas.",
      },
      {
        id: "campbell-kelly-aspray",
        kind: "book",
        title: "Computer: A History of the Information Machine",
        author: "Martin Campbell-Kelly, William Aspray et al.",
        publisher: "Westview Press",
        editorialNote: "Pendiente de fijar la edición consultada.",
      },
      {
        id: "grier-2005",
        kind: "book",
        title: "When Computers Were Human",
        author: "David Alan Grier",
        publisher: "Princeton University Press",
        year: 2005,
      },
      {
        id: "rojas-1997",
        kind: "article",
        title: "Konrad Zuse's Legacy: The Architecture of the Z1 and Z3",
        author: "Raúl Rojas",
        publisher: "IEEE Annals of the History of Computing, vol. 19, n.º 2",
        year: 1997,
      },
      {
        id: "copeland-2006",
        kind: "book",
        title: "Colossus: The Secrets of Bletchley Park's Codebreaking Computers",
        author: "B. Jack Copeland (ed.)",
        publisher: "Oxford University Press",
        year: 2006,
      },
      {
        id: "haigh-priestley-rope-2016",
        kind: "book",
        title: "ENIAC in Action: Making and Remaking the Modern Computer",
        author: "Thomas Haigh, Mark Priestley, Crispin Rope",
        publisher: "MIT Press",
        year: 2016,
      },
    ],
    translations: {
      es: {
        status: "draft",
        slug: "primer-computador",
        title: "¿Cuál fue el primer computador?",
        subtitle: "La respuesta depende de qué entendamos por «computador».",
        description:
          "Z3, ABC, Colossus, ENIAC o Manchester Baby: por qué la pregunta sobre el primer computador no tiene una única respuesta.",
        editorialNote:
          "Borrador pendiente de verificación: contrastar cada fecha, atribución y afirmación con las fuentes citadas (con página) antes de pasar a revisión.",
        chapters: [
          {
            id: "una-pregunta-trampa",
            kicker: "Introducción",
            title: "Una pregunta con trampa",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "«¿Cuál fue el primer computador?» parece una pregunta con una respuesta corta. Sin embargo, varias máquinas construidas en la década de 1940 aspiran al título, y cada una lo consigue según la definición que se utilice.",
                  "¿Debe ser electrónico? ¿Programable? ¿Capaz de resolver cualquier tipo de problema? ¿Debe guardar su programa en memoria, como los ordenadores actuales? Cambiar un solo criterio cambia el ganador.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "No vamos a proclamar un ganador. El objetivo es entender qué aportó cada máquina y por qué la respuesta depende de los criterios.",
              },
            ],
          },
          {
            id: "que-es-un-computador",
            kicker: "Contexto",
            title: "¿Qué es un «computador»?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Durante siglos, «computador» no designaba una máquina, sino una persona: alguien cuyo trabajo consistía en realizar cálculos, a menudo en equipos organizados para elaborar tablas astronómicas, de navegación o de balística.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "El uso de la palabra para referirse a personas que calculaban está ampliamente documentado y se mantuvo hasta mediados del siglo XX.",
                sourceIds: ["grier-2005"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Para comparar las primeras máquinas, los historiadores suelen fijarse en cuatro propiedades:",
                ],
              },
              {
                type: "list",
                items: [
                  "Electrónico: calcula con componentes electrónicos (válvulas de vacío) en lugar de piezas mecánicas o relés.",
                  "Programable: puede realizar tareas distintas sin rediseñar la máquina.",
                  "De propósito general: en principio puede abordar cualquier problema computable, no solo una familia concreta de cálculos.",
                  "Programa almacenado: guarda las instrucciones en la misma memoria que los datos, como los ordenadores actuales.",
                ],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "Cinco máquinas, una década",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "z3",
                    date: "1941",
                    title: "Z3 — Konrad Zuse, Berlín",
                    text: "Máquina electromecánica basada en relés y programada mediante cinta perforada. Fue destruida durante un bombardeo en 1943.",
                    sourceIds: ["rojas-1997", "chm-timeline"],
                  },
                  {
                    id: "abc",
                    date: "1942",
                    title: "ABC — John Atanasoff y Clifford Berry, Iowa State College",
                    text: "Calculaba con válvulas de vacío y estaba diseñada para resolver sistemas de ecuaciones lineales. No era programable.",
                    sourceIds: ["ceruzzi-2003", "chm-timeline"],
                  },
                  {
                    id: "colossus",
                    date: "1943–1944",
                    title: "Colossus — Tommy Flowers y equipo, Reino Unido",
                    text: "Máquina electrónica construida para el criptoanálisis de comunicaciones alemanas durante la Segunda Guerra Mundial. Se configuraba mediante interruptores y conexiones para una familia concreta de tareas.",
                    sourceIds: ["copeland-2006"],
                  },
                  {
                    id: "eniac",
                    date: "1945–1946",
                    title: "ENIAC — J. Presper Eckert y John Mauchly, Universidad de Pensilvania",
                    text: "Electrónica, programable y de propósito general. Se programaba reconfigurando cables e interruptores. Se presentó públicamente en febrero de 1946.",
                    sourceIds: ["haigh-priestley-rope-2016", "campbell-kelly-aspray"],
                  },
                  {
                    id: "manchester-baby",
                    date: "1948",
                    title: "Manchester Baby — Universidad de Mánchester",
                    text: "Máquina experimental construida para probar una memoria electrónica. Se considera la primera en ejecutar un programa almacenado en su memoria electrónica.",
                    sourceIds: ["ceruzzi-2003", "chm-timeline"],
                  },
                ],
              },
            ],
          },
          {
            id: "explorador",
            kicker: "Explora",
            title: "Elige tu definición",
            blocks: [
              {
                type: "definitionExplorer",
                intro:
                  "Activa o desactiva criterios y observa qué máquinas cumplen la definición resultante. «Con matices» indica que la clasificación depende de cómo se interprete el criterio.",
                criteria: [
                  {
                    id: "electronico",
                    label: "Electrónico",
                    description: "Calcula con válvulas de vacío, no con relés ni piezas mecánicas.",
                  },
                  {
                    id: "programable",
                    label: "Programable",
                    description: "Puede realizar tareas distintas sin rediseñar la máquina.",
                  },
                  {
                    id: "proposito-general",
                    label: "Propósito general",
                    description: "En principio puede abordar cualquier problema computable.",
                  },
                  {
                    id: "programa-almacenado",
                    label: "Programa almacenado",
                    description: "Guarda las instrucciones en memoria, junto a los datos.",
                  },
                ],
                machines: [
                  {
                    id: "z3",
                    name: "Z3",
                    date: "1941",
                    place: "Berlín",
                    note: "Usaba relés. En 1998 se argumentó que era, en teoría, Turing-completa, aunque carecía de saltos condicionales.",
                    meets: {
                      electronico: "no",
                      programable: "yes",
                      "proposito-general": "partial",
                      "programa-almacenado": "no",
                    },
                  },
                  {
                    id: "abc",
                    name: "ABC",
                    date: "1942",
                    place: "Ames (Iowa)",
                    note: "Electrónica, pero construida para un único tipo de problema.",
                    meets: {
                      electronico: "yes",
                      programable: "no",
                      "proposito-general": "no",
                      "programa-almacenado": "no",
                    },
                  },
                  {
                    id: "colossus",
                    name: "Colossus",
                    date: "1943–1944",
                    place: "Reino Unido",
                    note: "Configurable para distintas variantes de una misma tarea criptográfica.",
                    meets: {
                      electronico: "yes",
                      programable: "partial",
                      "proposito-general": "no",
                      "programa-almacenado": "no",
                    },
                  },
                  {
                    id: "eniac",
                    name: "ENIAC",
                    date: "1945–1946",
                    place: "Filadelfia",
                    note: "En su configuración original se programaba recableando. Una modificación posterior le permitió ejecutar programas desde sus tablas de funciones; si eso cuenta como programa almacenado es objeto de debate.",
                    meets: {
                      electronico: "yes",
                      programable: "yes",
                      "proposito-general": "yes",
                      "programa-almacenado": "partial",
                    },
                  },
                  {
                    id: "manchester-baby",
                    name: "Manchester Baby",
                    date: "1948",
                    place: "Mánchester",
                    note: "Máquina experimental y muy limitada, pero con el programa en memoria electrónica.",
                    meets: {
                      electronico: "yes",
                      programable: "yes",
                      "proposito-general": "yes",
                      "programa-almacenado": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "por-que-importa",
            kicker: "Impacto",
            title: "Secretos, patentes y reputaciones",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "La historia que se cuenta también depende de lo que se sabía en cada momento. Colossus se mantuvo en secreto durante décadas, de modo que durante mucho tiempo no pudo formar parte del relato público sobre los primeros computadores.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Un juicio con consecuencias históricas",
                text: "En 1973, una sentencia en Estados Unidos invalidó la patente del ENIAC y reconoció la influencia del trabajo previo de Atanasoff. El alcance de esa decisión en el relato histórico sigue siendo objeto de discusión.",
                sourceIds: ["ceruzzi-2003"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "Las fechas de «finalización» de estas máquinas varían según la fuente: algunas toman la primera prueba, otras la puesta en servicio o la presentación pública.",
              },
            ],
          },
          {
            id: "resumen",
            kicker: "Resumen",
            title: "Lo que nos llevamos",
            blocks: [
              {
                type: "list",
                items: [
                  "No existe un único «primer computador»: la respuesta depende de los criterios.",
                  "Z3, ABC, Colossus, ENIAC y Manchester Baby aportaron cada uno una pieza distinta.",
                  "El secreto militar y los litigios influyeron en cómo se ha contado esta historia.",
                  "El concepto de programa almacenado es la base de los ordenadores que usamos hoy.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/primer-computador",
);

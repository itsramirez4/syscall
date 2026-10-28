import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * Pilot story. STATUS: published (2026-10-26). Pending book-page checks are
 * listed in docs/editorial/2026-10-26-auditoria-historias.md.
 */
export default defineContent(
  storySchema,
  {
    id: "primer-computador",
    category: "historia-informatica",
    related: ["ada-lovelace-primera-programadora", "por-que-binario", "quien-invento-internet"],
    sources: [
      {
        id: "chm-timeline",
        kind: "web",
        title: "Timeline of Computer History — Computers",
        publisher: "Computer History Museum",
        url: "https://www.computerhistory.org/timeline/computers/",
        accessed: "2026-10-16",
        note: {
          es: "Entradas de 1941 (Z3), 1942 (ABC), 1944 (Colossus), 1946 (ENIAC) y 1948 (Manchester Baby).",
          en: "Entries for 1941 (Z3), 1942 (ABC), 1944 (Colossus), 1946 (ENIAC) and 1948 (Manchester Baby).",
        },
      },
      {
        id: "ceruzzi-2003",
        kind: "book",
        title: { es: "A History of Modern Computing (2.ª ed.)", en: "A History of Modern Computing (2nd ed.)" },
        author: "Paul E. Ceruzzi",
        publisher: "MIT Press",
        year: 2003,
        editorialNote: "Pendiente de verificar capítulos y páginas concretas.",
      },
      {
        id: "campbell-kelly-aspray",
        kind: "book",
        title: "Computer: A History of the Information Machine",
        author: "Martin Campbell-Kelly, William Aspray",
        publisher: { es: "Westview Press (2.ª ed.)", en: "Westview Press (2nd ed.)" },
        year: 2004,
        editorialNote: "Edición fijada en la 2.ª (Westview, 2004). Páginas sin comprobar con el libro en mano.",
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
        publisher: {
          es: "IEEE Annals of the History of Computing, vol. 19, n.º 2, pp. 5–16",
          en: "IEEE Annals of the History of Computing, vol. 19, no. 2, pp. 5–16",
        },
        year: 1997,
      },
      {
        id: "rojas-1996",
        kind: "article",
        title: "Sixty Years of Computation — The Machines of Konrad Zuse",
        author: "Raúl Rojas",
        publisher: {
          es: "Konrad-Zuse-Zentrum für Informationstechnik Berlin, informe técnico SC-96-09",
          en: "Konrad-Zuse-Zentrum für Informationstechnik Berlin, technical report SC-96-09",
        },
        year: 1996,
        url: "https://opus4.kobv.de/opus4-zib/files/220/SC-96-09.pdf",
        note: {
          es: "Versión previa, en acceso abierto, del artículo de 1997.",
          en: "Earlier, open-access version of the 1997 article.",
        },
      },
      {
        id: "rojas-1998",
        kind: "article",
        title: "How to Make Zuse's Z3 a Universal Computer",
        author: "Raúl Rojas",
        publisher: {
          es: "IEEE Annals of the History of Computing, vol. 20, n.º 3, pp. 51–54",
          en: "IEEE Annals of the History of Computing, vol. 20, no. 3, pp. 51–54",
        },
        year: 1998,
      },
      {
        id: "shustek-2016",
        kind: "web",
        title: "Programming the ENIAC: an example of why computer history is hard",
        author: "Leonard J. Shustek",
        publisher: "Computer History Museum",
        year: 2016,
        url: "https://www.computerhistory.org/blog/programming-the-eniac-an-example-of-why-computer-history-is-hard/",
        accessed: "2026-10-16",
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
        status: "published",
        updatedAt: "2026-10-26",
        slug: "primer-computador",
        title: "¿Cuál fue el primer computador?",
        subtitle: "La respuesta depende de qué entendamos por «computador».",
        description:
          "Z3, ABC, Colossus, ENIAC o Manchester Baby: por qué la pregunta sobre el primer computador no tiene una única respuesta.",
        editorialNote:
          "Publicada el 2026-10-26 tras aplicar R1–R7 de la auditoría del 2026-10-16. Pendiente: páginas de Grier, Ceruzzi, Campbell-Kelly y Copeland, y la sentencia de 1973 en su fuente original (ver docs/editorial).",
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
                  "Durante unos dos siglos, «computador» no designaba una máquina, sino una persona: alguien cuyo trabajo consistía en realizar cálculos, a menudo en equipos organizados para elaborar tablas astronómicas, de navegación o de balística.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "El uso de la palabra para referirse a personas que calculaban está ampliamente documentado desde el siglo XVIII hasta la llegada de los computadores electrónicos.",
                sourceIds: ["grier-2005"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Para comparar estas máquinas, en esta historia usaremos cuatro propiedades. No son las únicas posibles: algunos especialistas prefieren otros criterios, como el repertorio de instrucciones.",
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
                    sourceIds: ["rojas-1996", "chm-timeline"],
                  },
                  {
                    id: "abc",
                    date: "1942",
                    title: "ABC — John Atanasoff y Clifford Berry, Iowa State College",
                    text: "Calculaba con válvulas de vacío y estaba diseñada para resolver sistemas de ecuaciones lineales. No era programable.",
                    sourceIds: ["rojas-1996", "chm-timeline"],
                  },
                  {
                    id: "colossus",
                    date: "1943–1944",
                    title: "Colossus — Tommy Flowers y equipo, Reino Unido",
                    text: "Máquina electrónica construida para el criptoanálisis de comunicaciones alemanas durante la Segunda Guerra Mundial. Leía el texto cifrado desde cinta de papel perforada y se configuraba mediante interruptores y conexiones para una familia concreta de tareas. Un prototipo funcionó a finales de 1943; la primera unidad operativa es de 1944.",
                    sourceIds: ["copeland-2006", "chm-timeline"],
                  },
                  {
                    id: "eniac",
                    date: "1945–1946",
                    title: "ENIAC — J. Presper Eckert y John Mauchly, Universidad de Pensilvania",
                    text: "Electrónica y de propósito general según muchos historiadores, aunque otros señalan que se «programaba» recableando y que sus saltos condicionales eran limitados. Se programaba reconfigurando cables e interruptores. Se presentó públicamente en febrero de 1946.",
                    sourceIds: ["chm-timeline", "rojas-1996", "shustek-2016"],
                  },
                  {
                    id: "manchester-baby",
                    date: "1948",
                    title: "Manchester Baby — Universidad de Mánchester",
                    text: "Máquina experimental construida para probar una memoria electrónica. El 21 de junio de 1948 ejecutó su primer programa, y se considera la primera en ejecutar un programa almacenado en su memoria electrónica. Unas semanas antes, un ENIAC modificado ya ejecutaba programas desde una memoria de solo lectura.",
                    sourceIds: ["chm-timeline", "shustek-2016"],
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
                    note: "Usaba relés. Carecía de saltos condicionales y en 1997 Raúl Rojas la consideró no universal; en 1998, el mismo autor argumentó que, en teoría, podía serlo.",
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
                sourceIds: ["chm-timeline", "ceruzzi-2003"],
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
                  "La idea de guardar el programa en una memoria electrónica, junto a los datos, está en la base de los ordenadores actuales.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-26",
        slug: "first-computer",
        title: "What was the first computer?",
        subtitle: "The answer depends on what we mean by “computer”.",
        description:
          "Z3, ABC, Colossus, ENIAC or the Manchester Baby: why the question of the first computer has no single answer.",
        editorialNote:
          "English translation of the Spanish version published on 2026-10-26. Same pending checks as the Spanish version: pages in Grier, Ceruzzi, Campbell-Kelly and Copeland, and the 1973 ruling in its original source (see docs/editorial).",
        chapters: [
          {
            id: "a-trick-question",
            kicker: "Introduction",
            title: "A trick question",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "“What was the first computer?” looks like a question with a short answer. Yet several machines built in the 1940s lay claim to the title, and each one wins depending on the definition used.",
                  "Must it be electronic? Programmable? Able to tackle any kind of problem? Must it keep its program in memory, like today's computers? Change a single criterion and the winner changes.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story works",
                text: "We are not going to crown a winner. The goal is to understand what each machine contributed and why the answer depends on the criteria.",
              },
            ],
          },
          {
            id: "what-is-a-computer",
            kicker: "Context",
            title: "What is a “computer”?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "For about two centuries, “computer” did not mean a machine but a person: someone whose job was to carry out calculations, often in organised teams producing astronomical, navigational or ballistic tables.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The use of the word for people who calculated is widely documented from the 18th century until the arrival of electronic computers.",
                sourceIds: ["grier-2005"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "To compare these machines, this story uses four properties. They are not the only possible ones: some specialists prefer other criteria, such as the instruction set.",
                ],
              },
              {
                type: "list",
                items: [
                  "Electronic: it calculates with electronic components (vacuum tubes) rather than mechanical parts or relays.",
                  "Programmable: it can perform different tasks without redesigning the machine.",
                  "General-purpose: in principle it can tackle any computable problem, not just one specific family of calculations.",
                  "Stored program: it keeps its instructions in the same memory as its data, like today's computers.",
                ],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "Five machines, one decade",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "z3",
                    date: "1941",
                    title: "Z3 — Konrad Zuse, Berlin",
                    text: "An electromechanical machine based on relays and programmed with punched tape. It was destroyed in a bombing raid in 1943.",
                    sourceIds: ["rojas-1996", "chm-timeline"],
                  },
                  {
                    id: "abc",
                    date: "1942",
                    title: "ABC — John Atanasoff and Clifford Berry, Iowa State College",
                    text: "It calculated with vacuum tubes and was designed to solve systems of linear equations. It was not programmable.",
                    sourceIds: ["rojas-1996", "chm-timeline"],
                  },
                  {
                    id: "colossus",
                    date: "1943–1944",
                    title: "Colossus — Tommy Flowers and team, United Kingdom",
                    text: "An electronic machine built to break German communications during the Second World War. It read the enciphered text from punched paper tape and was set up with switches and plugs for one specific family of tasks. A prototype was working by late 1943; the first operational unit dates from 1944.",
                    sourceIds: ["copeland-2006", "chm-timeline"],
                  },
                  {
                    id: "eniac",
                    date: "1945–1946",
                    title: "ENIAC — J. Presper Eckert and John Mauchly, University of Pennsylvania",
                    text: "Electronic and general-purpose according to many historians, although others point out that it was “programmed” by rewiring and that its conditional branching was limited. It was programmed by reconfiguring cables and switches. It was unveiled to the public in February 1946.",
                    sourceIds: ["chm-timeline", "rojas-1996", "shustek-2016"],
                  },
                  {
                    id: "manchester-baby",
                    date: "1948",
                    title: "Manchester Baby — University of Manchester",
                    text: "An experimental machine built to test an electronic memory. It ran its first program on 21 June 1948 and is considered the first to run a program stored in its electronic memory. A few weeks earlier, a modified ENIAC was already running programs from a read-only memory.",
                    sourceIds: ["chm-timeline", "shustek-2016"],
                  },
                ],
              },
            ],
          },
          {
            id: "explorer",
            kicker: "Explore",
            title: "Choose your definition",
            blocks: [
              {
                type: "definitionExplorer",
                intro:
                  "Turn criteria on or off and see which machines meet the resulting definition. “With caveats” means the classification depends on how the criterion is interpreted.",
                criteria: [
                  {
                    id: "electronic",
                    label: "Electronic",
                    description: "Calculates with vacuum tubes, not relays or mechanical parts.",
                  },
                  {
                    id: "programmable",
                    label: "Programmable",
                    description: "Can perform different tasks without redesigning the machine.",
                  },
                  {
                    id: "general-purpose",
                    label: "General-purpose",
                    description: "In principle can tackle any computable problem.",
                  },
                  {
                    id: "stored-program",
                    label: "Stored program",
                    description: "Keeps its instructions in memory, alongside the data.",
                  },
                ],
                machines: [
                  {
                    id: "z3",
                    name: "Z3",
                    date: "1941",
                    place: "Berlin",
                    note: "It used relays. It lacked conditional branching, and in 1997 Raúl Rojas considered it not universal; in 1998 the same author argued that, in theory, it could be.",
                    meets: {
                      electronic: "no",
                      programmable: "yes",
                      "general-purpose": "partial",
                      "stored-program": "no",
                    },
                  },
                  {
                    id: "abc",
                    name: "ABC",
                    date: "1942",
                    place: "Ames (Iowa)",
                    note: "Electronic, but built for a single type of problem.",
                    meets: {
                      electronic: "yes",
                      programmable: "no",
                      "general-purpose": "no",
                      "stored-program": "no",
                    },
                  },
                  {
                    id: "colossus",
                    name: "Colossus",
                    date: "1943–1944",
                    place: "United Kingdom",
                    note: "Configurable for different variants of the same cryptographic task.",
                    meets: {
                      electronic: "yes",
                      programmable: "partial",
                      "general-purpose": "no",
                      "stored-program": "no",
                    },
                  },
                  {
                    id: "eniac",
                    name: "ENIAC",
                    date: "1945–1946",
                    place: "Philadelphia",
                    note: "In its original configuration it was programmed by rewiring. A later modification let it run programs from its function tables; whether that counts as a stored program is a matter of debate.",
                    meets: {
                      electronic: "yes",
                      programmable: "yes",
                      "general-purpose": "yes",
                      "stored-program": "partial",
                    },
                  },
                  {
                    id: "manchester-baby",
                    name: "Manchester Baby",
                    date: "1948",
                    place: "Manchester",
                    note: "An experimental and very limited machine, but with its program in electronic memory.",
                    meets: {
                      electronic: "yes",
                      programmable: "yes",
                      "general-purpose": "yes",
                      "stored-program": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "why-it-matters",
            kicker: "Impact",
            title: "Secrets, patents and reputations",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The story that gets told also depends on what was known at each moment. Colossus was kept secret for decades, so for a long time it could not be part of the public account of the first computers.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "A trial with historical consequences",
                text: "In 1973, a US court ruling invalidated the ENIAC patent and recognised the influence of Atanasoff's earlier work. How far that decision should shape the historical account is still under discussion.",
                sourceIds: ["chm-timeline", "ceruzzi-2003"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "The “completion” dates of these machines vary by source: some use the first test, others the entry into service or the public unveiling.",
              },
            ],
          },
          {
            id: "summary",
            kicker: "Summary",
            title: "Key takeaways",
            blocks: [
              {
                type: "list",
                items: [
                  "There is no single “first computer”: the answer depends on the criteria.",
                  "Z3, ABC, Colossus, ENIAC and the Manchester Baby each contributed a different piece.",
                  "Military secrecy and litigation shaped how this story has been told.",
                  "The idea of keeping the program in electronic memory, alongside the data, underlies today's computers.",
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

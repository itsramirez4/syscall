import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-26). Pending book-page checks are listed in
 * docs/editorial/2026-10-26-auditoria-historias.md.
 */
export default defineContent(
  storySchema,
  {
    id: "quien-invento-internet",
    category: "redes",
    related: ["clave-publica", "llamadas-al-sistema", "primer-computador"],
    sources: [
      {
        id: "abbate-1999",
        kind: "book",
        title: "Inventing the Internet",
        author: "Janet Abbate",
        publisher: "MIT Press",
        year: 1999,
        editorialNote: "Pendiente de verificar capítulos y páginas concretas.",
      },
      {
        id: "hafner-lyon-1996",
        kind: "book",
        title: "Where Wizards Stay Up Late: The Origins of the Internet",
        author: "Katie Hafner, Matthew Lyon",
        publisher: "Simon & Schuster",
        year: 1996,
        editorialNote: "Pendiente de verificar páginas (primer mensaje UCLA–SRI, motivación de ARPANET).",
      },
      {
        id: "leiner-isoc",
        kind: "web",
        title: "Brief History of the Internet",
        author: "Barry M. Leiner, Vinton G. Cerf, David D. Clark, Robert E. Kahn, Leonard Kleinrock et al.",
        publisher: "Internet Society",
        year: 1997,
        url: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/",
        accessed: "2026-10-26",
      },
      {
        id: "baran-1964",
        kind: "archive",
        title: "On Distributed Communications: I. Introduction to Distributed Communications Networks (RM-3420-PR)",
        author: "Paul Baran",
        publisher: "RAND Corporation",
        year: 1964,
        url: "https://www.rand.org/pubs/research_memoranda/RM3420.html",
        note: {
          es: "Primero de los once memorandos de la serie, fechado en agosto de 1964.",
          en: "First of the eleven memoranda in the series, dated August 1964.",
        },
      },
      {
        id: "cerf-kahn-1974",
        kind: "article",
        title: "A Protocol for Packet Network Intercommunication",
        author: "Vinton G. Cerf, Robert E. Kahn",
        publisher: {
          es: "IEEE Transactions on Communications, vol. 22, n.º 5",
          en: "IEEE Transactions on Communications, vol. 22, no. 5",
        },
        year: 1974,
      },
      {
        id: "rfc-675",
        kind: "web",
        title: "RFC 675 — Specification of Internet Transmission Control Program",
        author: "Vinton Cerf, Yogen Dalal, Carl Sunshine",
        publisher: "RFC Editor",
        year: 1974,
        url: "https://www.rfc-editor.org/rfc/rfc675",
      },
      {
        id: "berners-lee-1999",
        kind: "book",
        title: "Weaving the Web",
        author: "Tim Berners-Lee, Mark Fischetti",
        publisher: "HarperCollins",
        year: 1999,
        editorialNote: "Pendiente de fijar la edición consultada (HarperSanFrancisco / HarperCollins).",
      },
      {
        id: "cern-web",
        kind: "web",
        title: "A short history of the Web",
        publisher: "CERN",
        url: "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/",
        accessed: "2026-10-26",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-26",
        slug: "quien-invento-internet",
        title: "¿Quién inventó Internet?",
        subtitle: "Una idea, una red, un protocolo y una aplicación: cuatro respuestas distintas.",
        description:
          "Baran, Davies, ARPANET, Cerf y Kahn o Berners-Lee: por qué la pregunta sobre el origen de Internet tiene varias respuestas según lo que entendamos por «Internet».",
        editorialNote:
          "Publicada el 2026-10-26. Verificado con fuentes en línea (Internet Society, RFC 675, RAND, CERN). Pendiente: páginas de Abbate y de Hafner y Lyon (primer mensaje UCLA–SRI, CYCLADES) y fijar la edición de Berners-Lee (ver docs/editorial).",
        chapters: [
          {
            id: "una-pregunta-trampa",
            kicker: "Introducción",
            title: "Una pregunta con varios dueños",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "«¿Quién inventó Internet?» suele responderse con un nombre propio. Pero según a quién se pregunte, la respuesta puede ser un ingeniero de un centro de estudios militares, un físico británico, una agencia del Pentágono, dos investigadores que escribieron un protocolo o un informático del CERN.",
                  "Internet no apareció de golpe. Es la suma de una idea (dividir los mensajes en paquetes), de redes concretas que la pusieron en práctica, de un conjunto de protocolos para conectarlas entre sí y, mucho después, de aplicaciones que la llevaron al gran público.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "Como en «¿Cuál fue el primer computador?», no vamos a proclamar un único inventor. Veremos qué aportó cada pieza y por qué la respuesta depende de qué entendamos por «Internet».",
              },
            ],
          },
          {
            id: "que-es-internet",
            kicker: "Contexto",
            title: "¿Qué es «Internet»?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "La palabra nació como abreviatura técnica. En los años setenta se hablaba de «internetworking», interconectar redes distintas, y el término «internet» aparece ya en las especificaciones de 1974 del protocolo que acabaría siendo TCP.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La especificación RFC 675, de diciembre de 1974, ya habla de «Internet Transmission Control Program» y de «internet packet», junto al término completo «internetwork»: una red de redes.",
                sourceIds: ["rfc-675"],
              },
              {
                type: "paragraphs",
                paragraphs: ["Para comparar a los candidatos conviene separar cuatro ideas que a menudo se confunden:"],
              },
              {
                type: "list",
                items: [
                  "Conmutación de paquetes: los mensajes se dividen en bloques que viajan por separado y se recomponen al llegar.",
                  "Red en funcionamiento: no basta con proponerlo sobre el papel; hubo que construirlo y hacerlo funcionar.",
                  "Interconexión de redes: no solo conectar ordenadores, sino conectar redes distintas entre sí.",
                  "TCP/IP: los protocolos concretos que todavía hoy usa Internet.",
                ],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "Treinta años de piezas sueltas",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "baran",
                    date: "1964",
                    title: "Paul Baran — RAND Corporation, Santa Mónica",
                    text: "Publica una serie de informes sobre comunicaciones distribuidas: una red sin centro, en la que los mensajes se dividen en bloques que buscan su propio camino. Su objetivo era que la red sobreviviera aunque parte de ella quedara destruida.",
                    sourceIds: ["baran-1964", "abbate-1999"],
                  },
                  {
                    id: "davies",
                    date: "1965–1966",
                    title: "Donald Davies — National Physical Laboratory, Reino Unido",
                    text: "De forma independiente, llega a una idea similar y la llama «packet switching». El término «paquete» procede de su equipo en el NPL, que construyó después su propia red local basada en esta idea.",
                    sourceIds: ["leiner-isoc", "abbate-1999"],
                  },
                  {
                    id: "arpanet",
                    date: "1969",
                    title: "ARPANET — ARPA, EE. UU.",
                    text: "La agencia de investigación del Departamento de Defensa conecta sus primeros nodos: UCLA, el Stanford Research Institute, la Universidad de California en Santa Bárbara y la Universidad de Utah. El primer mensaje entre UCLA y SRI, en octubre, provocó un fallo del sistema tras las primeras letras.",
                    sourceIds: ["leiner-isoc", "hafner-lyon-1996"],
                  },
                  {
                    id: "cyclades",
                    date: "Principios de los años setenta",
                    title: "CYCLADES — Louis Pouzin, Francia",
                    text: "Red experimental basada en datagramas: la red se limita a transportar paquetes y la fiabilidad se deja a los ordenadores de los extremos. Ese principio influyó en el diseño de TCP/IP, y Cerf y Kahn citan el trabajo de Pouzin en su artículo de 1974.",
                    sourceIds: ["abbate-1999", "cerf-kahn-1974"],
                  },
                  {
                    id: "cerf-kahn",
                    date: "1974",
                    title: "Vint Cerf y Bob Kahn — protocolo de interconexión",
                    text: "Publican el diseño de un protocolo para interconectar redes de paquetes distintas. Con los años se dividió en dos: TCP e IP.",
                    sourceIds: ["cerf-kahn-1974", "rfc-675"],
                  },
                  {
                    id: "tcp-ip",
                    date: "1983",
                    title: "ARPANET adopta TCP/IP",
                    text: "El 1 de enero de 1983, ARPANET sustituye su protocolo original por TCP/IP. Muchos historiadores toman esta fecha como el nacimiento de Internet tal como la conocemos.",
                    sourceIds: ["leiner-isoc", "abbate-1999"],
                  },
                  {
                    id: "web",
                    date: "1989–1991",
                    title: "La World Wide Web — Tim Berners-Lee, CERN",
                    text: "Berners-Lee propone en marzo de 1989 un sistema de información distribuido para el CERN. A finales de 1990 ya funcionan el primer servidor y el primer navegador web, y en agosto de 1991 anuncia el software en los grupos de noticias de Internet. La Web no es una red nueva: funciona sobre Internet.",
                    sourceIds: ["berners-lee-1999", "cern-web"],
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
                  "Activa o desactiva criterios y observa qué candidatos cumplen la definición resultante. «Con matices» indica que la clasificación depende de cómo se interprete el criterio.",
                criteria: [
                  {
                    id: "paquetes",
                    label: "Conmutación de paquetes",
                    description: "Los mensajes se dividen en bloques que viajan por separado.",
                  },
                  {
                    id: "en-funcionamiento",
                    label: "Red en funcionamiento",
                    description: "Se construyó y funcionó, no fue solo una propuesta.",
                  },
                  {
                    id: "red-de-redes",
                    label: "Red de redes",
                    description: "Conecta redes distintas entre sí, no solo ordenadores.",
                  },
                  {
                    id: "tcp-ip",
                    label: "TCP/IP",
                    description: "Usa los protocolos que todavía hoy usa Internet.",
                  },
                ],
                machines: [
                  {
                    id: "baran",
                    name: "Red distribuida de Baran",
                    date: "1964",
                    place: "Santa Mónica (California)",
                    note: "Un diseño detallado sobre el papel. Nunca llegó a construirse tal como se propuso.",
                    meets: {
                      paquetes: "yes",
                      "en-funcionamiento": "no",
                      "red-de-redes": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "npl",
                    name: "Red del NPL",
                    date: "1969–1970",
                    place: "Teddington (Reino Unido)",
                    note: "Red local que conectaba equipos del propio laboratorio.",
                    meets: {
                      paquetes: "yes",
                      "en-funcionamiento": "yes",
                      "red-de-redes": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "arpanet",
                    name: "ARPANET",
                    date: "1969",
                    place: "Estados Unidos",
                    note: "En origen, una sola red con su propio protocolo. En 1983 adoptó TCP/IP y pasó a formar parte de la red de redes.",
                    meets: {
                      paquetes: "yes",
                      "en-funcionamiento": "yes",
                      "red-de-redes": "partial",
                      "tcp-ip": "partial",
                    },
                  },
                  {
                    id: "cyclades",
                    name: "CYCLADES",
                    date: "Principios de los años setenta",
                    place: "Francia",
                    note: "Su diseño de datagramas, con la fiabilidad en los extremos, influyó en TCP/IP, aunque la red en sí no lo usó.",
                    meets: {
                      paquetes: "yes",
                      "en-funcionamiento": "yes",
                      "red-de-redes": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "internet-1983",
                    name: "Internet (TCP/IP)",
                    date: "1983",
                    place: "Estados Unidos y otros países",
                    note: "ARPANET y otras redes, unidas por TCP/IP. Durante años su uso se limitó sobre todo a centros de investigación y universidades.",
                    meets: {
                      paquetes: "yes",
                      "en-funcionamiento": "yes",
                      "red-de-redes": "yes",
                      "tcp-ip": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "mitos",
            kicker: "Impacto",
            title: "Mitos, bombas y créditos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Se repite a menudo que Internet se diseñó para sobrevivir a una guerra nuclear. La historia mezcla dos proyectos distintos: los informes de Baran sí tenían esa motivación, pero ARPANET se construyó sobre todo para que los centros de investigación financiados por ARPA compartieran ordenadores caros y escasos.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Una aclaración de sus protagonistas",
                text: "La historia de Internet escrita por varios de sus pioneros para la Internet Society atribuye la idea de la «red a prueba de guerra nuclear» al estudio de RAND, no a ARPANET.",
                sourceIds: ["leiner-isoc"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "¿Cuánto influyó Baran en ARPANET?",
                text: "Los diseñadores de ARPANET conocieron el trabajo de Baran y el de Davies en un congreso de 1967, cuando ya planeaban la red. Cuánto pesó cada uno en el diseño final sigue siendo objeto de discusión entre historiadores.",
                sourceIds: ["leiner-isoc", "abbate-1999"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Créditos en disputa",
                text: "Leonard Kleinrock, cuyo laboratorio de UCLA fue el primer nodo de ARPANET, ha reivindicado aportaciones teóricas tempranas a la conmutación de paquetes: la historia de la Internet Society, de la que es coautor, le atribuye el primer artículo sobre la teoría, en 1961. Otros autores sitúan el origen de la idea en Baran y Davies.",
                sourceIds: ["leiner-isoc", "abbate-1999"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "Las fechas de las redes pioneras varían según la fuente: algunas toman el primer enlace experimental y otras la puesta en servicio completa.",
              },
            ],
          },
          {
            id: "internet-no-es-la-web",
            kicker: "Aclaración",
            title: "Internet no es la Web",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Para mucha gente, «Internet» es lo que se ve en el navegador. Pero la Web es solo una de las aplicaciones que funcionan sobre Internet, como el correo electrónico, que es anterior.",
                  "Cuando Berners-Lee propuso la Web en 1989, Internet ya llevaba años funcionando. Su aportación fue una forma sencilla de publicar y enlazar documentos que hizo que la red resultara útil para millones de personas sin formación técnica.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "El 30 de abril de 1993, el CERN puso el código de la Web a disposición de todos sin cobrar derechos, lo que facilitó su rápida expansión.",
                sourceIds: ["cern-web"],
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
                  "Internet no tiene un único inventor: es la suma de una idea, varias redes, un protocolo y muchas aplicaciones.",
                  "Baran y Davies concibieron de forma independiente la conmutación de paquetes.",
                  "ARPANET puso la idea en práctica en 1969, pero era una sola red, no una red de redes.",
                  "TCP/IP, diseñado por Cerf y Kahn, permitió interconectar redes distintas; su adopción en 1983 es una buena candidata a «nacimiento» de Internet.",
                  "La Web, de Berners-Lee, no es Internet: es una aplicación que funciona sobre ella.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-26",
        slug: "who-invented-the-internet",
        title: "Who invented the Internet?",
        subtitle: "An idea, a network, a protocol and an application: four different answers.",
        description:
          "Baran, Davies, ARPANET, Cerf and Kahn or Berners-Lee: why the question of the Internet's origin has several answers depending on what we mean by “Internet”.",
        editorialNote:
          "English translation of the Spanish version published on 2026-10-26. Same pending checks as the Spanish version: pages in Abbate and in Hafner and Lyon (first UCLA–SRI message, CYCLADES) and the Berners-Lee edition (see docs/editorial).",
        chapters: [
          {
            id: "a-trick-question",
            kicker: "Introduction",
            title: "A question with many owners",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "“Who invented the Internet?” is usually answered with a name. But depending on whom you ask, the answer may be an engineer at a military think tank, a British physicist, a Pentagon agency, two researchers who wrote a protocol or a computer scientist at CERN.",
                  "The Internet did not appear all at once. It is the sum of an idea (splitting messages into packets), of specific networks that put it into practice, of a set of protocols to connect them to one another and, much later, of applications that brought it to the general public.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story works",
                text: "As in “What was the first computer?”, we are not going to name a single inventor. We will look at what each piece contributed and why the answer depends on what we mean by “Internet”.",
              },
            ],
          },
          {
            id: "what-is-the-internet",
            kicker: "Context",
            title: "What is “the Internet”?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The word began as technical shorthand. In the 1970s people spoke of “internetworking”, connecting different networks together, and the term “internet” already appears in the 1974 specifications of the protocol that would become TCP.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The RFC 675 specification, from December 1974, already speaks of an “Internet Transmission Control Program” and of the “internet packet”, alongside the full term “internetwork”: a network of networks.",
                sourceIds: ["rfc-675"],
              },
              {
                type: "paragraphs",
                paragraphs: ["To compare the candidates, it helps to separate four ideas that are often confused:"],
              },
              {
                type: "list",
                items: [
                  "Packet switching: messages are split into blocks that travel separately and are reassembled on arrival.",
                  "Working network: proposing it on paper is not enough; it had to be built and made to work.",
                  "Internetworking: not just connecting computers, but connecting different networks to one another.",
                  "TCP/IP: the specific protocols the Internet still uses today.",
                ],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "Thirty years of loose pieces",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "baran",
                    date: "1964",
                    title: "Paul Baran — RAND Corporation, Santa Monica",
                    text: "He publishes a series of reports on distributed communications: a network with no centre, in which messages are split into blocks that find their own way. His goal was for the network to survive even if part of it were destroyed.",
                    sourceIds: ["baran-1964", "abbate-1999"],
                  },
                  {
                    id: "davies",
                    date: "1965–1966",
                    title: "Donald Davies — National Physical Laboratory, United Kingdom",
                    text: "Independently, he arrives at a similar idea and calls it “packet switching”. The term “packet” comes from his team at the NPL, which later built its own local network based on this idea.",
                    sourceIds: ["leiner-isoc", "abbate-1999"],
                  },
                  {
                    id: "arpanet",
                    date: "1969",
                    title: "ARPANET — ARPA, United States",
                    text: "The Department of Defense research agency connects its first nodes: UCLA, the Stanford Research Institute, the University of California, Santa Barbara and the University of Utah. The first message between UCLA and SRI, in October, crashed the system after the first few letters.",
                    sourceIds: ["leiner-isoc", "hafner-lyon-1996"],
                  },
                  {
                    id: "cyclades",
                    date: "Early 1970s",
                    title: "CYCLADES — Louis Pouzin, France",
                    text: "An experimental network based on datagrams: the network merely carries packets and reliability is left to the computers at the ends. That principle influenced the design of TCP/IP, and Cerf and Kahn cite Pouzin's work in their 1974 paper.",
                    sourceIds: ["abbate-1999", "cerf-kahn-1974"],
                  },
                  {
                    id: "cerf-kahn",
                    date: "1974",
                    title: "Vint Cerf and Bob Kahn — an internetworking protocol",
                    text: "They publish the design of a protocol to interconnect different packet networks. Over the years it was split in two: TCP and IP.",
                    sourceIds: ["cerf-kahn-1974", "rfc-675"],
                  },
                  {
                    id: "tcp-ip",
                    date: "1983",
                    title: "ARPANET adopts TCP/IP",
                    text: "On 1 January 1983, ARPANET replaces its original protocol with TCP/IP. Many historians take this date as the birth of the Internet as we know it.",
                    sourceIds: ["leiner-isoc", "abbate-1999"],
                  },
                  {
                    id: "web",
                    date: "1989–1991",
                    title: "The World Wide Web — Tim Berners-Lee, CERN",
                    text: "In March 1989, Berners-Lee proposes a distributed information system for CERN. By the end of 1990 the first web server and the first browser are running, and in August 1991 he announces the software on Internet newsgroups. The Web is not a new network: it runs on top of the Internet.",
                    sourceIds: ["berners-lee-1999", "cern-web"],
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
                  "Turn criteria on or off and see which candidates meet the resulting definition. “With caveats” means the classification depends on how the criterion is interpreted.",
                criteria: [
                  {
                    id: "packets",
                    label: "Packet switching",
                    description: "Messages are split into blocks that travel separately.",
                  },
                  {
                    id: "working",
                    label: "Working network",
                    description: "It was built and worked; it was not just a proposal.",
                  },
                  {
                    id: "network-of-networks",
                    label: "Network of networks",
                    description: "Connects different networks to one another, not just computers.",
                  },
                  {
                    id: "tcp-ip",
                    label: "TCP/IP",
                    description: "Uses the protocols the Internet still uses today.",
                  },
                ],
                machines: [
                  {
                    id: "baran",
                    name: "Baran's distributed network",
                    date: "1964",
                    place: "Santa Monica (California)",
                    note: "A detailed design on paper. It was never built as proposed.",
                    meets: {
                      packets: "yes",
                      working: "no",
                      "network-of-networks": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "npl",
                    name: "NPL network",
                    date: "1969–1970",
                    place: "Teddington (United Kingdom)",
                    note: "A local network connecting the laboratory's own equipment.",
                    meets: {
                      packets: "yes",
                      working: "yes",
                      "network-of-networks": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "arpanet",
                    name: "ARPANET",
                    date: "1969",
                    place: "United States",
                    note: "Originally a single network with its own protocol. In 1983 it adopted TCP/IP and became part of the network of networks.",
                    meets: {
                      packets: "yes",
                      working: "yes",
                      "network-of-networks": "partial",
                      "tcp-ip": "partial",
                    },
                  },
                  {
                    id: "cyclades",
                    name: "CYCLADES",
                    date: "Early 1970s",
                    place: "France",
                    note: "Its datagram design, with reliability at the ends, influenced TCP/IP, although the network itself did not use it.",
                    meets: {
                      packets: "yes",
                      working: "yes",
                      "network-of-networks": "no",
                      "tcp-ip": "no",
                    },
                  },
                  {
                    id: "internet-1983",
                    name: "Internet (TCP/IP)",
                    date: "1983",
                    place: "United States and other countries",
                    note: "ARPANET and other networks, joined by TCP/IP. For years its use was limited mainly to research centres and universities.",
                    meets: {
                      packets: "yes",
                      working: "yes",
                      "network-of-networks": "yes",
                      "tcp-ip": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "myths",
            kicker: "Impact",
            title: "Myths, bombs and credit",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "It is often said that the Internet was designed to survive a nuclear war. The story mixes up two different projects: Baran's reports did have that motivation, but ARPANET was built mainly so that ARPA-funded research centres could share expensive and scarce computers.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "A clarification from those involved",
                text: "The history of the Internet written by several of its pioneers for the Internet Society attributes the idea of a “nuclear-war-proof network” to the RAND study, not to ARPANET.",
                sourceIds: ["leiner-isoc"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "How much did Baran influence ARPANET?",
                text: "ARPANET's designers learned of Baran's and Davies's work at a 1967 conference, when they were already planning the network. How much each weighed in the final design is still debated among historians.",
                sourceIds: ["leiner-isoc", "abbate-1999"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Disputed credit",
                text: "Leonard Kleinrock, whose UCLA lab was the first ARPANET node, has claimed early theoretical contributions to packet switching: the Internet Society history, which he co-authored, credits him with the first paper on the theory, in 1961. Other authors place the origin of the idea with Baran and Davies.",
                sourceIds: ["leiner-isoc", "abbate-1999"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "The dates of the pioneering networks vary by source: some use the first experimental link and others full entry into service.",
              },
            ],
          },
          {
            id: "the-internet-is-not-the-web",
            kicker: "Clarification",
            title: "The Internet is not the Web",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "For many people, “the Internet” is what they see in the browser. But the Web is just one of the applications that run on the Internet, like email, which came before it.",
                  "When Berners-Lee proposed the Web in 1989, the Internet had already been running for years. His contribution was a simple way to publish and link documents that made the network useful to millions of people without technical training.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "On 30 April 1993, CERN made the Web's code available to everyone royalty-free, which helped it spread quickly.",
                sourceIds: ["cern-web"],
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
                  "The Internet has no single inventor: it is the sum of an idea, several networks, a protocol and many applications.",
                  "Baran and Davies independently conceived packet switching.",
                  "ARPANET put the idea into practice in 1969, but it was a single network, not a network of networks.",
                  "TCP/IP, designed by Cerf and Kahn, made it possible to interconnect different networks; its adoption in 1983 is a good candidate for the Internet's “birth”.",
                  "The Web, by Berners-Lee, is not the Internet: it is an application that runs on top of it.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/quien-invento-internet",
);

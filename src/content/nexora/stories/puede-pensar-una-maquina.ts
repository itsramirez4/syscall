import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27). Claims checked against online sources while
 * writing; pending items are in the editorialNote of each translation.
 */
export default defineContent(
  storySchema,
  {
    id: "puede-pensar-una-maquina",
    category: "ia",
    related: ["problemas-indecidibles", "ada-lovelace-primera-programadora", "cuanto-pesa-un-mensaje"],
    sources: [
      {
        id: "turing-1950",
        kind: "article",
        title: "Computing Machinery and Intelligence",
        author: "Alan M. Turing",
        publisher: {
          es: "Mind, vol. 59, n.º 236, pp. 433–460",
          en: "Mind, vol. 59, no. 236, pp. 433–460",
        },
        year: 1950,
        url: "https://doi.org/10.1093/mind/LIX.236.433",
        accessed: "2026-10-27",
        note: {
          es: "Sección 1: el juego de la imitación. Sección 6: la predicción a cincuenta años y las objeciones, entre ellas la de Lady Lovelace. Sección 7: las máquinas que aprenden. Las citas de esta historia son traducción propia.",
          en: "Section 1: the imitation game. Section 6: the fifty-year prediction and the objections, including Lady Lovelace's. Section 7: learning machines.",
        },
        editorialNote:
          "Verificado (2026-10-27) en el texto de Oxford Academic: la frase «too meaningless to deserve discussion», la predicción (10⁹, 70 %, cinco minutos) y la objeción de Lovelace. Anotar las páginas exactas de cada cita con el PDF.",
      },
      {
        id: "mccarthy-1955",
        kind: "archive",
        title: "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence",
        author: "John McCarthy, Marvin L. Minsky, Nathaniel Rochester, Claude E. Shannon",
        publisher: {
          es: "Fechada el 31 de agosto de 1955. Reeditada en AI Magazine, vol. 27, n.º 4 (2006), p. 12 y ss.",
          en: "Dated 31 August 1955. Reprinted in AI Magazine, vol. 27, no. 4 (2006), p. 12 ff.",
        },
        year: 1955,
        url: "https://doi.org/10.1609/aimag.v27i4.1904",
        accessed: "2026-10-27",
        editorialNote:
          "Verificado (2026-10-27): fecha, autores y reedición en AI Magazine. Las fuentes secundarias dan entre seis y ocho semanas de duración al taller de 1956; la historia no da una cifra.",
      },
      {
        id: "weizenbaum-1966",
        kind: "article",
        title: "ELIZA—A Computer Program for the Study of Natural Language Communication Between Man and Machine",
        author: "Joseph Weizenbaum",
        publisher: {
          es: "Communications of the ACM, vol. 9, n.º 1, pp. 36–45",
          en: "Communications of the ACM, vol. 9, no. 1, pp. 36–45",
        },
        year: 1966,
        url: "https://doi.org/10.1145/365153.365168",
        accessed: "2026-10-27",
        editorialNote:
          "Verificado (2026-10-27): número de enero de 1966, páginas y DOI coinciden en varios registros. La ACM Digital Library bloquea el acceso automático.",
      },
      {
        id: "weizenbaum-1976",
        kind: "book",
        title: "Computer Power and Human Reason: From Judgment to Calculation",
        author: "Joseph Weizenbaum",
        publisher: "W. H. Freeman",
        year: 1976,
        note: {
          es: "Pp. 6–7: la anécdota de su secretaria.",
          en: "Pp. 6–7: the anecdote about his secretary.",
        },
        editorialNote:
          "Verificado (2026-10-27) de segunda mano: la página procede de dos citas en Humanist Discussion Group. Cotejar con el libro antes de publicar.",
      },
      {
        id: "lighthill-1973",
        kind: "archive",
        title: "Artificial Intelligence: A General Survey",
        author: "James Lighthill",
        publisher: {
          es: "Science Research Council (Reino Unido)",
          en: "Science Research Council (United Kingdom)",
        },
        year: 1973,
        editorialNote:
          "Verificado (2026-10-27) con fuentes secundarias. Algunas fechan el informe en julio de 1972 (entrega) y otras en 1973 (publicación); se usa 1973.",
      },
      {
        id: "searle-1980",
        kind: "article",
        title: "Minds, Brains, and Programs",
        author: "John R. Searle",
        publisher: {
          es: "Behavioral and Brain Sciences, vol. 3, n.º 3, pp. 417–457",
          en: "Behavioral and Brain Sciences, vol. 3, no. 3, pp. 417–457",
        },
        year: 1980,
        url: "https://doi.org/10.1017/S0140525X00005756",
        accessed: "2026-10-27",
        note: {
          es: "Las páginas incluyen los comentarios de otros autores y la respuesta de Searle.",
          en: "The page range includes other authors' commentaries and Searle's response.",
        },
      },
      {
        id: "sep-chinese-room",
        kind: "web",
        title: "The Chinese Room Argument",
        publisher: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/chinese-room/",
        accessed: "2026-10-27",
        note: {
          es: "Publicada en 2004; última revisión sustancial, 23 de octubre de 2024. La sección 4.6 trata los grandes modelos de lenguaje.",
          en: "First published in 2004; last substantive revision 23 October 2024. Section 4.6 discusses large language models.",
        },
      },
      {
        id: "ibm-deep-blue",
        kind: "web",
        title: "Deep Blue",
        publisher: "IBM History",
        url: "https://www.ibm.com/history/deep-blue",
        accessed: "2026-10-27",
      },
      {
        id: "silver-2016",
        kind: "article",
        title: "Mastering the game of Go with deep neural networks and tree search",
        author: "David Silver et al.",
        publisher: {
          es: "Nature, vol. 529, pp. 484–489",
          en: "Nature, vol. 529, pp. 484–489",
        },
        year: 2016,
        url: "https://doi.org/10.1038/nature16961",
        accessed: "2026-10-27",
        editorialNote:
          "Verificado (2026-10-27): DOI y método de entrenamiento según el resumen. Algunos registros dan pp. 484–503 (con los métodos).",
      },
      {
        id: "alphago-lee-sedol",
        kind: "web",
        title: "Computer program bests world champion 4-1 in strategy game Go",
        author: "Meghan Rosen",
        publisher: "Science News",
        year: 2016,
        url: "https://www.sciencenews.org/blog/science-ticker/computer-program-bests-world-champion-4-1-strategy-game-go",
        accessed: "2026-10-27",
        note: {
          es: "Crónica del 15 de marzo de 2016.",
          en: "Report dated 15 March 2016.",
        },
      },
      {
        id: "jones-bergen-2025",
        kind: "article",
        title: "Large language models pass a standard three-party Turing test",
        author: "Cameron R. Jones, Benjamin K. Bergen",
        publisher: {
          es: "Proceedings of the National Academy of Sciences, vol. 123, n.º 21, e2524472123",
          en: "Proceedings of the National Academy of Sciences, vol. 123, no. 21, e2524472123",
        },
        year: 2026,
        url: "https://doi.org/10.1073/pnas.2524472123",
        accessed: "2026-10-27",
        note: {
          es: "Publicado en mayo de 2026. Se difundió antes como preprint (arXiv:2503.23674, 31 de marzo de 2025).",
          en: "Published in May 2026. It first circulated as a preprint (arXiv:2503.23674, 31 March 2025).",
        },
        editorialNote:
          "Verificado (2026-10-27): referencia y cifras del resumen según el repositorio de Stony Brook y news-medical.net; la web de PNAS bloquea el acceso automático. El preprint de arXiv da las mismas cifras.",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "puede-pensar-una-maquina",
        title: "¿Puede pensar una máquina?",
        subtitle: "Turing propuso cambiar la pregunta. Setenta y cinco años después seguimos discutiendo cuál es.",
        description:
          "Del juego de la imitación de Turing a los grandes modelos de lenguaje, pasando por ELIZA y la habitación china. Qué se ha propuesto para saber si una máquina piensa y por qué ninguna prueba cierra el debate.",
        editorialNote:
          "Publicada el 2026-10-27, tras verificar las afirmaciones con fuentes en línea. El estudio de Jones y Bergen se cita ya en su versión de PNAS (2026) y AlphaGo se apoya en Science News. Pendiente con el libro en mano: las páginas de las citas de Turing y la anécdota de Weizenbaum (pp. 6–7). El capítulo «Hoy» envejece rápido: revisarlo en cada actualización.",
        chapters: [
          {
            id: "una-pregunta-dificil",
            kicker: "Introducción",
            title: "Una pregunta difícil de hacer",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Hoy hablamos con programas que responden preguntas, escriben textos y explican chistes. Es natural preguntarse si piensan. Pero antes de responder hay que decidir qué significa «pensar», y eso resulta mucho más difícil de lo que parece.",
                  "Desde 1950 se han propuesto pruebas, contraejemplos y definiciones. Ninguna ha convencido a todo el mundo, y cada avance técnico ha reabierto la discusión en lugar de cerrarla.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "No vamos a dar un veredicto. Veremos qué pruebas se han propuesto, qué máquinas las han puesto a prueba y por qué la respuesta depende de qué criterio se elija.",
              },
            ],
          },
          {
            id: "el-juego-de-la-imitacion",
            kicker: "1950",
            title: "Cambiar la pregunta",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1950, Alan Turing publicó en la revista de filosofía Mind un artículo que empieza con la pregunta «¿pueden pensar las máquinas?» y, casi de inmediato, la deja de lado. Definir «máquina» y «pensar» le parecía un callejón sin salida.",
                  "En su lugar propuso un juego. Un interrogador conversa por escrito con dos participantes a los que no ve: uno es una persona y el otro, una máquina. Si el interrogador no consigue distinguirlos mejor que por azar, ¿qué sentido tiene negar que la máquina piensa?",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "En palabras de Turing",
                text: "«La pregunta original, “¿pueden pensar las máquinas?”, me parece demasiado carente de sentido para merecer discusión.» Y añadió una predicción: en unos cincuenta años sería posible programar ordenadores con una memoria de unos 10⁹ dígitos binarios para que un interrogador medio no tuviera más de un 70 % de probabilidades de acertar tras cinco minutos de preguntas.",
                sourceIds: ["turing-1950"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "El artículo dedica muchas páginas a responder objeciones. Una de ellas viene de la historia de Ada Lovelace: en 1843 escribió que la Máquina Analítica «no tiene pretensiones de originar nada», solo hace lo que se le ordena. Turing respondió que las máquinas le sorprendían a menudo y propuso, al final del artículo, construir máquinas que aprendan, como un niño, en lugar de programarles todo lo que deben saber.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "¿Una prueba o una provocación?",
                text: "Turing nunca planteó el juego como una definición de inteligencia ni fijó un procedimiento detallado. Unos lo leen como una prueba práctica; otros, como un argumento para cambiar la pregunta. Esa ambigüedad explica por qué, décadas después, se sigue discutiendo qué significa «superar la prueba de Turing».",
              },
            ],
          },
          {
            id: "nace-un-nombre",
            kicker: "1955–1973",
            title: "Nace un nombre, y llegan las dudas",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En agosto de 1955, John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon firmaron una propuesta para reunir durante el verano siguiente, en el Dartmouth College, a un pequeño grupo de investigadores. El título usaba una expresión nueva: «inteligencia artificial».",
                  "La propuesta partía de una conjetura muy ambiciosa: que todo aspecto del aprendizaje o de la inteligencia puede describirse con tanta precisión que una máquina pueda simularlo. El taller se celebró en 1956 y suele considerarse el nacimiento de la disciplina.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La propuesta está fechada el 31 de agosto de 1955 y planteaba un estudio de dos meses con diez personas.",
                sourceIds: ["mccarthy-1955"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Los primeros programas resolvían problemas de lógica y álgebra, y el optimismo fue grande. Pero los problemas reales resultaron mucho más difíciles: el número de posibilidades que había que examinar crecía de forma explosiva. En 1973, un informe del matemático James Lighthill para el Science Research Council británico concluyó que la investigación general en inteligencia artificial no había cumplido sus promesas, y la financiación en el Reino Unido se recortó.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Los «inviernos de la IA»",
                text: "A los periodos de desencanto y recortes, como el que siguió al informe Lighthill, se les llama hoy «inviernos de la IA». La historia de la disciplina alterna promesas grandes y correcciones bruscas, algo que conviene recordar al leer las previsiones actuales.",
                sourceIds: ["lighthill-1973"],
              },
            ],
          },
          {
            id: "eliza",
            kicker: "1966",
            title: "ELIZA, o el poder de la ilusión",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1966, Joseph Weizenbaum, del MIT, publicó ELIZA, un programa que conversaba por escrito. Su guion más conocido, DOCTOR, imitaba a un psicoterapeuta que devuelve las frases del paciente en forma de pregunta.",
                  "ELIZA no entendía nada. Buscaba palabras clave en la frase, aplicaba una regla de transformación y, si no encontraba ninguna, respondía con una fórmula genérica. Algo parecido a esto:",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "Recreación muy simplificada del método de ELIZA. No es el código original de Weizenbaum.",
                code: 'reglas = {\n    "madre": "Cuéntame más sobre tu familia.",\n    "triste": "¿Por qué crees que estás triste?",\n    "siempre": "¿Puedes pensar en un ejemplo concreto?",\n}\n\ndef responder(frase):\n    for clave, respuesta in reglas.items():\n        if clave in frase.lower():\n            return respuesta\n    return "Entiendo. Sigue, por favor."',
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Lo que inquietó a Weizenbaum no fue el programa, sino la reacción de la gente. Personas que sabían cómo funcionaba le atribuían comprensión y le contaban cosas íntimas. Una década después publicó un libro muy crítico con la idea de delegar en máquinas decisiones que exigen juicio humano.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "La anécdota de la secretaria",
                text: "Weizenbaum contó que su secretaria, que había visto cómo construía el programa durante meses, le pidió tras unos pocos intercambios con ELIZA que saliera de la habitación. Es la anécdota más repetida sobre ELIZA, pero solo la conocemos por su relato.",
                sourceIds: ["weizenbaum-1976"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "ELIZA se describió en Communications of the ACM en enero de 1966.",
                sourceIds: ["weizenbaum-1966"],
              },
            ],
          },
          {
            id: "la-habitacion-china",
            kicker: "1980",
            title: "La habitación china",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1980, el filósofo John Searle propuso un experimento mental. Una persona que no sabe chino está encerrada en una habitación con un libro de instrucciones. Por una ranura le llegan preguntas escritas en chino; siguiendo las instrucciones, combina símbolos y devuelve respuestas que, para quien está fuera, son perfectas.",
                  "Desde fuera parece que en la habitación alguien entiende chino. Pero la persona de dentro no entiende nada: solo manipula símbolos según reglas. Y eso, dice Searle, es exactamente lo que hace un ordenador al ejecutar un programa. Superar el juego de Turing, por tanto, no demostraría que una máquina comprende.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Las respuestas a Searle",
                text: "El argumento recibió muchas críticas. La «respuesta del sistema» sostiene que, aunque la persona no entienda chino, el sistema completo (persona, libro y papeles) sí lo hace. La «respuesta del robot» propone dar a la máquina sensores y un cuerpo para que sus símbolos se conecten con el mundo. Más de cuarenta años después, el debate sigue abierto y se ha trasladado a los grandes modelos de lenguaje.",
                sourceIds: ["searle-1980", "sep-chinese-room"],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "De Turing a hoy",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "turing",
                    date: "1950",
                    title: "El juego de la imitación",
                    text: "Turing propone sustituir «¿pueden pensar las máquinas?» por una prueba de conversación.",
                    sourceIds: ["turing-1950"],
                  },
                  {
                    id: "dartmouth",
                    date: "1955–1956",
                    title: "Dartmouth y la «inteligencia artificial»",
                    text: "La propuesta de McCarthy, Minsky, Rochester y Shannon da nombre a la disciplina; el taller se celebra en el verano de 1956.",
                    sourceIds: ["mccarthy-1955"],
                  },
                  {
                    id: "eliza",
                    date: "1966",
                    title: "ELIZA",
                    text: "Weizenbaum publica un programa conversacional basado en palabras clave que muchos usuarios toman por algo más.",
                    sourceIds: ["weizenbaum-1966"],
                  },
                  {
                    id: "lighthill",
                    date: "1973",
                    title: "El informe Lighthill",
                    text: "Una evaluación crítica para el Science Research Council británico precede a fuertes recortes de financiación en el Reino Unido.",
                    sourceIds: ["lighthill-1973"],
                  },
                  {
                    id: "searle",
                    date: "1980",
                    title: "La habitación china",
                    text: "Searle argumenta que manipular símbolos según un programa no basta para comprender.",
                    sourceIds: ["searle-1980"],
                  },
                  {
                    id: "deep-blue",
                    date: "1997",
                    title: "Deep Blue vence a Kasparov",
                    text: "En mayo, en Nueva York, el ordenador de IBM gana al campeón del mundo de ajedrez por 3,5 a 2,5 en una partida a seis juegos.",
                    sourceIds: ["ibm-deep-blue"],
                  },
                  {
                    id: "alphago",
                    date: "2016",
                    title: "AlphaGo vence a Lee Sedol",
                    text: "En marzo, en Corea del Sur, el programa de DeepMind gana por 4 a 1 a uno de los mejores jugadores de go del mundo, un juego que se consideraba fuera del alcance de las máquinas.",
                    sourceIds: ["silver-2016", "alphago-lee-sedol"],
                  },
                  {
                    id: "jones-bergen",
                    date: "2025–2026",
                    title: "Un modelo de lenguaje, «más humano» que los humanos",
                    text: "En un experimento controlado, difundido en 2025 y publicado en 2026, los interrogadores eligen a GPT-4.5 como el humano en el 73 % de las conversaciones.",
                    sourceIds: ["jones-bergen-2025"],
                  },
                ],
              },
            ],
          },
          {
            id: "elige-tu-definicion",
            kicker: "Interactivo",
            title: "Elige tu definición",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Si «pensar» se reduce a una lista de capacidades observables, podemos comprobar cuáles tiene cada máquina. El resultado depende por completo de qué capacidades se exijan.",
                ],
              },
              {
                type: "definitionExplorer",
                intro:
                  "Activa o desactiva criterios y observa qué candidatos los cumplen. «Con matices» indica que la clasificación depende de cómo se interprete el criterio. No hay un criterio de «comprender»: es justo lo que no sabemos medir.",
                criteria: [
                  {
                    id: "conversa",
                    label: "Conversa",
                    description: "Mantiene una conversación escrita en lenguaje natural sobre temas variados.",
                  },
                  {
                    id: "aprende",
                    label: "Aprende",
                    description: "Su comportamiento procede sobre todo de entrenarse con datos, no de reglas escritas a mano.",
                  },
                  {
                    id: "generaliza",
                    label: "Generaliza",
                    description: "Sirve para tareas muy distintas, no solo para aquella para la que se diseñó.",
                  },
                  {
                    id: "supera-humanos",
                    label: "Supera a los expertos",
                    description: "En su tarea iguala o supera a los mejores humanos.",
                  },
                  {
                    id: "prueba-turing",
                    label: "Supera la prueba de Turing",
                    description: "Ha superado un juego de la imitación con interrogadores, controlado y publicado.",
                  },
                ],
                machines: [
                  {
                    id: "eliza",
                    name: "ELIZA",
                    date: "1966",
                    place: "MIT",
                    note: "Reglas de palabras clave escritas a mano. En el estudio de 2025 la eligieron como humana en el 23 % de los casos.",
                    meets: {
                      conversa: "partial",
                      aprende: "no",
                      generaliza: "no",
                      "supera-humanos": "no",
                      "prueba-turing": "no",
                    },
                  },
                  {
                    id: "deep-blue",
                    name: "Deep Blue",
                    date: "1997",
                    place: "Nueva York",
                    note: "Evaluaba 200 millones de posiciones por segundo. Su conocimiento de ajedrez lo programó el equipo, asesorado por grandes maestros.",
                    meets: {
                      conversa: "no",
                      aprende: "no",
                      generaliza: "no",
                      "supera-humanos": "yes",
                      "prueba-turing": "no",
                    },
                  },
                  {
                    id: "alphago",
                    name: "AlphaGo",
                    date: "2016",
                    place: "Corea del Sur",
                    note: "Aprendió de partidas de expertos humanos y de partidas contra sí mismo. Solo juega al go.",
                    meets: {
                      conversa: "no",
                      aprende: "yes",
                      generaliza: "no",
                      "supera-humanos": "yes",
                      "prueba-turing": "no",
                    },
                  },
                  {
                    id: "gpt-4-5",
                    name: "GPT-4.5",
                    date: "2025",
                    place: "OpenAI",
                    note: "Entrenado con enormes cantidades de texto. Hace tareas muy distintas, aunque con errores que se siguen estudiando. Superó la prueba con instrucciones para adoptar una personalidad humana.",
                    meets: {
                      conversa: "yes",
                      aprende: "yes",
                      generaliza: "partial",
                      "supera-humanos": "partial",
                      "prueba-turing": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "hoy",
            kicker: "Hoy",
            title: "¿Se ha superado la prueba?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 2025, Cameron Jones y Benjamin Bergen, de la Universidad de California en San Diego, difundieron un experimento, publicado en 2026 en la revista PNAS, con el formato original de tres participantes: cada interrogador conversaba cinco minutos a la vez con una persona y con una máquina, y debía decidir cuál era la persona.",
                  "Con instrucciones para adoptar una personalidad humana, GPT-4.5 fue elegido como el humano en el 73 % de los casos, más a menudo que las propias personas. LLaMa-3.1 lo fue en el 56 %. ELIZA, incluida como referencia, se quedó en el 23 %. Sin esas instrucciones, los mismos modelos bajaron al 38 % y al 36 %.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Los autores lo presentan como la primera prueba empírica de que un sistema artificial supera una prueba de Turing estándar de tres participantes. El estudio estaba prerregistrado, circuló primero como preprint y se publicó tras revisión por pares.",
                sourceIds: ["jones-bergen-2025"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "¿Y eso qué demuestra?",
                text: "Es casi exactamente la predicción de Turing, con veinticinco años de retraso. Pero la prueba mide si una máquina resulta indistinguible en una conversación breve, no si razona o comprende, y los propios autores observan que los interrogadores se fijaron más en el estilo y en rasgos socioemocionales que en la inteligencia en sentido tradicional. Para quien acepta el planteamiento de Turing, es un hito; para quien sigue a Searle, demuestra precisamente que imitar no es lo mismo que entender.",
                sourceIds: ["jones-bergen-2025", "sep-chinese-room"],
              },
            ],
          },
          {
            id: "lo-que-nos-llevamos",
            kicker: "Cierre",
            title: "Lo que nos llevamos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Turing quiso sustituir una pregunta filosófica por una prueba. Setenta y cinco años después, las máquinas superan esa prueba, y la pregunta original sigue ahí.",
                  "Quizá la lección más útil sea la de ELIZA: las personas tendemos a ver comprensión donde hay lenguaje fluido. Antes de decidir si una máquina piensa conviene preguntarse qué entendemos por pensar y qué nos haría cambiar de opinión.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "can-machines-think",
        title: "Can a machine think?",
        subtitle: "Turing proposed changing the question. Seventy-five years later we are still arguing about which one it is.",
        description:
          "From Turing's imitation game to large language models, by way of ELIZA and the Chinese room. What has been proposed to tell whether a machine thinks, and why no test settles the debate.",
        editorialNote:
          "Published on 2026-10-27, after checking the claims against online sources. Same pending book checks as the Spanish version.",
        chapters: [
          {
            id: "a-hard-question",
            kicker: "Introduction",
            title: "A hard question to ask",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Today we talk to programs that answer questions, write texts and explain jokes. It is natural to wonder whether they think. But before answering we have to decide what “thinking” means, and that turns out to be much harder than it seems.",
                  "Since 1950, tests, counterexamples and definitions have been proposed. None has convinced everyone, and each technical advance has reopened the discussion instead of closing it.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story approaches it",
                text: "We will not give a verdict. We will look at the tests that have been proposed, the machines that have been put through them, and why the answer depends on which criterion is chosen.",
              },
            ],
          },
          {
            id: "the-imitation-game",
            kicker: "1950",
            title: "Changing the question",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1950, Alan Turing published a paper in the philosophy journal Mind that opens with the question “Can machines think?” and almost immediately sets it aside. Defining “machine” and “think” seemed to him a dead end.",
                  "Instead he proposed a game. An interrogator converses in writing with two participants they cannot see: one is a person and the other a machine. If the interrogator cannot tell them apart better than chance, what sense is there in denying that the machine thinks?",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "In Turing's words",
                text: "“The original question, ‘Can machines think?’ I believe to be too meaningless to deserve discussion.” He added a prediction: in about fifty years it would be possible to programme computers with a storage capacity of about 10⁹ binary digits so that an average interrogator would have no more than a 70 per cent chance of making the right identification after five minutes of questioning.",
                sourceIds: ["turing-1950"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "The paper spends many pages answering objections. One of them comes from Ada Lovelace's story: in 1843 she wrote that the Analytical Engine “has no pretensions to originate anything”; it only does what it is ordered to do. Turing replied that machines often took him by surprise, and proposed, at the end of the paper, building machines that learn, like a child, instead of programming in everything they need to know.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "A test or a provocation?",
                text: "Turing never presented the game as a definition of intelligence, nor did he set out a detailed procedure. Some read it as a practical test; others as an argument for changing the question. That ambiguity explains why, decades later, people still argue about what “passing the Turing test” means.",
              },
            ],
          },
          {
            id: "a-name-is-born",
            kicker: "1955–1973",
            title: "A name is born, and doubts follow",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In August 1955, John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon signed a proposal to bring a small group of researchers together at Dartmouth College the following summer. The title used a new expression: “artificial intelligence”.",
                  "The proposal rested on a very ambitious conjecture: that every aspect of learning or intelligence can be described so precisely that a machine can be made to simulate it. The workshop took place in 1956 and is usually regarded as the birth of the field.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The proposal is dated 31 August 1955 and called for a two-month study by ten people.",
                sourceIds: ["mccarthy-1955"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Early programs solved problems in logic and algebra, and optimism ran high. But real problems proved far harder: the number of possibilities to examine grew explosively. In 1973, a report by the mathematician James Lighthill for the British Science Research Council concluded that general research in artificial intelligence had not lived up to its promises, and funding in the United Kingdom was cut.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "The “AI winters”",
                text: "Periods of disillusionment and cuts, like the one that followed the Lighthill report, are now called “AI winters”. The field's history alternates big promises with sharp corrections, something worth remembering when reading today's forecasts.",
                sourceIds: ["lighthill-1973"],
              },
            ],
          },
          {
            id: "eliza",
            kicker: "1966",
            title: "ELIZA, or the power of illusion",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1966, Joseph Weizenbaum of MIT published ELIZA, a program that conversed in writing. Its best-known script, DOCTOR, imitated a psychotherapist who turns the patient's sentences back into questions.",
                  "ELIZA understood nothing. It looked for keywords in the sentence, applied a transformation rule and, if it found none, replied with a stock phrase. Something like this:",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "A very simplified recreation of ELIZA's method. It is not Weizenbaum's original code.",
                code: 'rules = {\n    "mother": "Tell me more about your family.",\n    "sad": "Why do you think you are sad?",\n    "always": "Can you think of a specific example?",\n}\n\ndef reply(sentence):\n    for keyword, answer in rules.items():\n        if keyword in sentence.lower():\n            return answer\n    return "I see. Please go on."',
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "What troubled Weizenbaum was not the program but people's reaction to it. People who knew how it worked attributed understanding to it and told it intimate things. A decade later he published a book sharply critical of handing machines decisions that require human judgement.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "The secretary anecdote",
                text: "Weizenbaum recounted that his secretary, who had watched him build the program for months, asked him to leave the room after only a few exchanges with ELIZA. It is the most repeated anecdote about ELIZA, but we know it only from his account.",
                sourceIds: ["weizenbaum-1976"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "ELIZA was described in Communications of the ACM in January 1966.",
                sourceIds: ["weizenbaum-1966"],
              },
            ],
          },
          {
            id: "the-chinese-room",
            kicker: "1980",
            title: "The Chinese room",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1980, the philosopher John Searle proposed a thought experiment. A person who knows no Chinese is locked in a room with a book of instructions. Questions written in Chinese come in through a slot; by following the instructions, the person combines symbols and sends back answers that, to anyone outside, are perfect.",
                  "From outside, it looks as if someone in the room understands Chinese. But the person inside understands nothing: they only manipulate symbols according to rules. And that, Searle says, is exactly what a computer does when it runs a program. Passing Turing's game, therefore, would not show that a machine understands.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Replies to Searle",
                text: "The argument drew many criticisms. The “systems reply” holds that, even if the person does not understand Chinese, the whole system (person, book and papers) does. The “robot reply” proposes giving the machine sensors and a body so that its symbols connect with the world. More than forty years later the debate is still open and has moved on to large language models.",
                sourceIds: ["searle-1980", "sep-chinese-room"],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From Turing to today",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "turing",
                    date: "1950",
                    title: "The imitation game",
                    text: "Turing proposes replacing “Can machines think?” with a conversation test.",
                    sourceIds: ["turing-1950"],
                  },
                  {
                    id: "dartmouth",
                    date: "1955–1956",
                    title: "Dartmouth and “artificial intelligence”",
                    text: "The proposal by McCarthy, Minsky, Rochester and Shannon names the field; the workshop takes place in the summer of 1956.",
                    sourceIds: ["mccarthy-1955"],
                  },
                  {
                    id: "eliza",
                    date: "1966",
                    title: "ELIZA",
                    text: "Weizenbaum publishes a keyword-based conversational program that many users take for something more.",
                    sourceIds: ["weizenbaum-1966"],
                  },
                  {
                    id: "lighthill",
                    date: "1973",
                    title: "The Lighthill report",
                    text: "A critical assessment for the British Science Research Council precedes heavy funding cuts in the United Kingdom.",
                    sourceIds: ["lighthill-1973"],
                  },
                  {
                    id: "searle",
                    date: "1980",
                    title: "The Chinese room",
                    text: "Searle argues that manipulating symbols according to a program is not enough to understand.",
                    sourceIds: ["searle-1980"],
                  },
                  {
                    id: "deep-blue",
                    date: "1997",
                    title: "Deep Blue beats Kasparov",
                    text: "In May, in New York, IBM's computer beats the world chess champion 3.5 to 2.5 in a six-game match.",
                    sourceIds: ["ibm-deep-blue"],
                  },
                  {
                    id: "alphago",
                    date: "2016",
                    title: "AlphaGo beats Lee Sedol",
                    text: "In March, in South Korea, DeepMind's program beats one of the world's best Go players 4 to 1, in a game thought to be beyond the reach of machines.",
                    sourceIds: ["silver-2016", "alphago-lee-sedol"],
                  },
                  {
                    id: "jones-bergen",
                    date: "2025–2026",
                    title: "A language model, “more human” than humans",
                    text: "In a controlled experiment, released in 2025 and published in 2026, interrogators pick GPT-4.5 as the human in 73% of conversations.",
                    sourceIds: ["jones-bergen-2025"],
                  },
                ],
              },
            ],
          },
          {
            id: "choose-your-definition",
            kicker: "Interactive",
            title: "Choose your definition",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "If “thinking” comes down to a list of observable abilities, we can check which ones each machine has. The result depends entirely on which abilities are required.",
                ],
              },
              {
                type: "definitionExplorer",
                intro:
                  "Turn criteria on or off and see which candidates meet them. “With caveats” means the classification depends on how the criterion is interpreted. There is no “understands” criterion: that is precisely what we do not know how to measure.",
                criteria: [
                  {
                    id: "converses",
                    label: "Converses",
                    description: "Holds a written conversation in natural language on varied topics.",
                  },
                  {
                    id: "learns",
                    label: "Learns",
                    description: "Its behaviour comes mainly from training on data, not from hand-written rules.",
                  },
                  {
                    id: "generalises",
                    label: "Generalises",
                    description: "Works for very different tasks, not just the one it was designed for.",
                  },
                  {
                    id: "beats-experts",
                    label: "Beats the experts",
                    description: "Matches or beats the best humans at its task.",
                  },
                  {
                    id: "turing-test",
                    label: "Passes the Turing test",
                    description: "Has passed a controlled, published imitation game with interrogators.",
                  },
                ],
                machines: [
                  {
                    id: "eliza",
                    name: "ELIZA",
                    date: "1966",
                    place: "MIT",
                    note: "Hand-written keyword rules. In the 2025 study it was picked as human in 23% of cases.",
                    meets: {
                      converses: "partial",
                      learns: "no",
                      generalises: "no",
                      "beats-experts": "no",
                      "turing-test": "no",
                    },
                  },
                  {
                    id: "deep-blue",
                    name: "Deep Blue",
                    date: "1997",
                    place: "New York",
                    note: "Evaluated 200 million positions per second. Its chess knowledge was programmed by the team, advised by grandmasters.",
                    meets: {
                      converses: "no",
                      learns: "no",
                      generalises: "no",
                      "beats-experts": "yes",
                      "turing-test": "no",
                    },
                  },
                  {
                    id: "alphago",
                    name: "AlphaGo",
                    date: "2016",
                    place: "South Korea",
                    note: "Learned from human expert games and from games against itself. It only plays Go.",
                    meets: {
                      converses: "no",
                      learns: "yes",
                      generalises: "no",
                      "beats-experts": "yes",
                      "turing-test": "no",
                    },
                  },
                  {
                    id: "gpt-4-5",
                    name: "GPT-4.5",
                    date: "2025",
                    place: "OpenAI",
                    note: "Trained on vast amounts of text. Handles very different tasks, though with errors that are still being studied. Passed the test when instructed to adopt a humanlike persona.",
                    meets: {
                      converses: "yes",
                      learns: "yes",
                      generalises: "partial",
                      "beats-experts": "partial",
                      "turing-test": "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "today",
            kicker: "Today",
            title: "Has the test been passed?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 2025, Cameron Jones and Benjamin Bergen of the University of California San Diego released an experiment, published in 2026 in the journal PNAS, using the original three-party format: each interrogator talked for five minutes simultaneously with a person and a machine, and had to decide which was the person.",
                  "When instructed to adopt a humanlike persona, GPT-4.5 was picked as the human 73% of the time, more often than the real people. LLaMa-3.1 was picked 56% of the time. ELIZA, included as a baseline, managed 23%. Without those instructions, the same models dropped to 38% and 36%.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The authors present it as the first empirical evidence that an artificial system passes a standard three-party Turing test. The study was pre-registered, first circulated as a preprint and was published after peer review.",
                sourceIds: ["jones-bergen-2025"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "So what does it prove?",
                text: "It is almost exactly Turing's prediction, twenty-five years late. But the test measures whether a machine is indistinguishable in a short conversation, not whether it reasons or understands, and the authors themselves note that interrogators focused more on style and socio-emotional traits than on intelligence in the traditional sense. For those who accept Turing's approach it is a milestone; for those who follow Searle, it shows precisely that imitating is not the same as understanding.",
                sourceIds: ["jones-bergen-2025", "sep-chinese-room"],
              },
            ],
          },
          {
            id: "takeaways",
            kicker: "Closing",
            title: "What we take away",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Turing wanted to replace a philosophical question with a test. Seventy-five years later, machines pass that test, and the original question is still there.",
                  "Perhaps the most useful lesson is ELIZA's: we humans tend to see understanding wherever there is fluent language. Before deciding whether a machine thinks, it is worth asking what we mean by thinking and what would make us change our minds.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/puede-pensar-una-maquina",
);

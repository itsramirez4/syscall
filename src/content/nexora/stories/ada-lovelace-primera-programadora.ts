import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-26). Pending book-page checks are listed in
 * docs/editorial/2026-10-26-auditoria-historias.md.
 */
export default defineContent(
  storySchema,
  {
    id: "ada-lovelace-primera-programadora",
    category: "historia-informatica",
    related: ["primer-computador", "puede-pensar-una-maquina", "problemas-indecidibles"],
    sources: [
      {
        id: "menabrea-lovelace-1843",
        kind: "article",
        title:
          "Sketch of the Analytical Engine Invented by Charles Babbage, by L. F. Menabrea, with notes upon the Memoir by the Translator",
        author: {
          es: "Luigi F. Menabrea; traducción y notas de Ada Augusta, condesa de Lovelace",
          en: "Luigi F. Menabrea; translated and annotated by Ada Augusta, Countess of Lovelace",
        },
        publisher: "Scientific Memoirs, vol. 3, pp. 666–731 (ed. Richard Taylor)",
        year: 1843,
        url: "https://www.fourmilab.ch/babbage/sketch.html",
        note: {
          es: "El enlace lleva a una transcripción del texto original.",
          en: "The link leads to a transcription of the original text.",
        },
        editorialNote:
          "Verificar la transcripción contra un facsímil del original y localizar los pasajes citados (Nota A y Nota G). Hay otra edición en línea, basada en la de H. P. Babbage (1889), en Classics in the History of Psychology (York University): https://www.yorku.ca/pclassic/Lovelace/menabrea.htm",
      },
      {
        id: "babbage-1864",
        kind: "book",
        title: "Passages from the Life of a Philosopher",
        author: "Charles Babbage",
        publisher: "Longman, Green, Longman, Roberts & Green",
        year: 1864,
        url: "https://www.gutenberg.org/ebooks/57532",
        note: {
          es: "Capítulo VIII («Of the Analytical Engine»), apartado «The Countess of Lovelace's Notes», pp. 136–137.",
          en: "Chapter VIII (“Of the Analytical Engine”), section “The Countess of Lovelace's Notes”, pp. 136–137.",
        },
      },
      {
        id: "bromley-1982",
        kind: "article",
        title: "Charles Babbage's Analytical Engine, 1838",
        author: "Allan G. Bromley",
        publisher: {
          es: "IEEE Annals of the History of Computing, vol. 4, n.º 3",
          en: "IEEE Annals of the History of Computing, vol. 4, no. 3",
        },
        year: 1982,
        editorialNote:
          "Según fuentes secundarias (Wikipedia, «Note G»), en la p. 197 Bromley habla de varias decenas de programas de ejemplo preparados por Babbage entre 1837 y 1840, inéditos y bastante más sencillos. Confirmar en el artículo.",
      },
      {
        id: "babbage-notations",
        kind: "archive",
        title: "Notations of calculations for the Analytical Engine (Babbage Papers)",
        author: "Charles Babbage",
        publisher: "Science Museum Group",
        url: "https://collection.sciencemuseumgroup.org.uk/documents/aa110000020",
        accessed: "2026-10-26",
        note: {
          es: "27 series de anotaciones (1836–1840) que recorren paso a paso programas para la Máquina Analítica.",
          en: "27 series of notations (1836–1840) that work step by step through programs for the Analytical Engine.",
        },
      },
      {
        id: "stein-1985",
        kind: "book",
        title: "Ada: A Life and a Legacy",
        author: "Dorothy Stein",
        publisher: "MIT Press",
        year: 1985,
      },
      {
        id: "fuegi-francis-2003",
        kind: "article",
        title: "Lovelace & Babbage and the Creation of the 1843 'Notes'",
        author: "John Fuegi, Jo Francis",
        publisher: {
          es: "IEEE Annals of the History of Computing, vol. 25, n.º 4",
          en: "IEEE Annals of the History of Computing, vol. 25, no. 4",
        },
        year: 2003,
      },
      {
        id: "hollings-martin-rice-2018",
        kind: "book",
        title: "Ada Lovelace: The Making of a Computer Scientist",
        author: "Christopher Hollings, Ursula Martin, Adrian Rice",
        publisher: "Bodleian Library",
        year: 2018,
      },
      {
        id: "swade-2000",
        kind: "book",
        title: "The Cogwheel Brain: Charles Babbage and the Quest to Build the First Computer",
        author: "Doron Swade",
        publisher: "Little, Brown",
        year: 2000,
        editorialNote: "En EE. UU. se publicó como «The Difference Engine» (Viking, 2001). Fijar la edición consultada.",
      },
      {
        id: "bowden-1953",
        kind: "book",
        title: "Faster Than Thought: A Symposium on Digital Computing Machines",
        author: "B. V. Bowden (ed.)",
        publisher: "Pitman",
        year: 1953,
        editorialNote:
          "La reedición de la traducción y las notas está confirmada por la edición de Classics in the History of Psychology (York University). Falta localizar las páginas en el libro.",
      },
      {
        id: "turing-1950",
        kind: "article",
        title: "Computing Machinery and Intelligence",
        author: "Alan M. Turing",
        publisher: { es: "Mind, vol. 59, n.º 236", en: "Mind, vol. 59, no. 236" },
        year: 1950,
      },
      {
        id: "haigh-priestley-rope-2016",
        kind: "book",
        title: "ENIAC in Action: Making and Remaking the Modern Computer",
        author: "Thomas Haigh, Mark Priestley, Crispin Rope",
        publisher: "MIT Press",
        year: 2016,
      },
      {
        id: "ada-lrm-1983",
        kind: "archive",
        title: "Reference Manual for the Ada Programming Language (ANSI/MIL-STD-1815A)",
        publisher: { es: "Departamento de Defensa de EE. UU.", en: "US Department of Defense" },
        year: 1983,
      },
      {
        id: "glaschick-2016",
        kind: "article",
        title: "Ada Lovelace's Calculation of Bernoulli's Numbers (v1.2)",
        author: "Rainer Glaschick",
        publisher: "rclab.de",
        year: 2016,
        url: "http://rclab.de/analyticalengine/lovelace_noteg_paper",
        accessed: "2026-10-26",
        note: {
          es: "Apartado 5.2, «Hints and errors», sobre las erratas de la tabla de la Nota G.",
          en: "Section 5.2, “Hints and errors”, on the errata in the Note G table.",
        },
      },
      {
        id: "hollings-martin-rice-2017",
        kind: "article",
        title: "The Early Mathematical Education of Ada Lovelace",
        author: "Christopher Hollings, Ursula Martin, Adrian Rice",
        publisher: "BSHM Bulletin: Journal of the British Society for the History of Mathematics",
        year: 2017,
        url: "https://www.claymath.org/wp-content/uploads/2023/04/the_early_mathematical_education_of_ada_lovelace.pdf",
        accessed: "2026-10-26",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-26",
        slug: "ada-lovelace-primera-programadora",
        title: "¿Fue Ada Lovelace la primera programadora?",
        subtitle: "Una nota al pie de 1843 y un debate que dura hasta hoy.",
        description:
          "Ada Lovelace escribió en 1843 un procedimiento para una máquina que nunca se construyó. Por qué se la llama «primera programadora» y por qué el título se sigue discutiendo.",
        editorialNote:
          "Publicada el 2026-10-26. Verificado en línea: Babbage 1864 (pp. 136–137), Glaschick (erratas de la Nota G), Science Museum (anotaciones 1836–1840), Scientific Memoirs (pp. 666–731) y la Nota A. Pendiente: p. 197 de Bromley (de segunda mano), páginas en Bowden y fecha del encuentro de 1833 en una biografía (ver docs/editorial).",
        chapters: [
          {
            id: "una-etiqueta-discutida",
            kicker: "Introducción",
            title: "Una etiqueta discutida",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Ada Lovelace aparece a menudo como «la primera programadora de la historia». La frase es atractiva y tiene base, pero resume en pocas palabras una cuestión que los historiadores llevan décadas discutiendo.",
                  "¿Qué significa programar una máquina que nunca llegó a construirse? ¿Cuenta un programa si otra persona había escrito antes procedimientos parecidos sin publicarlos? ¿Y cuánto de las notas firmadas por Lovelace es obra suya?",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "No vamos a confirmar ni a desmontar el título. Veremos qué escribió Lovelace, qué había hecho antes Babbage y por qué la respuesta depende de qué entendamos por «programar».",
              },
            ],
          },
          {
            id: "contexto",
            kicker: "Contexto",
            title: "Una máquina sobre el papel",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Ada Lovelace nació en 1815, hija del poeta Lord Byron y de Annabella Milbanke. Su madre le procuró una formación matemática poco habitual para una mujer de su época, que culminó en 1840–1841 en un curso por correspondencia con el matemático Augustus De Morgan.",
                  "En 1833 conoció a Charles Babbage, que trabajaba en máquinas de cálculo mecánicas. A partir de 1834, Babbage diseñó la Máquina Analítica: un mecanismo con una unidad de cálculo, una memoria y control mediante tarjetas perforadas, inspiradas en las del telar de Jacquard.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La Máquina Analítica nunca se construyó completa. Babbage siguió revisando sus planos hasta su muerte en 1871.",
                sourceIds: ["swade-2000"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Los estudios de su correspondencia con De Morgan muestran una formación matemática seria y continuada: del álgebra y la trigonometría pasó al cálculo y a las ecuaciones diferenciales.",
                sourceIds: ["hollings-martin-rice-2017", "hollings-martin-rice-2018"],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "De Turín a Londres",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "maquina-analitica",
                    date: "1834",
                    title: "Babbage concibe la Máquina Analítica",
                    text: "Después de su Máquina Diferencial, capaz solo de calcular tablas, Babbage diseña una máquina mucho más general, controlada por tarjetas perforadas.",
                    sourceIds: ["swade-2000"],
                  },
                  {
                    id: "programas-babbage",
                    date: "1836–1840",
                    title: "Los cuadernos de Babbage",
                    text: "En sus manuscritos, Babbage recorre paso a paso secuencias de operaciones para que la máquina resuelva distintos problemas. No las publicó.",
                    sourceIds: ["babbage-notations", "bromley-1982"],
                  },
                  {
                    id: "turin",
                    date: "1840–1842",
                    title: "Turín y el artículo de Menabrea",
                    text: "En 1840, Babbage presenta su máquina en Turín. El ingeniero Luigi Menabrea publica en 1842, en francés, un artículo que la describe, en la Bibliothèque universelle de Genève.",
                    sourceIds: ["menabrea-lovelace-1843"],
                  },
                  {
                    id: "notas",
                    date: "1843",
                    title: "La traducción y las Notas A–G",
                    text: "Lovelace traduce el artículo al inglés y añade siete notas, más extensas que el propio artículo. Las firma solo con sus iniciales, «A.A.L.».",
                    sourceIds: ["menabrea-lovelace-1843"],
                  },
                  {
                    id: "muerte",
                    date: "1852",
                    title: "Muerte de Ada Lovelace",
                    text: "Muere a los 36 años. Sus notas quedan durante un siglo como una referencia poco conocida.",
                    sourceIds: ["hollings-martin-rice-2018"],
                  },
                  {
                    id: "redescubrimiento",
                    date: "1953",
                    title: "El redescubrimiento",
                    text: "Con los primeros computadores electrónicos ya en marcha, las notas de Lovelace se reeditan en un libro sobre máquinas de cálculo digitales y llegan a una nueva generación de lectores.",
                    sourceIds: ["bowden-1953"],
                  },
                  {
                    id: "lenguaje-ada",
                    date: "1980–1983",
                    title: "Un lenguaje con su nombre",
                    text: "El Departamento de Defensa de EE. UU. bautiza «Ada» a un nuevo lenguaje de programación. Su norma recibe el número 1815, el año de su nacimiento.",
                    sourceIds: ["ada-lrm-1983"],
                  },
                ],
              },
            ],
          },
          {
            id: "nota-g",
            kicker: "El programa",
            title: "La Nota G",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "La última nota explica, paso a paso, cómo la Máquina Analítica podría calcular los números de Bernoulli, una sucesión importante en matemáticas. Incluye una tabla con cada operación, las variables que intervienen y cómo cambian sus valores.",
                  "Lo que hoy llamaríamos un programa está ahí: una secuencia de instrucciones, variables que se reutilizan y un ciclo que se repite. Por eso suele considerarse el primer programa publicado para una máquina de propósito general.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La Nota G contiene una tabla detallada de operaciones para calcular números de Bernoulli con la Máquina Analítica.",
                sourceIds: ["menabrea-lovelace-1843"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "El programa nunca se ejecutó: la máquina para la que se escribió no existió. Lo que sabemos de su funcionamiento procede del análisis posterior de la tabla.",
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "¿El primer bug?",
                text: "Tal como se imprimió, una de las divisiones de la tabla aparece invertida (la cuarta operación divide V5 entre V4, en lugar de V4 entre V5), y hay algunas erratas más en otras líneas. No se sabe si son errores de Lovelace o de la imprenta. Quien las ha analizado con más detalle las considera fallos menores que, lejos de restarle mérito, muestran que dominaba el tema.",
                sourceIds: ["menabrea-lovelace-1843", "glaschick-2016"],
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
                  "¿Quién fue el primer programador? Activa o desactiva criterios y observa qué candidatos cumplen la definición resultante. «Con matices» indica que la clasificación depende de cómo se interprete el criterio.",
                criteria: [
                  {
                    id: "secuencia",
                    label: "Escribió un programa",
                    description: "Una secuencia de operaciones para que una máquina resuelva un problema.",
                  },
                  {
                    id: "publicado",
                    label: "Publicado",
                    description: "El programa se publicó y otros pudieron leerlo.",
                  },
                  {
                    id: "proposito-general",
                    label: "Máquina de propósito general",
                    description: "La máquina podía, en principio, resolver problemas muy distintos.",
                  },
                  {
                    id: "ejecutado",
                    label: "Ejecutado",
                    description: "La máquina existió y llegó a ejecutar el programa.",
                  },
                ],
                machines: [
                  {
                    id: "jacquard",
                    name: "Tarjetas del telar de Jacquard",
                    date: "1804",
                    place: "Lyon",
                    note: "Las tarjetas perforadas controlaban el dibujo del tejido. Eran instrucciones para una máquina, pero no cálculos.",
                    meets: {
                      secuencia: "partial",
                      publicado: "no",
                      "proposito-general": "no",
                      ejecutado: "yes",
                    },
                  },
                  {
                    id: "babbage",
                    name: "Charles Babbage",
                    date: "1836–1840",
                    place: "Londres",
                    note: "Secuencias de operaciones en sus cuadernos, anteriores a las notas de Lovelace, pero inéditas.",
                    meets: {
                      secuencia: "yes",
                      publicado: "no",
                      "proposito-general": "yes",
                      ejecutado: "no",
                    },
                  },
                  {
                    id: "lovelace",
                    name: "Ada Lovelace",
                    date: "1843",
                    place: "Londres",
                    note: "Nota G: el programa más completo y el primero publicado para la Máquina Analítica, que nunca se construyó.",
                    meets: {
                      secuencia: "yes",
                      publicado: "yes",
                      "proposito-general": "yes",
                      ejecutado: "no",
                    },
                  },
                  {
                    id: "eniac",
                    name: "Programadoras del ENIAC",
                    date: "1945–1946",
                    place: "Filadelfia",
                    note: "Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas y Ruth Lichterman programaron una máquina real, recableándola.",
                    meets: {
                      secuencia: "yes",
                      publicado: "no",
                      "proposito-general": "yes",
                      ejecutado: "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "debate",
            kicker: "Debate",
            title: "¿De quién son las notas?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Las notas se escribieron en un intenso intercambio de cartas entre Lovelace y Babbage. Él aportó información, revisó borradores y propuso ejemplos; ella redactó, corrigió y discutió. Repartir el mérito entre ambos es el núcleo del debate.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "El testimonio de Babbage",
                text: "En su autobiografía, Babbage cuenta que fue él quien sugirió a Lovelace añadir notas al artículo y que el desarrollo algebraico de los problemas fue obra de ella, salvo el de los números de Bernoulli, que él se ofreció a hacer. Lovelace se lo devolvió para que lo corrigiera, tras detectar un error importante.",
                sourceIds: ["babbage-1864"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Lecturas escépticas",
                text: "Algunos autores han sostenido que la capacidad matemática de Lovelace era limitada y que el contenido técnico de las notas se debe sobre todo a Babbage.",
                sourceIds: ["stein-1985"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Lecturas que reivindican su papel",
                text: "Otros estudios, basados en la correspondencia y en sus cuadernos de matemáticas, concluyen que las notas son en lo esencial obra de Lovelace y que su formación matemática era sólida.",
                sourceIds: ["fuegi-francis-2003", "hollings-martin-rice-2018"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "¿Primera o primera en publicar?",
                text: "Si se cuentan los manuscritos inéditos de Babbage, él escribió programas antes, aunque más sencillos. Si se exige un programa publicado y razonado, la Nota G es el primer ejemplo conocido.",
                sourceIds: ["babbage-notations", "bromley-1982"],
              },
            ],
          },
          {
            id: "mas-alla-de-los-numeros",
            kicker: "Impacto",
            title: "Más allá de los números",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Hay una aportación de las notas que pocos discuten: la idea de que una máquina así no tenía por qué limitarse a los números. Si los símbolos pudieran representar otras cosas, como las notas musicales, la máquina podría manipularlas igual que manipula cantidades.",
                  "Lovelace también señaló un límite: la máquina no puede originar nada por sí misma, solo hacer lo que se le ordene. Un siglo después, Alan Turing dedicó un apartado de su artículo sobre la inteligencia de las máquinas a discutir esta «objeción de Lady Lovelace».",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "En la Nota A, Lovelace sugiere que la máquina podría componer piezas musicales si las relaciones entre los sonidos se expresaran de forma adecuada.",
                sourceIds: ["menabrea-lovelace-1843"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "En «Computing Machinery and Intelligence» (1950), Turing analiza la «objeción de Lady Lovelace», según la cual una máquina no puede crear nada nuevo.",
                sourceIds: ["turing-1950"],
              },
              {
                type: "callout",
                tone: "interpretation",
                text: "Para muchos historiadores, esta visión de una máquina que manipula símbolos, y no solo números, es la aportación más original de Lovelace, independientemente de quién fuera el primero en programar.",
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
                  "La Nota G (1843) es el primer programa publicado para una máquina de propósito general, aunque nunca llegó a ejecutarse.",
                  "Babbage había escrito antes secuencias de operaciones parecidas, pero no las publicó.",
                  "El reparto del mérito entre Lovelace y Babbage sigue siendo objeto de debate.",
                  "La idea de que una máquina puede manipular símbolos, y no solo números, es quizá su aportación más duradera.",
                  "«Primera programadora» es una etiqueta defendible con matices, no un hecho cerrado.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-26",
        slug: "ada-lovelace-first-programmer",
        title: "Was Ada Lovelace the first programmer?",
        subtitle: "A footnote from 1843 and a debate that continues to this day.",
        description:
          "In 1843 Ada Lovelace wrote a procedure for a machine that was never built. Why she is called the “first programmer” and why the title is still debated.",
        editorialNote:
          "English translation of the Spanish version published on 2026-10-26. Same pending checks as the Spanish version: Bromley p. 197 (second-hand), pages in Bowden and the date of the 1833 meeting in a biography (see docs/editorial).",
        chapters: [
          {
            id: "a-disputed-label",
            kicker: "Introduction",
            title: "A disputed label",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Ada Lovelace is often described as “the first programmer in history”. The phrase is appealing and has a basis, but it sums up in a few words a question that historians have been debating for decades.",
                  "What does it mean to program a machine that was never built? Does a program count if someone else had already written similar procedures without publishing them? And how much of the notes signed by Lovelace is her own work?",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story works",
                text: "We are not going to confirm or debunk the title. We will look at what Lovelace wrote, what Babbage had done before and why the answer depends on what we mean by “programming”.",
              },
            ],
          },
          {
            id: "context",
            kicker: "Context",
            title: "A machine on paper",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Ada Lovelace was born in 1815, the daughter of the poet Lord Byron and Annabella Milbanke. Her mother arranged a mathematical education that was unusual for a woman of her time, culminating in 1840–1841 in a correspondence course with the mathematician Augustus De Morgan.",
                  "In 1833 she met Charles Babbage, who was working on mechanical calculating machines. From 1834 onwards, Babbage designed the Analytical Engine: a mechanism with a calculating unit, a memory and control by punched cards, inspired by those of the Jacquard loom.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The Analytical Engine was never built in full. Babbage kept revising his plans until his death in 1871.",
                sourceIds: ["swade-2000"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Studies of her correspondence with De Morgan show a serious and sustained mathematical education: from algebra and trigonometry she moved on to calculus and differential equations.",
                sourceIds: ["hollings-martin-rice-2017", "hollings-martin-rice-2018"],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From Turin to London",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "analytical-engine",
                    date: "1834",
                    title: "Babbage conceives the Analytical Engine",
                    text: "After his Difference Engine, which could only calculate tables, Babbage designs a far more general machine, controlled by punched cards.",
                    sourceIds: ["swade-2000"],
                  },
                  {
                    id: "babbage-programs",
                    date: "1836–1840",
                    title: "Babbage's notebooks",
                    text: "In his manuscripts, Babbage works through, step by step, sequences of operations for the machine to solve different problems. He did not publish them.",
                    sourceIds: ["babbage-notations", "bromley-1982"],
                  },
                  {
                    id: "turin",
                    date: "1840–1842",
                    title: "Turin and Menabrea's article",
                    text: "In 1840, Babbage presents his machine in Turin. The engineer Luigi Menabrea publishes an article describing it in 1842, in French, in the Bibliothèque universelle de Genève.",
                    sourceIds: ["menabrea-lovelace-1843"],
                  },
                  {
                    id: "notes",
                    date: "1843",
                    title: "The translation and Notes A–G",
                    text: "Lovelace translates the article into English and adds seven notes, longer than the article itself. She signs them only with her initials, “A.A.L.”.",
                    sourceIds: ["menabrea-lovelace-1843"],
                  },
                  {
                    id: "death",
                    date: "1852",
                    title: "Death of Ada Lovelace",
                    text: "She dies at 36. For a century her notes remain a little-known reference.",
                    sourceIds: ["hollings-martin-rice-2018"],
                  },
                  {
                    id: "rediscovery",
                    date: "1953",
                    title: "The rediscovery",
                    text: "With the first electronic computers already running, Lovelace's notes are reprinted in a book on digital calculating machines and reach a new generation of readers.",
                    sourceIds: ["bowden-1953"],
                  },
                  {
                    id: "ada-language",
                    date: "1980–1983",
                    title: "A language named after her",
                    text: "The US Department of Defense names a new programming language “Ada”. Its standard is numbered 1815, the year of her birth.",
                    sourceIds: ["ada-lrm-1983"],
                  },
                ],
              },
            ],
          },
          {
            id: "note-g",
            kicker: "The program",
            title: "Note G",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The last note explains, step by step, how the Analytical Engine could calculate the Bernoulli numbers, an important sequence in mathematics. It includes a table with each operation, the variables involved and how their values change.",
                  "What we would now call a program is there: a sequence of instructions, variables that are reused and a loop that repeats. That is why it is usually considered the first published program for a general-purpose machine.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Note G contains a detailed table of operations for calculating Bernoulli numbers with the Analytical Engine.",
                sourceIds: ["menabrea-lovelace-1843"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "The program was never run: the machine it was written for did not exist. What we know about how it works comes from later analysis of the table.",
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "The first bug?",
                text: "As printed, one of the divisions in the table appears inverted (the fourth operation divides V5 by V4 instead of V4 by V5), and there are a few more errata in other lines. It is not known whether they are Lovelace's mistakes or the printer's. The person who has analysed them in most detail considers them minor slips that, far from detracting from her merit, show that she had mastered the subject.",
                sourceIds: ["menabrea-lovelace-1843", "glaschick-2016"],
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
                  "Who was the first programmer? Turn criteria on or off and see which candidates meet the resulting definition. “With caveats” means the classification depends on how the criterion is interpreted.",
                criteria: [
                  {
                    id: "sequence",
                    label: "Wrote a program",
                    description: "A sequence of operations for a machine to solve a problem.",
                  },
                  {
                    id: "published",
                    label: "Published",
                    description: "The program was published and others could read it.",
                  },
                  {
                    id: "general-purpose",
                    label: "General-purpose machine",
                    description: "The machine could, in principle, solve very different problems.",
                  },
                  {
                    id: "executed",
                    label: "Executed",
                    description: "The machine existed and actually ran the program.",
                  },
                ],
                machines: [
                  {
                    id: "jacquard",
                    name: "Jacquard loom cards",
                    date: "1804",
                    place: "Lyon",
                    note: "The punched cards controlled the pattern of the fabric. They were instructions for a machine, but not calculations.",
                    meets: {
                      sequence: "partial",
                      published: "no",
                      "general-purpose": "no",
                      executed: "yes",
                    },
                  },
                  {
                    id: "babbage",
                    name: "Charles Babbage",
                    date: "1836–1840",
                    place: "London",
                    note: "Sequences of operations in his notebooks, earlier than Lovelace's notes, but unpublished.",
                    meets: {
                      sequence: "yes",
                      published: "no",
                      "general-purpose": "yes",
                      executed: "no",
                    },
                  },
                  {
                    id: "lovelace",
                    name: "Ada Lovelace",
                    date: "1843",
                    place: "London",
                    note: "Note G: the most complete program, and the first published, for the Analytical Engine, which was never built.",
                    meets: {
                      sequence: "yes",
                      published: "yes",
                      "general-purpose": "yes",
                      executed: "no",
                    },
                  },
                  {
                    id: "eniac",
                    name: "The ENIAC programmers",
                    date: "1945–1946",
                    place: "Philadelphia",
                    note: "Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas and Ruth Lichterman programmed a real machine by rewiring it.",
                    meets: {
                      sequence: "yes",
                      published: "no",
                      "general-purpose": "yes",
                      executed: "yes",
                    },
                  },
                ],
              },
            ],
          },
          {
            id: "debate",
            kicker: "Debate",
            title: "Whose notes are they?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The notes were written during an intense exchange of letters between Lovelace and Babbage. He supplied information, reviewed drafts and suggested examples; she wrote, corrected and argued. Dividing the credit between them is the heart of the debate.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Babbage's account",
                text: "In his autobiography, Babbage says that it was he who suggested Lovelace add notes to the article and that the algebraic working of the problems was hers, except for that of the Bernoulli numbers, which he offered to do. Lovelace sent it back to him for correction, having spotted a serious mistake.",
                sourceIds: ["babbage-1864"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Sceptical readings",
                text: "Some authors have argued that Lovelace's mathematical ability was limited and that the technical content of the notes is mainly due to Babbage.",
                sourceIds: ["stein-1985"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Readings that vindicate her role",
                text: "Other studies, based on the correspondence and her mathematical notebooks, conclude that the notes are essentially Lovelace's work and that her mathematical training was solid.",
                sourceIds: ["fuegi-francis-2003", "hollings-martin-rice-2018"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "First, or first to publish?",
                text: "If Babbage's unpublished manuscripts are counted, he wrote programs earlier, although simpler ones. If a published, reasoned program is required, Note G is the first known example.",
                sourceIds: ["babbage-notations", "bromley-1982"],
              },
            ],
          },
          {
            id: "beyond-numbers",
            kicker: "Impact",
            title: "Beyond numbers",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "There is one contribution of the notes that few dispute: the idea that such a machine need not be limited to numbers. If symbols could represent other things, such as musical notes, the machine could manipulate them just as it manipulates quantities.",
                  "Lovelace also pointed out a limit: the machine cannot originate anything by itself, only do what it is ordered to do. A century later, Alan Turing devoted a section of his paper on machine intelligence to discussing this “Lady Lovelace's objection”.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "In Note A, Lovelace suggests that the machine might compose pieces of music if the relations between sounds were expressed in a suitable way.",
                sourceIds: ["menabrea-lovelace-1843"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "In “Computing Machinery and Intelligence” (1950), Turing examines “Lady Lovelace's objection”, according to which a machine cannot create anything new.",
                sourceIds: ["turing-1950"],
              },
              {
                type: "callout",
                tone: "interpretation",
                text: "For many historians, this vision of a machine that manipulates symbols, not just numbers, is Lovelace's most original contribution, regardless of who was the first to program.",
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
                  "Note G (1843) is the first published program for a general-purpose machine, although it was never run.",
                  "Babbage had earlier written similar sequences of operations, but did not publish them.",
                  "How the credit should be divided between Lovelace and Babbage is still debated.",
                  "The idea that a machine can manipulate symbols, not just numbers, is perhaps her most lasting contribution.",
                  "“First programmer” is a defensible label with caveats, not a settled fact.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/ada-lovelace-primera-programadora",
);

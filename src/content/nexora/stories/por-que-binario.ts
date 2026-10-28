import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27). Claims checked against online sources; see
 * docs/editorial/2026-10-27-auditoria-pendientes.md.
 */
export default defineContent(
  storySchema,
  {
    id: "por-que-binario",
    category: "hardware",
    related: ["coma-flotante", "cuanto-pesa-un-mensaje", "primer-computador"],
    sources: [
      {
        id: "leibniz-1703",
        kind: "article",
        title: "Explication de l'Arithmétique Binaire",
        author: "Gottfried Wilhelm Leibniz",
        publisher: {
          es: "Histoire de l'Académie Royale des Sciences, année 1703, Mémoires, pp. 85–89 (París)",
          en: "Histoire de l'Académie Royale des Sciences, année 1703, Mémoires, pp. 85–89 (Paris)",
        },
        year: 1703,
        note: {
          es: "Volumen correspondiente a 1703, impreso en 1705.",
          en: "Volume for the year 1703, printed in 1705.",
        },
        editorialNote:
          "Verificado (2026-10-26 y 2026-10-27) con fuentes concordantes: historyofinformation.com, Bauman Rare Books (Mémoires, pp. 85–89) y una copia del texto con cabecera «Mémoires… 1703» (HAL ads-00104781). Volumen de 1703, impreso en 1705. Falta cotejarlo con un facsímil.",
      },
      {
        id: "boole-1854",
        kind: "book",
        title: "An Investigation of the Laws of Thought",
        author: "George Boole",
        publisher: {
          es: "Walton and Maberly (Londres) y Macmillan (Cambridge)",
          en: "Walton and Maberly (London) and Macmillan (Cambridge)",
        },
        year: 1854,
        url: "https://www.gutenberg.org/ebooks/15114",
        accessed: "2026-10-26",
      },
      {
        id: "shannon-1938",
        kind: "article",
        title: "A Symbolic Analysis of Relay and Switching Circuits",
        author: "Claude E. Shannon",
        publisher: {
          es: "Transactions of the American Institute of Electrical Engineers, vol. 57, n.º 12, pp. 713–723",
          en: "Transactions of the American Institute of Electrical Engineers, vol. 57, no. 12, pp. 713–723",
        },
        year: 1938,
        note: {
          es: "Publicación de la tesis de máster que Shannon presentó en el MIT en 1937.",
          en: "Published version of the master's thesis Shannon submitted at MIT in 1937.",
        },
      },
      {
        id: "shannon-1948",
        kind: "article",
        title: "A Mathematical Theory of Communication",
        author: "Claude E. Shannon",
        publisher: {
          es: "Bell System Technical Journal, vol. 27, pp. 379–423 y 623–656",
          en: "Bell System Technical Journal, vol. 27, pp. 379–423 and 623–656",
        },
        year: 1948,
        note: {
          es: "Sección 1: llama «bits» a los dígitos binarios, «una palabra sugerida por J. W. Tukey».",
          en: "Section 1: calls binary digits “bits”, “a word suggested by J. W. Tukey”.",
        },
      },
      {
        id: "stibitz-ieee",
        kind: "web",
        title: "George Robert Stibitz",
        publisher: "IEEE Computer Society, Computer Pioneers",
        url: "https://history.computer.org/pioneers/stibitz.html",
        accessed: "2026-10-26",
      },
      {
        id: "von-neumann-1945",
        kind: "archive",
        title: "First Draft of a Report on the EDVAC",
        author: "John von Neumann",
        publisher: "Moore School of Electrical Engineering, University of Pennsylvania",
        year: 1945,
        url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/vonNeumann-1945.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Apartado 5.2: el uso coherente del sistema binario simplifica la multiplicación y la división. El enlace lleva a una transcripción del texto.",
          en: "Section 5.2: consistent use of the binary system simplifies multiplication and division. The link leads to a transcription of the text.",
        },
        editorialNote:
          "Verificado (2026-10-27) en transcripciones del apartado 5.2 (MIT, Carleton). Las transcripciones tienen erratas de OCR; para citas literales, usar un escaneo del original.",
      },
      {
        id: "burks-goldstine-von-neumann-1946",
        kind: "archive",
        title: "Preliminary Discussion of the Logical Design of an Electronic Computing Instrument",
        author: "Arthur W. Burks, Herman H. Goldstine, John von Neumann",
        publisher: "Institute for Advanced Study",
        year: 1946,
        url: "https://people.csail.mit.edu/ledlie/resources/papers/1963/neuman63.html",
        accessed: "2026-10-26",
        note: {
          es: "Apartado 5.2, sobre la elección del sistema binario. El enlace lleva a una reedición del texto.",
          en: "Section 5.2, on the choice of the binary system. The link leads to a reprint of the text.",
        },
      },
      {
        id: "hayes-2001",
        kind: "article",
        title: "Third Base",
        author: "Brian Hayes",
        publisher: {
          es: "American Scientist, vol. 89, n.º 6, p. 490",
          en: "American Scientist, vol. 89, no. 6, p. 490",
        },
        year: 2001,
        url: "https://www.americanscientist.org/article/third-base",
        accessed: "2026-10-26",
      },
      {
        id: "ceruzzi-2003",
        kind: "book",
        title: {
          es: "A History of Modern Computing (2.ª ed.)",
          en: "A History of Modern Computing (2nd ed.)",
        },
        author: "Paul E. Ceruzzi",
        publisher: "MIT Press",
        year: 2003,
        editorialNote:
          "Sin páginas comprobadas. El dato (decimal biquinario, primeras entregas a finales de 1954) coincide en varias fuentes en línea consultadas el 2026-10-27 (Computer History Museum, Gunkies, Wikipedia). Anotar la página cuando se consulte el libro.",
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
        id: "haigh-priestley-rope-2016",
        kind: "book",
        title: "ENIAC in Action: Making and Remaking the Modern Computer",
        author: "Thomas Haigh, Mark Priestley, Crispin Rope",
        publisher: "MIT Press",
        year: 2016,
        editorialNote:
          "Sin páginas comprobadas. El dato (contadores de anillo de diez posiciones, uno por cifra decimal) coincide en varias fuentes en línea consultadas el 2026-10-27. Anotar la página cuando se consulte el libro.",
      },
      {
        id: "mlc-flash",
        kind: "web",
        title: "MLC",
        publisher: "Blocks & Files (glosario)",
        year: 2022,
        url: "https://blocksandfiles.com/2022/05/01/mlc/",
        accessed: "2026-10-27",
        note: {
          es: "MLC: 4 estados; TLC: 8; QLC: 16.",
          en: "MLC: 4 states; TLC: 8; QLC: 16.",
        },
        editorialNote:
          "Sustituye a Wikipedia (2026-10-27). Es prensa especializada, no un fabricante; no se encontró un glosario oficial de Micron, Kioxia o Samsung.",
      },
      {
        id: "synopsys-pam4",
        kind: "web",
        title: "The Transition from NRZ to PAM-4 Signaling for 400G Ethernet",
        author: "Rita Horner",
        publisher: "Synopsys",
        year: 2019,
        url: "https://www.synopsys.com/articles/pam4-400g-ethernet.html",
        accessed: "2026-10-26",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "por-que-binario",
        title: "¿Por qué los ordenadores usan binario?",
        subtitle: "Dos símbolos bastan para escribirlo todo, pero no fue la única opción.",
        description:
          "Contamos con diez cifras, pero los ordenadores usan solo dos. Qué es el binario, por qué se impuso y qué máquinas apostaron por el sistema decimal o el ternario.",
        editorialNote:
          "Publicada el 2026-10-27, tras verificar las afirmaciones con fuentes en línea. El «First Draft» se comprobó en una transcripción (apartado 5.2) y la fuente de la memoria flash ya no es Wikipedia. Pendiente con el libro en mano: cotejar Leibniz con un facsímil y anotar las páginas de Ceruzzi (IBM 650) y de Haigh et al. (ENIAC). Ver docs/editorial/2026-10-27-auditoria-pendientes.md.",
        chapters: [
          {
            id: "solo-dos-simbolos",
            kicker: "Introducción",
            title: "Solo dos símbolos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Todo lo que guarda un ordenador, desde este texto hasta una foto o una canción, está escrito con solo dos símbolos: 0 y 1. Las personas, en cambio, contamos con diez cifras.",
                  "¿Por qué las máquinas usan un sistema que a nosotros nos resulta tan incómodo? ¿Es una ley de la naturaleza o una decisión de ingeniería? ¿Y hubo quien eligió otro camino?",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "El binario no es la única forma posible de construir un ordenador. Veremos cómo funciona, qué ventajas prácticas lo hicieron dominante y qué máquinas apostaron por otras bases.",
              },
            ],
          },
          {
            id: "contar-con-dos",
            kicker: "Fundamentos",
            title: "Contar con dos cifras",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En el sistema decimal, el valor de cada cifra depende de su posición: en 345, el 3 vale 300 porque ocupa el lugar de las centenas. Cada posición vale diez veces más que la de su derecha.",
                  "El binario funciona igual, pero cada posición vale el doble que la anterior: 1, 2, 4, 8, 16… Cada una de esas cifras, que solo puede ser 0 o 1, se llama bit. Para saber qué número representa una fila de bits, basta con sumar el valor de las posiciones que están a 1.",
                ],
              },
              {
                type: "bits",
                intro:
                  "Pulsa cada bit para encenderlo o apagarlo y observa cómo cambia el número. Encima de cada bit se indica lo que vale su posición.",
                width: 8,
                initial: "00101010",
                presets: [
                  { label: "1", bits: "00000001" },
                  { label: "42", bits: "00101010" },
                  { label: "128", bits: "10000000" },
                  { label: "255", bits: "11111111" },
                  { label: "«A» en ASCII", bits: "01000001" },
                ],
              },
              {
                type: "list",
                items: [
                  "Cada bit que se añade duplica la cantidad de números que se pueden escribir: con 8 bits hay 256 combinaciones; con 16, 65 536.",
                  "Un grupo de 8 bits se llama byte, y es la unidad con la que hoy se mide casi toda la memoria.",
                  "Los bits no solo representan números. Con un código acordado, como ASCII, el número 65 (01000001) representa la letra «A».",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Gottfried Wilhelm Leibniz publicó en 1703 una explicación de la aritmética binaria, en la que mostraba cómo escribir cualquier número y hacer operaciones solo con 0 y 1.",
                sourceIds: ["leibniz-1703"],
              },
            ],
          },
          {
            id: "por-que-dos",
            kicker: "La razón",
            title: "¿Por qué dos y no diez?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Un circuito no guarda cifras: guarda estados físicos, como un voltaje, una corriente o una carga eléctrica. La pregunta, por tanto, es cuántos estados distintos conviene que reconozca cada componente.",
                ],
              },
              {
                type: "list",
                items: [
                  "Fiabilidad: distinguir entre «hay tensión» y «no hay tensión» es fácil aunque haya ruido eléctrico, cambios de temperatura o componentes imperfectos. Distinguir diez niveles exige mucha más precisión, y un pequeño error cambia una cifra por otra.",
                  "Componentes: relés, válvulas de vacío y transistores funcionan bien como interruptores, con dos posiciones: abierto o cerrado.",
                  "Lógica: el álgebra que George Boole describió en 1854 opera con dos valores, verdadero y falso, y se corresponde directamente con circuitos de interruptores.",
                  "Aritmética: la tabla de sumar binaria tiene solo cuatro casos (0 + 0, 0 + 1, 1 + 0 y 1 + 1 = 10), frente a los cien de la decimal. Los circuitos que la implementan son mucho más sencillos.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "De la lógica a los circuitos",
                text: "En su tesis de máster de 1937, publicada en 1938, Claude Shannon mostró que los circuitos de relés se podían describir y simplificar con el álgebra de Boole. Ese trabajo unió la lógica matemática y el diseño de circuitos.",
                sourceIds: ["shannon-1938", "boole-1854"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "¿Es el binario la base más eficiente?",
                text: "Si se mide el coste de una base como el número de estados por cifra multiplicado por las cifras necesarias, la base óptima en teoría es el número e (≈ 2,718), y la base entera más cercana es 3, no 2. Pero ese modelo ignora lo que más pesa en la práctica: lo fácil que es fabricar componentes fiables de dos estados.",
                sourceIds: ["hayes-2001"],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "De la filosofía al circuito",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "leibniz",
                    date: "1703",
                    title: "Leibniz publica la aritmética binaria",
                    text: "Describe cómo escribir números y operar con ellos usando solo 0 y 1. Para él era, sobre todo, una curiosidad matemática y filosófica.",
                    sourceIds: ["leibniz-1703"],
                  },
                  {
                    id: "boole",
                    date: "1854",
                    title: "George Boole formaliza la lógica",
                    text: "En «The Laws of Thought» trata los razonamientos como operaciones algebraicas sobre dos valores.",
                    sourceIds: ["boole-1854"],
                  },
                  {
                    id: "shannon-stibitz",
                    date: "1937–1938",
                    title: "Shannon y Stibitz: lógica con relés",
                    text: "Shannon demuestra que el álgebra de Boole describe los circuitos de interruptores. En noviembre de 1937, George Stibitz, investigador de los Bell Labs, monta en casa un sumador binario de una cifra con relés desechados del laboratorio. Lo llamará «Model K», por la mesa de la cocina (kitchen) en la que lo construyó.",
                    sourceIds: ["shannon-1938", "stibitz-ieee"],
                  },
                  {
                    id: "z3",
                    date: "1941",
                    title: "Z3 — Konrad Zuse, Berlín",
                    text: "Calcula en binario, con números en coma flotante, usando relés.",
                    sourceIds: ["rojas-1997"],
                  },
                  {
                    id: "eniac",
                    date: "1945–1946",
                    title: "ENIAC, una máquina decimal",
                    text: "El primer gran computador electrónico estadounidense calcula en decimal: cada cifra se guarda en un contador de anillo de diez posiciones.",
                    sourceIds: ["haigh-priestley-rope-2016", "ceruzzi-2003"],
                  },
                  {
                    id: "edvac",
                    date: "1945–1946",
                    title: "Von Neumann defiende el binario",
                    text: "El «First Draft» sobre el EDVAC (1945) establece que los números se representen en binario, y el informe del Institute for Advanced Study (1946) lo justifica: la aritmética binaria es más sencilla y rápida, y encaja con componentes de dos estados. Muchos diseños posteriores siguieron esa recomendación.",
                    sourceIds: ["von-neumann-1945", "burks-goldstine-von-neumann-1946"],
                  },
                  {
                    id: "bit",
                    date: "1948",
                    title: "Nace la palabra «bit»",
                    text: "Shannon usa «bit» (de «binary digit») en su teoría matemática de la comunicación, y atribuye el término a John W. Tukey.",
                    sourceIds: ["shannon-1948"],
                  },
                  {
                    id: "setun",
                    date: "1958",
                    title: "Setun, un computador ternario",
                    text: "En la Universidad Estatal de Moscú, el equipo de Nikolái Brusentsov construye un computador que usa tres estados en lugar de dos. Se fabricaron unas 50 unidades entre 1958 y 1965.",
                    sourceIds: ["hayes-2001"],
                  },
                ],
              },
            ],
          },
          {
            id: "otras-bases",
            kicker: "Debate",
            title: "No todos eligieron el binario",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Durante los primeros años, el binario no era una elección obvia. Muchas máquinas trabajaban en decimal porque sus usuarios, sobre todo bancos, empresas y oficinas de estadística, manejaban cantidades decimales, y convertirlas una y otra vez tenía un coste.",
                  "IBM, por ejemplo, vendió durante años máquinas que representaban internamente las cifras decimales, como el IBM 650, de 1954. Y el Setun soviético demostró que un computador ternario era viable.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "¿Fue inevitable?",
                text: "En teoría, la base 3 es la más económica, y el Setun demostró que un computador ternario funcionaba, aunque no aprovechó esa ventaja: guardaba cada cifra ternaria en dos núcleos magnéticos, que podrían haber guardado dos bits. Para Brian Hayes, el binario ganó por razones prácticas: dispositivos de dos estados sencillos y fiables, y una industria que invirtió tanto en ellos que ninguna ventaja teórica compensaba el cambio.",
                sourceIds: ["hayes-2001"],
              },
            ],
          },
          {
            id: "binario-por-fuera",
            kicker: "Matiz",
            title: "Binario por fuera, analógico por dentro",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "El 0 y el 1 son una abstracción. Dentro de un chip, los voltajes varían de forma continua; lo que hace el circuito es fijar umbrales: por debajo de cierto voltaje se interpreta un 0 y por encima, un 1. El margen entre ambos absorbe el ruido.",
                  "Y cuando la densidad importa más que la sencillez, los ingenieros vuelven a usar más de dos niveles. Lo que sigue siendo binario es la forma en que el resto del sistema ve esos datos.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Muchas memorias flash actuales guardan varios bits por celda distinguiendo 4, 8 o 16 niveles de carga (las llamadas MLC, TLC y QLC), y algunos enlaces de datos de alta velocidad, como los de Ethernet a 400 Gb/s, transmiten cuatro niveles por símbolo (PAM4).",
                sourceIds: ["mlc-flash", "synopsys-pam4"],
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
                  "En binario, cada posición vale el doble que la anterior, y con n bits se pueden escribir 2ⁿ números distintos.",
                  "El binario se impuso por razones prácticas: dos estados son fáciles de distinguir con fiabilidad, encajan con los interruptores y con la lógica de Boole, y simplifican la aritmética.",
                  "No fue la única opción: hubo máquinas decimales, como el ENIAC o el IBM 650, y ternarias, como el Setun.",
                  "El 0 y el 1 son una abstracción sobre señales físicas continuas, y algunas tecnologías actuales usan más de dos niveles por dentro.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "why-binary",
        title: "Why do computers use binary?",
        subtitle: "Two symbols are enough to write everything, but it was not the only option.",
        description:
          "We count with ten digits, but computers use only two. What binary is, why it won out and which machines bet on decimal or ternary instead.",
        editorialNote:
          "Published on 2026-10-27, after checking the claims against online sources. Same pending book checks as the Spanish version.",
        chapters: [
          {
            id: "only-two-symbols",
            kicker: "Introduction",
            title: "Only two symbols",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Everything a computer stores, from this text to a photo or a song, is written with just two symbols: 0 and 1. People, on the other hand, count with ten digits.",
                  "Why do machines use a system that we find so awkward? Is it a law of nature or an engineering decision? And did anyone choose a different path?",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story works",
                text: "Binary is not the only possible way to build a computer. We will see how it works, which practical advantages made it dominant and which machines bet on other bases.",
              },
            ],
          },
          {
            id: "counting-with-two",
            kicker: "Fundamentals",
            title: "Counting with two digits",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In the decimal system, the value of each digit depends on its position: in 345, the 3 is worth 300 because it sits in the hundreds place. Each position is worth ten times the one to its right.",
                  "Binary works the same way, but each position is worth twice the previous one: 1, 2, 4, 8, 16… Each of those digits, which can only be 0 or 1, is called a bit. To find the number a row of bits represents, just add up the values of the positions set to 1.",
                ],
              },
              {
                type: "bits",
                intro:
                  "Press each bit to switch it on or off and watch the number change. The value of each position is shown above its bit.",
                width: 8,
                initial: "00101010",
                presets: [
                  { label: "1", bits: "00000001" },
                  { label: "42", bits: "00101010" },
                  { label: "128", bits: "10000000" },
                  { label: "255", bits: "11111111" },
                  { label: "“A” in ASCII", bits: "01000001" },
                ],
              },
              {
                type: "list",
                items: [
                  "Each extra bit doubles how many numbers can be written: 8 bits give 256 combinations; 16 give 65,536.",
                  "A group of 8 bits is called a byte, the unit in which almost all memory is measured today.",
                  "Bits do not only represent numbers. With an agreed code such as ASCII, the number 65 (01000001) stands for the letter “A”.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "In 1703, Gottfried Wilhelm Leibniz published an explanation of binary arithmetic, showing how to write any number and carry out operations using only 0 and 1.",
                sourceIds: ["leibniz-1703"],
              },
            ],
          },
          {
            id: "why-two",
            kicker: "The reason",
            title: "Why two and not ten?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "A circuit does not store digits: it stores physical states, such as a voltage, a current or an electric charge. So the question is how many different states each component should recognise.",
                ],
              },
              {
                type: "list",
                items: [
                  "Reliability: telling “voltage” from “no voltage” is easy even with electrical noise, temperature changes or imperfect components. Telling ten levels apart demands far more precision, and a small error turns one digit into another.",
                  "Components: relays, vacuum tubes and transistors work well as switches, with two positions: open or closed.",
                  "Logic: the algebra George Boole described in 1854 works with two values, true and false, and maps directly onto circuits of switches.",
                  "Arithmetic: the binary addition table has only four cases (0 + 0, 0 + 1, 1 + 0 and 1 + 1 = 10), against a hundred in decimal. The circuits that implement it are much simpler.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "From logic to circuits",
                text: "In his 1937 master's thesis, published in 1938, Claude Shannon showed that relay circuits could be described and simplified with Boolean algebra. That work joined mathematical logic and circuit design.",
                sourceIds: ["shannon-1938", "boole-1854"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Is binary the most efficient base?",
                text: "If the cost of a base is measured as the number of states per digit multiplied by the digits needed, the theoretical optimum is the number e (≈ 2.718), and the nearest whole-number base is 3, not 2. But that model ignores what matters most in practice: how easy it is to make reliable two-state components.",
                sourceIds: ["hayes-2001"],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From philosophy to circuits",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "leibniz",
                    date: "1703",
                    title: "Leibniz publishes binary arithmetic",
                    text: "He describes how to write numbers and operate on them using only 0 and 1. For him it was, above all, a mathematical and philosophical curiosity.",
                    sourceIds: ["leibniz-1703"],
                  },
                  {
                    id: "boole",
                    date: "1854",
                    title: "George Boole formalises logic",
                    text: "In “The Laws of Thought” he treats reasoning as algebraic operations on two values.",
                    sourceIds: ["boole-1854"],
                  },
                  {
                    id: "shannon-stibitz",
                    date: "1937–1938",
                    title: "Shannon and Stibitz: logic with relays",
                    text: "Shannon shows that Boolean algebra describes switching circuits. In November 1937, George Stibitz, a Bell Labs researcher, assembles at home a one-digit binary adder from relays the lab had thrown away. He will call it the “Model K”, after the kitchen table he built it on.",
                    sourceIds: ["shannon-1938", "stibitz-ieee"],
                  },
                  {
                    id: "z3",
                    date: "1941",
                    title: "Z3 — Konrad Zuse, Berlin",
                    text: "It calculates in binary, with floating-point numbers, using relays.",
                    sourceIds: ["rojas-1997"],
                  },
                  {
                    id: "eniac",
                    date: "1945–1946",
                    title: "ENIAC, a decimal machine",
                    text: "The first large American electronic computer calculates in decimal: each digit is held in a ten-position ring counter.",
                    sourceIds: ["haigh-priestley-rope-2016", "ceruzzi-2003"],
                  },
                  {
                    id: "edvac",
                    date: "1945–1946",
                    title: "Von Neumann argues for binary",
                    text: "The “First Draft” on the EDVAC (1945) specifies that numbers be represented in binary, and the Institute for Advanced Study report (1946) makes the case: binary arithmetic is simpler and faster, and fits two-state components. Many later designs followed that recommendation.",
                    sourceIds: ["von-neumann-1945", "burks-goldstine-von-neumann-1946"],
                  },
                  {
                    id: "bit",
                    date: "1948",
                    title: "The word “bit” is born",
                    text: "Shannon uses “bit” (from “binary digit”) in his mathematical theory of communication, and credits the term to John W. Tukey.",
                    sourceIds: ["shannon-1948"],
                  },
                  {
                    id: "setun",
                    date: "1958",
                    title: "Setun, a ternary computer",
                    text: "At Moscow State University, Nikolay Brusentsov's team builds a computer that uses three states instead of two. Some 50 were built between 1958 and 1965.",
                    sourceIds: ["hayes-2001"],
                  },
                ],
              },
            ],
          },
          {
            id: "other-bases",
            kicker: "Debate",
            title: "Not everyone chose binary",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In the early years, binary was not an obvious choice. Many machines worked in decimal because their users, above all banks, businesses and statistical offices, dealt in decimal quantities, and converting them back and forth had a cost.",
                  "IBM, for example, sold machines for years that represented decimal digits internally, such as the IBM 650 of 1954. And the Soviet Setun showed that a ternary computer was workable.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Was it inevitable?",
                text: "In theory, base 3 is the most economical, and Setun showed that a ternary computer worked, although it did not exploit that advantage: it stored each ternary digit in two magnetic cores, which could have held two bits. For Brian Hayes, binary won for practical reasons: simple, reliable two-state devices, and an industry that invested so much in them that no theoretical advantage made switching worthwhile.",
                sourceIds: ["hayes-2001"],
              },
            ],
          },
          {
            id: "binary-outside",
            kicker: "Nuance",
            title: "Binary on the outside, analogue on the inside",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "0 and 1 are an abstraction. Inside a chip, voltages vary continuously; what the circuit does is set thresholds: below a certain voltage it reads a 0 and above it, a 1. The margin between the two absorbs the noise.",
                  "And when density matters more than simplicity, engineers go back to using more than two levels. What stays binary is the way the rest of the system sees that data.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Many current flash memories store several bits per cell by telling apart 4, 8 or 16 charge levels (so-called MLC, TLC and QLC), and some high-speed data links, such as 400 Gb/s Ethernet, send four levels per symbol (PAM4).",
                sourceIds: ["mlc-flash", "synopsys-pam4"],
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
                  "In binary, each position is worth twice the previous one, and n bits can write 2ⁿ different numbers.",
                  "Binary won out for practical reasons: two states are easy to tell apart reliably, fit switches and Boolean logic, and simplify arithmetic.",
                  "It was not the only option: there were decimal machines, such as ENIAC and the IBM 650, and ternary ones, such as Setun.",
                  "0 and 1 are an abstraction over continuous physical signals, and some current technologies use more than two levels inside.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/por-que-binario",
);

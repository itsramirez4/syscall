import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27). Claims checked against online sources; see
 * docs/editorial/2026-10-27-auditoria-problemas-indecidibles.md.
 */
export default defineContent(
  storySchema,
  {
    id: "problemas-indecidibles",
    category: "ciencia",
    related: ["puede-pensar-una-maquina", "ada-lovelace-primera-programadora", "primer-computador"],
    sources: [
      {
        id: "hilbert-ackermann-1928",
        kind: "book",
        title: "Grundzüge der theoretischen Logik",
        author: "David Hilbert, Wilhelm Ackermann",
        publisher: {
          es: "Springer (Berlín)",
          en: "Springer (Berlin)",
        },
        year: 1928,
        note: {
          es: "P. 73: el problema de la decisión, planteado como la búsqueda de un procedimiento que decida en un número finito de operaciones si una expresión lógica es universalmente válida.",
          en: "P. 73: the decision problem, posed as the search for a procedure that decides in finitely many operations whether a logical expression is universally valid.",
        },
        editorialNote:
          "Verificado (2026-10-27) de segunda mano: la página 73 y el contenido del pasaje proceden del suplemento «The Decision Problem» de la entrada de Copeland en la SEP. Falta cotejarlo con un facsímil de la edición de 1928.",
      },
      {
        id: "godel-1931",
        kind: "article",
        title: "Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I",
        author: "Kurt Gödel",
        publisher: {
          es: "Monatshefte für Mathematik und Physik, vol. 38, pp. 173–198",
          en: "Monatshefte für Mathematik und Physik, vol. 38, pp. 173–198",
        },
        year: 1931,
        editorialNote: "Verificado (2026-10-27): volumen y páginas coinciden en varios catálogos. Recibido el 17 de noviembre de 1930.",
      },
      {
        id: "church-1936",
        kind: "article",
        title: "An Unsolvable Problem of Elementary Number Theory",
        author: "Alonzo Church",
        publisher: {
          es: "American Journal of Mathematics, vol. 58, n.º 2, pp. 345–363",
          en: "American Journal of Mathematics, vol. 58, no. 2, pp. 345–363",
        },
        year: 1936,
        url: "https://doi.org/10.2307/2371045",
        accessed: "2026-10-27",
        editorialNote: "Verificado (2026-10-27): número de abril de 1936; DOI y páginas según JSTOR y HAL.",
      },
      {
        id: "church-1936-note",
        kind: "article",
        title: "A Note on the Entscheidungsproblem",
        author: "Alonzo Church",
        publisher: {
          es: "Journal of Symbolic Logic, vol. 1, n.º 1, pp. 40–41",
          en: "Journal of Symbolic Logic, vol. 1, no. 1, pp. 40–41",
        },
        year: 1936,
        url: "https://doi.org/10.2307/2269326",
        accessed: "2026-10-27",
        note: {
          es: "Número de junio de 1936. Church publicó una corrección en las pp. 101–102 del mismo volumen.",
          en: "June 1936 issue. Church published a correction on pp. 101–102 of the same volume.",
        },
        editorialNote:
          "Verificado (2026-10-27) en Cambridge Core: vol. 1, n.º 1, pp. 40–41, DOI 10.2307/2269326. Las páginas de la corrección proceden de descripciones de libreros.",
      },
      {
        id: "turing-1936",
        kind: "article",
        title: "On Computable Numbers, with an Application to the Entscheidungsproblem",
        author: "Alan M. Turing",
        publisher: {
          es: "Proceedings of the London Mathematical Society, serie 2, vol. 42, pp. 230–265",
          en: "Proceedings of the London Mathematical Society, series 2, vol. 42, pp. 230–265",
        },
        year: 1936,
        url: "https://doi.org/10.1112/plms/s2-42.1.230",
        accessed: "2026-10-27",
        note: {
          es: "Recibido el 28 de mayo de 1936 y leído el 12 de noviembre de 1936; el volumen se fecha en 1936–1937. Incluye un apéndice sobre la equivalencia con la λ-definibilidad de Church. Turing publicó una corrección en 1937 (serie 2, vol. 43, pp. 544–546).",
          en: "Received 28 May 1936 and read 12 November 1936; the volume is dated 1936–1937. It includes an appendix on the equivalence with Church's λ-definability. Turing published a correction in 1937 (series 2, vol. 43, pp. 544–546).",
        },
        editorialNote:
          "Verificado (2026-10-27): fechas según la cabecera impresa del artículo; DOI y páginas según varios registros; el apéndice se añadió el 28 de agosto de 1936. Las fechas de publicación de las dos entregas (30 de noviembre y 23 de diciembre de 1936) solo aparecen en una fuente y no se usan.",
      },
      {
        id: "church-1937",
        kind: "article",
        title: {
          es: "Reseña de A. M. Turing, «On Computable Numbers…»",
          en: "Review of A. M. Turing, “On Computable Numbers…”",
        },
        author: "Alonzo Church",
        publisher: {
          es: "Journal of Symbolic Logic, vol. 2, n.º 1, pp. 42–43",
          en: "Journal of Symbolic Logic, vol. 2, no. 1, pp. 42–43",
        },
        year: 1937,
        editorialNote:
          "Verificado (2026-10-27) de segunda mano: la entrada de Copeland en la SEP cita la reseña en estas páginas y dice que Church acuñó en ella la expresión «Turing machine». No se ha leído la reseña.",
      },
      {
        id: "kleene-1952",
        kind: "book",
        title: "Introduction to Metamathematics",
        author: "Stephen C. Kleene",
        publisher: {
          es: "Van Nostrand (Nueva York) y North-Holland (Ámsterdam)",
          en: "Van Nostrand (New York) and North-Holland (Amsterdam)",
        },
        year: 1952,
        note: {
          es: "P. 382: versión informal del argumento autorreferente.",
          en: "P. 382: informal version of the self-referential argument.",
        },
        editorialNote:
          "Verificado (2026-10-27) de segunda mano: la página 382 la indica el propio Davis, citado en Hamkins y Nenu (2024). No se ha consultado el libro.",
      },
      {
        id: "davis-1958",
        kind: "book",
        title: "Computability and Unsolvability",
        author: "Martin Davis",
        publisher: "McGraw-Hill",
        year: 1958,
        note: {
          es: "P. 70, teorema 2.2: la primera aparición impresa conocida de la expresión «halting problem».",
          en: "P. 70, Theorem 2.2: the earliest known appearance of the phrase “halting problem” in print.",
        },
        editorialNote:
          "Verificado (2026-10-27) de segunda mano: página y teorema según Petzold (2007); «primera aparición impresa» según Hamkins y Nenu (2024) y Copeland.",
      },
      {
        id: "petzold-2007",
        kind: "web",
        title: "Turing and the Halting Problem",
        author: "Charles Petzold",
        publisher: "charlespetzold.com",
        year: 2007,
        url: "https://charlespetzold.com/blog/2007/11/Turing-Halting-Problem.html",
        accessed: "2026-10-27",
        note: {
          es: "Recoge que Davis creía haber empezado a usar el término en sus clases de la Universidad de Illinois a partir de 1952.",
          en: "Reports that Davis believed he started using the term in his lectures at the University of Illinois from 1952.",
        },
      },
      {
        id: "hamkins-nenu-2024",
        kind: "article",
        title: "Did Turing prove the undecidability of the halting problem?",
        author: "Joel David Hamkins, Theodor Nenu",
        publisher: "arXiv:2407.00680",
        year: 2024,
        url: "https://arxiv.org/abs/2407.00680",
        accessed: "2026-10-27",
        note: {
          es: "Concluye que Turing no enunció el problema de la parada, pero demostró la indecidibilidad del problema de la impresión, que es esencialmente equivalente.",
          en: "Concludes that Turing did not state the halting problem, but proved the undecidability of the printing problem, which is essentially equivalent.",
        },
      },
      {
        id: "copeland-sep",
        kind: "web",
        title: "The Church-Turing Thesis",
        author: "B. Jack Copeland",
        publisher: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/church-turing/",
        accessed: "2026-10-27",
        note: {
          es: "Publicada en 1997; última revisión sustancial, 18 de diciembre de 2023.",
          en: "First published in 1997; last substantive revision 18 December 2023.",
        },
      },
      {
        id: "rice-1953",
        kind: "article",
        title: "Classes of Recursively Enumerable Sets and Their Decision Problems",
        author: "H. Gordon Rice",
        publisher: {
          es: "Transactions of the American Mathematical Society, vol. 74, n.º 2, pp. 358–366",
          en: "Transactions of the American Mathematical Society, vol. 74, no. 2, pp. 358–366",
        },
        year: 1953,
        url: "https://doi.org/10.1090/S0002-9947-1953-0053041-6",
        accessed: "2026-10-27",
        editorialNote: "Verificado (2026-10-27): volumen, páginas y DOI según la AMS.",
      },
      {
        id: "rado-1962",
        kind: "article",
        title: "On Non-Computable Functions",
        author: "Tibor Radó",
        publisher: {
          es: "Bell System Technical Journal, vol. 41, n.º 3, pp. 877–884",
          en: "Bell System Technical Journal, vol. 41, no. 3, pp. 877–884",
        },
        year: 1962,
        url: "https://doi.org/10.1002/j.1538-7305.1962.tb00480.x",
        accessed: "2026-10-27",
        editorialNote: "Verificado (2026-10-27): número de mayo de 1962; volumen, páginas y DOI según IEEE Xplore y Mathematical Reviews.",
      },
      {
        id: "matiyasevich-1970",
        kind: "article",
        title: {
          es: "La diofanticidad de los conjuntos enumerables (en ruso)",
          en: "The Diophantineness of enumerable sets (in Russian)",
        },
        author: "Yuri Matiyasevich",
        publisher: {
          es: "Doklady Akademii Nauk SSSR, vol. 191, n.º 2, pp. 279–282",
          en: "Doklady Akademii Nauk SSSR, vol. 191, no. 2, pp. 279–282",
        },
        year: 1970,
        note: {
          es: "Traducción inglesa: «Enumerable sets are Diophantine», Soviet Mathematics, vol. 11, n.º 2 (1970).",
          en: "English translation: “Enumerable sets are Diophantine”, Soviet Mathematics, vol. 11, no. 2 (1970).",
        },
        editorialNote:
          "Verificado (2026-10-27): referencia según Math-Net.ru (recibido el 5 de febrero de 1970). El paso previo de Davis, Putnam y Robinson (1961) se confirma en el artículo del propio Matiyasevich «In Memory of Martin Davis» (arXiv:2401.10154).",
      },
      {
        id: "lagarias-1985",
        kind: "article",
        title: "The 3x + 1 Problem and Its Generalizations",
        author: "Jeffrey C. Lagarias",
        publisher: {
          es: "The American Mathematical Monthly, vol. 92, n.º 1, pp. 3–23",
          en: "The American Mathematical Monthly, vol. 92, no. 1, pp. 3–23",
        },
        year: 1985,
        editorialNote: "Verificado (2026-10-27): referencia según la MAA.",
      },
      {
        id: "tao-2022",
        kind: "article",
        title: "Almost all orbits of the Collatz map attain almost bounded values",
        author: "Terence Tao",
        publisher: {
          es: "Forum of Mathematics, Pi, vol. 10, e12",
          en: "Forum of Mathematics, Pi, vol. 10, e12",
        },
        year: 2022,
        url: "https://doi.org/10.1017/fmp.2022.8",
        accessed: "2026-10-27",
        note: {
          es: "Publicado como preprint en 2019 (arXiv:1909.03562).",
          en: "First posted as a preprint in 2019 (arXiv:1909.03562).",
        },
      },
      {
        id: "cohen-1987",
        kind: "article",
        title: "Computer Viruses: Theory and Experiments",
        author: "Fred Cohen",
        publisher: {
          es: "Computers & Security, vol. 6, n.º 1, pp. 22–35",
          en: "Computers & Security, vol. 6, no. 1, pp. 22–35",
        },
        year: 1987,
        note: {
          es: "El resumen afirma que la detección de un virus es indecidible, tanto por análisis previo como durante la ejecución.",
          en: "The abstract states that detecting a virus is undecidable, both by a-priori and by runtime analysis.",
        },
        editorialNote:
          "Verificado (2026-10-27) con el resumen y fuentes secundarias; la copia en PDF consultada es un escaneo sin texto. Cohen presentó estos resultados antes (1984). Matiz: Chess y White (2000) señalan que el resultado no implica que existan virus que ningún algoritmo pueda detectar.",
      },
      {
        id: "bbchallenge-2025",
        kind: "article",
        title: "Determination of the fifth Busy Beaver value",
        author: "The bbchallenge Collaboration",
        publisher: "arXiv:2509.12337",
        year: 2025,
        url: "https://arxiv.org/abs/2509.12337",
        accessed: "2026-10-27",
        note: {
          es: "El resultado, BB(5) = 47 176 870, se anunció el 2 de julio de 2024; la prueba está verificada con el asistente de demostraciones Coq.",
          en: "The result, BB(5) = 47,176,870, was announced on 2 July 2024; the proof is checked with the Coq proof assistant.",
        },
      },
      {
        id: "bbchallenge-bb6",
        kind: "web",
        title: "BB(6)",
        publisher: "bbchallenge wiki",
        url: "https://wiki.bbchallenge.org/wiki/BB(6)",
        accessed: "2026-10-27",
        editorialNote:
          "Wiki colaborativa del proyecto: el estado de BB(6) cambia con frecuencia. Revisar antes de cada actualización de la historia.",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "problemas-imposibles",
        title: "¿Hay problemas que ningún ordenador puede resolver?",
        subtitle: "No por falta de potencia ni de tiempo: hay preguntas que ningún programa puede contestar siempre.",
        description:
          "En 1936, Alan Turing y Alonzo Church demostraron que hay problemas que ninguna máquina puede resolver. Qué preguntaba Hilbert, qué es una máquina de Turing y por qué no se puede saber si un programa terminará.",
        editorialNote:
          "Publicada el 2026-10-27, tras verificar las afirmaciones con fuentes en línea (ver docs/editorial). BB(6) seguía sin resolver al publicar (wiki de bbchallenge, consultada el 2026-10-27). Pendiente con el libro en mano: la p. 73 de Hilbert y Ackermann, la reseña de Church de 1937, la p. 382 de Kleene y la p. 70 de Davis. Dos pasajes son interpretación sin fuente secundaria y están marcados como tales: la máquina universal como idea del ordenador con programas en memoria y el aviso sobre ordenadores con memoria finita. Revisar BB(6) en cada actualización.",
        chapters: [
          {
            id: "mas-alla-de-la-potencia",
            kicker: "Introducción",
            title: "Más allá de la potencia",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Los ordenadores son cada vez más rápidos. Lo que hace unas décadas exigía semanas de cálculo hoy tarda segundos. Es tentador pensar que, con el tiempo y la máquina suficientes, cualquier problema bien planteado acabará teniendo solución.",
                  "No es así. Hay preguntas perfectamente precisas que ningún programa puede responder correctamente en todos los casos. No es un problema de velocidad ni de memoria: está demostrado que ese programa no puede existir.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "Veremos de dónde salió la pregunta, cómo se definió por primera vez qué es «calcular» y por qué una de esas preguntas imposibles, saber si un programa terminará, sigue condicionando hoy el trabajo de quien programa.",
              },
            ],
          },
          {
            id: "la-pregunta-de-hilbert",
            kicker: "Contexto",
            title: "La pregunta de Hilbert",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "A principios del siglo XX, el matemático alemán David Hilbert defendía que las matemáticas podían asentarse sobre una base completamente segura: un sistema de reglas formales en el que toda afirmación verdadera pudiera demostrarse.",
                  "Una de sus preguntas tenía un nombre largo, Entscheidungsproblem, «problema de la decisión»: ¿existe un procedimiento mecánico que, dada cualquier afirmación de la lógica, decida en un número finito de pasos si es válida o no?",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Hilbert y Wilhelm Ackermann plantearon el problema de la decisión en su manual de lógica de 1928: encontrar un procedimiento que, en un número finito de operaciones, decida si una expresión lógica es universalmente válida.",
                sourceIds: ["hilbert-ackermann-1928"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "El primer golpe a ese programa llegó en 1931, cuando Kurt Gödel demostró que cualquier sistema formal coherente capaz de expresar la aritmética contiene afirmaciones verdaderas que no puede demostrar.",
                  "Pero el Entscheidungsproblem seguía abierto, y tenía una dificultad previa: para demostrar que un procedimiento mecánico no existe, primero hay que definir con precisión qué es un procedimiento mecánico. Nadie lo había hecho.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Los teoremas de incompletitud",
                text: "Gödel publicó en 1931 que en todo sistema formal coherente que incluya la aritmética hay afirmaciones que no se pueden ni demostrar ni refutar dentro del propio sistema.",
                sourceIds: ["godel-1931"],
              },
            ],
          },
          {
            id: "una-maquina-de-papel",
            kicker: "Fundamentos",
            title: "Una máquina hecha de papel",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1936, Alan Turing, un joven matemático de Cambridge, abordó el problema de otra manera. En lugar de buscar una definición abstracta, se preguntó qué hace una persona cuando calcula con lápiz y papel: mira unos pocos símbolos, recuerda en qué punto del cálculo está, escribe algo y pasa a otra parte de la hoja.",
                  "De ahí sacó una máquina imaginaria muy simple. Tiene una cinta dividida en casillas, un cabezal que lee y escribe un símbolo cada vez y una tabla de reglas. Cada regla dice: «si estás en tal estado y lees tal símbolo, escribe este otro, muévete a un lado y pasa a tal estado». Cuando no hay ninguna regla aplicable, la máquina se detiene.",
                ],
              },
              {
                type: "turingMachine",
                intro:
                  "Esta máquina suma 1 a un número binario. Primero recorre la cinta hacia la derecha hasta pasar el último dígito; después vuelve hacia la izquierda cambiando los 1 por 0 hasta encontrar un 0 (o una casilla vacía), que convierte en 1. El símbolo «_» es una casilla vacía.",
                start: "derecha",
                maxSteps: 100,
                rules: [
                  { state: "derecha", read: "0", write: "0", move: "R", next: "derecha" },
                  { state: "derecha", read: "1", write: "1", move: "R", next: "derecha" },
                  { state: "derecha", read: "_", write: "_", move: "L", next: "suma" },
                  { state: "suma", read: "1", write: "0", move: "L", next: "suma" },
                  { state: "suma", read: "0", write: "1", move: "N", next: "fin" },
                  { state: "suma", read: "_", write: "1", move: "N", next: "fin" },
                ],
                inputs: [{ tape: "1011" }, { tape: "111" }, { tape: "0" }],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Parece demasiado pobre para hacer nada interesante, pero Turing defendió que cualquier cálculo que una persona pueda realizar siguiendo instrucciones precisas puede hacerlo una de estas máquinas. Y describió una máquina universal: una sola máquina capaz de imitar a cualquier otra si se le escribe en la cinta la tabla de reglas de esa otra. Es, en esencia, la idea de un ordenador que ejecuta programas guardados en memoria.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Dos respuestas casi a la vez",
                text: "Unos meses antes, en Princeton, Alonzo Church había llegado a la misma conclusión por otro camino, el cálculo lambda. En un apéndice añadido en agosto de 1936, Turing esbozó la prueba de que ambas definiciones de «calculable» son equivalentes. Y fue Church quien, en una reseña de 1937, llamó «máquinas de Turing» a las de su colega.",
                sourceIds: ["church-1936", "church-1936-note", "turing-1936", "church-1937", "copeland-sep"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Una tesis, no un teorema",
                text: "La idea de que las máquinas de Turing capturan todo lo que se puede calcular mecánicamente se conoce como tesis de Church-Turing. Según la opinión más extendida, no se puede demostrar, porque «procedimiento mecánico» es una noción intuitiva, pero ninguna definición propuesta desde entonces ha permitido calcular más.",
                sourceIds: ["copeland-sep"],
              },
            ],
          },
          {
            id: "el-problema-de-la-parada",
            kicker: "La demostración",
            title: "¿Terminará este programa?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Con una definición precisa de «calcular», ya se podía demostrar que algo no se puede calcular. El ejemplo más conocido es el problema de la parada: dado un programa y unos datos de entrada, ¿terminará algún día o se quedará funcionando para siempre?",
                  "Mirar cómo se ejecuta no basta. Si un programa lleva un millón de pasos sin detenerse, puede que se pare en el siguiente o que no se pare nunca.",
                ],
              },
              {
                type: "turingMachine",
                intro:
                  "Esta máquina avanza hacia la derecha buscando un 1. Si lo encuentra, se detiene. Pruébala con distintas entradas: con algunas se para enseguida y con otras sigue indefinidamente sobre casillas vacías. Aquí, leyendo la tabla, es fácil saber qué pasará. Con máquinas más complejas, no.",
                start: "busca",
                maxSteps: 40,
                rules: [
                  { state: "busca", read: "0", write: "0", move: "R", next: "busca" },
                  { state: "busca", read: "_", write: "_", move: "R", next: "busca" },
                  { state: "busca", read: "1", write: "1", move: "N", next: "fin" },
                ],
                inputs: [{ tape: "0001" }, { tape: "000" }, { tape: "1" }],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Supongamos que alguien asegura haber escrito una función, «para», que responde siempre, y siempre bien, a esa pregunta. Con ella podríamos escribir este otro programa, que hace justo lo contrario de lo que «para» predice:",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "Un programa que lleva la contraria. «para» es la función que suponemos que existe.",
                code: "def contrario(programa):\n    if para(programa, programa):\n        while True:   # si «para» dice que terminará,\n            pass      # nos quedamos en un bucle infinito\n    else:\n        return        # si dice que no terminará, terminamos\n\ncontrario(contrario)  # ¿termina o no?",
              },
              {
                type: "list",
                items: [
                  "Si «para» dice que contrario(contrario) termina, contrario entra en el bucle y no termina: «para» se ha equivocado.",
                  "Si dice que no termina, contrario termina de inmediato: «para» se ha vuelto a equivocar.",
                  "En los dos casos la respuesta es incorrecta, así que una función «para» que acierte siempre no puede existir.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "¿Lo demostró Turing así?",
                text: "No exactamente. Turing no habló de «programas que terminan». Demostró, con un argumento diagonal, que ninguna máquina puede decidir si otra es «circle-free», es decir, si escribe infinitas cifras, y de ahí que tampoco se puede decidir si una máquina llegará a escribir un símbolo dado. Este último resultado equivale en esencia al problema de la parada. El argumento autorreferente que acabamos de ver aparece en el libro de Stephen Kleene de 1952, y el nombre «problema de la parada», en el de Martin Davis de 1958.",
                sourceIds: ["turing-1936", "hamkins-nenu-2024", "kleene-1952", "davis-1958"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "De ahí Turing extrajo la respuesta a Hilbert: si existiera un procedimiento general para decidir la validez de cualquier afirmación lógica, podría usarse para resolver un problema que acababa de demostrar irresoluble. El Entscheidungsproblem no tiene solución.",
                ],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "De Hilbert a hoy",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "hilbert-ackermann",
                    date: "1928",
                    title: "El problema de la decisión",
                    text: "Hilbert y Ackermann preguntan si existe un procedimiento mecánico para decidir la validez de cualquier fórmula lógica.",
                    sourceIds: ["hilbert-ackermann-1928"],
                  },
                  {
                    id: "godel",
                    date: "1931",
                    title: "Gödel y la incompletitud",
                    text: "Demuestra que hay afirmaciones aritméticas que ningún sistema formal coherente puede demostrar ni refutar.",
                    sourceIds: ["godel-1931"],
                  },
                  {
                    id: "church-turing",
                    date: "1936",
                    title: "Church y Turing responden",
                    text: "Cada uno por su camino, el cálculo lambda y las máquinas de Turing, demuestran que el problema de la decisión no tiene solución.",
                    sourceIds: ["church-1936", "church-1936-note", "turing-1936"],
                  },
                  {
                    id: "rice",
                    date: "1953",
                    title: "El teorema de Rice",
                    text: "Henry Gordon Rice generaliza el resultado: casi ninguna pregunta sobre lo que hace un programa se puede decidir en general.",
                    sourceIds: ["rice-1953"],
                  },
                  {
                    id: "davis",
                    date: "1958",
                    title: "El nombre «problema de la parada»",
                    text: "Martin Davis usa la expresión en su libro «Computability and Unsolvability». Según su recuerdo, ya la empleaba en clase desde 1952.",
                    sourceIds: ["davis-1958", "petzold-2007"],
                  },
                  {
                    id: "rado",
                    date: "1962",
                    title: "El castor afanoso",
                    text: "Tibor Radó define una función que crece más deprisa que cualquier función calculable: el mayor número de pasos que da, antes de detenerse, una máquina de Turing con un número de estados dado.",
                    sourceIds: ["rado-1962"],
                  },
                  {
                    id: "matiyasevich",
                    date: "1970",
                    title: "El décimo problema de Hilbert",
                    text: "Yuri Matiyasevich, culminando el trabajo de Martin Davis, Hilary Putnam y Julia Robinson, demuestra que no hay un método general para saber si una ecuación diofántica tiene soluciones enteras.",
                    sourceIds: ["matiyasevich-1970"],
                  },
                  {
                    id: "bb5",
                    date: "2024",
                    title: "BB(5), resuelto",
                    text: "En julio, el proyecto colaborativo bbchallenge anuncia una prueba, verificada por ordenador con el asistente Coq, de que el castor afanoso de 5 estados se detiene tras 47 176 870 pasos.",
                    sourceIds: ["bbchallenge-2025"],
                  },
                ],
              },
            ],
          },
          {
            id: "lo-que-no-significa",
            kicker: "Matices",
            title: "Lo que no significa",
            blocks: [
              {
                type: "list",
                items: [
                  "No significa que nunca podamos saber si un programa concreto termina. Para muchísimos programas se puede, y a menudo es fácil. Lo imposible es un método único que funcione con todos.",
                  "No significa que el problema sea solo muy difícil. Hay problemas que sí tienen solución, pero tan costosa que en la práctica no se puede calcular; eso es otra cosa, y lo estudia la teoría de la complejidad.",
                  "No depende de la tecnología. El resultado vale para cualquier máquina que funcione siguiendo reglas, también para las que todavía no se han inventado, si la tesis de Church-Turing es correcta.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "¿Y un ordenador real, con memoria finita?",
                text: "Un ordenador real tiene un número finito de estados posibles, así que en teoría bastaría con ejecutarlo hasta que repita un estado para saber si se ha quedado en un bucle. Pero con unos pocos gigabytes de memoria el número de estados posibles es tan astronómico que esa estrategia no sirve de nada en la práctica. Por eso el resultado de Turing sigue siendo el modelo útil.",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Un ejemplo muestra lo cerca que está el problema. Este programa de cinco líneas toma un número: si es par, lo divide entre 2; si es impar, lo multiplica por 3 y le suma 1. Repite hasta llegar a 1.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "La conjetura de Collatz: ¿termina este bucle para cualquier número de partida?",
                code: "def collatz(n):\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1",
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "Nadie sabe si este bucle termina para todos los números enteros positivos. Se ha comprobado para cantidades enormes de números, y en 2019 Terence Tao demostró un resultado parcial importante, pero no hay una demostración completa: es un problema abierto conocido como conjetura de Collatz.",
                sourceIds: ["lagarias-1985", "tao-2022"],
              },
            ],
          },
          {
            id: "en-la-vida-diaria",
            kicker: "Consecuencias",
            title: "Imposibles de todos los días",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "El teorema de Rice, de 1953, extiende el resultado: cualquier pregunta no trivial sobre el comportamiento de un programa (¿devuelve siempre un número positivo?, ¿llega a borrar algún archivo?, ¿hace lo mismo que este otro programa?) es indecidible en general.",
                  "Eso tiene consecuencias muy prácticas. Las herramientas que analizan código para encontrar errores no pueden ser perfectas: o se les escapan fallos reales o avisan de fallos que no existen, y sus autores eligen qué error prefieren cometer. Los compiladores, al optimizar, se limitan a transformaciones que pueden justificar con seguridad.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Antivirus imperfectos por definición",
                text: "Fred Cohen, uno de los primeros en estudiar formalmente los virus informáticos, demostró en 1987 que no puede existir un programa que detecte siempre, sin errores, si otro programa es un virus.",
                sourceIds: ["cohen-1987"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Y el límite sigue estimulando la investigación. El «castor afanoso» de Radó pregunta cuántos pasos puede dar, como máximo, una máquina de Turing de n estados que acabe deteniéndose. Esa función no es calculable en general, pero se pueden conquistar sus primeros valores uno a uno. El de 5 estados se resolvió en 2024.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "¿Y con 6 estados?",
                text: "BB(6) sigue sin resolverse. En junio de 2024 apareció una máquina de 6 estados, bautizada Antihydra, cuyo comportamiento se parece al del bucle de Collatz: para saber si se detiene habría que resolver un problema de ese tipo, hoy abierto.",
                sourceIds: ["bbchallenge-bb6"],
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
                  "Para responder a una pregunta de lógica, Turing tuvo que definir qué es calcular, y esa definición resultó ser también el plano del ordenador moderno. El mismo artículo que describe la máquina universal demuestra lo que ninguna máquina podrá hacer.",
                  "Los límites de la computación no son una frontera tecnológica que se vaya desplazando con cada generación de procesadores. Son un resultado matemático, y saber dónde están ayuda a no perseguir lo imposible y a diseñar herramientas que se aproximen a ello con honestidad.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "unsolvable-problems",
        title: "Are there problems no computer can solve?",
        subtitle: "Not for lack of power or time: some questions no program can always answer.",
        description:
          "In 1936, Alan Turing and Alonzo Church proved that some problems cannot be solved by any machine. What Hilbert asked, what a Turing machine is, and why you cannot tell whether a program will finish.",
        editorialNote:
          "Published on 2026-10-27, after checking the claims against online sources. Same pending book checks as the Spanish version.",
        chapters: [
          {
            id: "beyond-power",
            kicker: "Introduction",
            title: "Beyond raw power",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Computers keep getting faster. What took weeks of calculation a few decades ago now takes seconds. It is tempting to think that, given enough time and a big enough machine, any well-posed problem will eventually be solved.",
                  "It will not. There are perfectly precise questions that no program can answer correctly in every case. This is not about speed or memory: it has been proved that such a program cannot exist.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story approaches it",
                text: "We will see where the question came from, how “computing” was precisely defined for the first time, and why one of these impossible questions, whether a program will finish, still shapes the work of anyone who programs.",
              },
            ],
          },
          {
            id: "hilberts-question",
            kicker: "Background",
            title: "Hilbert's question",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In the early twentieth century, the German mathematician David Hilbert argued that mathematics could rest on a completely secure foundation: a system of formal rules in which every true statement could be proved.",
                  "One of his questions had a long name, the Entscheidungsproblem, or “decision problem”: is there a mechanical procedure that, given any statement of logic, decides in a finite number of steps whether it is valid?",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Hilbert and Wilhelm Ackermann posed the decision problem in their 1928 logic textbook.",
                sourceIds: ["hilbert-ackermann-1928"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "The first blow to that programme came in 1931, when Kurt Gödel proved that any consistent formal system able to express arithmetic contains true statements it cannot prove.",
                  "But the Entscheidungsproblem was still open, and it had a prior difficulty: to prove that no mechanical procedure exists, you first need to define precisely what a mechanical procedure is. Nobody had done that.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "The incompleteness theorems",
                text: "Gödel published in 1931 that every consistent formal system that includes arithmetic contains statements that can be neither proved nor disproved within the system itself.",
                sourceIds: ["godel-1931"],
              },
            ],
          },
          {
            id: "a-paper-machine",
            kicker: "Foundations",
            title: "A machine made of paper",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1936, Alan Turing, a young Cambridge mathematician, tackled the problem from another angle. Instead of looking for an abstract definition, he asked what a person does when calculating with pencil and paper: look at a few symbols, remember where they are in the calculation, write something and move to another part of the page.",
                  "From that he derived a very simple imaginary machine. It has a tape divided into cells, a head that reads and writes one symbol at a time, and a table of rules. Each rule says: “if you are in this state and read this symbol, write that one, move one way and go to that state”. When no rule applies, the machine halts.",
                ],
              },
              {
                type: "turingMachine",
                intro:
                  "This machine adds 1 to a binary number. First it moves right until it passes the last digit; then it goes back left turning 1s into 0s until it finds a 0 (or a blank cell), which it turns into a 1. The “_” symbol is a blank cell.",
                start: "right",
                maxSteps: 100,
                rules: [
                  { state: "right", read: "0", write: "0", move: "R", next: "right" },
                  { state: "right", read: "1", write: "1", move: "R", next: "right" },
                  { state: "right", read: "_", write: "_", move: "L", next: "add" },
                  { state: "add", read: "1", write: "0", move: "L", next: "add" },
                  { state: "add", read: "0", write: "1", move: "N", next: "done" },
                  { state: "add", read: "_", write: "1", move: "N", next: "done" },
                ],
                inputs: [{ tape: "1011" }, { tape: "111" }, { tape: "0" }],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "It looks too poor to do anything interesting, but Turing argued that any calculation a person can carry out by following precise instructions can be done by one of these machines. And he described a universal machine: a single machine able to imitate any other, if the other's rule table is written on its tape. That is, in essence, the idea of a computer running programs stored in memory.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Two answers, almost at once",
                text: "A few months earlier, in Princeton, Alonzo Church had reached the same conclusion by another route, the lambda calculus. In an appendix added in August 1936, Turing sketched the proof that both definitions of “computable” are equivalent. And it was Church who, in a 1937 review, called his colleague's machines “Turing machines”.",
                sourceIds: ["church-1936", "church-1936-note", "turing-1936", "church-1937", "copeland-sep"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "A thesis, not a theorem",
                text: "The idea that Turing machines capture everything that can be computed mechanically is known as the Church–Turing thesis. On the most widely held view, it cannot be proved, because “mechanical procedure” is an intuitive notion, but no definition proposed since has made it possible to compute more.",
                sourceIds: ["copeland-sep"],
              },
            ],
          },
          {
            id: "the-halting-problem",
            kicker: "The proof",
            title: "Will this program finish?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "With a precise definition of “computing”, it became possible to prove that something cannot be computed. The best-known example is the halting problem: given a program and its input, will it eventually finish, or will it keep running forever?",
                  "Watching it run is not enough. If a program has taken a million steps without stopping, it may stop at the next one or never stop at all.",
                ],
              },
              {
                type: "turingMachine",
                intro:
                  "This machine moves right looking for a 1. If it finds one, it halts. Try different inputs: with some it stops at once and with others it carries on forever over blank cells. Here, reading the table, it is easy to tell what will happen. With more complex machines, it is not.",
                start: "seek",
                maxSteps: 40,
                rules: [
                  { state: "seek", read: "0", write: "0", move: "R", next: "seek" },
                  { state: "seek", read: "_", write: "_", move: "R", next: "seek" },
                  { state: "seek", read: "1", write: "1", move: "N", next: "done" },
                ],
                inputs: [{ tape: "0001" }, { tape: "000" }, { tape: "1" }],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Suppose someone claims to have written a function, “halts”, that always answers that question, and always correctly. With it we could write this other program, which does exactly the opposite of what “halts” predicts:",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "A contrarian program. “halts” is the function we assume exists.",
                code: "def contrarian(program):\n    if halts(program, program):\n        while True:   # if “halts” says it will finish,\n            pass      # loop forever\n    else:\n        return        # if it says it won't finish, finish\n\ncontrarian(contrarian)  # does it finish or not?",
              },
              {
                type: "list",
                items: [
                  "If “halts” says contrarian(contrarian) finishes, contrarian enters the loop and never finishes: “halts” was wrong.",
                  "If it says it does not finish, contrarian finishes at once: “halts” was wrong again.",
                  "Either way the answer is wrong, so a “halts” function that is always right cannot exist.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Is that how Turing proved it?",
                text: "Not exactly. Turing did not talk about “programs that finish”. Using a diagonal argument, he proved that no machine can decide whether another is “circle-free”, that is, whether it writes infinitely many digits, and from that, that it cannot be decided whether a machine will ever write a given symbol. That last result is essentially equivalent to the halting problem. The self-referential argument we have just seen appears in Stephen Kleene's 1952 book, and the name “halting problem” in Martin Davis's 1958 book.",
                sourceIds: ["turing-1936", "hamkins-nenu-2024", "kleene-1952", "davis-1958"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "From there Turing drew his answer to Hilbert: if there were a general procedure to decide the validity of any logical statement, it could be used to solve a problem he had just proved unsolvable. The Entscheidungsproblem has no solution.",
                ],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From Hilbert to today",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "hilbert-ackermann",
                    date: "1928",
                    title: "The decision problem",
                    text: "Hilbert and Ackermann ask whether there is a mechanical procedure to decide the validity of any logical formula.",
                    sourceIds: ["hilbert-ackermann-1928"],
                  },
                  {
                    id: "godel",
                    date: "1931",
                    title: "Gödel and incompleteness",
                    text: "He proves that there are arithmetical statements that no consistent formal system can prove or disprove.",
                    sourceIds: ["godel-1931"],
                  },
                  {
                    id: "church-turing",
                    date: "1936",
                    title: "Church and Turing answer",
                    text: "Each by his own route, the lambda calculus and Turing machines, they prove that the decision problem has no solution.",
                    sourceIds: ["church-1936", "church-1936-note", "turing-1936"],
                  },
                  {
                    id: "rice",
                    date: "1953",
                    title: "Rice's theorem",
                    text: "Henry Gordon Rice generalises the result: almost no question about what a program does can be decided in general.",
                    sourceIds: ["rice-1953"],
                  },
                  {
                    id: "davis",
                    date: "1958",
                    title: "The name “halting problem”",
                    text: "Martin Davis uses the expression in his book “Computability and Unsolvability”. As he recalled it, he had been using it in lectures since 1952.",
                    sourceIds: ["davis-1958", "petzold-2007"],
                  },
                  {
                    id: "rado",
                    date: "1962",
                    title: "The busy beaver",
                    text: "Tibor Radó defines a function that grows faster than any computable function: the largest number of steps a Turing machine with a given number of states takes before halting.",
                    sourceIds: ["rado-1962"],
                  },
                  {
                    id: "matiyasevich",
                    date: "1970",
                    title: "Hilbert's tenth problem",
                    text: "Yuri Matiyasevich, completing the work of Martin Davis, Hilary Putnam and Julia Robinson, proves there is no general method to tell whether a Diophantine equation has integer solutions.",
                    sourceIds: ["matiyasevich-1970"],
                  },
                  {
                    id: "bb5",
                    date: "2024",
                    title: "BB(5) settled",
                    text: "In July, the bbchallenge collaborative project announces a proof, checked by computer with the Coq proof assistant, that the 5-state busy beaver halts after 47,176,870 steps.",
                    sourceIds: ["bbchallenge-2025"],
                  },
                ],
              },
            ],
          },
          {
            id: "what-it-does-not-mean",
            kicker: "Nuances",
            title: "What it does not mean",
            blocks: [
              {
                type: "list",
                items: [
                  "It does not mean we can never tell whether a particular program finishes. For a great many programs we can, and often easily. What is impossible is a single method that works for all of them.",
                  "It does not mean the problem is merely very hard. Some problems do have a solution, but one so costly that it cannot be computed in practice; that is a different matter, studied by complexity theory.",
                  "It does not depend on technology. The result holds for any machine that works by following rules, including those not yet invented, if the Church–Turing thesis is right.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "What about a real computer, with finite memory?",
                text: "A real computer has a finite number of possible states, so in theory it would be enough to run it until it repeats a state to know whether it is stuck in a loop. But with a few gigabytes of memory the number of possible states is so astronomical that this strategy is useless in practice. That is why Turing's result remains the useful model.",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "An example shows how close the problem is. This five-line program takes a number: if it is even, it halves it; if it is odd, it multiplies it by 3 and adds 1. It repeats until it reaches 1.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "The Collatz conjecture: does this loop finish for every starting number?",
                code: "def collatz(n):\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = 3 * n + 1",
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "Nobody knows whether this loop finishes for every positive integer. It has been checked for enormous quantities of numbers, and in 2019 Terence Tao proved an important partial result, but there is no complete proof: it is an open problem known as the Collatz conjecture.",
                sourceIds: ["lagarias-1985", "tao-2022"],
              },
            ],
          },
          {
            id: "everyday-consequences",
            kicker: "Consequences",
            title: "Everyday impossibilities",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Rice's theorem, from 1953, extends the result: any non-trivial question about a program's behaviour (does it always return a positive number? does it ever delete a file? does it do the same as this other program?) is undecidable in general.",
                  "That has very practical consequences. Tools that analyse code to find bugs cannot be perfect: either they miss real bugs or they warn about bugs that do not exist, and their authors choose which mistake they prefer to make. Compilers, when optimising, stick to transformations they can safely justify.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Antivirus software, imperfect by definition",
                text: "Fred Cohen, one of the first to study computer viruses formally, proved in 1987 that there can be no program that always detects, without error, whether another program is a virus.",
                sourceIds: ["cohen-1987"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "And the limit keeps driving research. Radó's “busy beaver” asks how many steps, at most, an n-state Turing machine that eventually halts can take. That function is not computable in general, but its first values can be conquered one by one. The 5-state value was settled in 2024.",
                ],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "What about 6 states?",
                text: "BB(6) remains unsolved. In June 2024 a 6-state machine nicknamed Antihydra turned up whose behaviour resembles the Collatz loop: to know whether it halts, one would have to solve a problem of that kind, which is open today.",
                sourceIds: ["bbchallenge-bb6"],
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
                  "To answer a question in logic, Turing had to define what computing is, and that definition turned out to be the blueprint of the modern computer as well. The same paper that describes the universal machine proves what no machine will ever be able to do.",
                  "The limits of computation are not a technological frontier that moves with each generation of processors. They are a mathematical result, and knowing where they lie helps us stop chasing the impossible and design tools that approximate it honestly.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/problemas-indecidibles",
);

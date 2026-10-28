import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27), after the audit in docs/editorial/ of the same day.
 * Claims checked against online sources while
 * writing; pending items are in the editorialNote of each translation and source.
 */
export default defineContent(
  storySchema,
  {
    id: "cuanto-pesa-un-mensaje",
    category: "ciencia",
    related: ["por-que-binario", "clave-publica", "coma-flotante"],
    sources: [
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
        url: "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Publicado en dos partes, en julio y octubre de 1948. El enlace lleva a una reedición con correcciones.",
          en: "Published in two parts, in July and October 1948. The link leads to a reprint with corrections.",
        },
        editorialNote:
          "Crossref (2026-10-27): primera parte en el vol. 27, n.º 3, pp. 379–423, julio de 1948, DOI 10.1002/j.1538-7305.1948.tb01338.x. Leído el 2026-10-27 en la reedición enlazada. Introducción (p. 1): el problema fundamental, los aspectos semánticos «irrelevant to the engineering problem», el «bit» sugerido por J. W. Tukey, Nyquist (nota 1) y Hartley (nota 2). Apartado 7 (p. 14): redundancia del inglés «roughly 50%» y los crucigramas. Teorema 9 y p. 17: el método de Fano (nota 9). Apartado 10: el ejemplo A, B, C, D con 7/4 bits. P. 24: la redundancia ayuda contra el ruido. Paginación en la revista, comprobada el 2026-10-27 en el escaneo de archive.org (bstj27-3-379; cada página del PDF n es la página 378 + n, verificado en las cabeceras): problema fundamental, aspectos semánticos y notas de Nyquist y Hartley, p. 379; «bit» y Tukey, y el relé, p. 380; redundancia del 50 %, pp. 398–399; crucigramas, p. 399; método de Fano y nota 9, p. 403; ejemplo A, B, C, D, pp. 404–405; la redundancia contra el ruido, p. 414.",
      },
      {
        id: "shannon-1951",
        kind: "article",
        title: "Prediction and Entropy of Printed English",
        author: "Claude E. Shannon",
        publisher: {
          es: "Bell System Technical Journal, vol. 30, n.º 1, pp. 50–64",
          en: "Bell System Technical Journal, vol. 30, no. 1, pp. 50–64",
        },
        year: 1951,
        url: "https://www.nokia.com/bell-labs/publications-and-media/publications/prediction-and-entropy-of-printed-english/",
        accessed: "2026-10-27",
        note: {
          es: "Estima la entropía del inglés con experimentos en los que una persona adivina la letra siguiente de un texto.",
          en: "Estimates the entropy of English with experiments in which a person guesses the next letter of a text.",
        },
        editorialNote:
          "Texto leído el 2026-10-27 en una copia (sites.socsci.uci.edu, lecturas de un curso). Introducción: 2,3 bits por letra y 50 % con estadísticas de hasta ocho letras; «of the order of one bit per letter» y redundancia «roughly 75%» con efectos de hasta 100 letras. La página de Nokia Bell Labs confirma la publicación.",
      },
      {
        id: "guerrero-2012",
        kind: "article",
        title: "On the Entropy of Written Spanish",
        author: "Fabio G. Guerrero",
        publisher: {
          es: "Revista Colombiana de Estadística, vol. 35, n.º 3, pp. 425–442",
          en: "Revista Colombiana de Estadística, vol. 35, no. 3, pp. 425–442",
        },
        year: 2012,
        url: "https://revistas.unal.edu.co/index.php/estad/article/view/36878",
        accessed: "2026-10-27",
        note: {
          es: "Diciembre de 2012. Analiza treinta muestras de texto en español.",
          en: "December 2012. Analyses thirty samples of Spanish text.",
        },
        editorialNote:
          "Leído el 2026-10-27 en el PDF de la revista (cabecera: diciembre de 2012, pp. 425 a 442; la ficha web dice 423–440). Apartado 4.4 y conclusiones: tasa de entropía media ponderada de 1,54 bits por carácter, redundancia del 76,5 %, alfabeto medio de 92,98 caracteres; con las treinta muestras concatenadas (22,9 millones de caracteres), 1,496 bits por carácter y 78,92 %. Ojo: la versión preliminar de arXiv (0901.4784) daba 0,90 bits y un 86 % con otros datos; no usarla.",
      },
      {
        id: "nyquist-1924",
        kind: "article",
        title: "Certain Factors Affecting Telegraph Speed",
        author: "Harry Nyquist",
        publisher: {
          es: "Bell System Technical Journal, vol. 3, n.º 2, pp. 324–346",
          en: "Bell System Technical Journal, vol. 3, no. 2, pp. 324–346",
        },
        year: 1924,
        url: "https://doi.org/10.1002/j.1538-7305.1924.tb01361.x",
        note: { es: "Abril de 1924.", en: "April 1924." },
        editorialNote:
          "Citado en la nota 1 de Shannon (1948). Volumen, número, páginas y DOI comprobados en Crossref el 2026-10-27. No se ha leído el artículo: el texto solo dice que Shannon lo cita.",
      },
      {
        id: "hartley-1928",
        kind: "article",
        title: "Transmission of Information",
        author: "Ralph V. L. Hartley",
        publisher: {
          es: "Bell System Technical Journal, vol. 7, n.º 3, pp. 535–563",
          en: "Bell System Technical Journal, vol. 7, no. 3, pp. 535–563",
        },
        year: 1928,
        url: "https://doi.org/10.1002/j.1538-7305.1928.tb01236.x",
        note: { es: "Julio de 1928.", en: "July 1928." },
        editorialNote:
          "Citado en la nota 2 de Shannon (1948), que atribuye a Hartley la elección del logaritmo. Volumen, número, páginas y DOI comprobados en Crossref el 2026-10-27. No se ha leído el artículo: el texto se apoya en lo que dice Shannon.",
      },
      {
        id: "fano-1949",
        kind: "archive",
        title: "The Transmission of Information",
        author: "Robert M. Fano",
        publisher: {
          es: "Research Laboratory of Electronics, MIT, informe técnico n.º 65",
          en: "Research Laboratory of Electronics, MIT, Technical Report no. 65",
        },
        year: 1949,
        note: {
          es: "Fechado el 17 de marzo de 1949.",
          en: "Dated 17 March 1949.",
        },
        editorialNote:
          "Fecha y número según la nota 9 de Shannon (1948); el título, según la bibliografía de Pivkina. No se ha consultado el informe.",
      },
      {
        id: "huffman-1952",
        kind: "article",
        title: "A Method for the Construction of Minimum-Redundancy Codes",
        author: "David A. Huffman",
        publisher: {
          es: "Proceedings of the IRE, vol. 40, n.º 9, pp. 1098–1101",
          en: "Proceedings of the IRE, vol. 40, no. 9, pp. 1098–1101",
        },
        year: 1952,
        url: "https://doi.org/10.1109/JRPROC.1952.273898",
        note: {
          es: "Septiembre de 1952.",
          en: "September 1952.",
        },
        editorialNote:
          "Referencia coincidente en Pivkina, Moffat y la MAA. DOI comprobado en Crossref el 2026-10-27 (vol. 40, n.º 9, pp. 1098–1101, septiembre de 1952). La introducción, con la frase sobre los procedimientos «not optimum» de Shannon y Fano y las restricciones (a) y (b), se ha leído en la reproducción de Pivkina.",
      },
      {
        id: "stix-1991",
        kind: "article",
        title: "Encoding the “Neatness” of Ones and Zeroes",
        author: "Gary Stix",
        publisher: {
          es: "Scientific American, vol. 265, n.º 3, pp. 54–58",
          en: "Scientific American, vol. 265, no. 3, pp. 54–58",
        },
        year: 1991,
        url: "https://doi.org/10.1038/scientificamerican0991-54",
        note: {
          es: "Septiembre de 1991, en la sección «Profile». Es la fuente de la anécdota del trabajo de clase, contada por el propio Huffman. El original es de pago.",
          en: "September 1991, in the “Profile” section. It is the source of the term-paper anecdote, told by Huffman himself. The original is paywalled.",
        },
        editorialNote:
          "Corregido el 2026-10-27: el título no es «Profile: David A. Huffman» (así lo cita Pivkina; «Profile» es la sección) sino «Encoding the \"Neatness\" of Ones and Zeroes», y las páginas son 54–58, no «54 y 58». Comprobado en Crossref (DOI 10.1038/scientificamerican0991-54) y en la ficha de scientificamerican.com (Gary Stix, 1 de septiembre de 1991). El texto del original es de pago (isAccessibleForFree: false) y no se ha podido leer: las citas proceden de la reproducción literal de Pivkina, que coincide con el resumen de Moffat.",
      },
      {
        id: "pivkina",
        kind: "web",
        title: "Discovery of Huffman Codes",
        author: "Inna Pivkina",
        publisher: {
          es: "New Mexico State University, proyecto docente con fuentes originales",
          en: "New Mexico State University, teaching project based on original sources",
        },
        url: "https://www.cs.nmsu.edu/historical-projects/Projects/18920140825Huffman.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Reproduce el perfil de Stix y fragmentos de Fano (1949) y Huffman (1952).",
          en: "Reproduces Stix's profile and excerpts from Fano (1949) and Huffman (1952).",
        },
        editorialNote:
          "Añade que Fano no dijo a sus alumnos que el problema estaba abierto; Stix solo dice que Huffman no sabía que Fano y Shannon lo habían intentado. El texto de la historia se ciñe a Stix.",
      },
      {
        id: "moffat-2019",
        kind: "article",
        title: "Huffman Coding",
        author: "Alistair Moffat",
        publisher: {
          es: "ACM Computing Surveys, vol. 52, n.º 4, pp. 1–35",
          en: "ACM Computing Surveys, vol. 52, no. 4, pp. 1–35",
        },
        year: 2019,
        url: "https://people.eng.unimelb.edu.au/ammoffat/abstracts/compsurv19moffat.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Repaso del método y de sus variantes. El enlace lleva a la versión del autor.",
          en: "Survey of the method and its variants. The link leads to the author's version.",
        },
        editorialNote:
          "Leído el 2026-10-27 en la versión del autor. Apartado 1.2: resumen de la anécdota según Stix. Apartado 6: la debilidad de Huffman cuando domina un símbolo, y su uso en zlib y bzip2. Crossref (2026-10-27): vol. 52, n.º 4, pp. 1–35, DOI 10.1145/3342555, publicado en línea el 30 de agosto de 2019 (el número impreso es de 2020).",
      },
      {
        id: "rfc-1951",
        kind: "web",
        title: "DEFLATE Compressed Data Format Specification version 1.3",
        author: "L. Peter Deutsch",
        publisher: { es: "IETF, RFC 1951 (informativa)", en: "IETF, RFC 1951 (informational)" },
        year: 1996,
        url: "https://www.rfc-editor.org/rfc/rfc1951",
        accessed: "2026-10-27",
        note: {
          es: "Mayo de 1996. Combina el algoritmo LZ77 y la codificación de Huffman, y es compatible con el formato de gzip.",
          en: "May 1996. Combines the LZ77 algorithm and Huffman coding, and is compatible with the gzip format.",
        },
      },
      {
        id: "ucsc-1999",
        kind: "web",
        title: {
          es: "Nota de prensa por la muerte de David A. Huffman",
          en: "Press release on the death of David A. Huffman",
        },
        publisher: "University of California, Santa Cruz",
        year: 1999,
        url: "https://news.ucsc.edu/?p=61747",
        accessed: "2026-10-27",
        note: {
          es: "«Faculty member David Huffman dies at 74», 8 de octubre de 1999.",
          en: "“Faculty member David Huffman dies at 74”, 8 October 1999.",
        },
        editorialNote:
          "Original en news.ucsc.edu, localizado el 2026-10-27 (antes se citaba una copia en la Universidad de Florida, con el mismo texto). Confirma: muerte el 7 de octubre de 1999, a los 74 años; el código nació de un trabajo de clase en el MIT; llegó a la UCSC en 1967 como primer profesor de Informática; usos en fax, módems, redes y televisión de alta definición.",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "cuanto-pesa-un-mensaje",
        title: "¿Cuánto pesa un mensaje?",
        subtitle: "Lo previsible ocupa poco. Lo sorprendente, mucho.",
        description:
          "Cómo midió Claude Shannon la información en bits, cómo un estudiante encontró en 1951 el código más corto posible y por qué ningún programa puede comprimirlo todo.",
        editorialNote:
          "Publicada el 2026-10-27; las afirmaciones se verificaron con fuentes en línea al escribir la historia. Auditoría del 2026-10-27 (docs/editorial/2026-10-27-auditoria-historias-sin-publicar.md): resueltos la bibliografía de Nyquist, Hartley, Huffman y Moffat (Crossref), la nota original de la UCSC y la entropía del español (Guerrero, 2012). Revisión del 2026-10-27: corregidos el título y las páginas del artículo de Stix (1991), y comprobada en el escaneo original la paginación de las citas de Shannon. Queda una limitación que no impide publicar: el texto de Stix es de pago y se ha leído en una reproducción literal. Las citas de Shannon y Huffman son traducciones propias.",
        chapters: [
          {
            id: "lo-que-pesa-un-mensaje",
            kicker: "Introducción",
            title: "Dos mensajes del mismo tamaño",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "«Mañana saldrá el sol» y «mañana lloverá» ocupan casi lo mismo. Pero el primero no te cuenta nada que no supieras, y el segundo sí. Intuitivamente, el segundo lleva más información.",
                  "En 1948, el ingeniero y matemático Claude Shannon convirtió esa intuición en una medida: cuántos bits hacen falta, como mínimo, para enviar un mensaje. Esa medida explica por qué un archivo comprimido ocupa menos que el original, y también por qué hay cosas que no se pueden comprimir.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "El punto de partida de Shannon",
                text: "«El problema fundamental de la comunicación es reproducir en un punto, de forma exacta o aproximada, un mensaje seleccionado en otro punto.» Shannon añade que el significado de los mensajes es irrelevante para el problema de ingeniería: lo que importa es que el mensaje se elige entre un conjunto de mensajes posibles.",
                sourceIds: ["shannon-1948"],
              },
            ],
          },
          {
            id: "elegir-entre-dos",
            kicker: "Fundamentos",
            title: "Un bit es elegir entre dos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon partía de dos artículos publicados en la misma revista que el suyo, de Harry Nyquist (1924) y Ralph Hartley (1928). Hartley había propuesto medir la información con el logaritmo del número de mensajes posibles.",
                  "La idea es sencilla. Si hay que elegir entre dos opciones igual de probables, basta una respuesta de sí o no: un bit. Entre cuatro, dos preguntas; entre ocho, tres. Cada bit más duplica las opciones, así que la información crece con el logaritmo en base 2: elegir una letra entre 26 igual de probables cuesta unos 4,7 bits.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "De dónde sale la palabra «bit»",
                text: "Shannon explica que, en base 2, las unidades pueden llamarse dígitos binarios o, más brevemente, bits, «una palabra sugerida por J. W. Tukey». Y añade que un dispositivo con dos posiciones estables, como un relé, puede guardar un bit.",
                sourceIds: ["shannon-1948"],
              },
            ],
          },
          {
            id: "lo-previsible-pesa-menos",
            kicker: "La idea",
            title: "Lo previsible pesa menos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Casi nunca todas las opciones son igual de probables. En un texto, la «e» aparece muchísimo más que la «k». Shannon mostró que, en ese caso, la información media por símbolo es menor, y la llamó entropía: cuanto más previsible es una fuente, menos bits necesita.",
                  "Su artículo trae un ejemplo con cuatro letras. La A sale la mitad de las veces, la B una de cada cuatro, y la C y la D una de cada ocho. Con un código de longitud fija harían falta 2 bits por letra. Pero si las letras frecuentes reciben códigos cortos y las raras, largos, basta con 1,75 bits de media, que es exactamente su entropía.",
                ],
              },
              {
                type: "code",
                language: "text",
                caption: "El código del ejemplo de Shannon. Ningún código es el principio de otro, así que la secuencia se lee sin separadores.",
                code: "A → 0\nB → 10\nC → 110\nD → 111\n\nABAACDAB → 0 10 0 0 110 111 0 10   (14 bits en lugar de 16)",
              },
              {
                type: "callout",
                tone: "fact",
                text: "Shannon calcula para este ejemplo una entropía de 7/4 bits por símbolo y muestra que el código 0, 10, 110, 111 alcanza ese límite.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "heading",
                text: "¿Cuánto sobra en un idioma?",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Un idioma no es una secuencia de letras al azar: tras una «q» casi siempre viene una «u». Shannon llamó redundancia a esa parte del texto que la estructura del idioma ya determina.",
                  "En 1948 estimó que la redundancia del inglés, teniendo en cuenta grupos de hasta ocho letras, rondaba el 50 %: la mitad de lo que escribimos lo decide la lengua y la otra mitad se elige libremente. En 1951 lo midió de otra forma, pidiendo a personas que adivinaran la letra siguiente de un texto, y teniendo en cuenta hasta 100 letras de contexto bajó la estimación a cerca de un bit por letra, con una redundancia de alrededor del 75 %.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Crucigramas",
                text: "Shannon relaciona la redundancia con los crucigramas: si fuera cero, cualquier cuadrícula de letras sería un crucigrama; si fuera demasiado alta, no se podrían construir crucigramas grandes. Calcula que, con un 50 %, los crucigramas grandes son justo posibles.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "callout",
                tone: "fact",
                title: "¿Y el español?",
                text: "Un estudio de Fabio G. Guerrero (2012), que analizó casi 23 millones de caracteres de textos en español, estima unos 1,5 bits por carácter y una redundancia del 76,5 %. No se puede comparar sin más con las cifras de Shannon: cuenta directamente las secuencias de un texto, en lugar de pedir a personas que adivinen, y usa un alfabeto de unos 93 caracteres, con mayúsculas y signos de puntuación.",
                sourceIds: ["guerrero-2012"],
              },
            ],
          },
          {
            id: "comprime-tu-mensaje",
            kicker: "Explora",
            title: "Comprime tu propio mensaje",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "El método de Huffman, que veremos en el capítulo siguiente, construye el código más corto posible a partir de las frecuencias. Cuenta cuántas veces aparece cada símbolo, une los dos menos frecuentes en un grupo y repite hasta que solo queda uno. Cada unión añade un bit al código de los símbolos que contiene, así que los más raros, que se unen antes y más veces, acaban con los códigos más largos.",
                  "Como referencia, el bloque cuenta 8 bits (un byte) por carácter, y también el código de longitud fija más corto para los símbolos del mensaje.",
                ],
              },
              {
                type: "huffman",
                intro:
                  "Escribe un mensaje o elige un ejemplo. Verás el código de cada símbolo, el mensaje codificado y cuántos bits ocupa de cada forma.",
                presets: [
                  { text: "AAAABBCD" },
                  { text: "ABCDEFGH" },
                  { text: "AAAAAAAA" },
                  { text: "tres tristes tigres tragaban trigo en un trigal" },
                ],
              },
              {
                type: "list",
                items: [
                  "AAAABBCD tiene las frecuencias del ejemplo de Shannon: Huffman da su mismo código, con 14 bits, justo en el límite.",
                  "En ABCDEFGH todas las letras son igual de frecuentes. No hay nada que aprovechar: Huffman usa 3 bits por letra, igual que el código fijo.",
                  "AAAAAAAA no tiene ninguna sorpresa y su entropía es 0. Huffman, en cambio, necesita al menos un bit por símbolo, así que se queda en 8 bits.",
                  "El trabalenguas pasa de 376 bits a 164, a menos de 3 bits del límite de Shannon, que es de 161,5.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Un límite conocido",
                text: "La gran debilidad de Huffman es que no puede acercarse a la entropía cuando un símbolo domina sobre los demás, porque cada símbolo cuesta como mínimo un bit. Otros métodos posteriores, como la codificación aritmética, sí pueden.",
                sourceIds: ["moffat-2019"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Un detalle que el bloque no cuenta: para descodificar el mensaje, el receptor necesita también la tabla de códigos. En un mensaje tan corto, la tabla ocuparía más que lo que se ahorra; en un archivo grande, apenas se nota.",
                ],
              },
            ],
          },
          {
            id: "un-trabajo-de-clase",
            kicker: "Historia",
            title: "El trabajo que libraba del examen",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon ya había propuesto una forma de construir códigos así, y en su artículo de 1948 señala que es esencialmente la misma que encontró por su cuenta Robert Fano, del MIT: ordenar los mensajes por probabilidad, partirlos en dos grupos de probabilidad lo más parecida posible, dar un 0 a uno y un 1 al otro, y repetir dentro de cada grupo. El método funciona bien, pero no siempre da el código más corto.",
                  "En 1951, Fano daba un curso de posgrado sobre teoría de la información en el MIT. Según contó años después David Huffman, uno de sus alumnos, la clase podía elegir entre un examen final y un trabajo. El trabajo consistía en encontrar la forma más eficiente de representar símbolos con un código binario.",
                  "Huffman pasó meses con el problema sin poder demostrar que ninguna de sus ideas fuera la mejor. Cuando ya se había rendido y estaba tirando sus notas a la papelera para ponerse a estudiar, se le ocurrió la solución: en lugar de partir los símbolos de arriba abajo, como Fano, unir los dos menos probables de abajo arriba. «Fue el momento más singular de mi vida», recordaba.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Lo que dice el artículo de 1952",
                text: "Huffman publicó el método en septiembre de 1952. En la introducción reconoce que Shannon y Fano habían desarrollado procedimientos de codificación que «no son óptimos», y que hasta entonces nadie había propuesto un procedimiento concreto para construir el código óptimo.",
                sourceIds: ["huffman-1952", "pivkina"],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "Una anécdota contada cuarenta años después",
                text: "Lo del examen y la papelera procede del propio Huffman, en un perfil de Scientific American de 1991. No hemos encontrado un testimonio de la época que lo confirme. En ese perfil, Huffman dice que quizá ni lo habría intentado si hubiera sabido que Fano y Shannon se habían peleado con el mismo problema.",
                sourceIds: ["stix-1991", "pivkina", "moffat-2019"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Huffman fue después profesor del MIT y, en 1967, el primer profesor del departamento de Informática de la Universidad de California en Santa Cruz. Murió el 7 de octubre de 1999.",
                ],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "Del telégrafo al archivo comprimido",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "nyquist",
                    date: "1924",
                    title: "Nyquist y la velocidad del telégrafo",
                    text: "Harry Nyquist estudia qué limita la velocidad a la que un telégrafo puede transmitir. Shannon lo cita como uno de sus puntos de partida.",
                    sourceIds: ["nyquist-1924", "shannon-1948"],
                  },
                  {
                    id: "hartley",
                    date: "1928",
                    title: "Hartley propone el logaritmo",
                    text: "Ralph Hartley propone medir la información con el logaritmo del número de mensajes posibles.",
                    sourceIds: ["hartley-1928", "shannon-1948"],
                  },
                  {
                    id: "shannon",
                    date: "1948",
                    title: "«Una teoría matemática de la comunicación»",
                    text: "Shannon publica su teoría en dos partes, en julio y octubre: el bit, la entropía, la redundancia y los límites de la codificación.",
                    sourceIds: ["shannon-1948"],
                  },
                  {
                    id: "fano",
                    date: "1949",
                    title: "El informe de Fano",
                    text: "Robert Fano describe en un informe del MIT un método de codificación esencialmente igual al de Shannon.",
                    sourceIds: ["fano-1949", "shannon-1948"],
                  },
                  {
                    id: "entropia-ingles",
                    date: "1951",
                    title: "La entropía del inglés",
                    text: "Shannon estima, con experimentos de predicción, que el inglés lleva cerca de un bit por letra.",
                    sourceIds: ["shannon-1951"],
                  },
                  {
                    id: "trabajo-huffman",
                    date: "1951",
                    title: "El trabajo de Huffman",
                    text: "En el curso de Fano en el MIT, David Huffman encuentra el método para construir el código óptimo.",
                    sourceIds: ["stix-1991"],
                  },
                  {
                    id: "articulo-huffman",
                    date: "1952",
                    title: "Se publica el método",
                    text: "Huffman lo publica en septiembre en Proceedings of the IRE.",
                    sourceIds: ["huffman-1952"],
                  },
                  {
                    id: "deflate",
                    date: "1996",
                    title: "DEFLATE",
                    text: "La RFC 1951 describe DEFLATE, el formato que combina el algoritmo LZ77 con la codificación de Huffman y que es compatible con gzip.",
                    sourceIds: ["rfc-1951"],
                  },
                ],
              },
            ],
          },
          {
            id: "lo-que-no-se-comprime",
            kicker: "Consecuencias",
            title: "Lo que no se puede comprimir",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon demostró que la entropía es un suelo: sin perder información, ninguna codificación puede usar, de media, menos bits por símbolo que la entropía de la fuente. Y también que es posible acercarse a ese suelo tanto como se quiera.",
                  "Hay además un límite que no depende de ninguna estadística, solo de contar. Hay 2ⁿ archivos distintos de n bits, pero solo 2ⁿ − 1 archivos más cortos (contando el vacío). Si un compresor encogiera todos los archivos de n bits, dos de ellos acabarían en el mismo archivo comprimido, y no habría forma de saber cuál era el original. Así que cualquier compresor sin pérdidas que acorte unos archivos tiene que dejar otros igual o alargarlos.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Por qué no se comprime dos veces",
                text: "Un buen compresor elimina casi toda la redundancia, y lo que queda se parece a una secuencia al azar. Por eso comprimir otra vez un archivo ZIP apenas ahorra nada.",
              },
              {
                type: "heading",
                text: "La redundancia también sirve",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Quitar toda la redundancia no siempre es buena idea. Si un mensaje sin redundancia pierde un bit, se pierde información; si el mensaje es redundante, el contexto permite reconstruirlo. Es lo que hacemos al leer un texto con erratas.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Shannon observa que la redundancia del inglés ayuda a combatir el ruido: una parte considerable de las letras puede recibirse mal y reconstruirse por el contexto.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "heading",
                text: "Huffman hoy",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "El método de Huffman sigue en todas partes, normalmente combinado con otras técnicas. DEFLATE, el formato de gzip, une LZ77, que sustituye las repeticiones por referencias a lo ya escrito, con Huffman, que da códigos cortos a lo más frecuente.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La codificación de Huffman se usa en la biblioteca zlib y en el compresor bzip2. Ya en 1999, la Universidad de California en Santa Cruz destacaba su uso en faxes, módems, redes y televisión de alta definición.",
                sourceIds: ["moffat-2019", "ucsc-1999", "rfc-1951"],
              },
            ],
          },
          {
            id: "lo-que-nos-llevamos",
            kicker: "Cierre",
            title: "Lo que nos llevamos",
            blocks: [
              {
                type: "list",
                items: [
                  "La información de un mensaje no depende de su significado, sino de cuántos mensajes podrían haberse enviado en su lugar y de su probabilidad.",
                  "Un bit es la información de elegir entre dos opciones igual de probables; la palabra la sugirió John Tukey.",
                  "Lo previsible necesita menos bits. La entropía marca el mínimo de bits por símbolo que se puede alcanzar sin perder información.",
                  "Huffman encontró en 1951 cómo construir el código óptimo símbolo a símbolo, y su método sigue dentro de formatos como DEFLATE.",
                  "Ningún compresor sin pérdidas puede acortar todos los archivos: es una cuestión de contar.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "how-much-does-a-message-weigh",
        title: "How much does a message weigh?",
        subtitle: "The predictable takes up little room. The surprising, a lot.",
        description:
          "How Claude Shannon measured information in bits, how a student found the shortest possible code in 1951 and why no program can compress everything.",
        editorialNote:
          "Published on 2026-10-27; claims were checked against online sources while writing. Same pending checks as the Spanish version, except the translation of quotes: here Shannon and Huffman are quoted in the original.",
        chapters: [
          {
            id: "what-a-message-weighs",
            kicker: "Introduction",
            title: "Two messages of the same size",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "“The sun will rise tomorrow” and “it will rain tomorrow” take up almost the same space. But the first tells you nothing you didn't know, and the second does. Intuitively, the second carries more information.",
                  "In 1948, the engineer and mathematician Claude Shannon turned that intuition into a measure: how many bits are needed, at the very least, to send a message. That measure explains why a compressed file takes up less space than the original, and also why some things cannot be compressed.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Shannon's starting point",
                text: "“The fundamental problem of communication is that of reproducing at one point either exactly or approximately a message selected at another point.” Shannon adds that the meaning of messages is “irrelevant to the engineering problem”: what matters is that the message is selected from a set of possible messages.",
                sourceIds: ["shannon-1948"],
              },
            ],
          },
          {
            id: "choosing-between-two",
            kicker: "Foundations",
            title: "A bit is a choice between two",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon built on two papers published in the same journal as his, by Harry Nyquist (1924) and Ralph Hartley (1928). Hartley had proposed measuring information with the logarithm of the number of possible messages.",
                  "The idea is simple. To choose between two equally likely options, one yes-or-no answer is enough: one bit. Between four, two questions; between eight, three. Each extra bit doubles the options, so information grows with the base-2 logarithm: choosing one letter out of 26 equally likely ones costs about 4.7 bits.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Where the word “bit” comes from",
                text: "Shannon explains that, in base 2, the units may be called binary digits, “or more briefly bits, a word suggested by J. W. Tukey.” He adds that a device with two stable positions, such as a relay, can store one bit.",
                sourceIds: ["shannon-1948"],
              },
            ],
          },
          {
            id: "the-predictable-weighs-less",
            kicker: "The idea",
            title: "The predictable weighs less",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The options are hardly ever equally likely. In a text, “e” turns up far more often than “k”. Shannon showed that, in that case, the average information per symbol is lower, and he called it entropy: the more predictable a source is, the fewer bits it needs.",
                  "His paper includes an example with four letters. A comes up half the time, B one time in four, and C and D one time in eight each. A fixed-length code would need 2 bits per letter. But if frequent letters get short codes and rare ones long codes, 1.75 bits on average are enough, which is exactly its entropy.",
                ],
              },
              {
                type: "code",
                language: "text",
                caption: "The code from Shannon's example. No code is the start of another, so the sequence can be read without separators.",
                code: "A → 0\nB → 10\nC → 110\nD → 111\n\nABAACDAB → 0 10 0 0 110 111 0 10   (14 bits instead of 16)",
              },
              {
                type: "callout",
                tone: "fact",
                text: "For this example Shannon computes an entropy of 7/4 bits per symbol and shows that the code 0, 10, 110, 111 reaches that limit.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "heading",
                text: "How much of a language is spare?",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "A language is not a random sequence of letters: after a “q” there is almost always a “u”. Shannon called redundancy the part of a text that the structure of the language already determines.",
                  "In 1948 he estimated that the redundancy of English, taking into account groups of up to eight letters, was roughly 50%: half of what we write is decided by the language and half is chosen freely. In 1951 he measured it another way, asking people to guess the next letter of a text, and taking into account up to 100 letters of context he lowered the estimate to around one bit per letter, with a redundancy of roughly 75%.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Crosswords",
                text: "Shannon links redundancy to crossword puzzles: if it were zero, any grid of letters would be a crossword; if it were too high, large crosswords could not be built. He works out that, at 50%, large crosswords are just possible.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "callout",
                tone: "fact",
                title: "And Spanish?",
                text: "A study by Fabio G. Guerrero (2012), which analysed almost 23 million characters of Spanish text, estimates about 1.5 bits per character and a redundancy of 76.5%. It cannot simply be compared with Shannon's figures: it counts the sequences in a text directly, instead of asking people to guess, and uses an alphabet of about 93 characters, with capitals and punctuation marks.",
                sourceIds: ["guerrero-2012"],
              },
            ],
          },
          {
            id: "compress-your-message",
            kicker: "Explore",
            title: "Compress your own message",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Huffman's method, which we will look at in the next chapter, builds the shortest possible code from the frequencies. It counts how often each symbol appears, joins the two least frequent into a group and repeats until only one is left. Each join adds a bit to the code of the symbols it contains, so the rarest symbols, which are joined earlier and more often, end up with the longest codes.",
                  "For reference, the block counts 8 bits (one byte) per character, and also the shortest fixed-length code for the symbols in the message.",
                ],
              },
              {
                type: "huffman",
                intro:
                  "Type a message or pick an example. You will see each symbol's code, the encoded message and how many bits it takes in each case.",
                presets: [
                  { text: "AAAABBCD" },
                  { text: "ABCDEFGH" },
                  { text: "AAAAAAAA" },
                  { text: "she sells sea shells by the sea shore" },
                ],
              },
              {
                type: "list",
                items: [
                  "AAAABBCD has the frequencies of Shannon's example: Huffman gives his very code, with 14 bits, right at the limit.",
                  "In ABCDEFGH every letter is equally frequent. There is nothing to exploit: Huffman uses 3 bits per letter, just like the fixed code.",
                  "AAAAAAAA holds no surprise and its entropy is 0. Huffman, however, needs at least one bit per symbol, so it stops at 8 bits.",
                  "The tongue twister goes from 296 bits to 114, less than 3 bits above Shannon's limit of 111.45.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "A known limit",
                text: "Huffman's big weakness is that it cannot get close to the entropy when one symbol dominates the rest, because every symbol costs at least one bit. Later methods, such as arithmetic coding, can.",
                sourceIds: ["moffat-2019"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "One detail the block leaves out: to decode the message, the receiver also needs the code table. In a message this short, the table would take up more than is saved; in a large file, it hardly shows.",
                ],
              },
            ],
          },
          {
            id: "a-term-paper",
            kicker: "History",
            title: "The term paper that replaced an exam",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon had already proposed a way of building such codes, and in his 1948 paper he notes that it is substantially the same as one found independently by Robert Fano at MIT: sort the messages by probability, split them into two groups of probability as nearly equal as possible, give one a 0 and the other a 1, and repeat within each group. The method works well, but it does not always give the shortest code.",
                  "In 1951, Fano was teaching a graduate course on information theory at MIT. As David Huffman, one of his students, told it years later, the class could choose between a final exam and a term paper. The paper was about finding the most efficient way to represent symbols with a binary code.",
                  "Huffman spent months on the problem without being able to prove that any of his ideas was the best. When he had given up and was throwing his notes in the bin to start studying, the solution came to him: instead of splitting the symbols from the top down, as Fano did, join the two least probable from the bottom up. “It was the most singular moment of my life,” he recalled.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "What the 1952 paper says",
                text: "Huffman published the method in September 1952. In the introduction he acknowledges that Shannon and Fano had developed coding procedures that “are not optimum”, and that until then no definite procedure had been suggested for building the optimal code.",
                sourceIds: ["huffman-1952", "pivkina"],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "An anecdote told forty years later",
                text: "The exam and the bin come from Huffman himself, in a 1991 Scientific American profile. We have not found a contemporary account that confirms them. In that profile, Huffman says he might never have tried had he known that Fano and Shannon had struggled with the same problem.",
                sourceIds: ["stix-1991", "pivkina", "moffat-2019"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Huffman later taught at MIT and, in 1967, became the founding faculty member of the Computer Science Department at the University of California, Santa Cruz. He died on 7 October 1999.",
                ],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From the telegraph to the compressed file",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "nyquist",
                    date: "1924",
                    title: "Nyquist and telegraph speed",
                    text: "Harry Nyquist studies what limits the speed at which a telegraph can transmit. Shannon cites him as one of his starting points.",
                    sourceIds: ["nyquist-1924", "shannon-1948"],
                  },
                  {
                    id: "hartley",
                    date: "1928",
                    title: "Hartley proposes the logarithm",
                    text: "Ralph Hartley proposes measuring information with the logarithm of the number of possible messages.",
                    sourceIds: ["hartley-1928", "shannon-1948"],
                  },
                  {
                    id: "shannon",
                    date: "1948",
                    title: "“A Mathematical Theory of Communication”",
                    text: "Shannon publishes his theory in two parts, in July and October: the bit, entropy, redundancy and the limits of coding.",
                    sourceIds: ["shannon-1948"],
                  },
                  {
                    id: "fano",
                    date: "1949",
                    title: "Fano's report",
                    text: "In an MIT report, Robert Fano describes a coding method substantially the same as Shannon's.",
                    sourceIds: ["fano-1949", "shannon-1948"],
                  },
                  {
                    id: "entropy-of-english",
                    date: "1951",
                    title: "The entropy of English",
                    text: "Using prediction experiments, Shannon estimates that English carries around one bit per letter.",
                    sourceIds: ["shannon-1951"],
                  },
                  {
                    id: "huffman-term-paper",
                    date: "1951",
                    title: "Huffman's term paper",
                    text: "In Fano's course at MIT, David Huffman finds the method for building the optimal code.",
                    sourceIds: ["stix-1991"],
                  },
                  {
                    id: "huffman-paper",
                    date: "1952",
                    title: "The method is published",
                    text: "Huffman publishes it in September in Proceedings of the IRE.",
                    sourceIds: ["huffman-1952"],
                  },
                  {
                    id: "deflate",
                    date: "1996",
                    title: "DEFLATE",
                    text: "RFC 1951 describes DEFLATE, the format that combines the LZ77 algorithm with Huffman coding and is compatible with gzip.",
                    sourceIds: ["rfc-1951"],
                  },
                ],
              },
            ],
          },
          {
            id: "what-cannot-be-compressed",
            kicker: "Consequences",
            title: "What cannot be compressed",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Shannon proved that entropy is a floor: without losing information, no encoding can use, on average, fewer bits per symbol than the entropy of the source. He also proved that it is possible to get as close to that floor as you like.",
                  "There is also a limit that depends on no statistics at all, only on counting. There are 2ⁿ different files of n bits, but only 2ⁿ − 1 shorter files (counting the empty one). If a compressor shrank every n-bit file, two of them would end up as the same compressed file, and there would be no way to tell which was the original. So any lossless compressor that shortens some files must leave others the same size or make them longer.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Why compressing twice doesn't help",
                text: "A good compressor removes almost all the redundancy, and what is left looks like a random sequence. That is why compressing a ZIP file again saves next to nothing.",
              },
              {
                type: "heading",
                text: "Redundancy is useful too",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Removing all redundancy is not always a good idea. If a message with no redundancy loses a bit, information is lost; if the message is redundant, the context allows it to be rebuilt. That is what we do when we read a text full of typos.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Shannon notes that the redundancy of English helps combat noise: a sizable fraction of the letters can be received incorrectly and still be reconstructed from the context.",
                sourceIds: ["shannon-1948"],
              },
              {
                type: "heading",
                text: "Huffman today",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Huffman's method is still everywhere, usually combined with other techniques. DEFLATE, the gzip format, joins LZ77, which replaces repetitions with references to what has already been written, with Huffman, which gives short codes to whatever is most frequent.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Huffman coding is used in the zlib library and in the bzip2 compressor. As early as 1999, the University of California, Santa Cruz highlighted its use in fax machines, modems, computer networks and high-definition television.",
                sourceIds: ["moffat-2019", "ucsc-1999", "rfc-1951"],
              },
            ],
          },
          {
            id: "takeaways",
            kicker: "Closing",
            title: "What we take away",
            blocks: [
              {
                type: "list",
                items: [
                  "The information in a message does not depend on its meaning, but on how many messages could have been sent instead and how likely each one is.",
                  "A bit is the information in a choice between two equally likely options; the word was suggested by John Tukey.",
                  "The predictable needs fewer bits. Entropy sets the minimum number of bits per symbol that can be reached without losing information.",
                  "In 1951 Huffman found how to build the optimal symbol-by-symbol code, and his method still lives inside formats such as DEFLATE.",
                  "No lossless compressor can shorten every file: it is a matter of counting.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/cuanto-pesa-un-mensaje",
);

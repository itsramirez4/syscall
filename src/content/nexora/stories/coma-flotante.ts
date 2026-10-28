import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27), after the audit in docs/editorial/ of the same day.
 * Claims checked against online sources while
 * writing; pending items are in the editorialNote of each translation.
 */
export default defineContent(
  storySchema,
  {
    id: "coma-flotante",
    category: "programacion",
    related: ["por-que-binario", "cuanto-pesa-un-mensaje", "llamadas-al-sistema"],
    sources: [
      {
        id: "python-floating-point",
        kind: "web",
        title: "Floating-Point Arithmetic: Issues and Limitations",
        publisher: {
          es: "Python Software Foundation, documentación de Python 3",
          en: "Python Software Foundation, Python 3 documentation",
        },
        url: "https://docs.python.org/3/tutorial/floatingpoint.html",
        accessed: "2026-10-27",
        note: {
          es: "Explica por qué 0,1 no tiene representación binaria exacta, da el valor exacto que se guarda y presenta math.isclose y el módulo decimal.",
          en: "Explains why 0.1 has no exact binary representation, gives the exact stored value and introduces math.isclose and the decimal module.",
        },
      },
      {
        id: "higham-2020",
        kind: "web",
        title: "What Is IEEE Standard Arithmetic?",
        author: "Nicholas J. Higham",
        publisher: "nhigham.com",
        year: 2020,
        url: "https://nhigham.com/2020/05/07/what-is-ieee-standard-arithmetic/",
        accessed: "2026-10-27",
        note: {
          es: "Resumen del estándar IEEE 754 (1985, revisado en 2008 y 2019): formatos, redondeo correcto y la media precisión, añadida en 2008.",
          en: "Summary of the IEEE 754 standard (1985, revised in 2008 and 2019): formats, correct rounding and half precision, added in 2008.",
        },
      },
      {
        id: "acm-kahan",
        kind: "web",
        title: "William Kahan",
        publisher: "ACM A. M. Turing Award",
        url: "https://amturing.acm.org/award_recipient/kahan_1023746.cfm",
        note: {
          es: "Premio Turing de 1989.",
          en: "1989 Turing Award.",
        },
        editorialNote:
          "La web de la ACM bloquea el acceso automático (403 el 2026-10-27). El año y el motivo se confirman con dos fuentes independientes: el anuncio de NA Digest del 12 de octubre de 1989 y la página de Kahan en Berkeley EECS. Según búsquedas, la cita oficial es «For his fundamental contributions to numerical analysis»; el texto no la cita literalmente.",
      },
      {
        id: "na-digest-1989",
        kind: "archive",
        title: "Kahan Named Winner of Turing Award",
        author: "Jim Demmel",
        publisher: { es: "NA Digest, vol. 89, n.º 42", en: "NA Digest, vol. 89, no. 42" },
        year: 1989,
        url: "https://netlib.org/na-digest/89/v89n42",
        accessed: "2026-10-27",
        note: {
          es: "Anuncio del premio del 12 de octubre de 1989 en la lista de correo de análisis numérico.",
          en: "Announcement of the award of 12 October 1989 on the numerical analysis mailing list.",
        },
        editorialNote:
          "Leído el 2026-10-27: el premio de 1989 se concede por sus contribuciones a la arquitectura de computadores y al análisis numérico, «in particular for his work on the IEEE floating point arithmetic standards 754 and 854».",
      },
      {
        id: "berkeley-kahan",
        kind: "web",
        title: "William M. Kahan",
        publisher: "UC Berkeley, EECS",
        url: "https://www2.eecs.berkeley.edu/Faculty/Homepages/kahan.html",
        accessed: "2026-10-27",
        editorialNote:
          "Leído el 2026-10-27: fue decisivo en la creación de IEEE 754-1985 y recibió el premio Turing en 1989.",
      },
      {
        id: "goldberg-1991",
        kind: "article",
        title: "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
        author: "David Goldberg",
        publisher: {
          es: "ACM Computing Surveys, vol. 23, n.º 1, pp. 5–48",
          en: "ACM Computing Surveys, vol. 23, no. 1, pp. 5–48",
        },
        year: 1991,
        url: "https://doi.org/10.1145/103162.103163",
        note: {
          es: "Lectura recomendada para profundizar.",
          en: "Recommended further reading.",
        },
        editorialNote:
          "Comprobado en Crossref el 2026-10-27: ACM Computing Surveys, vol. 23, n.º 1, pp. 5–48, marzo de 1991, DOI 10.1145/103162.103163. No sostiene ninguna afirmación del texto.",
      },
      {
        id: "gao-1992",
        kind: "archive",
        title: "Patriot Missile Defense: Software Problem Led to System Failure at Dhahran, Saudi Arabia",
        publisher: {
          es: "U.S. General Accounting Office, informe GAO/IMTEC-92-26",
          en: "U.S. General Accounting Office, report GAO/IMTEC-92-26",
        },
        year: 1992,
        url: "https://www.gao.gov/products/imtec-92-26",
        accessed: "2026-10-27",
        note: {
          es: "Fechado el 4 de febrero de 1992. El apéndice II da el desfase del reloj y del radar según las horas de funcionamiento.",
          en: "Dated 4 February 1992. Appendix II gives the clock and radar offset by hours of operation.",
        },
        editorialNote:
          "Verificado (2026-10-27) en el resumen de la GAO y en una transcripción del texto (cs.nyu.edu): 25 de febrero de 1991, 28 muertos, más de 100 horas en marcha, 24 bits, 0,3433 s y 687 m a las 100 horas (apéndice II), software corregido el 26 de febrero. El PDF de la GAO es un escaneo sin texto.",
      },
      {
        id: "lions-1996",
        kind: "archive",
        title: "ARIANE 5 Flight 501 Failure: Report by the Inquiry Board",
        author: {
          es: "Jacques-Louis Lions (presidente de la comisión)",
          en: "Jacques-Louis Lions (chair of the board)",
        },
        publisher: "ESA / CNES",
        year: 1996,
        url: "https://www-users.cse.umn.edu/~arnold/disasters/ariane5rep.html",
        accessed: "2026-10-27",
        note: {
          es: "Fechado en París el 19 de julio de 1996. El enlace lleva a una copia del texto.",
          en: "Dated Paris, 19 July 1996. The link leads to a copy of the text.",
        },
        editorialNote:
          "La ESA tiene una página oficial del informe (sci.esa.int, «Ariane 501 - Report by Board of Inquiry», 20 de julio de 1996) y la nota de prensa n.º 33-1996, pero solo resumen y enlazan a una dirección antigua. El texto completo verificado está en la copia enlazada (Universidad de Minnesota); se mantiene.",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "coma-flotante",
        title: "¿Por qué 0,1 + 0,2 no da 0,3?",
        subtitle: "Los ordenadores no guardan los decimales que escribimos, sino los más parecidos que caben en binario.",
        description:
          "Un resultado que parece un error y no lo es: cómo guardan los ordenadores los números decimales, qué es la coma flotante y qué pasó cuando nadie tuvo en cuenta sus límites.",
        editorialNote:
          "Publicada el 2026-10-27, tras pasar por revisión; las afirmaciones se verificaron con fuentes en línea al escribir la historia. Auditoría del 2026-10-27 (docs/editorial/2026-10-27-auditoria-historias-sin-publicar.md): resueltos el premio de Kahan (dos fuentes independientes), la referencia de Goldberg y la búsqueda del informe Lions en la ESA. Sin pendientes que impidan publicar; la cita oficial de la ACM no se ha podido leer por bloqueo de acceso.",
        chapters: [
          {
            id: "un-resultado-raro",
            kicker: "Introducción",
            title: "Un resultado que parece un error",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Abre casi cualquier lenguaje de programación y suma 0,1 y 0,2. El resultado no es 0,3.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "En Python, y en cualquier lenguaje que use números de doble precisión, como JavaScript.",
                code: ">>> 0.1 + 0.2\n0.30000000000000004\n>>> 0.1 + 0.2 == 0.3\nFalse",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "No es un fallo del lenguaje ni del procesador. Es la consecuencia de guardar números decimales en un sistema que solo trabaja con potencias de dos, y entenderlo explica desde por qué no se deben comparar decimales con «==» hasta algún accidente grave.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "La documentación de Python lo dice expresamente: es una consecuencia de la propia naturaleza de la coma flotante binaria, no un error de Python ni del código de quien programa.",
                sourceIds: ["python-floating-point"],
              },
            ],
          },
          {
            id: "decimales-que-no-caben",
            kicker: "Fundamentos",
            title: "Decimales que no caben en binario",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En decimal, 1/3 no se puede escribir con un número finito de cifras: 0,3333… sigue para siempre. Solo tienen escritura exacta las fracciones cuyo denominador se descompone en doses y cincos, los factores de 10.",
                  "En binario pasa lo mismo, pero solo con doses. 0,5 es 1/2 y se escribe 0,1 en binario; 0,25 es 0,01. Pero 0,1, que es 1/10, tiene un 5 en el denominador, y en binario se convierte en una secuencia infinita: 0,000110011001100110011…",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Lo que realmente se guarda",
                text: "Como la memoria es finita, el ordenador guarda el número binario más cercano que cabe. En doble precisión, el «0,1» que escribimos se guarda exactamente como 0,100 000 000 000 000 005 551 115 123 125 782 702 118 158 340 454 101 562 5.",
                sourceIds: ["python-floating-point"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Al sumar 0,1 y 0,2 se suman dos aproximaciones, y el resultado se redondea otra vez. Ese total queda un poco por encima del número que el ordenador usa para 0,3, y por eso la comparación falla.",
                ],
              },
            ],
          },
          {
            id: "coma-flotante",
            kicker: "Explora",
            title: "Signo, exponente y mantisa",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Los ordenadores guardan los decimales en coma flotante, una especie de notación científica en binario. Igual que 0,000123 se puede escribir 1,23 × 10⁻⁴, un número binario se guarda como un signo, unas cifras significativas (la mantisa) y un exponente que dice dónde va la coma.",
                  "El estándar IEEE 754 fija cómo se reparten los bits. Los números de doble precisión, los habituales, tienen 64 bits: 1 de signo, 11 de exponente y 52 de mantisa. Para verlo con calma usaremos la media precisión, de 16 bits (1 + 5 + 10), que sigue exactamente las mismas reglas.",
                ],
              },
              {
                type: "floatBits",
                intro:
                  "Elige un número y observa qué bits lo representan, qué valor se guarda de verdad y cuánto se aleja del que querías. También puedes pulsar los bits uno a uno.",
                presets: [
                  { value: "0.1" },
                  { value: "0.5" },
                  { value: "0.2" },
                  { value: "0.3" },
                  { value: "2049" },
                ],
                sum: { a: "0.1", b: "0.2" },
              },
              {
                type: "list",
                items: [
                  "0,5 es una potencia de dos y se guarda sin error. 0,1, 0,2 y 0,3 no: cada uno se convierte en el número de 16 bits más cercano.",
                  "Con solo 11 cifras binarias significativas, la media precisión ni siquiera guarda todos los enteros: 2049 se convierte en 2048. La doble precisión, con 53, llega mucho más lejos, pero tiene el mismo límite en algún punto.",
                  "La suma de abajo es el mismo fenómeno que el del principio, solo que con menos bits y, por tanto, con errores más visibles.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Un estándar para todos",
                text: "IEEE 754 se publicó en 1985 y se revisó en 2008, cuando se añadió la media precisión, y en 2019. William Kahan, su principal impulsor, recibió el premio Turing en 1989.",
                sourceIds: ["higham-2020", "acm-kahan", "na-digest-1989"],
              },
            ],
          },
          {
            id: "redondear-bien",
            kicker: "La regla",
            title: "Redondear bien no es no redondear",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "IEEE 754 exige que la suma, la resta, la multiplicación, la división y la raíz cuadrada den el resultado que se obtendría calculando con precisión infinita y redondeando después al formato de destino. Cada operación comete, como mucho, el error de un redondeo.",
                  "Eso no elimina los errores, pero los hace predecibles: cualquier ordenador que siga el estándar da exactamente el mismo 0,30000000000000004.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "El estándar define los formatos, los resultados de las operaciones básicas y comparaciones, los modos de redondeo, las excepciones y las conversiones entre formatos.",
                sourceIds: ["higham-2020"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Errores que se acumulan",
                text: "Un error de redondeo es diminuto, pero un programa puede hacer miles de millones de operaciones. Según cómo se encadenen, los errores se compensan o se suman. Gran parte del cálculo numérico consiste en ordenar las operaciones para que no crezcan.",
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "De un estándar a dos accidentes",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "ieee-754",
                    date: "1985",
                    title: "Se publica IEEE 754",
                    text: "Un estándar común para la aritmética en coma flotante binaria, con redondeo correcto de las operaciones básicas.",
                    sourceIds: ["higham-2020"],
                  },
                  {
                    id: "kahan",
                    date: "1989",
                    title: "Premio Turing para William Kahan",
                    text: "Se reconoce su trabajo en la aritmética en coma flotante y en el estándar.",
                    sourceIds: ["acm-kahan", "na-digest-1989", "berkeley-kahan"],
                  },
                  {
                    id: "patriot",
                    date: "1991",
                    title: "El Patriot de Dhahran",
                    text: "El 25 de febrero, durante la guerra del Golfo, una batería de misiles Patriot no intercepta un Scud, que cae sobre un cuartel y mata a 28 soldados estadounidenses. La causa es un error al representar 1/10 en binario.",
                    sourceIds: ["gao-1992"],
                  },
                  {
                    id: "ariane",
                    date: "1996",
                    title: "El primer vuelo del Ariane 5",
                    text: "El 4 de junio, el cohete se desvía y se destruye unos 40 segundos después de iniciarse la secuencia de vuelo. La causa es una conversión numérica para la que el valor no cabía.",
                    sourceIds: ["lions-1996"],
                  },
                  {
                    id: "revisiones",
                    date: "2008 y 2019",
                    title: "Revisiones del estándar",
                    text: "En 2008 se añaden, entre otros, los formatos de media precisión (16 bits) y de precisión cuádruple (128 bits).",
                    sourceIds: ["higham-2020"],
                  },
                ],
              },
            ],
          },
          {
            id: "cuando-falla",
            kicker: "Consecuencias",
            title: "Cuando el número no es el que crees",
            blocks: [
              {
                type: "heading",
                text: "El Patriot de Dhahran (1991)",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "El sistema Patriot contaba el tiempo en décimas de segundo y lo convertía a segundos multiplicando por 1/10. Como 1/10 no tiene escritura binaria exacta y el cálculo se hacía con 24 bits, cada conversión arrastraba un pequeño error que crecía con el tiempo de funcionamiento.",
                  "La batería de Dhahran llevaba más de 100 horas en marcha. A esas alturas, según la Oficina de Contabilidad del Gobierno de EE. UU. (GAO), el reloj se había desviado unos 0,34 segundos, suficiente para que el radar buscara el Scud a unos 687 metros de donde estaba. El software corregido llegó a Dhahran el 26 de febrero, un día después.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Un matiz importante",
                text: "El Patriot no usaba coma flotante IEEE 754, sino aritmética de 24 bits en coma fija, con un diseño de los años setenta. Pero el origen del error es el mismo que el de 0,1 + 0,2: el número 1/10 no se puede guardar exactamente en binario.",
                sourceIds: ["gao-1992"],
              },
              {
                type: "heading",
                text: "El Ariane 5 (1996)",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "En su primer vuelo, el sistema de referencia inercial del Ariane 5 intentó convertir un valor de coma flotante de 64 bits en un entero de 16 bits. El valor era demasiado grande para caber, la conversión no estaba protegida y los dos ordenadores de navegación, que ejecutaban el mismo programa, se detuvieron casi a la vez.",
                  "El software se había reutilizado del Ariane 4, cuya trayectoria nunca producía valores tan grandes. Y la función que falló, una alineación que solo tenía sentido antes del despegue, no servía para nada una vez en el aire.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Según la comisión de investigación, presidida por Jacques-Louis Lions, los sistemas de referencia inercial dejaron de funcionar hacia H0 + 36,7 segundos por un error de operando al convertir la variable BH («sesgo horizontal»).",
                sourceIds: ["lions-1996"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Dos fallos, una lección",
                text: "El Patriot es un error de redondeo; el Ariane 5, un desbordamiento: un número que no cabe. Son problemas distintos, pero comparten la misma raíz: el número que guarda la máquina no siempre es el que el programador tiene en la cabeza.",
              },
            ],
          },
          {
            id: "como-vivir-con-ello",
            kicker: "En la práctica",
            title: "Cómo se vive con ello",
            blocks: [
              {
                type: "list",
                items: [
                  "No compares decimales con «==». Comprueba si están lo bastante cerca, con una tolerancia adecuada al problema.",
                  "Para dinero, no uses coma flotante binaria: trabaja con enteros (céntimos) o con tipos decimales, que guardan 0,1 exactamente.",
                  "Ten en cuenta el rango: convertir entre tipos puede desbordar, como en el Ariane 5.",
                  "Desconfía de los resultados que dependen de restar números muy parecidos o de sumar millones de términos: ahí los errores se notan más.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "Dos formas de evitar el problema en Python.",
                code: ">>> import math\n>>> math.isclose(0.1 + 0.2, 0.3)\nTrue\n>>> from decimal import Decimal\n>>> Decimal(\"0.1\") + Decimal(\"0.2\") == Decimal(\"0.3\")\nTrue",
              },
              {
                type: "callout",
                tone: "fact",
                text: "La documentación de Python recomienda math.isclose para comparar valores inexactos y el módulo decimal cuando se necesita una representación decimal exacta, como en contabilidad.",
                sourceIds: ["python-floating-point"],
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
                  "En binario, solo las fracciones con potencias de dos en el denominador tienen escritura exacta; 0,1 no es una de ellas.",
                  "La coma flotante guarda cada número como signo, exponente y mantisa, con un número fijo de bits, y redondea al valor más cercano que cabe.",
                  "IEEE 754 no elimina los errores, pero los hace pequeños y predecibles en cualquier máquina.",
                  "Ignorar esos límites ha tenido consecuencias reales, como en Dhahran en 1991 o en el primer vuelo del Ariane 5.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "floating-point",
        title: "Why doesn't 0.1 + 0.2 equal 0.3?",
        subtitle: "Computers don't store the decimals we type, but the closest ones that fit in binary.",
        description:
          "A result that looks like a bug and isn't: how computers store decimal numbers, what floating point is and what happened when nobody accounted for its limits.",
        editorialNote:
          "Published on 2026-10-27, after review; claims were checked against online sources while writing. Audited on 2026-10-27, as the Spanish version: nothing pending blocks publication.",
        chapters: [
          {
            id: "a-strange-result",
            kicker: "Introduction",
            title: "A result that looks like a bug",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: ["Open almost any programming language and add 0.1 and 0.2. The result is not 0.3."],
              },
              {
                type: "code",
                language: "python",
                caption: "In Python, and in any language that uses double-precision numbers, such as JavaScript.",
                code: ">>> 0.1 + 0.2\n0.30000000000000004\n>>> 0.1 + 0.2 == 0.3\nFalse",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "It is not a fault in the language or the processor. It is what happens when decimal numbers are stored in a system that only works with powers of two, and understanding it explains everything from why you should not compare decimals with “==” to some serious accidents.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Python's documentation says so explicitly: it is in the very nature of binary floating point, not a bug in Python or in the programmer's code.",
                sourceIds: ["python-floating-point"],
              },
            ],
          },
          {
            id: "decimals-that-dont-fit",
            kicker: "Foundations",
            title: "Decimals that don't fit in binary",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In decimal, 1/3 cannot be written with a finite number of digits: 0.3333… goes on forever. Only fractions whose denominator breaks down into twos and fives, the factors of 10, can be written exactly.",
                  "Binary works the same way, but only with twos. 0.5 is 1/2 and is written 0.1 in binary; 0.25 is 0.01. But 0.1, which is 1/10, has a 5 in the denominator, and in binary it becomes an endless sequence: 0.000110011001100110011…",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "What is really stored",
                text: "Since memory is finite, the computer stores the closest binary number that fits. In double precision, the “0.1” we type is stored as exactly 0.100 000 000 000 000 005 551 115 123 125 782 702 118 158 340 454 101 562 5.",
                sourceIds: ["python-floating-point"],
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "Adding 0.1 and 0.2 adds two approximations, and the result is rounded again. That total lands slightly above the number the computer uses for 0.3, which is why the comparison fails.",
                ],
              },
            ],
          },
          {
            id: "floating-point",
            kicker: "Explore",
            title: "Sign, exponent and fraction",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Computers store decimals in floating point, a kind of binary scientific notation. Just as 0.000123 can be written 1.23 × 10⁻⁴, a binary number is stored as a sign, some significant digits (the significand, whose stored part is called the fraction) and an exponent that says where the point goes.",
                  "The IEEE 754 standard sets how the bits are divided. Double-precision numbers, the usual kind, have 64 bits: 1 for the sign, 11 for the exponent and 52 for the fraction. To look at it calmly we will use half precision, with 16 bits (1 + 5 + 10), which follows exactly the same rules.",
                ],
              },
              {
                type: "floatBits",
                intro:
                  "Pick a number and see which bits represent it, which value is really stored and how far it is from the one you wanted. You can also switch the bits one by one.",
                presets: [
                  { value: "0.1" },
                  { value: "0.5" },
                  { value: "0.2" },
                  { value: "0.3" },
                  { value: "2049" },
                ],
                sum: { a: "0.1", b: "0.2" },
              },
              {
                type: "list",
                items: [
                  "0.5 is a power of two and is stored with no error. 0.1, 0.2 and 0.3 are not: each becomes the nearest 16-bit number.",
                  "With only 11 significant binary digits, half precision cannot even store every integer: 2049 becomes 2048. Double precision, with 53, goes much further, but hits the same limit at some point.",
                  "The sum below is the same phenomenon as the one at the start, just with fewer bits and therefore more visible errors.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "One standard for everyone",
                text: "IEEE 754 was published in 1985 and revised in 2008, when half precision was added, and in 2019. William Kahan, its main driving force, received the Turing Award in 1989.",
                sourceIds: ["higham-2020", "acm-kahan", "na-digest-1989"],
              },
            ],
          },
          {
            id: "rounding-right",
            kicker: "The rule",
            title: "Rounding right is not the same as not rounding",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "IEEE 754 requires addition, subtraction, multiplication, division and square root to give the result you would get by computing with infinite precision and then rounding to the target format. Each operation makes, at most, the error of one rounding.",
                  "That does not remove errors, but it makes them predictable: every computer that follows the standard gives exactly the same 0.30000000000000004.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "The standard defines the formats, the results of the basic operations and comparisons, the rounding modes, the exceptions and the conversions between formats.",
                sourceIds: ["higham-2020"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Errors that add up",
                text: "A rounding error is tiny, but a program may perform billions of operations. Depending on how they are chained, the errors cancel out or pile up. Much of numerical computing is about ordering operations so that they don't grow.",
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From a standard to two accidents",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "ieee-754",
                    date: "1985",
                    title: "IEEE 754 is published",
                    text: "A common standard for binary floating-point arithmetic, with correctly rounded basic operations.",
                    sourceIds: ["higham-2020"],
                  },
                  {
                    id: "kahan",
                    date: "1989",
                    title: "Turing Award for William Kahan",
                    text: "His work on floating-point arithmetic and the standard is recognised.",
                    sourceIds: ["acm-kahan", "na-digest-1989", "berkeley-kahan"],
                  },
                  {
                    id: "patriot",
                    date: "1991",
                    title: "The Patriot at Dhahran",
                    text: "On 25 February, during the Gulf War, a Patriot missile battery fails to intercept a Scud, which hits a barracks and kills 28 American soldiers. The cause is an error in representing 1/10 in binary.",
                    sourceIds: ["gao-1992"],
                  },
                  {
                    id: "ariane",
                    date: "1996",
                    title: "Ariane 5's first flight",
                    text: "On 4 June, the rocket veers off course and breaks up about 40 seconds after the flight sequence begins. The cause is a numeric conversion for which the value did not fit.",
                    sourceIds: ["lions-1996"],
                  },
                  {
                    id: "revisions",
                    date: "2008 and 2019",
                    title: "Revisions of the standard",
                    text: "In 2008, half precision (16 bits) and quadruple precision (128 bits) formats are added, among others.",
                    sourceIds: ["higham-2020"],
                  },
                ],
              },
            ],
          },
          {
            id: "when-it-fails",
            kicker: "Consequences",
            title: "When the number isn't the one you think",
            blocks: [
              {
                type: "heading",
                text: "The Patriot at Dhahran (1991)",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "The Patriot system counted time in tenths of a second and converted it to seconds by multiplying by 1/10. Since 1/10 has no exact binary form and the calculation used 24 bits, each conversion carried a small error that grew with operating time.",
                  "The Dhahran battery had been running for over 100 hours. By then, according to the US General Accounting Office (GAO), the clock had drifted by about 0.34 seconds, enough for the radar to look for the Scud about 687 metres from where it was. The corrected software reached Dhahran on 26 February, one day later.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "An important nuance",
                text: "The Patriot did not use IEEE 754 floating point, but 24-bit fixed-point arithmetic, on a 1970s design. Yet the origin of the error is the same as with 0.1 + 0.2: the number 1/10 cannot be stored exactly in binary.",
                sourceIds: ["gao-1992"],
              },
              {
                type: "heading",
                text: "Ariane 5 (1996)",
              },
              {
                type: "paragraphs",
                paragraphs: [
                  "On its first flight, Ariane 5's inertial reference system tried to convert a 64-bit floating-point value into a 16-bit integer. The value was too large to fit, the conversion was unprotected, and both navigation computers, running the same program, stopped almost at once.",
                  "The software had been reused from Ariane 4, whose trajectory never produced such large values. And the function that failed, an alignment that only made sense before lift-off, served no purpose once in the air.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "According to the inquiry board, chaired by Jacques-Louis Lions, the inertial reference systems stopped working at around H0 + 36.7 seconds because of an operand error when converting the variable BH (“horizontal bias”).",
                sourceIds: ["lions-1996"],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "Two failures, one lesson",
                text: "The Patriot was a rounding error; Ariane 5, an overflow: a number that does not fit. They are different problems, but they share the same root: the number the machine stores is not always the one the programmer has in mind.",
              },
            ],
          },
          {
            id: "living-with-it",
            kicker: "In practice",
            title: "How to live with it",
            blocks: [
              {
                type: "list",
                items: [
                  "Don't compare decimals with “==”. Check whether they are close enough, with a tolerance suited to the problem.",
                  "For money, don't use binary floating point: work with integers (cents) or with decimal types, which store 0.1 exactly.",
                  "Mind the range: converting between types can overflow, as on Ariane 5.",
                  "Be wary of results that depend on subtracting very similar numbers or adding millions of terms: that is where errors show most.",
                ],
              },
              {
                type: "code",
                language: "python",
                caption: "Two ways to avoid the problem in Python.",
                code: ">>> import math\n>>> math.isclose(0.1 + 0.2, 0.3)\nTrue\n>>> from decimal import Decimal\n>>> Decimal(\"0.1\") + Decimal(\"0.2\") == Decimal(\"0.3\")\nTrue",
              },
              {
                type: "callout",
                tone: "fact",
                text: "Python's documentation recommends math.isclose for comparing inexact values and the decimal module when an exact decimal representation is needed, as in accounting.",
                sourceIds: ["python-floating-point"],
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
                  "In binary, only fractions with powers of two in the denominator can be written exactly; 0.1 is not one of them.",
                  "Floating point stores each number as sign, exponent and fraction, with a fixed number of bits, and rounds to the nearest value that fits.",
                  "IEEE 754 does not remove errors, but it makes them small and predictable on every machine.",
                  "Ignoring those limits has had real consequences, as at Dhahran in 1991 or on Ariane 5's first flight.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/coma-flotante",
);

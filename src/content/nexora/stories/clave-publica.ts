import { defineContent, storySchema } from "@/lib/content/schema";

/**
 * STATUS: published (2026-10-27). Claims checked against online sources; see
 * docs/editorial/2026-10-27-auditoria-pendientes.md.
 */
export default defineContent(
  storySchema,
  {
    id: "clave-publica",
    category: "ciberseguridad",
    related: ["quien-invento-internet", "cuanto-pesa-un-mensaje", "por-que-binario"],
    sources: [
      {
        id: "diffie-hellman-1976",
        kind: "article",
        title: "New Directions in Cryptography",
        author: "Whitfield Diffie, Martin E. Hellman",
        publisher: {
          es: "IEEE Transactions on Information Theory, vol. IT-22, n.º 6, pp. 644–654",
          en: "IEEE Transactions on Information Theory, vol. IT-22, no. 6, pp. 644–654",
        },
        year: 1976,
        url: "https://ee.stanford.edu/~hellman/publications/24.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Número de noviembre de 1976. El enlace lleva a la copia de la web de Hellman.",
          en: "November 1976 issue. The link leads to the copy on Hellman's website.",
        },
      },
      {
        id: "merkle-1978",
        kind: "article",
        title: "Secure Communications over Insecure Channels",
        author: "Ralph C. Merkle",
        publisher: {
          es: "Communications of the ACM, vol. 21, n.º 4, pp. 294–299",
          en: "Communications of the ACM, vol. 21, no. 4, pp. 294–299",
        },
        year: 1978,
        url: "https://ralphmerkle.com/1974/PuzzlesAsPublished.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Número de abril de 1978. Merkle propuso la idea en un trabajo para el curso CS244 de Berkeley en otoño de 1974; su web conserva la propuesta original.",
          en: "April 1978 issue. Merkle proposed the idea in a project for Berkeley's CS244 course in autumn 1974; his website keeps the original proposal.",
        },
      },
      {
        id: "hellman-2002",
        kind: "article",
        title: "An Overview of Public Key Cryptography",
        author: "Martin E. Hellman",
        publisher: {
          es: "IEEE Communications Magazine, vol. 40, n.º 5 (número del 50.º aniversario), p. 42 y ss.",
          en: "IEEE Communications Magazine, vol. 40, no. 5 (50th anniversary issue), p. 42 ff.",
        },
        year: 2002,
        note: {
          es: "Reedición de un artículo de 1978 con una introducción nueva del autor, en la que propone el nombre «Diffie–Hellman–Merkle».",
          en: "Reprint of a 1978 article with a new introduction by the author, in which he proposes the name “Diffie–Hellman–Merkle”.",
        },
        editorialNote:
          "Verificado (2026-10-27): el pasaje sobre «Diffie-Hellman-Merkle» está en la introducción de 2002 (copia en cs.miami.edu). Volumen y número no confirmados en la fuente consultada; la página inicial (42) sí.",
      },
      {
        id: "rsa-1978",
        kind: "article",
        title: "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems",
        author: "Ronald L. Rivest, Adi Shamir, Leonard Adleman",
        publisher: {
          es: "Communications of the ACM, vol. 21, n.º 2, pp. 120–126",
          en: "Communications of the ACM, vol. 21, no. 2, pp. 120–126",
        },
        year: 1978,
        note: {
          es: "Número de febrero de 1978. Antes circuló como informe técnico del MIT (MIT/LCS/TM-82, abril de 1977).",
          en: "February 1978 issue. It first circulated as an MIT technical memo (MIT/LCS/TM-82, April 1977).",
        },
        editorialNote:
          "Verificado (2026-10-27): fechas del informe y del artículo según las diapositivas de Rivest (people.csail.mit.edu/rivest). Páginas 120–126 no confirmadas en la fuente consultada.",
      },
      {
        id: "gardner-1977",
        kind: "article",
        title: "Mathematical Games: A new kind of cipher that would take millions of years to break",
        author: "Martin Gardner",
        publisher: {
          es: "Scientific American, vol. 237, n.º 2, pp. 120–124",
          en: "Scientific American, vol. 237, no. 2, pp. 120–124",
        },
        year: 1977,
        note: {
          es: "Número de agosto de 1977. El mensaje cifrado del reto (RSA-129) no se descifró hasta 1994.",
          en: "August 1977 issue. The challenge ciphertext (RSA-129) was not broken until 1994.",
        },
      },
      {
        id: "ellis-1970",
        kind: "archive",
        title: "The Possibility of Secure Non-Secret Digital Encryption",
        author: "James H. Ellis",
        publisher: {
          es: "CESG, informe de investigación n.º 3006 (Archivos Nacionales británicos, HW 9/51)",
          en: "CESG Research Report No. 3006 (UK National Archives, HW 9/51)",
        },
        year: 1970,
        url: "https://www.cryptocellar.org/cesg/possnse.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Fechado en enero de 1970. Demuestra que el cifrado sin secreto compartido es posible en principio, con un sistema que el autor reconoce poco práctico.",
          en: "Dated January 1970. Shows that encryption without a shared secret is possible in principle, using a system the author admits is impractical.",
        },
      },
      {
        id: "cocks-1973",
        kind: "archive",
        title: "A Note on “Non-Secret Encryption”",
        author: "Clifford C. Cocks",
        publisher: "CESG",
        year: 1973,
        url: "https://www.cryptocellar.org/cesg/notense.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Fechado el 20 de noviembre de 1973.",
          en: "Dated 20 November 1973.",
        },
      },
      {
        id: "williamson-1974",
        kind: "archive",
        title: "Non-Secret Encryption Using a Finite Field",
        author: "Malcolm J. Williamson",
        publisher: "CESG",
        year: 1974,
        url: "https://cryptocellar.org/cesg/secenc.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Fechado el 21 de enero de 1974.",
          en: "Dated 21 January 1974.",
        },
      },
      {
        id: "ellis-1987",
        kind: "archive",
        title: "The History of Non-Secret Encryption",
        author: "James H. Ellis",
        publisher: "CESG / GCHQ",
        year: 1987,
        url: "https://www.cryptocellar.org/cesg/ellis.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Escrito en 1987 y hecho público en diciembre de 1997.",
          en: "Written in 1987 and made public in December 1997.",
        },
      },
      {
        id: "gchq-ellis",
        kind: "web",
        title: "James Ellis",
        publisher: "GCHQ",
        url: "https://www.gchq.gov.uk/person/james-ellis",
        accessed: "2026-10-27",
        note: {
          es: "Ellis murió el 25 de noviembre de 1997, un mes antes del anuncio público.",
          en: "Ellis died on 25 November 1997, a month before the public announcement.",
        },
      },
      {
        id: "ieee-milestone-pkc",
        kind: "web",
        title: "Milestones: Invention of Public-key Cryptography, 1969–1975",
        publisher: "IEEE / Engineering and Technology History Wiki",
        url: "https://ethw.org/Milestones:Invention_of_Public-key_Cryptography,_1969_-_1975",
        accessed: "2026-10-27",
      },
      {
        id: "singh-1999",
        kind: "book",
        title: "The Code Book",
        author: "Simon Singh",
        publisher: "Fourth Estate",
        year: 1999,
        editorialNote:
          "Sin páginas comprobadas. Ya no se cita en el texto: las fechas del GCHQ se apoyan en los informes originales. Se mantiene como lectura recomendada.",
      },
      {
        id: "levy-2001",
        kind: "book",
        title: "Crypto: How the Code Rebels Beat the Government — Saving Privacy in the Digital Age",
        author: "Steven Levy",
        publisher: "Viking",
        year: 2001,
        editorialNote: "Sin páginas comprobadas. Lo de Merkle se apoya además en su propia web y en el artículo de 1978.",
      },
      {
        id: "shor-1994",
        kind: "article",
        title: "Algorithms for Quantum Computation: Discrete Logarithms and Factoring",
        author: "Peter W. Shor",
        publisher: {
          es: "Actas del 35.º Symposium on Foundations of Computer Science (IEEE), pp. 124–134",
          en: "Proceedings of the 35th Symposium on Foundations of Computer Science (IEEE), pp. 124–134",
        },
        year: 1994,
        note: {
          es: "Santa Fe (Nuevo México), noviembre de 1994. Versión ampliada: arXiv:quant-ph/9508027.",
          en: "Santa Fe (New Mexico), November 1994. Expanded version: arXiv:quant-ph/9508027.",
        },
      },
      {
        id: "rfc-8446",
        kind: "web",
        title: "RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3",
        author: "Eric Rescorla",
        publisher: "RFC Editor",
        year: 2018,
        url: "https://www.rfc-editor.org/rfc/rfc8446",
        accessed: "2026-10-27",
        note: {
          es: "Apartado 1.2: se eliminan los conjuntos de cifrado con RSA y Diffie–Hellman estáticos. Apartado 2: los tres modos de intercambio de claves.",
          en: "Section 1.2: static RSA and Diffie–Hellman cipher suites are removed. Section 2: the three key exchange modes.",
        },
      },
      {
        id: "nist-fips-203",
        kind: "web",
        title: "FIPS 203 — Module-Lattice-Based Key-Encapsulation Mechanism Standard",
        publisher: "National Institute of Standards and Technology (NIST)",
        year: 2024,
        url: "https://csrc.nist.gov/pubs/fips/203/final",
        accessed: "2026-10-27",
        note: {
          es: "Publicado el 13 de agosto de 2024, junto con FIPS 204 y FIPS 205 (firmas).",
          en: "Published on 13 August 2024, together with FIPS 204 and FIPS 205 (signatures).",
        },
      },
      {
        id: "nist-ir-8547",
        kind: "web",
        title: {
          es: "NIST IR 8547 (borrador inicial): Transition to Post-Quantum Cryptography Standards",
          en: "NIST IR 8547 (initial public draft): Transition to Post-Quantum Cryptography Standards",
        },
        publisher: "National Institute of Standards and Technology (NIST)",
        year: 2024,
        url: "https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf",
        accessed: "2026-10-27",
        note: {
          es: "Borrador de noviembre de 2024. Describe la amenaza de «recolectar ahora, descifrar después».",
          en: "November 2024 draft. Describes the “harvest now, decrypt later” threat.",
        },
        editorialNote: "Es un borrador; comprobar si hay versión final antes de la próxima actualización.",
      },
    ],
    translations: {
      es: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "clave-publica",
        title: "¿Cómo compartir un secreto con un desconocido?",
        subtitle: "La idea que permitió cifrar Internet, y que se descubrió dos veces.",
        description:
          "Durante siglos, cifrar un mensaje exigía compartir antes una clave. Cómo la criptografía de clave pública resolvió ese problema y por qué tuvo dos descubrimientos, uno de ellos secreto.",
        editorialNote:
          "Verificada con fuentes en línea el 2026-10-27 (ver docs/editorial/2026-10-27-auditoria-pendientes.md). Correcciones: TLS 1.3 no «exige» Diffie–Hellman (admite claves precompartidas), Merkle se fecha en 1974 y el GCHQ se apoya en sus informes originales. Pendiente: páginas de Singh y Levy, y confirmar volumen y número de Hellman (2002).",
        chapters: [
          {
            id: "el-problema-de-la-llave",
            kicker: "Introducción",
            title: "El problema de la llave",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Cada vez que entras en tu banco por Internet, tu navegador y un servidor que nunca habías visitado acuerdan una clave secreta en una fracción de segundo. Lo hacen a través de una red por la que pasan sus mensajes a la vista de muchos intermediarios.",
                  "Durante siglos eso parecía imposible. Para cifrar un mensaje, el emisor y el receptor tenían que compartir antes una clave, y para compartirla hacía falta un canal seguro: verse en persona, enviar un mensajero o mandar libros de claves en valija.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "El enfoque de esta historia",
                text: "Veremos cómo funciona la idea con números pequeños, que puedes cambiar tú mismo, y quién la descubrió. La respuesta a esto último tiene un giro: hubo dos descubrimientos, y uno de ellos fue secreto durante más de veinte años.",
              },
            ],
          },
          {
            id: "una-sola-llave",
            kicker: "Contexto",
            title: "Una llave para cerrar y abrir",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En el cifrado clásico, llamado simétrico, la misma clave sirve para cifrar y para descifrar, como una llave que cierra y abre el mismo candado. Es rápido y puede ser muy seguro, pero deja un problema sin resolver: cómo hacer llegar la clave al otro lado sin que nadie la intercepte.",
                ],
              },
              {
                type: "list",
                items: [
                  "Si alguien intercepta la clave, puede leer todos los mensajes cifrados con ella.",
                  "Cada pareja que quiera comunicarse necesita su propia clave: en un grupo de 100 personas, eso son 4950 claves distintas.",
                  "No sirve para hablar con alguien a quien no conoces de antes, que es justo lo que ocurre a diario en Internet.",
                ],
              },
            ],
          },
          {
            id: "un-secreto-a-la-vista",
            kicker: "Explora",
            title: "Un secreto a la vista de todos",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "En 1976, Whitfield Diffie y Martin Hellman publicaron un método para que dos personas acuerden una clave hablando solo por un canal público. Se basa en una operación fácil de hacer y muy difícil de deshacer: elevar un número a una potencia y quedarse con el resto de dividir entre un número primo.",
                  "Ana y Bruno acuerdan en público un primo p y una base g. Cada uno elige además un número secreto que no comparte con nadie. Ana envía g elevado a su secreto, módulo p; Bruno hace lo mismo con el suyo. Después, cada uno eleva lo que ha recibido a su propio secreto. Por las propiedades de las potencias, los dos llegan al mismo resultado: esa es la clave compartida.",
                ],
              },
              {
                type: "keyExchange",
                intro:
                  "Mueve los números secretos de Ana y de Bruno. Observa qué viaja por el canal público y comprueba que los dos obtienen siempre la misma clave, aunque esta nunca se envía.",
                prime: 23,
                generator: 5,
                alice: { name: "Ana", secret: 6 },
                bob: { name: "Bruno", secret: 15 },
                eavesdropper: { name: "Eva" },
              },
              {
                type: "callout",
                tone: "fact",
                text: "El método de Diffie y Hellman, publicado en 1976, permite que dos partes acuerden una clave secreta intercambiando solo valores públicos.",
                sourceIds: ["diffie-hellman-1976"],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "¿Y si Eva prueba todos los números?",
                text: "Con p = 23, Eva puede probar los 21 secretos posibles en un instante y descubrir la clave. La seguridad depende de que el primo sea enorme: en la práctica se usan números de miles de bits, o variantes con curvas elípticas, para los que no se conoce ningún método eficiente con ordenadores convencionales. Que no se conozca no demuestra que no exista.",
                sourceIds: ["diffie-hellman-1976"],
              },
            ],
          },
          {
            id: "dos-llaves",
            kicker: "La idea",
            title: "Dos llaves: una para cerrar, otra para abrir",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Diffie y Hellman propusieron algo más ambicioso: un cifrado con dos claves distintas. Una, pública, sirve para cifrar y puede repartirse a cualquiera; la otra, privada, es la única que descifra. Es como repartir candados abiertos que cualquiera puede cerrar, pero solo tú puedes abrir.",
                  "No dieron con un método concreto. Lo encontraron en 1977 tres investigadores del MIT, Ron Rivest, Adi Shamir y Leonard Adleman, cuyo sistema, RSA, se basa en que multiplicar dos primos grandes es fácil, pero descomponer el resultado en sus factores es muy difícil.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Firmar además de cifrar",
                text: "Con RSA, el proceso funciona también al revés: lo que se cifra con la clave privada solo se descifra con la pública. Eso permite firmar digitalmente un mensaje y demostrar quién lo envió.",
                sourceIds: ["rsa-1978"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Martin Gardner presentó RSA al gran público en su columna de Scientific American de agosto de 1977, con un mensaje cifrado como reto para los lectores.",
                sourceIds: ["gardner-1977"],
              },
            ],
          },
          {
            id: "cronologia",
            kicker: "Desarrollo",
            title: "Del secreto de Estado a cada navegador",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "ellis",
                    date: "1969–1970",
                    title: "James Ellis, GCHQ",
                    text: "En la agencia británica de inteligencia de señales, Ellis demuestra que el cifrado sin una clave compartida previamente es posible en teoría. Lo llama «cifrado no secreto».",
                    sourceIds: ["ellis-1970", "ieee-milestone-pkc"],
                  },
                  {
                    id: "cocks",
                    date: "1973",
                    title: "Clifford Cocks, GCHQ",
                    text: "Recién llegado a la agencia, encuentra un método práctico basado en la factorización, equivalente a lo que después sería RSA. Queda clasificado.",
                    sourceIds: ["cocks-1973", "ieee-milestone-pkc"],
                  },
                  {
                    id: "williamson",
                    date: "1974",
                    title: "Malcolm Williamson, GCHQ",
                    text: "Describe un método de intercambio de claves equivalente al que Diffie y Hellman publicarían después. También queda clasificado.",
                    sourceIds: ["williamson-1974", "ieee-milestone-pkc"],
                  },
                  {
                    id: "merkle",
                    date: "1974",
                    title: "Ralph Merkle, Berkeley",
                    text: "En otoño, siendo estudiante, propone en un trabajo de curso un método para acordar una clave por un canal público basado en «puzles». Su artículo no se publica hasta abril de 1978.",
                    sourceIds: ["merkle-1978", "levy-2001"],
                  },
                  {
                    id: "diffie-hellman",
                    date: "1976",
                    title: "Diffie y Hellman, Stanford",
                    text: "Publican «New Directions in Cryptography», con el intercambio de claves y la idea de un cifrado con clave pública.",
                    sourceIds: ["diffie-hellman-1976"],
                  },
                  {
                    id: "rsa",
                    date: "1977–1978",
                    title: "RSA, MIT",
                    text: "Rivest, Shamir y Adleman encuentran un cifrado de clave pública práctico, que también permite firmar. Gardner lo divulga en 1977 y el artículo se publica en 1978.",
                    sourceIds: ["rsa-1978", "gardner-1977"],
                  },
                  {
                    id: "gchq-revela",
                    date: "1997",
                    title: "El GCHQ lo hace público",
                    text: "La agencia británica desclasifica el trabajo de Ellis, Cocks y Williamson. Ellis había muerto semanas antes.",
                    sourceIds: ["ellis-1987", "gchq-ellis"],
                  },
                  {
                    id: "tls-13",
                    date: "2018",
                    title: "TLS 1.3",
                    text: "La versión actual del protocolo que protege las conexiones HTTPS elimina el intercambio de claves con RSA estático. Salvo cuando se reutiliza una clave acordada antes, las dos partes hacen un intercambio Diffie–Hellman efímero, con curvas elípticas o con números primos.",
                    sourceIds: ["rfc-8446"],
                  },
                  {
                    id: "postcuantica",
                    date: "2024",
                    title: "Criptografía poscuántica",
                    text: "El 13 de agosto, el NIST publica sus primeros estándares poscuánticos. Entre ellos está FIPS 203 (ML-KEM), un método para acordar claves que se considera seguro incluso frente a un ordenador cuántico.",
                    sourceIds: ["nist-fips-203"],
                  },
                ],
              },
            ],
          },
          {
            id: "quien-fue-primero",
            kicker: "Debate",
            title: "¿Quién la inventó?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Como ocurrió con Colossus, el secreto militar reescribió la historia. Durante más de veinte años, el mérito público fue de Diffie, Hellman, Merkle y los autores de RSA, sin que nadie fuera de la inteligencia británica supiera que en el GCHQ habían llegado antes a ideas equivalentes.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Primero, pero en secreto",
                text: "El GCHQ llegó antes, pero su trabajo no se publicó ni influyó en el desarrollo público de la criptografía. Para unos, eso no le resta el mérito de haberlo descubierto; para otros, una idea que nadie conoce no cambia la historia de la técnica.",
                sourceIds: ["ellis-1987", "singh-1999"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "¿Diffie–Hellman o Diffie–Hellman–Merkle?",
                text: "El propio Hellman propuso en 2002 llamar al intercambio «Diffie–Hellman–Merkle», para reconocer que Merkle había planteado antes, de forma independiente, cómo acordar una clave en público.",
                sourceIds: ["hellman-2002", "merkle-1978"],
              },
            ],
          },
          {
            id: "hoy",
            kicker: "Impacto",
            title: "Cada vez que ves el candado",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "El candado del navegador indica una conexión HTTPS. Al abrirla, el navegador y el servidor hacen un intercambio de claves como el de Ana y Bruno, pero con números enormes, y el servidor demuestra su identidad con una firma digital. Después, el resto de la conversación se cifra con una clave simétrica, que es mucho más rápida.",
                  "La amenaza a largo plazo son los ordenadores cuánticos. En 1994, Peter Shor describió un algoritmo cuántico capaz de factorizar números y calcular logaritmos discretos de forma eficiente, lo que rompería tanto RSA como Diffie–Hellman. Por eso ya se están desplegando métodos nuevos, basados en problemas matemáticos distintos.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "El algoritmo de Shor (1994) resolvería en un ordenador cuántico suficientemente grande los dos problemas en los que se basan RSA y Diffie–Hellman.",
                sourceIds: ["shor-1994"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "Nadie sabe cuándo habrá ordenadores cuánticos capaces de hacerlo. La preocupación inmediata es que alguien guarde hoy comunicaciones cifradas para descifrarlas en el futuro.",
                sourceIds: ["nist-ir-8547"],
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
                  "El cifrado simétrico exige compartir antes una clave, y ese era su gran problema.",
                  "El intercambio de Diffie y Hellman permite acordar una clave hablando solo en público, gracias a operaciones fáciles de hacer y muy difíciles de deshacer.",
                  "La clave pública separa la llave que cierra de la que abre, y permite también firmar mensajes. RSA fue el primer método práctico publicado.",
                  "El GCHQ británico había llegado antes a ideas equivalentes, pero en secreto; Merkle también había trabajado en ello antes que Diffie y Hellman.",
                  "Hoy protege casi toda la web, y los ordenadores cuánticos obligan a renovarla.",
                ],
              },
            ],
          },
        ],
      },
      en: {
        status: "published",
        updatedAt: "2026-10-27",
        slug: "public-key-cryptography",
        title: "How do you share a secret with a stranger?",
        subtitle: "The idea that made it possible to encrypt the Internet, and that was discovered twice.",
        description:
          "For centuries, encrypting a message meant sharing a key beforehand. How public-key cryptography solved that problem and why it was discovered twice, once in secret.",
        editorialNote:
          "Checked against online sources on 2026-10-27. Same corrections and pending items as the Spanish version.",
        chapters: [
          {
            id: "the-key-problem",
            kicker: "Introduction",
            title: "The key problem",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Every time you log in to your bank online, your browser and a server it has never visited agree on a secret key in a fraction of a second. They do it over a network where their messages pass in plain view of many intermediaries.",
                  "For centuries that seemed impossible. To encrypt a message, sender and receiver had to share a key first, and sharing it required a secure channel: meeting in person, sending a courier or shipping codebooks in a diplomatic bag.",
                ],
              },
              {
                type: "callout",
                tone: "interpretation",
                title: "How this story works",
                text: "We will see how the idea works with small numbers you can change yourself, and who discovered it. The answer to that last question has a twist: it was discovered twice, and one of those discoveries stayed secret for more than twenty years.",
              },
            ],
          },
          {
            id: "one-key",
            kicker: "Context",
            title: "One key to lock and unlock",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In classical encryption, called symmetric, the same key encrypts and decrypts, like a key that locks and unlocks the same padlock. It is fast and can be very secure, but it leaves one problem unsolved: how to get the key to the other side without anyone intercepting it.",
                ],
              },
              {
                type: "list",
                items: [
                  "If someone intercepts the key, they can read every message encrypted with it.",
                  "Every pair of people who want to communicate needs its own key: in a group of 100 people, that is 4,950 different keys.",
                  "It does not work for talking to someone you have never met, which is exactly what happens every day on the Internet.",
                ],
              },
            ],
          },
          {
            id: "a-secret-in-plain-sight",
            kicker: "Explore",
            title: "A secret in plain sight",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "In 1976, Whitfield Diffie and Martin Hellman published a method for two people to agree on a key while talking only over a public channel. It relies on an operation that is easy to do and very hard to undo: raising a number to a power and keeping the remainder after dividing by a prime.",
                  "Alice and Bob publicly agree on a prime p and a base g. Each also picks a secret number they share with no one. Alice sends g raised to her secret, modulo p; Bob does the same with his. Then each raises what they received to their own secret. Thanks to the properties of powers, both reach the same result: that is the shared key.",
                ],
              },
              {
                type: "keyExchange",
                intro:
                  "Move Alice's and Bob's secret numbers. Watch what travels over the public channel and check that both always get the same key, even though it is never sent.",
                prime: 23,
                generator: 5,
                alice: { name: "Alice", secret: 6 },
                bob: { name: "Bob", secret: 15 },
                eavesdropper: { name: "Eve" },
              },
              {
                type: "callout",
                tone: "fact",
                text: "The Diffie–Hellman method, published in 1976, lets two parties agree on a secret key by exchanging only public values.",
                sourceIds: ["diffie-hellman-1976"],
              },
              {
                type: "callout",
                tone: "uncertain",
                title: "What if Eve tries every number?",
                text: "With p = 23, Eve can try all 21 possible secrets in an instant and find the key. Security depends on the prime being huge: in practice, numbers thousands of bits long are used, or variants based on elliptic curves, for which no efficient method is known on conventional computers. Not knowing one does not prove there is none.",
                sourceIds: ["diffie-hellman-1976"],
              },
            ],
          },
          {
            id: "two-keys",
            kicker: "The idea",
            title: "Two keys: one to lock, one to unlock",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "Diffie and Hellman proposed something more ambitious: encryption with two different keys. One, public, encrypts and can be handed to anyone; the other, private, is the only one that decrypts. It is like handing out open padlocks that anyone can snap shut, but only you can open.",
                  "They did not find a concrete method. Three MIT researchers, Ron Rivest, Adi Shamir and Leonard Adleman, found one in 1977: their system, RSA, relies on the fact that multiplying two large primes is easy, but breaking the result back into its factors is very hard.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                title: "Signing as well as encrypting",
                text: "With RSA, the process also works the other way round: what is encrypted with the private key can only be decrypted with the public one. That makes it possible to sign a message digitally and prove who sent it.",
                sourceIds: ["rsa-1978"],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Martin Gardner introduced RSA to the general public in his Scientific American column of August 1977, with an encrypted message as a challenge for readers.",
                sourceIds: ["gardner-1977"],
              },
            ],
          },
          {
            id: "timeline",
            kicker: "Development",
            title: "From state secret to every browser",
            blocks: [
              {
                type: "timeline",
                items: [
                  {
                    id: "ellis",
                    date: "1969–1970",
                    title: "James Ellis, GCHQ",
                    text: "At the British signals intelligence agency, Ellis shows that encryption without a previously shared key is possible in theory. He calls it “non-secret encryption”.",
                    sourceIds: ["ellis-1970", "ieee-milestone-pkc"],
                  },
                  {
                    id: "cocks",
                    date: "1973",
                    title: "Clifford Cocks, GCHQ",
                    text: "Newly arrived at the agency, he finds a practical method based on factoring, equivalent to what would later be RSA. It is classified.",
                    sourceIds: ["cocks-1973", "ieee-milestone-pkc"],
                  },
                  {
                    id: "williamson",
                    date: "1974",
                    title: "Malcolm Williamson, GCHQ",
                    text: "He describes a key exchange method equivalent to the one Diffie and Hellman would later publish. It too is classified.",
                    sourceIds: ["williamson-1974", "ieee-milestone-pkc"],
                  },
                  {
                    id: "merkle",
                    date: "1974",
                    title: "Ralph Merkle, Berkeley",
                    text: "In the autumn, as a student, he proposes in a course project a method based on “puzzles” for agreeing on a key over a public channel. His paper is not published until April 1978.",
                    sourceIds: ["merkle-1978", "levy-2001"],
                  },
                  {
                    id: "diffie-hellman",
                    date: "1976",
                    title: "Diffie and Hellman, Stanford",
                    text: "They publish “New Directions in Cryptography”, with the key exchange and the idea of public-key encryption.",
                    sourceIds: ["diffie-hellman-1976"],
                  },
                  {
                    id: "rsa",
                    date: "1977–1978",
                    title: "RSA, MIT",
                    text: "Rivest, Shamir and Adleman find a practical public-key cipher that can also sign. Gardner popularises it in 1977 and the paper is published in 1978.",
                    sourceIds: ["rsa-1978", "gardner-1977"],
                  },
                  {
                    id: "gchq-reveals",
                    date: "1997",
                    title: "GCHQ goes public",
                    text: "The British agency declassifies the work of Ellis, Cocks and Williamson. Ellis had died weeks earlier.",
                    sourceIds: ["ellis-1987", "gchq-ellis"],
                  },
                  {
                    id: "tls-13",
                    date: "2018",
                    title: "TLS 1.3",
                    text: "The current version of the protocol that protects HTTPS connections removes static RSA key exchange. Except when a previously agreed key is reused, both sides perform an ephemeral Diffie–Hellman exchange, using elliptic curves or prime numbers.",
                    sourceIds: ["rfc-8446"],
                  },
                  {
                    id: "post-quantum",
                    date: "2024",
                    title: "Post-quantum cryptography",
                    text: "On 13 August, NIST publishes its first post-quantum standards. They include FIPS 203 (ML-KEM), a method for agreeing on keys that is believed to be secure even against a quantum computer.",
                    sourceIds: ["nist-fips-203"],
                  },
                ],
              },
            ],
          },
          {
            id: "who-was-first",
            kicker: "Debate",
            title: "Who invented it?",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "As with Colossus, military secrecy rewrote the story. For more than twenty years, public credit went to Diffie, Hellman, Merkle and the RSA authors, while no one outside British intelligence knew that GCHQ had reached equivalent ideas first.",
                ],
              },
              {
                type: "callout",
                tone: "debated",
                title: "First, but in secret",
                text: "GCHQ got there first, but its work was neither published nor influential on the public development of cryptography. For some, that does not take away the merit of the discovery; for others, an idea no one knows about does not change the history of technology.",
                sourceIds: ["ellis-1987", "singh-1999"],
              },
              {
                type: "callout",
                tone: "debated",
                title: "Diffie–Hellman or Diffie–Hellman–Merkle?",
                text: "In 2002, Hellman himself proposed calling the exchange “Diffie–Hellman–Merkle”, to recognise that Merkle had earlier and independently worked out how to agree on a key in public.",
                sourceIds: ["hellman-2002", "merkle-1978"],
              },
            ],
          },
          {
            id: "today",
            kicker: "Impact",
            title: "Every time you see the padlock",
            blocks: [
              {
                type: "paragraphs",
                paragraphs: [
                  "The padlock in your browser signals an HTTPS connection. When it opens, the browser and the server perform a key exchange like Alice and Bob's, but with enormous numbers, and the server proves its identity with a digital signature. After that, the rest of the conversation is encrypted with a symmetric key, which is much faster.",
                  "The long-term threat is quantum computers. In 1994, Peter Shor described a quantum algorithm able to factor numbers and compute discrete logarithms efficiently, which would break both RSA and Diffie–Hellman. That is why new methods, based on different mathematical problems, are already being deployed.",
                ],
              },
              {
                type: "callout",
                tone: "fact",
                text: "Shor's algorithm (1994) would solve, on a large enough quantum computer, the two problems RSA and Diffie–Hellman rely on.",
                sourceIds: ["shor-1994"],
              },
              {
                type: "callout",
                tone: "uncertain",
                text: "No one knows when there will be quantum computers able to do it. The immediate concern is that someone stores encrypted communications today to decrypt them in the future.",
                sourceIds: ["nist-ir-8547"],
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
                  "Symmetric encryption requires sharing a key first, and that was its great weakness.",
                  "The Diffie–Hellman exchange lets two parties agree on a key while talking only in public, thanks to operations that are easy to do and very hard to undo.",
                  "Public-key cryptography separates the key that locks from the key that unlocks, and also makes it possible to sign messages. RSA was the first practical method published.",
                  "Britain's GCHQ had reached equivalent ideas first, but in secret; Merkle had also worked on it before Diffie and Hellman.",
                  "Today it protects almost the entire web, and quantum computers are forcing it to be renewed.",
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "nexora/clave-publica",
);

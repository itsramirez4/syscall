import { defineContent, resourceSchema } from "@/lib/content/schema";
import { z } from "zod";

/**
 * Resource library: the original documents behind Nexora's stories, free to
 * read online, each with a short reading guide in Spanish. Every link and the
 * facts in each description were checked on 2026-10-28
 * (docs/editorial/2026-10-28-auditoria-documentos-originales.md).
 * Approved and published on 2026-10-28.
 */
export const resources = defineContent(
  z.array(resourceSchema),
  [
    {
      id: "sketch-maquina-analitica-1843",
      status: "published",
      type: "original",
      category: "historia-informatica",
      language: "en",
      title: "Sketch of the Analytical Engine, con las notas de Ada Lovelace (1843)",
      description: {
        es: "La traducción que Ada Lovelace publicó en 1843 del artículo de Menabrea sobre la máquina analítica de Babbage, con sus siete notas, de la A a la G, que ocupan más que el propio artículo. En la Nota A compara la máquina con el telar de Jacquard y plantea que podría componer música. La Nota G, la última, desarrolla el cálculo de los números de Bernoulli. Es una transcripción del texto original.",
      },
      source: "Fourmilab (transcripción)",
      url: "https://www.fourmilab.ch/babbage/sketch.html",
      relatedStoryId: "ada-lovelace-primera-programadora",
    },
    {
      id: "first-draft-edvac-1945",
      status: "published",
      type: "original",
      category: "hardware",
      language: "en",
      title: "First Draft of a Report on the EDVAC (1945)",
      description: {
        es: "El informe de John von Neumann que describió un computador con el programa guardado en memoria. Busca el apartado 5.2, donde defiende el sistema binario porque simplifica la multiplicación y la división. Es una transcripción con algunas erratas de reconocimiento de texto.",
      },
      source: "MIT (transcripción)",
      url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/vonNeumann-1945.pdf",
      relatedStoryId: "por-que-binario",
    },
    {
      id: "shannon-1948",
      status: "published",
      type: "original",
      category: "ciencia",
      language: "en",
      title: "A Mathematical Theory of Communication (1948)",
      description: {
        es: "El artículo de Claude Shannon que fundó la teoría de la información. En la introducción presenta el «bit», palabra que atribuye a John W. Tukey. En el apartado 7 estima que la redundancia del inglés ronda el 50 %, y lo ilustra con los crucigramas. El enlace lleva a una reedición con correcciones, que tiene su propia paginación.",
      },
      source: "Bell System Technical Journal (reedición)",
      url: "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf",
      relatedStoryId: "cuanto-pesa-un-mensaje",
    },
    {
      id: "baran-1964",
      status: "published",
      type: "original",
      category: "redes",
      language: "en",
      title: "On Distributed Communications: I. Introduction to Distributed Communications Networks (1964)",
      description: {
        es: "El primero de los once memorandos en los que Paul Baran propuso una red distribuida capaz de seguir funcionando aunque un ataque destruyera parte de sus nodos y enlaces. Compara esa red con las redes centralizadas y jerárquicas. RAND lo ofrece gratis en PDF.",
      },
      source: "RAND Corporation",
      url: "https://www.rand.org/pubs/research_memoranda/RM3420.html",
      relatedStoryId: "quien-invento-internet",
    },
    {
      id: "rfc-675",
      status: "published",
      type: "original",
      category: "redes",
      language: "en",
      title: "RFC 675 — Specification of Internet Transmission Control Program (1974)",
      description: {
        es: "La especificación de TCP que Vint Cerf, Yogen Dalal y Carl Sunshine fecharon en diciembre de 1974. Describe un programa para comunicar procesos a través de redes distintas, lo que el documento llama «internetwork».",
      },
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc675.html",
      relatedStoryId: "quien-invento-internet",
    },
    {
      id: "unix-time-sharing-system-1974",
      status: "published",
      type: "original",
      category: "sistemas-operativos",
      language: "en",
      title: "The UNIX Time-Sharing System (1974)",
      description: {
        es: "El artículo de julio de 1974 en el que Dennis Ritchie y Ken Thompson describieron UNIX. Cuenta que los programas llaman al sistema directamente o con una pequeña biblioteca, y atribuye buena parte del éxito de UNIX a que no se diseñó para cumplir ningún objetivo predefinido. El enlace lleva a la reconstrucción electrónica de Eric A. Brewer.",
      },
      source: "Communications of the ACM (reconstrucción)",
      url: "https://pdos.csail.mit.edu/6.1810/2004/readings/ritchie74unix.pdf",
      relatedStoryId: "llamadas-al-sistema",
    },
    {
      id: "ellis-1970",
      status: "published",
      type: "original",
      category: "ciberseguridad",
      language: "en",
      title: "The Possibility of Secure Non-Secret Digital Encryption (1970)",
      description: {
        es: "El informe de enero de 1970 en el que James Ellis, del servicio británico de cifrado (CESG), demostró que cifrar sin un secreto compartido es posible en principio, con un sistema que él mismo reconoce poco práctico. El trabajo del CESG se mantuvo en secreto hasta diciembre de 1997.",
      },
      source: "CESG / GCHQ",
      url: "https://www.cryptocellar.org/cesg/possnse.pdf",
      relatedStoryId: "clave-publica",
    },
    {
      id: "diffie-hellman-1976",
      status: "published",
      type: "original",
      category: "ciberseguridad",
      language: "en",
      title: "New Directions in Cryptography (1976)",
      description: {
        es: "El artículo de Whitfield Diffie y Martin Hellman, de noviembre de 1976, que propuso en público la criptografía de clave pública y el intercambio de claves que hoy lleva su nombre. El enlace lleva a la copia de la web de Hellman.",
      },
      source: "IEEE Transactions on Information Theory",
      url: "https://ee.stanford.edu/~hellman/publications/24.pdf",
      relatedStoryId: "clave-publica",
    },
    {
      id: "goldberg-1991",
      status: "published",
      type: "guia",
      category: "programacion",
      language: "en",
      title: "What Every Computer Scientist Should Know About Floating-Point Arithmetic (1991)",
      description: {
        es: "La guía clásica, y exigente, de David Goldberg sobre cómo funciona la aritmética de coma flotante y por qué da resultados sorprendentes. Es una reedición revisada del artículo de 1991 que Oracle publica con permiso de la ACM.",
      },
      source: "Oracle (reedición)",
      url: "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
      relatedStoryId: "coma-flotante",
    },
    {
      id: "chm-timeline",
      status: "published",
      type: "referencia",
      category: "historia-informatica",
      language: "en",
      title: "Timeline of Computer History — Computers",
      description: {
        es: "La cronología del Computer History Museum. Recorre las máquinas que se disputan el título de primer computador, como el Z3, el ABC, Colossus, ENIAC y el Manchester Baby.",
      },
      source: "Computer History Museum",
      url: "https://www.computerhistory.org/timeline/computers/",
      relatedStoryId: "primer-computador",
    },
  ],
  "recursos",
);

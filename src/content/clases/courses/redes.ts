import { courseSchema, defineContent } from "@/lib/content/schema";

/**
 * Example course used to build and test the Clases templates.
 * STATUS: draft — not a real published course. Review before publishing.
 */
export default defineContent(
  courseSchema,
  {
    id: "redes",
    category: "redes",
    sources: [
      {
        id: "iso-7498-1",
        kind: "article",
        title: "ISO/IEC 7498-1:1994 — Open Systems Interconnection: The Basic Model",
        publisher: "ISO/IEC",
        year: 1994,
      },
      {
        id: "rfc-1122",
        kind: "web",
        title: "RFC 1122 — Requirements for Internet Hosts: Communication Layers",
        publisher: "IETF",
        year: 1989,
        url: "https://www.rfc-editor.org/rfc/rfc1122",
      },
    ],
    translations: {
      es: {
        status: "draft",
        slug: "redes",
        title: "Fundamentos de redes",
        description: "Cómo se comunican los ordenadores: conceptos básicos, capas y protocolos.",
        level: "inicial",
        editorialNote: "Curso de ejemplo para validar la plantilla. Completar y revisar antes de publicar.",
        modules: [
          {
            id: "conceptos",
            title: "Conceptos básicos",
            lessons: [
              {
                slug: "que-es-una-red",
                title: "¿Qué es una red?",
                summary: "Dispositivos, enlaces y la idea de protocolo.",
                blocks: [
                  {
                    type: "paragraphs",
                    paragraphs: [
                      "Una red de ordenadores es un conjunto de dispositivos conectados que pueden intercambiar datos. Para que esa comunicación funcione, todos deben seguir las mismas reglas: los protocolos.",
                      "Un protocolo define el formato de los mensajes, el orden en que se envían y qué hacer cuando algo sale mal.",
                    ],
                  },
                  {
                    type: "list",
                    items: [
                      "Nodos: los dispositivos que envían o reciben datos.",
                      "Enlaces: el medio que los conecta (cable, fibra, radio).",
                      "Protocolos: las reglas compartidas de comunicación.",
                    ],
                  },
                ],
              },
              {
                slug: "modelo-osi",
                title: "El modelo OSI",
                summary: "Siete capas para describir la comunicación en red.",
                blocks: [
                  {
                    type: "paragraphs",
                    paragraphs: [
                      "El modelo OSI divide la comunicación en siete capas. Cada capa ofrece servicios a la superior y se apoya en la inferior, de modo que cada problema se resuelve en un nivel concreto.",
                    ],
                  },
                  {
                    type: "list",
                    ordered: true,
                    items: [
                      "Física: transmisión de bits por el medio.",
                      "Enlace de datos: tramas entre nodos directamente conectados.",
                      "Red: direccionamiento y encaminamiento entre redes.",
                      "Transporte: comunicación extremo a extremo entre procesos.",
                      "Sesión: gestión del diálogo entre aplicaciones.",
                      "Presentación: representación y codificación de los datos.",
                      "Aplicación: servicios que usan directamente los programas.",
                    ],
                  },
                  {
                    type: "callout",
                    tone: "fact",
                    text: "En la práctica, Internet se basa en la familia de protocolos TCP/IP, que organiza la comunicación en menos capas. El modelo OSI se sigue usando como marco de referencia para explicar y diagnosticar redes.",
                  },
                  {
                    type: "code",
                    language: "text",
                    caption: "Correspondencia aproximada entre OSI y TCP/IP",
                    code: "OSI 7-5  Aplicación, Presentación, Sesión  →  Aplicación\nOSI 4    Transporte                        →  Transporte (TCP, UDP)\nOSI 3    Red                               →  Internet (IP)\nOSI 2-1  Enlace, Física                    →  Enlace",
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  },
  "clases/redes",
);

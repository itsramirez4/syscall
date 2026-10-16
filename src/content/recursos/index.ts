import { defineContent, resourceSchema } from "@/lib/content/schema";
import { z } from "zod";

/**
 * Resource library. These entries point to real, official documentation but
 * stay in "review" until the editorial team confirms the selection.
 */
export const resources = defineContent(
  z.array(resourceSchema),
  [
    {
      id: "mdn-web-docs",
      status: "review",
      type: "documentacion",
      category: "programacion",
      language: "es",
      title: "MDN Web Docs",
      description: {
        es: "Documentación de referencia sobre HTML, CSS, JavaScript y las API de la web.",
        en: "Reference documentation for HTML, CSS, JavaScript and web APIs.",
      },
      source: "Mozilla",
      url: "https://developer.mozilla.org/es/",
    },
    {
      id: "rfc-editor",
      status: "review",
      type: "referencia",
      category: "redes",
      language: "en",
      title: "RFC Editor",
      description: {
        es: "Repositorio oficial de los RFC, los documentos que definen los protocolos de Internet.",
        en: "Official repository of RFCs, the documents that define Internet protocols.",
      },
      source: "IETF / RFC Editor",
      url: "https://www.rfc-editor.org/",
    },
    {
      id: "python-docs",
      status: "review",
      type: "documentacion",
      category: "programacion",
      language: "es",
      title: "Documentación oficial de Python",
      description: {
        es: "Tutorial, referencia del lenguaje y de la biblioteca estándar de Python.",
        en: "Python's tutorial, language reference and standard library reference.",
      },
      source: "Python Software Foundation",
      url: "https://docs.python.org/es/3/",
    },
    {
      id: "chm-timeline",
      status: "review",
      type: "referencia",
      category: "historia-informatica",
      language: "en",
      title: "Timeline of Computer History",
      description: {
        es: "Cronología de la historia de la informática del Computer History Museum.",
        en: "The Computer History Museum's timeline of computing history.",
      },
      source: "Computer History Museum",
      url: "https://www.computerhistory.org/timeline/",
    },
  ],
  "recursos",
);

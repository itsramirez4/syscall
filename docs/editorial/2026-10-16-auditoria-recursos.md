# Auditoría de recursos

> **Sustituida** por [2026-10-28-auditoria-documentos-originales.md](2026-10-28-auditoria-documentos-originales.md): MDN, Python y la portada del RFC Editor se retiraron.

- **Archivo:** `src/content/recursos/index.ts`
- **Estado actual de los cuatro recursos:** `review`. No se han publicado.
- **Fecha de la auditoría:** 2026-10-16

Syscall solo **enlaza** a estos recursos; no reproduce su contenido. Las condiciones de reutilización se documentan por si en el futuro se citan fragmentos o se adaptan materiales.

## 1. MDN Web Docs

| Campo | Resultado |
| --- | --- |
| URL | https://developer.mozilla.org/es/ — responde y lleva a la portada en español. |
| Responsable | Mozilla, con colaboradores de la comunidad. El pie dice «Partes de este contenido son ©1998–2026 de colaboradores individuales de mozilla.org». |
| Idioma | Interfaz en español. **Algunas páginas y enlaces siguen en inglés** (`/en-US/`). |
| Pertinencia | Alta para programación web (HTML, CSS, JavaScript y API web). |
| Reutilización | Texto bajo **CC BY-SA 2.5 o posterior**. Código: CC0 si se añadió desde el 20-08-2010 y MIT si es anterior. La atribución exige título, enlace a la página concreta, «Mozilla Contributors» y descripción de los cambios. Los logotipos y marcas no están licenciados ([fuente](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license)). |
| Estado propuesto | `published` |
| Descripción propuesta | «Documentación de referencia de Mozilla sobre HTML, CSS, JavaScript y las API de la web. Parte del contenido está traducido al español.» |
| Cambio en los datos | Añadir `license: "CC BY-SA 2.5+ (texto)"`. |

## 2. RFC Editor

| Campo | Resultado |
| --- | --- |
| URL | https://www.rfc-editor.org/ — responde y es la portada oficial de la serie RFC. |
| Responsable | RFC Editor, que publica los RFC del IETF, el IRTF, el IAB y el ISE. La propia página dice: «rfc-editor.org is maintained by the Internet Engineering Task Force». |
| Idioma | Inglés (el campo `language: "en"` es correcto). |
| Pertinencia | Alta para redes: son los documentos que definen los protocolos de Internet. Encaja con el curso de redes; por ejemplo, el curso de ejemplo ya cita RFC 1122. |
| Reutilización | Cada RFC remite a BCP 78 y a las *IETF Trust Legal Provisions* (trustee.ietf.org/license-info). El código extraído de un RFC debe llevar la licencia BSD simplificada. **No se ha leído el texto de las Legal Provisions** sobre extractos o traducciones del texto: hay que consultarlo antes de reproducir o traducir fragmentos. Enlazar no plantea problemas. |
| Estado propuesto | `published` |
| Descripción propuesta | «Archivo oficial de los RFC, los documentos técnicos que definen los protocolos y estándares de Internet. En inglés.» |

## 3. Documentación oficial de Python

| Campo | Resultado |
| --- | --- |
| URL | https://docs.python.org/es/3/ — responde. Muestra la versión **3.15.0** (estable); la 3.16 está en desarrollo. |
| Responsable | Python Software Foundation. La página no indica quién mantiene la traducción. |
| Idioma | **Traducción parcial:** la interfaz está en español, pero partes del contenido de portada siguen en inglés. |
| Pertinencia | Alta para programación. Es la referencia oficial del lenguaje. |
| Reutilización | Texto bajo la **PSF License v2**. Ejemplos y código de la documentación bajo **Zero-Clause BSD** (según el pie de página). |
| Estado propuesto | `published` |
| Descripción propuesta | «Documentación oficial de Python: tutorial, referencia del lenguaje y de la biblioteca estándar. Traducción al español en curso.» |
| Cambio en los datos | Añadir `license: "PSF License v2 (texto), 0BSD (ejemplos)"`. |

## 4. Timeline of Computer History (Computer History Museum)

| Campo | Resultado |
| --- | --- |
| URL | https://www.computerhistory.org/timeline/ — responde. Es la portada de la cronología, con 7 categorías; la de computadores reúne 146 entradas. |
| Responsable | Computer History Museum (Mountain View, California). |
| Idioma | Inglés (el campo `language: "en"` es correcto). |
| Pertinencia | Alta para Nexora y la historia de la informática. Además, la historia piloto la usa como fuente. |
| Reutilización | Los términos de uso **prohíben el uso comercial sin permiso escrito** y exigen permiso explícito para cualquier uso que exceda el uso legítimo (*fair use*). No regulan los enlaces entrantes. **Solo enlazar; no reproducir textos ni imágenes sin autorización** ([términos](https://www.computerhistory.org/terms/)). |
| Estado propuesto | `published` |
| Descripción propuesta | «Cronología de la historia de la informática del Computer History Museum, organizada por años y temas. En inglés.» |

## Resumen

| Recurso | URL válida | Pertinente | Estado propuesto | Riesgo de reutilización |
| --- | --- | --- | --- | --- |
| MDN Web Docs | ✅ | ✅ | `published` | Bajo (CC BY-SA si se cita) |
| RFC Editor | ✅ | ✅ | `published` | Bajo al enlazar; revisar las Legal Provisions antes de citar |
| Python docs | ✅ | ✅ | `published` | Bajo |
| CHM Timeline | ✅ | ✅ | `published` | Solo enlazar; nada de reproducir |

**No se ha cambiado ningún estado.** Cambiar `review` → `published` y aplicar las descripciones propuestas requiere tu aprobación. Es una edición de `src/content/recursos/index.ts`.

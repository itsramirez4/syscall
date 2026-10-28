# Auditoría de recursos: documentos originales

- **Archivo:** `src/content/recursos/index.ts`
- **Fecha:** 2026-10-28
- **Estado de los diez recursos:** `review`. No se han publicado.
- **Sustituye a:** la selección de [2026-10-16-auditoria-recursos.md](2026-10-16-auditoria-recursos.md).

## Criterio

Recursos deja de ser un directorio de documentación general y pasa a reunir los **documentos originales en los que se basan las historias de Nexora**, con una guía de lectura en español. Cada recurso lleva `relatedStoryId` y aparece al final de su historia, en el bloque «Lee el original».

- Solo entran documentos que se pueden leer gratis en línea.
- Los documentos están en inglés, pero la descripción, que es lo que aporta Syscall, solo existe en español. Por eso la sección y el bloque no aparecen en la web en inglés.
- Las descripciones solo afirman lo que ya está verificado en las fuentes de cada historia (campos `note` y `editorialNote`) o lo que se ha comprobado en el propio documento en esta auditoría.

## Cambios respecto a la selección anterior

| Recurso | Decisión | Motivo |
| --- | --- | --- |
| MDN Web Docs | Retirado | Syscall no tiene contenido de desarrollo web. Es un enlace genérico que no aporta nada propio. |
| Documentación oficial de Python | Retirado | Mismo motivo. |
| RFC Editor (portada) | Sustituido por el RFC 675 | Mejor un documento concreto que cita «¿Quién inventó Internet?» que la portada del archivo. |
| Timeline of Computer History | Se mantiene | Ahora enlaza a la parte de computadores (`/timeline/computers/`), que es la que cita «¿Cuál fue el primer computador?». |

## Comprobación de enlaces (2026-10-28)

Todos responden con HTTP 200 y se pueden leer sin registro.

| Recurso | Historia | URL | Comprobado |
| --- | --- | --- | --- |
| Sketch of the Analytical Engine (1843) | Ada Lovelace | fourmilab.ch | Transcripción en HTML con las notas A–G. La Nota G es la última y trata de los números de Bernoulli. La Nota A menciona el telar de Jacquard y la composición musical. |
| First Draft of a Report on the EDVAC (1945) | Por qué binario | fab.cba.mit.edu | PDF. Apartado 5.2 según la fuente de la historia. |
| A Mathematical Theory of Communication (1948) | Cuánto pesa un mensaje | people.math.harvard.edu | PDF (reedición). «Bit» y Tukey en la introducción; redundancia de «roughly 50%» y crucigramas en el apartado 7, según la fuente de la historia. |
| On Distributed Communications I (1964) | Quién inventó Internet | rand.org | Página de RAND con descarga gratuita del PDF. Resumen: red distribuida, supervivencia frente a ataques a nodos y enlaces, comparación con redes jerárquicas; primero de once memorandos. |
| RFC 675 (1974) | Quién inventó Internet | rfc-editor.org | Autores y fecha (diciembre de 1974) en la cabecera. El texto usa «internetwork». |
| The UNIX Time-Sharing System (1974) | Llamadas al sistema | pdos.csail.mit.edu | PDF (reconstrucción de Brewer). Contenido según la fuente de la historia. |
| The Possibility of Secure Non-Secret Digital Encryption (1970) | Clave pública | cryptocellar.org | PDF. Contenido según la fuente de la historia. La fecha de 1997 sale de la historia (anuncio público de diciembre de 1997). |
| New Directions in Cryptography (1976) | Clave pública | ee.stanford.edu | PDF en la web de Hellman. |
| What Every Computer Scientist Should Know About Floating-Point Arithmetic (1991) | Coma flotante | docs.oracle.com | La página dice que es una reedición revisada («edited reprint») del artículo de 1991, «reprinted by permission» de la ACM. |
| Timeline of Computer History — Computers | Primer computador | computerhistory.org | Página de la cronología de computadores. |

## Descartados por ahora

Estos documentos encajarían, pero sus enlaces devuelven 403 al acceso automático, así que no se ha podido comprobar que se puedan leer gratis:

- Turing, «On Computable Numbers» (1936): `doi.org/10.1112/plms/s2-42.1.230` (Wiley).
- Turing, «Computing Machinery and Intelligence» (1950): `doi.org/10.1093/mind/LIX.236.433` (Oxford Academic).
- Goldberg (1991) en la ACM Digital Library. Se usa en su lugar la reedición de Oracle.

También se descartó Corbató et al. (1962) sobre CTSS: la transcripción solo está disponible por `http` en un puerto no estándar, y la historia de llamadas al sistema ya tiene el artículo de UNIX.

## Pendiente antes de publicar

- Aprobar o corregir las descripciones (cambiar `status` a `published`).
- Sketch (1843): la fuente de la historia pide verificar la transcripción contra un facsímil. No afecta al enlace, pero conviene saberlo antes de citarla.
- Comprobar a mano los cuatro descartados por si alguno se puede leer gratis.

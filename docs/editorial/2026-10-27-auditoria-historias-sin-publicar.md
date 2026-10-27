# Auditoría de las historias sin publicar (2026-10-27)

Se revisaron los pendientes anotados en las tres historias que no están publicadas: `coma-flotante` (en `review`), `cuanto-pesa-un-mensaje` y `llamadas-al-sistema` (en `draft`). Los datos bibliográficos se comprobaron en Crossref, el registro oficial de DOI, porque varias editoriales (ACM, IEEE) bloquean el acceso automático. No cambia el estado editorial de ninguna historia: la decisión de publicar queda pendiente.

## `coma-flotante` («¿Por qué 0,1 + 0,2 no da 0,3?»)

| Pendiente | Resultado | Fuente |
| --- | --- | --- |
| Cita oficial del premio Turing de Kahan | **Resuelto en lo esencial.** La web de la ACM sigue devolviendo 403. El año (1989) y el motivo (su trabajo en IEEE 754 y 854) se confirman con dos fuentes independientes, que se añaden a la historia | Anuncio de NA Digest del 12 de octubre de 1989 (Jim Demmel); página de Kahan en Berkeley EECS |
| Referencia de Goldberg (1991) | **Resuelto**: vol. 23, n.º 1, pp. 5–48, marzo de 1991 | Crossref, DOI 10.1145/103162.103163 |
| Copia del informe Lions en la web de la ESA | **Sin copia completa en la ESA.** Hay una página oficial («Ariane 501 - Report by Board of Inquiry», sci.esa.int) y la nota de prensa n.º 33-1996, pero solo resumen y enlazan a una dirección antigua. Se mantiene la copia universitaria, que es la que se verificó | sci.esa.int, esa.int |

Sin pendientes que impidan publicar.

## `cuanto-pesa-un-mensaje` («¿Cuánto pesa un mensaje?»)

| Pendiente | Resultado | Fuente |
| --- | --- | --- |
| Volumen y páginas de Nyquist (1924) | **Resuelto**: BSTJ, vol. 3, n.º 2, pp. 324–346. Se añade el DOI | Crossref, 10.1002/j.1538-7305.1924.tb01361.x |
| Volumen y páginas de Hartley (1928) | **Resuelto**: BSTJ, vol. 7, n.º 3, pp. 535–563. Se añade el DOI | Crossref, 10.1002/j.1538-7305.1928.tb01236.x |
| DOI de Huffman (1952) | **Resuelto**: Proceedings of the IRE, vol. 40, n.º 9, pp. 1098–1101, septiembre de 1952 | Crossref, 10.1109/jrproc.1952.273898 |
| Volumen y DOI de Moffat | **Resuelto**: ACM Computing Surveys, vol. 52, n.º 4, pp. 1–35. Publicado en línea el 30 de agosto de 2019; el número impreso es de 2020 | Crossref, 10.1145/3342555 |
| Nota de prensa original de la UCSC | **Resuelto**: «Faculty member David Huffman dies at 74», 8 de octubre de 1999. Sustituye a la copia de la Universidad de Florida, con el mismo texto | news.ucsc.edu |
| Entropía del español | **Resuelto, con cambio de texto.** Guerrero (2012) estima una tasa de entropía de 1,54 bits por carácter y una redundancia del 76,5 % en casi 23 millones de caracteres. El aviso «¿Y el español?» pasa de `uncertain` («no damos una cifra») a `fact`, y explica por qué no es directamente comparable con Shannon: otro método y un alfabeto de unos 93 caracteres | *Revista Colombiana de Estadística*, vol. 35, n.º 3, pp. 425–442 |
| Perfil de Stix (1991) en el original | **Pendiente.** Crossref no lo indexa y no hay copia en línea del original. Sigue leído solo en la reproducción de Pivkina, y el título exacto es dudoso | — |
| Paginación de las citas de Shannon en la revista | **Pendiente, menor.** Crossref confirma la primera parte (vol. 27, n.º 3, pp. 379–423), pero las citas se localizan por apartado en la reedición, no por página de la revista | Crossref, 10.1002/j.1538-7305.1948.tb01338.x |

**Aviso sobre Guerrero:** la versión preliminar en arXiv (0901.4784) daba 0,90 bits por carácter y un 86 % de redundancia, con otros datos. La versión publicada los corrige. Hay que citar siempre la publicada.

Los dos pendientes que quedan son del mismo tipo que los de las historias ya publicadas: exigen la revista en papel y no afectan a ninguna afirmación (la anécdota de Stix ya está marcada como `uncertain`).

## `llamadas-al-sistema` («¿Qué pasa cuando un programa le pide algo al sistema?»)

| Pendiente | Resultado | Fuente |
| --- | --- | --- |
| Leer completo el artículo de CTSS (1962) | **Resuelto**: transcripción del propio Corbató a partir del artículo original del 3 de mayo de 1962. Confirma los tres pasajes que se citaban por extractos. Se añade el enlace | larch-www.lcs.mit.edu/~corbato/sjcc62; Crossref, 10.1145/1460833.1460871 |
| Páginas de Schroeder y Saltzer (1972) | **Resuelto**: CACM, vol. 15, n.º 3, pp. 157–170. Una versión anterior se presentó en el SOSP de 1971 | Crossref, 10.1145/361268.361275 |

La lectura completa del artículo de 1962 obligó a corregir dos pasajes:

- **El simulador frente a CTSS.** La historia decía que el reparto por turnos del simulador era «mucho más simple que el de CTSS». Pero el propio artículo presenta el *round robin* como el plan más directo, con un turno al menos una vez cada «tiempo aproximado de reacción humana» (unas dos décimas de segundo), y propone un algoritmo de varios niveles solo para cuando la máquina se satura. Se corrige la frase y se añade un aviso `fact` («El turno de CTSS»).
- **«Un artículo que se adelantó».** La transcripción incluye una nota entre corchetes de Corbató: por problemas con el cambio de equipo, no fue posible usar el sistema en la 7090 antes del 3 de mayo. El aviso la recoge y cita el artículo además de la biografía de la IEEE.

También se añade el DOI del artículo de Unix (10.1145/361011.361061).

Sin pendientes que impidan publicar.

## Resumen

| Historia | Estado | Pendientes que quedan |
| --- | --- | --- |
| `coma-flotante` | `review` | Ninguno que impida publicar (la cita literal de la ACM no se puede leer por el bloqueo) |
| `cuanto-pesa-un-mensaje` | `draft` | Stix (1991) en el original; paginación de Shannon en la revista |
| `llamadas-al-sistema` | `draft` | Ninguno que impida publicar |

## Publicación

Tras esta auditoría, las tres historias pasaron a `published` el mismo día, en español y en inglés. Los dos pendientes de `cuanto-pesa-un-mensaje` siguen anotados en su `editorialNote`.

## Revisión de los dos pendientes de `cuanto-pesa-un-mensaje`

Se revisaron después de publicar.

| Pendiente | Resultado | Fuente |
| --- | --- | --- |
| Artículo de Stix (1991) | **Corregido.** El título no es «Profile: David A. Huffman», como lo cita Pivkina («Profile» es el nombre de la sección), sino «Encoding the "Neatness" of Ones and Zeroes», y ocupa las pp. 54–58, no «54 y 58». Se añade el DOI. El texto es de pago y no se ha podido leer: las citas siguen procediendo de la reproducción literal de Pivkina, que coincide con el resumen de Moffat | Crossref, 10.1038/scientificamerican0991-54; ficha de scientificamerican.com |
| Paginación de las citas de Shannon | **Resuelto**, en el escaneo original de julio de 1948. La página *n* del PDF es la página 378 + *n* de la revista, comprobado en las cabeceras. Problema fundamental, aspectos semánticos y notas de Nyquist y Hartley: p. 379. «Bit» y Tukey: p. 380. Redundancia del 50 %: pp. 398–399. Crucigramas: p. 399. Método de Fano: p. 403. Ejemplo A, B, C, D: pp. 404–405. Redundancia contra el ruido: p. 414 | archive.org, bstj27-3-379 |

El texto de la historia no cambia: solo la referencia de Stix y las notas editoriales.

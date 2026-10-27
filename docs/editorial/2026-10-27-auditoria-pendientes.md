# Auditoría de las historias pendientes y publicación (2026-10-27)

Se revisaron con fuentes en línea las cuatro historias que no estaban publicadas. Tras corregirlas, las cuatro pasan a `published` en español y en inglés. Quedan pendientes las comprobaciones que exigen consultar libros en papel, como ya ocurría con las tres primeras historias al publicarse.

## `clave-publica` («¿Cómo compartir un secreto con un desconocido?»)

Estaba en `draft` y nunca se había verificado.

| Afirmación | Resultado | Fuente |
| --- | --- | --- |
| Diffie y Hellman, IT-22(6), noviembre de 1976, pp. 644–654 | Confirmado; se añade el enlace a la copia de Hellman | Cabecera del artículo, cr.yp.to |
| Merkle: trabajo de curso en Berkeley (1974), artículo en CACM 21(4), abril de 1978, pp. 294–299 | Confirmado. **Corregido**: el año 1975 no aparece en ninguna fuente; la cronología pasa a «1974» | ralphmerkle.com, reedición del artículo |
| Hellman propone «Diffie–Hellman–Merkle» en 2002 | Confirmado: está en la introducción de la reedición de mayo de 2002 | Copia en cs.miami.edu |
| RSA: informe del MIT (abril de 1977) y CACM (febrero de 1978) | Confirmado | Diapositivas de Rivest |
| Gardner, Scientific American, agosto de 1977, 237(2), pp. 120–124 | Confirmado | Varias fuentes |
| Ellis demuestra la posibilidad teórica (1969–1970) | Confirmado: informe CESG n.º 3006, enero de 1970 | cryptocellar.org, Archivos Nacionales (HW 9/51) |
| Cocks, método equivalente a RSA (1973) | Confirmado: informe del 20 de noviembre de 1973 | cryptocellar.org |
| Williamson, intercambio equivalente a Diffie–Hellman (1974) | Confirmado: informe del 21 de enero de 1974 | cryptocellar.org |
| El GCHQ lo hace público en 1997; Ellis había muerto semanas antes | Confirmado: Ellis murió el 25 de noviembre de 1997, un mes antes del anuncio | GCHQ |
| TLS 1.3 «exige» un intercambio Diffie–Hellman | **Corregido**: elimina RSA y Diffie–Hellman estáticos, pero admite claves precompartidas sin Diffie–Hellman | RFC 8446, apartados 1.2 y 2 |
| El NIST publica en 2024 su primer estándar poscuántico de intercambio de claves | **Precisado**: el 13 de agosto de 2024 publica tres estándares; FIPS 203 (ML-KEM) es el de claves y se «cree» seguro frente a ordenadores cuánticos | NIST CSRC |
| Amenaza de guardar hoy para descifrar mañana | Confirmado; **se cambia la fuente**: FIPS 203 no lo trata, el borrador NIST IR 8547 sí | NIST IR 8547 (borrador, noviembre de 2024) |
| Shor, FOCS 1994, pp. 124–134 | Confirmado | DIMACS, dblp |

Las cronologías del GCHQ citaban a Singh (1999) sin páginas. Ahora se apoyan en los informes originales y en el hito del IEEE, y Singh queda como lectura recomendada.

## `por-que-binario`

| Pendiente | Resultado |
| --- | --- |
| Leibniz (1703) con facsímil | Sin facsímil; se suma una copia del texto con cabecera «Mémoires… 1703» y la descripción de Bauman Rare Books (pp. 85–89). Sigue pendiente un facsímil |
| Leer el «First Draft» original | Comprobado en transcripciones: el apartado 5.2 defiende el uso coherente del binario porque simplifica la multiplicación y la división |
| Páginas de Ceruzzi (IBM 650) y Haigh et al. (ENIAC) | Los datos coinciden en varias fuentes en línea; las páginas siguen pendientes |
| Sustituir Wikipedia en la memoria flash | Sustituida por el glosario de Blocks & Files (MLC: 4 estados; TLC: 8; QLC: 16). No se encontró un glosario oficial de fabricante |
| PAM4 en Ethernet a 400 Gb/s | Confirmado (Synopsys, 2019) |

## `problemas-indecidibles`

- Se confirma en Cambridge Core la «Note on the Entscheidungsproblem» de Church: vol. 1, n.º 1, pp. 40–41, junio de 1936, DOI 10.2307/2269326.
- BB(6) seguía sin resolverse el 2026-10-27, según la wiki de bbchallenge.
- Los dos pasajes de interpretación sin fuente secundaria están marcados como interpretación en el texto.
- Pendiente con el libro en mano: Hilbert y Ackermann (p. 73), la reseña de Church de 1937, Kleene (p. 382) y Davis (p. 70).

## `puede-pensar-una-maquina`

- **Actualizado**: el estudio de Jones y Bergen se publicó en PNAS (vol. 123, n.º 21, e2524472123, mayo de 2026). Se cita esa versión. Se añade un dato que matiza el resultado: sin instrucciones para adoptar una personalidad humana, los modelos bajan al 38 % y al 36 %. También se sustituye la frase sobre lo que «subrayan» los autores por lo que el estudio dice: los interrogadores se fijaron más en el estilo y en rasgos socioemocionales que en la inteligencia.
- **Sustituida** la fuente de AlphaGo–Lee Sedol: Science News (15 de marzo de 2016) en lugar de Wikipedia. Como la crónica no nombra Seúl, el texto dice «Corea del Sur».
- ELIZA: la ACM Digital Library bloquea el acceso automático, pero la referencia coincide en varios registros.
- Pendiente con el libro en mano: las páginas de las citas de Turing y la anécdota de Weizenbaum (pp. 6–7).

## Otras correcciones

- `CONTENT_GUIDE.md` decía que `por-que-binario` estaba en `draft`; ya estaba en `review` y ahora está publicada.
- La cabecera de `por-que-binario` remitía a un archivo inexistente (`2026-10-26-auditoria-binario-clave-publica.md`); ahora remite a este.

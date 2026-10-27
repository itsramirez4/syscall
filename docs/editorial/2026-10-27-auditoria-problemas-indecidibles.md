# Auditoría de «¿Hay problemas que ningún ordenador puede resolver?» (2026-10-27)

Historia `problemas-indecidibles`. Se escribió en borrador el 2026-10-27 y ese mismo día se verificó con fuentes en línea. Pasa a `review` en español y en inglés.

## Resultado por afirmación

| Afirmación | Resultado | Cómo se comprobó |
| --- | --- | --- |
| Hilbert y Ackermann plantean el problema de la decisión (1928) | Confirmado; se añade la p. 73 y la formulación (validez universal) | Suplemento «The Decision Problem» de la entrada de Copeland en la SEP |
| Gödel 1931, Monatshefte 38, pp. 173–198 | Confirmado | Varios catálogos bibliotecarios |
| Church 1936, AJM 58(2), pp. 345–363 | Confirmado; se añade el DOI 10.2307/2371045 | JSTOR, HAL |
| Church resuelve el Entscheidungsproblem en 1936 | Confirmado; se añade como fuente la «Note on the Entscheidungsproblem» (JSL 1, pp. 40–41) | Descripciones de libreros del volumen encuadernado (de segunda mano) |
| Turing 1936: recibido el 28 de mayo y leído el 12 de noviembre; PLMS s2-42, pp. 230–265 | Confirmado | Cabecera impresa del artículo y registros bibliográficos |
| Corrección de Turing en el vol. 43, pp. 544–546 (1937) | Confirmado | Turing Archive (AMT/B/12) y otros registros |
| «Turing demostró después la equivalencia» | **Corregido**: la esbozó en un apéndice añadido el 28 de agosto de 1936; la prueba completa es de 1937 | Comentario sobre Uspensky (arXiv:2008.02773) y otras fuentes |
| Church acuñó «Turing machine» en su reseña de 1937 (JSL 2, pp. 42–43) | Confirmado | SEP (Copeland) y PhilPapers |
| La tesis de Church-Turing no se puede demostrar | **Matizado**: es la opinión más extendida, no un consenso absoluto | SEP |
| Turing demostró la indecidibilidad para máquinas «circle-free» | Confirmado; **se completa** con el problema de la impresión, que es esencialmente equivalente al de la parada | Hamkins y Nenu (2024) |
| El nombre «halting problem» aparece en Davis (1958) | Confirmado (p. 70, teorema 2.2). Davis recordaba haberlo usado en clase desde 1952 | Petzold (2007), Hamkins y Nenu (2024) |
| El argumento autorreferente | **Añadido**: Kleene ya lo da en 1952 (p. 382) | Hamkins y Nenu (2024) |
| Rice 1953, Trans. AMS 74, pp. 358–366 | Confirmado; se añade el DOI | AMS |
| Radó 1962, BSTJ 41(3), pp. 877–884 | Confirmado; se añade el DOI | IEEE Xplore, Mathematical Reviews |
| Matiyasevich 1970, sobre el trabajo de Davis, Putnam y Robinson | Confirmado; **se corrige** el título (el original ruso es «La diofanticidad de los conjuntos enumerables») | Math-Net.ru; Matiyasevich, arXiv:2401.10154 |
| Collatz sigue abierto | Confirmado; se añade Tao (2019/2022) | Forum of Mathematics, Pi |
| Cohen 1987: la detección de virus es indecidible | Confirmado por el resumen. Se había retirado ya que «acuñó el término» | Resumen del artículo y fuentes secundarias |
| BB(5) = 47 176 870, anunciado el 2 de julio de 2024 y verificado en Coq | Confirmado; se cita el artículo arXiv:2509.12337 en lugar de la web | Foro y wiki de bbchallenge, Quanta, arXiv |
| «BB(6) parece fuera de alcance» | **Sustituido** por un aviso `uncertain`: sigue abierto y la máquina Antihydra (junio de 2024) equivale a un problema tipo Collatz | Wiki de bbchallenge (consultada el 2026-10-27) |

## Pendiente antes de publicar

- Cotejar con los originales: Hilbert y Ackermann (p. 73), la reseña de Church de 1937, Kleene (p. 382) y Davis (p. 70).
- Confirmar las páginas de la «Note» de Church en Cambridge Core.
- Buscar una fuente secundaria para dos pasajes de interpretación: la máquina universal como idea del ordenador con programas en memoria y el aviso sobre ordenadores con memoria finita.
- Revisar el estado de BB(6) justo antes de publicar.

## Fuentes consultadas

- Copeland, «The Church-Turing Thesis», SEP: https://plato.stanford.edu/entries/church-turing/
- Hamkins y Nenu, «Did Turing prove the undecidability of the halting problem?»: https://arxiv.org/abs/2407.00680
- Petzold, «Turing and the Halting Problem»: https://charlespetzold.com/blog/2007/11/Turing-Halting-Problem.html
- bbchallenge, anuncio de BB(5): https://discuss.bbchallenge.org/t/july-2nd-2024-we-have-proved-bb-5-47-176-870/237
- bbchallenge, «Determination of the fifth Busy Beaver value»: https://arxiv.org/abs/2509.12337
- bbchallenge wiki, BB(6): https://wiki.bbchallenge.org/wiki/BB(6)
- Matiyasevich, Doklady 191: https://mathnet.ru/eng/dan35274
- Rice 1953 (AMS): https://doi.org/10.1090/S0002-9947-1953-0053041-6
- Radó 1962 (IEEE Xplore): https://ieeexplore.ieee.org/document/6769603
- Tao 2022: https://doi.org/10.1017/fmp.2022.8

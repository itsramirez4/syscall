# Auditoría editorial — «¿Cuál fue el primer computador?»

- **Archivo:** `src/content/nexora/stories/primer-computador.ts`
- **Estado:** `draft`. Se mantiene sin cambios hasta la aprobación editorial.
- **Fecha de la auditoría:** 2026-10-16
- **Imágenes:** la historia no contiene ninguna (no hay `cover` ni bloques `figure`), así que no hay licencias que revisar.

## Alcance y método

Este informe distingue entre tres tipos de comprobación:

- **Fuente primaria consultada:** se ha leído el texto de la fuente.
- **Ficha bibliográfica confirmada:** la obra existe y sus datos son correctos, pero su contenido no se ha leído.
- **Fuente secundaria:** sirve de contraste, pero no se debe citar en la historia.

No se ha accedido al texto completo de ningún libro citado (Ceruzzi, Campbell-Kelly y Aspray, Grier, Copeland, Haigh y otros), por lo que **este informe no aporta números de página de libros**. Solo se dan páginas de documentos que se han leído realmente.

### Fuentes consultadas directamente

| ID | Documento | Qué se ha leído |
| --- | --- | --- |
| A | Computer History Museum, *Timeline of Computer History — Computers*. https://www.computerhistory.org/timeline/computers/ | Entradas 1941 (Z3), 1942 (ABC), 1944 (Colossus), 1946 (ENIAC) y 1948 (Manchester Baby). |
| B | R. Rojas, *Sixty Years of Computation — The Machines of Konrad Zuse*, informe técnico ZIB SC-96-09, 25-03-1996. https://opus4.kobv.de/opus4-zib/files/220/SC-96-09.pdf | Texto completo. Es la versión de trabajo del artículo de *IEEE Annals* de 1997 (fuente `rojas-1997`). **Las páginas citadas son las del informe, no las del artículo publicado.** |
| C | L. J. Shustek, «Programming the ENIAC: an example of why computer history is hard», blog del CHM, 18-05-2016. https://www.computerhistory.org/blog/programming-the-eniac-an-example-of-why-computer-history-is-hard/ | Texto completo. |
| D | Penn Engineering, *Celebrating Penn Engineering History: ENIAC*. https://www.seas.upenn.edu/about/history-heritage/eniac/ | Fecha de anuncio y descripción (vía resumen de búsqueda). |
| E | Resumen de R. Rojas, «How to Make Zuse's Z3 a Universal Computer», *IEEE Annals of the History of Computing* 20(3), 1998, pp. 51–54 (WorldCat, archivo Zuse del ZIB). | Solo el resumen, no el artículo completo. |

### Fichas bibliográficas confirmadas, contenido no leído

| ID en la historia | Comprobado | Corrección necesaria |
| --- | --- | --- |
| `ceruzzi-2003` | MIT Press, 2.ª ed., 2003. | Ninguna. |
| `campbell-kelly-aspray` | 1.ª ed.: Basic Books, 1996. 2.ª ed.: Westview, 2004. 3.ª ed. (con Ensmenger y Yost): 2013/2014. | Fijar la edición consultada. «et al.» solo corresponde a la 3.ª edición. |
| `grier-2005` | Princeton University Press, 2005. | Ninguna. |
| `rojas-1997` | *IEEE Annals of the History of Computing* 19(2), 1997, pp. 5–16. Algunas referencias secundarias dan 5–15. | Añadir volumen, número y páginas. |
| `copeland-2006` | Oxford University Press, 2006 (ed. B. Jack Copeland). | Ninguna. |
| `haigh-priestley-rope-2016` | MIT Press, 2016. | Ninguna. |
| `chm-timeline` | Ver fuente A. | Retirar la nota «pendiente de consulta»: ya está consultada. |

## Afirmaciones, una por una

Leyenda: ✅ respaldada por una fuente consultada · 🟡 respaldada con matices o solo por la ficha bibliográfica · 🔴 hay que corregirla o reformularla · ⚪ no verificada.

### Capítulo «¿Qué es un "computador"?»

| # | Afirmación | Estado | Respaldo y comentario |
| --- | --- | --- | --- |
| 1 | «computador» designaba durante siglos a una persona que calculaba | 🟡 | La editorial de Grier describe el libro como la historia de las personas que hacían cálculos científicos a mano durante unos 200 años, desde 1758. **No se ha verificado la página.** «Durante siglos» exagera ligeramente: el libro cubre unos dos siglos. |
| 2 | El uso para personas «se mantuvo hasta mediados del siglo XX» | ⚪ | Es plausible (el libro llega hasta los computadores electrónicos), pero no se ha comprobado en el texto. Pendiente de verificar con la obra. |
| 3 | Las cuatro propiedades que «suelen» usar los historiadores | 🟡 | Es una **síntesis editorial**, no un consenso documentado. Rojas (B, p. 20) propone otro criterio, el **juego de instrucciones** (salto condicional, direccionamiento indirecto), y rechaza el de programa almacenado interno frente a externo. Reformular (ver R1). |

### Capítulo «Cinco máquinas, una década» (cronología)

| # | Afirmación | Estado | Respaldo y comentario |
| --- | --- | --- | --- |
| 4 | Z3, 1941, Konrad Zuse, Berlín | ✅ | A (1941); B p. 2: «ready and operational in 1941». La presentación del 12-05-1941 solo aparece en fuentes secundarias. |
| 5 | Z3 electromecánico, de relés | ✅ | A: 2.300 relés; B p. 1: «electromechanical relays». **Discrepancia:** las fuentes secundarias dan unos 2.600 relés. La historia no da cifra; mantenerlo así. |
| 6 | Z3 programado mediante cinta perforada | ✅ | B p. 1 y p. 5: «punched tape», leída secuencialmente. Las fuentes secundarias precisan que era película de 35 mm perforada. |
| 7 | Z3 destruido en un bombardeo en 1943 | ✅ | A: «destroyed in a bombing raid on Berlin in late 1943». Algunas fuentes secundarias fechan el bombardeo el 21-12-1943 (sin verificar). |
| 8 | ABC, 1942, Atanasoff y Berry, Iowa State College | ✅ | A (1942, construido 1939–1942, prototipo en 1939). **Discrepancia sobre el inicio:** Iowa State da 1937, 1939 o 1942 según el departamento que lo cuente. |
| 9 | ABC con válvulas de vacío, para sistemas de ecuaciones lineales | ✅ | B p. 20: «special purpose machine for Gauss elimination»; B p. 21, tabla 3: «electronic». |
| 10 | ABC no era programable | 🟡 | Coincide con B (máquina de propósito específico). Matiz que falta: varias fuentes indican que **nunca llegó a funcionar de forma plenamente fiable**. Valorar si se añade. |
| 11 | Colossus, 1943–1944, Tommy Flowers y equipo | 🟡 | A lo sitúa en 1944 («First Colossus operational»). El prototipo funcionó en Dollis Hill en diciembre de 1943 (fuentes secundarias). Recomendado: **«1944»**, o mantener «1943–1944» explicando el criterio. |
| 12 | Colossus para el criptoanálisis de comunicaciones alemanas | ✅ | A: diseñado para romper los cifrados Lorenz. |
| 13 | Colossus «se configuraba mediante interruptores y conexiones» | 🟡 | Es correcto (clavijas e interruptores), pero incompleto. A destaca que leía cinta de papel perforada con el texto cifrado. Ver R4. |
| 14 | ENIAC, 1945–1946, Eckert y Mauchly, Universidad de Pensilvania | ✅ | A; B p. 1: construido desde mayo de 1943 hasta 1945, primer problema en diciembre de 1945, presentado en febrero de 1946. |
| 15 | ENIAC «electrónica, programable y de propósito general» | 🟡 | Penn (D) la llama «first general-purpose electronic computer». **Discrepancia:** Rojas (B, p. 20) sostiene que el ENIAC «was not even programmable through software», que estaba cableado en forma de flujo de datos y que el salto condicional era limitado. «Programable» y «de propósito general» dependen de la definición. Ver R2. |
| 16 | ENIAC se programaba reconfigurando cables e interruptores | ✅ | A: «panel-to-panel wiring and switches»; C. |
| 17 | ENIAC presentado públicamente en febrero de 1946 | ✅ | A, B y D. **Discrepancia menor:** D y otras fuentes dan el 14 de febrero; algunas, el 15. La historia dice solo «febrero»; mantener. |
| 18 | Manchester Baby, 1948, Universidad de Mánchester | ✅ | A: primer programa el 21-06-1948, de Kilburn, con 17 instrucciones; constructores Williams, Kilburn y Tootill (A escribe «Toothill», una errata del CHM). |
| 19 | Construida para probar una memoria electrónica | ✅ | A: el tubo de Williams. |
| 20 | «Se considera la primera en ejecutar un programa almacenado en su memoria electrónica» | 🟡 | A: «first program in history to run on a digital, electronic, stored-program computer». **Discrepancia:** Haigh, Priestley y Rope (vía C) documentan un programa en el ENIAC modificado desde el 12-04-1948, nueve semanas antes, aunque desde memoria de solo lectura. La formulación «en su memoria electrónica» es precisa y defendible, porque el ENIAC usaba tablas de funciones de interruptores. Conviene mencionarlo para no presentar la primacía como indiscutida. |

### Capítulo «Elige tu definición» (explorador)

| # | Clasificación | Estado | Comentario |
| --- | --- | --- | --- |
| 21 | Z3 · propósito general = «con matices» | ✅ | La nota es correcta y la discrepancia es real, incluso del mismo autor. Rojas 1996/97 (B p. 5): «The Z3 is therefore no universal computer in the sense of Turing». Rojas 1998 (E): universal **en principio**, simulando saltos con aritmética. **La fuente citada (`rojas-1997`) respalda la postura contraria a la de la nota.** Añadir la fuente de 1998 (R3). |
| 22 | Z3 · programable = sí | ✅ | B: programa externo en cinta. |
| 23 | ABC · todo «no» salvo electrónico | ✅ | B pp. 20–21. |
| 24 | Colossus · programable = «con matices» | ✅ | Es justo: clavijas e interruptores, propósito específico. Las fuentes secundarias discrepan (desde «primer computador programable electrónico» hasta «procesador de señal de propósito específico»). |
| 25 | ENIAC · programable = sí; propósito general = sí | 🟡 | Ver #15. Rojas los discutiría. Recomendado: «programable = con matices» o una nota explícita. |
| 26 | ENIAC · programa almacenado = «con matices» | ✅ | C lo respalda explícitamente: el propio Shustek dice que es su opinión y que la cuestión se discute. |
| 27 | Manchester Baby · los cuatro criterios = sí | ✅ | A; B p. 21 (Rojas la considera la primera que cumple su definición de computador universal, aunque sin direccionamiento indirecto). |

> **Limitación técnica:** las notas del explorador no admiten `sourceIds` en el esquema actual, así que estas clasificaciones no enlazan a sus fuentes. Recomendado: añadir `sourceIds` opcional a `machines[]` (cambio de esquema pequeño).

### Capítulo «Secretos, patentes y reputaciones»

| # | Afirmación | Estado | Comentario |
| --- | --- | --- | --- |
| 28 | Colossus se mantuvo en secreto durante décadas | ✅ | A: «its existence was not made public until the 1970s». |
| 29 | En 1973, una sentencia en EE. UU. invalidó la patente del ENIAC | ✅ | A (1942/ABC): la disputa se resolvió en 1973. Fuentes secundarias concordantes: *Honeywell, Inc. v. Sperry Rand Corp.*, juez Earl R. Larson, Tribunal de Distrito de Minnesota, 19-10-1973, no apelada. **No se ha consultado la sentencia original** ni verificado su referencia en el repertorio. |
| 30 | La sentencia «reconoció la influencia del trabajo previo de Atanasoff» | 🟡 | La sentencia (según fuentes secundarias) va más allá: dice que Eckert y Mauchly *derivaron* la materia de Atanasoff. La formulación actual es prudente y aceptable. La fuente citada (`ceruzzi-2003`) no se ha verificado: conviene citar la sentencia o el CHM (A). |
| 31 | El alcance de la decisión «sigue siendo objeto de discusión» | ✅ | Fuentes secundarias recogen la objeción de Campbell-Kelly: la sentencia no implica que Eckert y Mauchly no inventaran *el ENIAC*. El tono `debated` es adecuado. |
| 32 | Las fechas de finalización varían según la fuente | ✅ | Queda confirmado en este mismo informe: Colossus 1943/1944, ENIAC 14/15 de febrero, ABC 1937/1939–1942. |

### Capítulo «Lo que nos llevamos»

| # | Afirmación | Estado | Comentario |
| --- | --- | --- | --- |
| 33 | No existe un único «primer computador» | ✅ | Es la tesis de la historia. Rojas (B, p. 21) coincide: «a collective achievement encompassing two continents and twelve years». |
| 34 | «El concepto de programa almacenado es la base de los ordenadores que usamos hoy» | 🟡 | Es consenso amplio, pero C muestra que el término se usa con significados distintos (Haigh propone «modern code paradigm»). Ver R5. |

## Discrepancias entre especialistas (resumen)

1. **El criterio de «computador».** Rojas defiende el juego de instrucciones (salto condicional y direccionamiento indirecto). Otros autores ponen el acento en el programa almacenado, y Haigh *et al.* en el «paradigma de código moderno».
2. **¿Era universal el Z3?** Rojas 1996/97 dice que no; Rojas 1998, que sí en principio.
3. **El ENIAC: programable y de propósito general.** Penn y Burks lo afirman; Rojas lo discute.
4. **La primacía del programa almacenado.** El Manchester Baby (junio de 1948) se disputa con el ENIAC modificado (abril de 1948, desde memoria de solo lectura).
5. **Colossus.** Las etiquetas van desde «primer computador electrónico programable» hasta «máquina de propósito específico».
6. **El juicio de 1973.** Hay acuerdo en su efecto jurídico y discusión sobre su lectura histórica.

## Datos todavía no verificados

- Las afirmaciones #1 y #2 en el texto de Grier, con su página.
- Todo lo que la historia atribuye a `ceruzzi-2003` y `campbell-kelly-aspray` (#8, #14, #20, #30): ninguna página comprobada.
- La afirmación #11 en Copeland (fechas de Colossus).
- La sentencia de 1973 en su fuente original.
- El artículo publicado de Rojas 1997: solo se ha leído el informe previo de 1996; la paginación es distinta.
- El artículo completo de Rojas 1998: solo se ha leído el resumen.

## Reformulaciones propuestas (no aplicadas)

- **R1 — Capítulo 2.** Cambiar «los historiadores suelen fijarse en cuatro propiedades» por: «Para comparar estas máquinas, en esta historia usaremos cuatro propiedades. No son las únicas posibles: algunos especialistas prefieren otros criterios, como el repertorio de instrucciones».
- **R2 — Cronología, ENIAC.** Cambiar «Electrónica, programable y de propósito general» por: «Electrónica y de propósito general según muchos historiadores, aunque otros señalan que se "programaba" recableando y que sus saltos condicionales eran limitados».
- **R3 — Explorador, Z3.** Mantener la nota y añadir la fuente: R. Rojas, «How to Make Zuse's Z3 a Universal Computer», *IEEE Annals of the History of Computing* 20(3), 1998, pp. 51–54. Precisar que el propio Rojas había sostenido lo contrario en 1997.
- **R4 — Cronología, Colossus.** Añadir: «leía el texto cifrado desde cinta de papel perforada». Valorar si se cambia la fecha a «1944».
- **R5 — Resumen.** Cambiar «El concepto de programa almacenado es la base…» por: «La idea de guardar el programa en una memoria electrónica, junto a los datos, está en la base de los ordenadores actuales».
- **R6 — Fuentes.** Añadir la fuente de 1998, completar volumen y páginas de `rojas-1997`, fijar la edición de Campbell-Kelly y retirar la nota de `chm-timeline`.
- **R7 — Callout del juicio.** Citar el CHM (A) además de, o en lugar de, `ceruzzi-2003` mientras no se verifique la página de Ceruzzi.

## Recomendación

Mantener **`draft`**. Para pasar a `review` hacen falta tres cosas:

1. Aprobar o ajustar R1–R7.
2. Verificar con el libro en mano las afirmaciones ⚪ y las 🟡 que dependen de fichas no leídas.
3. Decidir si se cambia el esquema para que el explorador pueda citar fuentes.

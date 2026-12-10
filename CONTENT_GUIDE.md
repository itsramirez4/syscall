# Guía de contenido

El contenido son archivos TypeScript versionados en `src/content/`. Cada archivo pasa por `defineContent(schema, data, label)`. Si algo no cumple el esquema, `next dev` y `next build` fallan con un error que indica la ruta exacta del campo:

```text
[contenido] «nexora/primer-computador» no es válido:
✖ Invalid input: expected string, received undefined
  → at translations.es.title
```

Esquemas: [`src/lib/content/schema.ts`](src/lib/content/schema.ts).

## Estados editoriales

| Estado | Público | En vista previa |
| --- | --- | --- |
| `draft` | No | Sí, con aviso |
| `review` | No | Sí, con aviso |
| `published` | **Sí** | Sí |
| `archived` | No | Sí, con aviso |

- El estado se define **por idioma** (`translations.es.status`), así que una traducción puede ir por detrás.
- El contenido no publicado no aparece en catálogos, sitemap ni metadatos indexables. Su URL devuelve 404.
- **Vista previa:** en `npm run dev` está activa por defecto. Puedes forzarla con `SYSCALL_CONTENT_PREVIEW=true` (añade `noindex` a todo el sitio).

## Nueva historia de Nexora

1. Crear `src/content/nexora/stories/<id>.ts`, usando `primer-computador.ts` como plantilla.
2. Registrarla en `src/content/nexora/index.ts`.
3. Campos principales:
   - `id`: identificador estable (no cambia aunque cambie el título).
   - `category`: una de `src/content/categories.ts`.
   - `related?`: hasta tres `id` de otras historias, en orden, que se sugieren al final en «Sigue leyendo». Se rechazan los `id` que no existen, los repetidos y la propia historia. Si hay menos de tres, o alguna no es visible en ese idioma, se completa con historias de la misma categoría y después con las que siguen en el catálogo.
   - `sources[]`: fuentes con `id`, `kind`, `title` y, opcionalmente, `author`, `publisher`, `year`, `url`, `note` y `editorialNote`. Ver «Notas de las fuentes».
   - `translations.<locale>`: `status`, `slug` (kebab-case ASCII, estable), `title`, `description` (máx. 220 caracteres, se usa en metadatos), `subtitle?`, `updatedAt` (AAAA-MM-DD; obligatorio al publicar, porque fecha la entrada del feed: cámbialo solo con una revisión real, ya que los lectores de feeds pueden volver a mostrar la historia como actualizada), `editorialNote?` (solo visible en vista previa) y `chapters[]`.
4. Cada capítulo tiene `id` (ancla), `title`, `kicker?` y `blocks[]`.

El tiempo de lectura se calcula automáticamente (unas 200 palabras por minuto) salvo que se defina `estimatedMinutes`.

### Bloques disponibles

| Tipo | Dónde | Uso |
| --- | --- | --- |
| `paragraphs` | historias y lecciones | Texto narrativo. |
| `heading` | ambas | Subtítulo dentro de un capítulo. |
| `list` | ambas | Lista (`ordered?`). |
| `callout` | ambas | Aviso con **estado epistémico** (`tone`): `fact`, `interpretation`, `debated` o `uncertain`. Admite `sourceIds`. |
| `code` | ambas | Código con `language` y `caption?`. |
| `figure` | ambas | Imagen con **`credit` y `license` obligatorios**. |
| `timeline` | historias | Cronología con hitos (`date`, `title`, `text`, `sourceIds?`). |
| `definitionExplorer` | historias | Comparador interactivo de criterios × elementos (`yes` / `partial` / `no`). Incluye siempre una tabla estática equivalente. Cada máquina debe tener un valor para **todos** los criterios y **solo** para ellos: una clave que falte, sobre o esté mal escrita en `meets` es un error de validación que nombra la máquina y el criterio. Los IDs de criterios y de máquinas no pueden repetirse. |
| `bits` | historias | Fila de bits que el lector enciende y apaga para ver el número que forman (`width` de 1 a 16, `initial` y `presets?` con `label` y `bits`). Cada patrón debe tener exactamente `width` cifras 0 o 1. Sin JavaScript muestra el patrón inicial con su valor y sin controles. |
| `keyExchange` | historias | Intercambio de claves Diffie–Hellman con números pequeños: `prime` (primo, hasta 997), `generator` (raíz primitiva de `prime`), `alice` y `bob` (`name` y `secret`, entre 1 y `prime` − 2) y `eavesdropper` (`name`). La validación comprueba que el primo lo sea y que el generador sea raíz primitiva. Sin JavaScript muestra el ejemplo completo sin controles. |
| `turingMachine` | historias | Máquina de Turing que el lector ejecuta paso a paso: `start` (estado inicial), `maxSteps` (límite de la demostración, hasta 500), `rules[]` (`state`, `read`, `write`, `move` `L`/`R`/`N`, `next`) e `inputs[]` (`tape` y `label?`; la primera se muestra al cargar). Los símbolos son un carácter ASCII visible y `_` es la casilla vacía. El cabezal empieza en el primer símbolo de la entrada, y la máquina se detiene cuando ninguna regla corresponde a su estado y al símbolo leído. La validación rechaza dos reglas para el mismo estado y símbolo, y un estado inicial sin reglas. Sin JavaScript muestra la tabla de reglas, la cinta inicial y el resultado con la primera entrada. |
| `floatBits` | historias | Número en coma flotante de media precisión (16 bits: signo, exponente y mantisa) cuyos bits el lector enciende y apaga. `presets[]` son números decimales escritos como en código, con punto (`value: "0.1"`, `label?`); el primero se muestra al cargar. Para cada uno se ve el valor guardado exacto y el error de redondeo. `sum?` (`a`, `b`) añade el ejemplo de la suma calculada en media precisión frente al resultado guardado directamente. La validación rechaza comas, exponentes y valores fuera de ±65 504. La aritmética está en `src/lib/math/half.ts`. Sin JavaScript muestra el primer ejemplo sin controles. |
| `huffman` | historias | Codificación de Huffman de un mensaje que el lector escribe o elige: frecuencia y código de cada símbolo, el mensaje codificado y su tamaño a 8 bits por carácter, con el código fijo más corto, con Huffman y en el límite de Shannon (entropía). `presets[]` (`text` y `label?`); el primero se muestra al cargar. Cada texto es una sola línea, sin caracteres de control, de hasta 120 caracteres. El código es determinista (el servidor y el navegador dan el mismo) y está en `src/lib/math/huffman.ts`. Sin JavaScript muestra el primer ejemplo sin campo de texto ni botones. |
| `scheduler` | historias | Procesos que comparten una CPU por turnos (*round robin*). `processes[]` (de 2 a 4, con `name` único de hasta 12 caracteres y `program`), `quanta[]` (duraciones del turno que puede elegir el lector, de 1 a 8 ticks, sin repetir; la primera se muestra al cargar) e `ioTicks` (de 1 a 8). Cada programa es una cadena de pasos: «c» calcula un tick y «s» es una llamada al sistema que pasa un tick en modo núcleo y deja el proceso esperando al disco `ioTicks` ticks; debe terminar en «c» y tener como mucho 16 pasos. El lector avanza tick a tick y lee qué decide el núcleo. El simulador está en `src/features/nexora/story/scheduling.ts`. Sin JavaScript muestra el reparto completo con el primer turno y su resumen. |

Para crear un bloque narrativo nuevo:

1. Añadir su esquema a `storyBlockSchema`.
2. Crear el componente en `src/features/nexora/story/`, con la lógica en una función pura aparte (en el mismo directorio o en `src/lib/math/`) y con las piezas compartidas de `Interactive.tsx` (`useHydrated`, `NoScriptNotice`, `Intro`, `Choices`, `interactive.button` e `interactive.scroll` para las tablas anchas). Ver «Mejora progresiva» en [ARCHITECTURE.md](ARCHITECTURE.md).
3. Añadir su `case` en `StoryBlocks.tsx`, sus textos de interfaz en cada diccionario y pruebas unitarias y E2E (con y sin JavaScript, en móvil y en inglés).

## Notas de las fuentes

| Campo | Para quién | Dónde aparece |
| --- | --- | --- |
| `note` | El lector | Se publica en la lista de fuentes. Redáctala como texto público. Puede ser una cadena (todos los idiomas) o un objeto por idioma (`{ es, en }`), igual que `title`, `author` y `publisher` (ver [I18N.md](I18N.md)). |
| `editorialNote` | El equipo editorial | **Nunca en la web pública.** Fuera de la vista previa, los cargadores (`getStories`, `getCourses`) eliminan el campo de los datos con `withoutEditorialNotes` (`src/lib/content/editorial.ts`), así que no llega ni al HTML ni al payload enviado al navegador. En vista previa aparece etiquetado como «Nota editorial (solo vista previa)». |

Lo mismo vale para el `editorialNote` de cada traducción de una historia o un curso, y para cualquier `editorialNote` que el esquema admita en el futuro en una estructura anidada: la eliminación es recursiva. No hay que poner en `note` nada interno, como pendientes, dudas o tareas: una prueba lo comprueba.

Las referencias `sourceIds` de los avisos, la cronología y las lecciones de los cursos deben apuntar a fuentes declaradas en la misma historia o curso.

## Rigor (obligatorio)

- No inventar citas, fechas, testimonios, fotografías ni referencias.
- Las referencias `sourceIds` deben apuntar a fuentes declaradas; el esquema lo comprueba.
- Usar `callout` para distinguir hechos documentados, interpretaciones, cuestiones debatidas e incertidumbres.
- Toda imagen debe indicar su procedencia y licencia.
- Antes de pasar a `review`, comprobar cada afirmación contra las fuentes citadas, anotando la página o URL concreta.

### Estado de las historias

Las tres historias (`primer-computador`, `quien-invento-internet` y `ada-lovelace-primera-programadora`) están en **`published`** desde el 2026-10-26, en español y en inglés, tras una revisión contra fuentes consultadas en línea. Quedan comprobaciones pendientes con el libro en mano: páginas de varias obras, la sentencia de 1973, Bromley (p. 197) y otras. Están anotadas en el `editorialNote` de cada historia y en `docs/editorial/2026-10-26-auditoria-historias.md`.

Las otras cuatro (`por-que-binario`, `clave-publica`, `problemas-indecidibles` y `puede-pensar-una-maquina`) están en **`published`** desde el 2026-10-27, en los dos idiomas, tras verificarlas con fuentes en línea (`docs/editorial/2026-10-27-auditoria-problemas-indecidibles.md` y `docs/editorial/2026-10-27-auditoria-pendientes.md`). Igual que con las tres primeras, quedan comprobaciones con el libro en mano, anotadas en sus `editorialNote`.

`coma-flotante` («¿Por qué 0,1 + 0,2 no da 0,3?»), `cuanto-pesa-un-mensaje` («¿Cuánto pesa un mensaje?») y `llamadas-al-sistema` («¿Qué pasa cuando un programa le pide algo al sistema?») están en **`published`** desde el 2026-10-27, en los dos idiomas, tras la auditoría de ese día (`docs/editorial/2026-10-27-auditoria-historias-sin-publicar.md`). En `cuanto-pesa-un-mensaje`, el artículo de Stix (1991) sobre Huffman es de pago y se ha leído en una reproducción literal; está anotado en su `editorialNote`.

Ahora todas las historias registradas están publicadas.

Hay dos contenidos que caducan y conviene revisar en cada actualización: el estado de BB(6) en `problemas-indecidibles` y el capítulo «Hoy» de `puede-pensar-una-maquina`.

## Nuevo curso

1. Crear `src/content/clases/courses/<id>.ts`, usando `redes.ts` como plantilla, y registrarlo en `src/content/clases/index.ts`.
2. Estructura: `translations.<locale>` → `modules[]` → `lessons[]` (cada lección con `slug`, `title`, `summary` y `blocks`).
3. Los slugs de lección deben ser únicos dentro del curso. El orden de navegación es el orden del archivo.

El curso `redes` es un **ejemplo en `draft`** creado para probar las plantillas. No es un curso publicado.

## Vídeos

Se añaden en `src/content/videos/index.ts`, solo con vídeos reales y su URL real. `relatedStoryId` enlaza el vídeo con una historia de Nexora, que mostrará el vídeo complementario. No se incrustan reproductores: se enlaza a la plataforma original.

## Recursos

Se añaden en `src/content/recursos/index.ts`:

- Un recurso solo aparece en los idiomas en los que tiene `description`.
- `url` puede ser externa o un archivo de `/public` (por ejemplo, `/descargas/guia.pdf`).
- Recursos reúne los **documentos originales** en los que se basan las historias (tipo `original`), con una guía de lectura en español. Solo se añaden documentos que se pueden leer gratis en línea.
- `relatedStoryId` enlaza el recurso con una historia: aparece al final de ella, en el bloque «Lee el original». La compilación falla si la historia no existe (lo mismo para los vídeos).
- La descripción solo afirma lo que está verificado en las fuentes de la historia o en el propio documento.
- Los diez recursos actuales están publicados ([auditoría](docs/editorial/2026-10-28-auditoria-documentos-originales.md)).

## Syscall Tools

Se añaden en `src/content/tools/index.ts` y se listan en `/tools`:

- Todas las herramientas son **gratuitas y sin registro**. No se añaden muros de pago.
- `status` es el estado editorial (solo `published` aparece en el catálogo). `availability` dice si la herramienta se puede usar: `disponible`, `beta` o `proximamente`.
- Una herramienta `disponible` o `beta` necesita `url` (la ruta de su página, por ejemplo `/tools/subnetting`). Una `proximamente` no lleva `url`, para que no haya enlaces rotos. La compilación falla si no se cumple.
- El catálogo ordena primero las disponibles, luego las beta y al final las próximas, respetando el orden del archivo dentro de cada grupo.
- `glyph` es el código corto que se dibuja en la tarjeta (máximo 6 caracteres).
- Para publicar una herramienta: crea su página en `src/app/[locale]/tools/<slug>/page.tsx`, y después cambia su `availability` y añade su `url`.

### Entrenador de subnetting

`/tools/subnetting` (`features/tools/subnetting`). Seis tipos de ejercicio (datos de una subred, máscara y prefijo, wildcard, dimensionar, «¿misma subred?» y VLSM) en tres niveles: fácil (/24 a /30), medio (/16 a /30) y difícil (/8 a /30). Dos modos: práctica, con corrección y explicación al momento, y examen, con 10 preguntas sin corrección hasta el final, tiempo, revisión y una imagen del resultado para compartir.

**Enlaces directos** (para las descripciones de los vídeos): `?tipo=` con `mezcla`, `subred`, `mascara`, `wildcard`, `dimensionar`, `misma-red` o `vlsm`; `&nivel=` con `facil`, `medio` o `dificil`, y `&modo=examen` para abrir el examen. Por ejemplo, `/tools/subnetting?tipo=vlsm&nivel=medio` o `/tools/subnetting?tipo=mezcla&nivel=dificil&modo=examen`. Los valores desconocidos se ignoran, y la barra de direcciones se actualiza al cambiar de tipo, de nivel o de modo, así que basta con copiarla.

- **VLSM** tiene una única respuesta posible: cada petición necesita un tamaño de bloque distinto, y se asignan de mayor a menor desde la primera dirección.

- La lógica es pura y está probada: el cálculo IPv4 en `lib/math/ipv4.ts`, y la generación, la corrección y la explicación en `exercises.ts`. La explicación es una lista de claves de `tools.subnetting.explain`, así que los textos viven en los diccionarios.
- El primer ejercicio sale de una semilla fija, de modo que el servidor y el navegador muestran el mismo. Sin JavaScript se ve ese ejemplo resuelto.
- Las estadísticas de la sesión solo están en memoria: no se guarda ni se envía nada.
- La imagen del examen se dibuja en el navegador (1200×630, el tamaño de las vistas previas en redes) y no se sube a ningún sitio. Para compartirla se usa el menú de compartir del sistema si existe; si no, se copia el texto con el enlace.

### Navaja suiza de red

`/tools/navaja-suiza` (`features/tools/red`). Una sola página con cinco herramientas, pensada para que llegue gente desde Google: calculadora de subredes IPv4, calculadora IPv6, fabricante de una MAC, puertos explicados y conversores (bases y notaciones de una IP).

Cada herramienta tiene además **su propia página**, para que Google la posicione por su búsqueda: `/tools/calculadora-subredes`, `/tools/calculadora-ipv6`, `/tools/fabricante-mac`, `/tools/puertos` y `/tools/conversor-binario`. Llevan una explicación y preguntas frecuentes (`tools.red.pages` en los diccionarios), enlaces a las demás y entran solas en el sitemap. La lista está en `config/toolPages.ts`. Los enlaces directos funcionan igual en ellas.

**Enlaces directos:** `?ip=` (por ejemplo `/tools/navaja-suiza?ip=10.0.0.0/22`), `?ipv6=`, `?mac=` y `?puerto=` (texto de búsqueda), y anclas `#subredes`, `#ipv6`, `#mac`, `#puertos` y `#conversores`. La barra de direcciones se actualiza al escribir, así que basta con copiarla.

- La calculadora reutiliza `lib/math/ipv4.ts` y `normalizeAddress` del entrenador. Una IP sin prefijo se toma como /32; /31 y /32 se explican aparte. Se ha comparado con el módulo `ipaddress` de Python en más de 20.000 casos.
- Los puertos están en `ports.ts` (datos) y `portDescriptions.ts` (textos). Al añadir uno, pon su descripción; una prueba falla si falta. `risky` marca los que no deberían estar expuestos a Internet y `default` los que son solo el valor por defecto de un programa, no un puerto registrado.
- **Calculadora IPv6** (`ipv6.ts`): forma corta según la RFC 5952 (con las IPv4 mapeadas en decimal), red, primera y última dirección, total exacto con BigInt, tipo de dirección, ámbito multicast, MAC de origen si es EUI-64, DNS inverso y subredes (se listan las 16 primeras). Sin prefijo se toma como /128. Se ha comparado con `ipaddress` de Python en 20.026 casos.
- **Una página por puerto** (`/tools/puertos/3389`, `portPages.ts` y `PortPage.tsx`): qué es, datos, si es peligroso exponerlo, comandos para comprobarlo (`ss`, PowerShell, `nc`, `nmap`) y puertos relacionados. Se generan solas a partir de `ports.ts`. Un rango tiene una sola página, en su número principal (`main`, por ejemplo 21 para FTP), y los demás números redirigen a ella.
- **Tabla CIDR** (`/tools/tabla-cidr`): de /8 a /32 con las mismas funciones que la calculadora, con botón para imprimir o guardar en PDF. Los estilos de impresión de `globals.css` sirven para toda la web: `data-print="hide"` oculta un elemento en papel y `data-print="only"` lo muestra solo en papel.
- **¿Cuál es mi IP?** (`/tools/mi-ip` y `/api/mi-ip`): devuelve la IP que llega al servidor (`x-real-ip` o `x-forwarded-for`, que en Vercel pone la plataforma), solo si es una dirección válida, sin guardarla ni cachearla.
- **Calculadora VLSM** (`/tools/calculadora-vlsm`, `vlsm.ts`): red de partida y hosts por subred, con nombre o sin él («Ventas 50», una por línea o separadas por comas, hasta 64). Reparte de mayor a menor desde la primera dirección; a igual tamaño, respeta el orden escrito. Da el espacio libre como bloques CIDR y, si no cabe, el prefijo mínimo necesario. Enlace directo `?red=…&hosts=…`. Comprobada con `ipaddress` de Python en 6.000 repartos.
- **Resumen de rutas** (`/tools/resumen-rutas`, `summary.ts`): ruta resumida explicada bit a bit; si no es exacta, avisa de las direcciones que incluye de más y da las rutas exactas. Enlace directo `?redes=…`. Comprobado con `ipaddress` en 8.000 casos.
- **Chuletas** (`/tools/chuletas`, datos en `cheatsheets.ts`): Cisco IOS, red en Linux y red en Windows. Para añadir una, crea su objeto y añádelo a `cheatSheets`; la página, el sitemap y la impresión a dos columnas salen solos. Los ejemplos solo usan IP privadas o de documentación, 8.8.8.8, 1.1.1.1, `example.com` y `ejemplo.local`: una prueba falla si no.
- **Herramientas para insertar en otras webs** (`/embed/<herramienta>`, lista en `config/toolPages.ts` → `embeddableTools`): la herramienta sola, sin cabecera ni pie y con un enlace a Syscall Tools. Es lo único que se puede mostrar en un iframe ajeno (`frame-ancestors *` y sin `X-Frame-Options` en `next.config.ts`); el resto de la web sigue con `DENY`. No se indexa y su canónica es la página de la herramienta. Cada página propia muestra el código para copiar: el iframe más un enlace visible, que es el que cuenta para Google.
- **Imágenes para compartir** (`features/tools/red/ogCards.ts`): cada página de herramienta, chuleta y puerto tiene su imagen Open Graph (`/og/es/<clave>`) con el nombre y un ejemplo resuelto. Al añadir una herramienta, añade su tarjeta; una prueba comprueba que existe y que los ejemplos coinciden con lo que calculan las herramientas.
- **Fabricantes de MAC:** salen del registro del IEEE (MA-L, MA-M y MA-S) a través del paquete `oui-data` (© silverwind, licencia BSD-2-Clause, versión fijada en `package.json`). `scripts/build-oui.mjs` se ejecuta antes de `dev` y de `build` y escribe `public/oui/` (4.096 archivos por los tres primeros dígitos hexadecimales, `meta.json` y la licencia). La búsqueda se hace en el navegador y la MAC no se envía a ningún sitio. Para actualizar el registro, sube la versión de `oui-data`.

### Banco de preguntas

`/tools/preguntas` (`features/tools/preguntas`). Preguntas tipo examen de redes (CCNA, ASIR, SMR) en diez temas, con la explicación de cada respuesta. Hay dos modos:

- **Práctica**, por tema o con todos: se corrige cada respuesta al momento, y al terminar puedes repasar las que has fallado.
- **Simulacro**: 20 preguntas, dos de cada tema, con tiempo. La nota sale al final, con los resultados por tema y un repaso de las falladas.

Enlaces directos: `?tema=<tema>` y `?modo=simulacro`. Cada tema tiene además su página (`/tools/preguntas/<tema>`) con todas las preguntas y sus respuestas desplegables, que se lee sin JavaScript y entra en el sitemap.

**Cómo añadir preguntas** (en `questions.ts`):

- La **primera opción es siempre la correcta**: las opciones se barajan al mostrarlas, así que nunca hay un índice que se pueda desajustar.
- Cada pregunta lleva cuatro opciones distintas y una explicación, y termina en «?».
- No se admiten «todas/ninguna de las anteriores».
- Las respuestas que se calculan (máscaras, redes, broadcast, abreviaturas IPv6) se comprueban en `tests/unit/preguntas.test.ts` con las calculadoras: añade la comprobación cuando escribas una pregunta de cálculo.
- Revisa que ningún distractor sea defendible: por ejemplo, en Europa el plan de canales 1, 5, 9 y 13 de 2,4 GHz también vale.

## Contador de uso de Syscall Tools

Cuenta, de forma anónima, cuántos ejercicios se responden en el entrenador de subnetting (por tipo, nivel y resultado) y cuántos exámenes se empiezan y se terminan (con su nota). También cuenta los usos de las herramientas de red: uno por herramienta y visita, la primera vez que alguien escribe, elige una opción o llega con un enlace directo, separando la navaja, la página propia y las webs que la tienen insertada. La tabla CIDR, «mi IP», las chuletas y las páginas de puertos cuentan al verse. Sirve para saber qué se usa y para dar cifras a los patrocinadores. No guarda nada de la persona.

**Activarlo** (una sola vez, en Vercel):

1. En el proyecto de Vercel, **Storage** → **Create Database** → **Upstash for Redis** (el plan gratuito basta) y conéctala al proyecto. Vercel añade solas las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN`.
2. En **Settings → Environment Variables**, añade `STATS_READ_TOKEN` con una contraseña larga (16 caracteres o más) solo para *Production*.
3. Vuelve a desplegar (**Deployments → Redeploy**) para que tome las variables.

**Ver las cifras:** abre el panel privado `https://<tu-dominio>/tools/estadisticas` y escribe la contraseña, o entra directamente con `…/tools/estadisticas#token=<STATS_READ_TOKEN>` (lo que va detrás de `#` no llega al servidor y el panel lo borra de la barra de direcciones). El panel muestra el mes elegido (ejercicios, aciertos, exámenes y nota media), la actividad por día, el reparto por tipo y nivel, las notas del examen, la evolución de los últimos seis meses los usos de cada herramienta de red y un resumen listo para copiar en un dossier de patrocinio. No aparece en el menú, en el sitemap ni en buscadores. Para los datos en bruto sigue existiendo `https://<tu-dominio>/api/stats?token=<STATS_READ_TOKEN>` (o `&month=2026-12` para otro mes). Devuelve un JSON con el mes (`monthCounts`), el total (`allTime`) y los usos de las herramientas de red (`red`): ejercicios respondidos, aciertos, fallos y soluciones vistas, desglosados por tipo y nivel; exámenes empezados, terminados, nota media y reparto de notas, y actividad por día. Comparte las cifras, nunca el enlace con el token.

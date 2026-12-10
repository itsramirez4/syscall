# Changelog

## Sin publicar

- **Banco de preguntas de redes** (`/tools/preguntas`), en beta en el catálogo. Tiene 102 preguntas tipo examen de CCNA, ASIR y SMR en diez temas (OSI, IPv4 y subredes, IPv6, switching y VLAN, enrutamiento, DHCP/DNS/NAT, seguridad, Wi-Fi, puertos y comandos), cada una con su explicación.
  - Modo práctica por tema, con corrección al momento y repaso de las falladas.
  - Simulacro de 20 preguntas, dos por tema, con tiempo, nota, resultados por tema y repaso.
  - Una página por tema con todas las preguntas y respuestas, legible sin JavaScript y en el sitemap, con su imagen para compartir.
  - Cuenta en el panel de estadísticas.
- Pruebas: 7 unitarias (integridad de las preguntas, respuestas de cálculo comprobadas con las calculadoras, barajado, simulacro y nota) y 4 E2E. Fuera del repositorio, las respuestas de cálculo se han comprobado también con `ipaddress` de Python; axe sin incidencias y sin desbordes a 1280 y 320 px.

- **Catálogo de Syscall Tools:** la calculadora VLSM, el resumen de rutas, las chuletas, la tabla CIDR y «¿Cuál es mi IP?» tienen su tarjeta en `/tools`. El sitemap los toma del catálogo, sin duplicados (con una prueba que lo comprueba).
- **Imágenes para compartir:** cada herramienta, chuleta y puerto tiene su propia imagen al pegar el enlace en WhatsApp, Discord o redes, con el nombre y un ejemplo resuelto (por ejemplo «192.168.10.0/24 · 50, 25, 10 y 2 hosts → /26 /27 /28 /30»). Son 85 imágenes generadas al compilar.

Más herramientas de red y un arreglo en los cursos:

- **Calculadora VLSM** (`/tools/calculadora-vlsm`): red de partida y hosts por subred → reparto completo con red, máscara, rango y broadcast, espacio libre como bloques CIDR y, si no cabe, el prefijo que haría falta. Enlace directo `?red=…&hosts=…`.
- **Resumen de rutas** (`/tools/resumen-rutas`): ruta resumida explicada bit a bit, aviso de las direcciones que incluye de más y rutas exactas. Enlace directo `?redes=…`.
- **Chuletas de comandos imprimibles** (`/tools/chuletas`): Cisco IOS básico, red en Linux y red en Windows, a dos columnas en papel.
- **Herramientas para insertar en otras webs** (`/embed/…`): seis herramientas que un profesor o un blog puede poner en su página con un iframe y un enlace a Syscall. Solo esa ruta se puede enmarcar. Las páginas de las herramientas muestran el código para copiar.
- **Contador:** cuenta también VLSM, el resumen y las chuletas, y separa los usos desde otras webs.
- **Cursos:** las páginas de cursos y lecciones no se generaban al compilar, porque `generateStaticParams` devolvía una lista vacía para inglés y las lecciones no recibían el curso. Ahora se generan como páginas estáticas.
- Pruebas: 15 unitarias y 5 E2E nuevas. Fuera del repositorio: 6.000 repartos VLSM, 3.001 rangos y 8.000 resúmenes comparados con `ipaddress` de Python sin errores; 22 de 23 mutaciones detectadas (la restante no cambia el resultado); axe sin incidencias y sin desbordes a 1280 y 320 px.

Más herramientas de red:

- **Una página por puerto** (`/tools/puertos/3389`…): qué es, datos, si es peligroso exponerlo, cómo comprobar si está abierto en Linux y en Windows (y desde otro equipo con `nc`, `Test-NetConnection` o `nmap`) y puertos relacionados. 66 páginas en el sitemap; los números secundarios de un rango redirigen al principal (`/tools/puertos/20` → `/21`). Los números de la tabla de puertos enlazan a ellas.
- **Calculadora IPv6**, en la navaja y en `/tools/calculadora-ipv6` (enlace directo `?ipv6=`): forma corta y completa, red, primera y última dirección, total de direcciones, redes /64, tipo de dirección, identificador de interfaz y MAC de origen EUI-64, DNS inverso y división en subredes.
- **Tabla CIDR imprimible** (`/tools/tabla-cidr`): de /8 a /32 con máscara, wildcard, salto, direcciones y hosts útiles, con botón para imprimir o guardar en PDF (cabe en un A4). Estilos de impresión para toda la web.
- **¿Cuál es mi IP?** (`/tools/mi-ip`): muestra la IP pública, si es IPv4 o IPv6, con botones para copiarla y analizarla en la calculadora, y explica la diferencia con la IP local. No se guarda.
- **Contador de uso de las herramientas de red**: un evento anónimo por herramienta y visita, separando la navaja de la página propia, visible en el panel de estadísticas y sumado al resumen para patrocinadores.
- Arreglos: la sección de explicación y el formulario del panel de estadísticas ya no desbordan en móviles de 320 px; la prueba que busca notas editoriales recorre el sitemap por lotes, porque ya tiene más de 150 páginas.
- Pruebas: 25 unitarias nuevas y 5 E2E nuevas. Fuera del repositorio: 20.026 casos de IPv6 contra `ipaddress` de Python sin diferencias (salvo que Python 3.13 trata `::ffff:0.0.0.0` como «sin especificar» al delegar en la IPv4) y 20 de 20 mutaciones detectadas; axe sin incidencias y sin desbordes a 1280 y 320 px.

- Si `NEXT_PUBLIC_SITE_URL` no está configurada, la web usa la dirección de producción de Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) en vez de `http://localhost:3000`. Hasta ahora el sitemap, `robots.txt` y las canónicas de producción apuntaban a localhost.
- Verificación de Google Search Console, por archivo (`public/googlee0c021fb21785ef5.html`) y por etiqueta `<meta>` (`siteConfig.googleSiteVerification`). No hay que borrar ninguna de las dos: Google las vuelve a comprobar.

Una página propia para cada herramienta de la navaja suiza:

- `/tools/calculadora-subredes`, `/tools/fabricante-mac`, `/tools/puertos` y `/tools/conversor-binario`, con título y descripción pensados para su búsqueda, una explicación de cómo funciona, preguntas frecuentes y enlaces a las demás.
- Están en el sitemap y en las migas de pan cuelgan de la navaja, que enlaza a cada una desde su sección.
- Aceptan los mismos enlaces directos (`?ip=`, `?mac=`, `?puerto=`).
- Pruebas: 2 E2E (páginas, enlaces, sitemap y funcionamiento) y las cuatro rutas en la prueba de móvil. Fuera del repositorio: axe sin incidencias y sin desbordes a 1280 y 320 px.

Navaja suiza de red (`/tools/navaja-suiza`, en beta en el catálogo):

- Calculadora de subredes IPv4: red, broadcast, rango de hosts, máscara, wildcard, binario, tipo de dirección (privada, CGNAT, loopback, multicast…), clase histórica y división en subredes (hasta 256). Acepta prefijo o máscara, comas en lugar de puntos y ceros a la izquierda.
- Fabricante de una MAC con el registro del IEEE (MA-L, MA-M y MA-S, coincidencia más larga), bits I/G y U/L explicados y la MAC en cuatro formatos. Las MAC locales y multicast no se buscan.
- 66 puertos explicados en español, con buscador, categorías y avisos de los que no deben exponerse a Internet.
- Conversores entre decimal, binario y hexadecimal (hasta 128 bits) y entre notaciones de una IP (decimal con puntos, entero, hexadecimal y binario).
- Enlaces directos `?ip=`, `?mac=` y `?puerto=`, metadatos para buscadores y funcionamiento sin JavaScript con valores de ejemplo.
- La descripción del catálogo ya no promete DNS ni WHOIS, que no están.
- Pruebas: 13 unitarias y 6 E2E, más la ruta en la prueba de móvil. Fuera del repositorio: 20.559 casos de la calculadora contra `ipaddress` de Python, 7.000 conversiones, 6.000 búsquedas de MAC contra el registro original y 29 de 29 mutaciones detectadas; axe sin incidencias y sin desbordes a 1280 y 320 px.

Panel privado de estadísticas:

- Nueva página `/tools/estadisticas`, protegida con `STATS_READ_TOKEN`. La contraseña solo vive en la pestaña; también se puede pasar como `#token=…`, que no llega al servidor y se borra de la barra de direcciones. Tiene `noindex`, está excluida en `robots.txt` (junto con `/api/`) y no aparece en el menú ni en el sitemap.
- Cifras del mes elegido (ejercicios, aciertos, exámenes terminados y empezados, nota media) y del total; gráficas por día, por tipo (con porcentaje de aciertos), por nivel, de notas del examen y de los últimos seis meses, cada una con su tabla de datos; resumen para patrocinadores listo para copiar.
- `GET /api/stats` devuelve también los seis meses hasta el elegido.
- Gráficas de una sola serie en `#0aa2c4` (el cian de la web, un paso más profundo; validado contra el fondo oscuro), con barras de extremos redondeados, tooltip al pasar el ratón y etiquetas en HTML para que su tamaño no cambie con el ancho.
- Pruebas: 1 unitaria (meses anteriores, incluido el cambio de año) y 2 E2E (privacidad del panel y token en el enlace). Fuera del repositorio: panel probado con un servidor que imita Upstash y tres meses de datos (cifras, cambio de mes, tooltip, copiar resumen, axe sin incidencias, sin desbordes a 1280 y 320 px).

Contador de uso anónimo de Syscall Tools:

- Ruta `/api/stats` en el propio dominio. Recibe eventos de una lista cerrada (ejercicio respondido con tipo, nivel y resultado; examen empezado o terminado, con nota), validados con Zod en modo estricto, y solo incrementa contadores mensuales y totales en Upstash Redis. No guarda IP, cookies ni identificadores. Rechaza otros orígenes, cuerpos de más de 512 bytes y campos desconocidos.
- El entrenador envía los eventos sin esperar respuesta y no envía nada si el navegador pide no ser rastreado (Global Privacy Control o Do Not Track).
- Lectura protegida: `GET /api/stats?token=…` devuelve un resumen del mes y del total, con nota media de los exámenes y actividad por día.
- Sin las variables de entorno el contador queda apagado y la web funciona igual. Instrucciones para activarlo en `CONTENT_GUIDE.md`.
- La ruta `/api/` queda fuera del proxy de idiomas.
- Texto de privacidad de «Sobre Syscall» (es y en) actualizado para explicar el contador.
- Pruebas: 8 unitarias, con una ida y vuelta completa contra un Redis simulado, y 3 E2E (eventos enviados, nada con Global Privacy Control, ruta protegida).

Seguridad:

- Next.js y `eslint-config-next` pasan de 16.4.2 a 16.4.6, que corrige varios avisos de seguridad de Next.js (GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385 y GHSA-rhh4-g77r-r9qj).
- `npm audit fix` en las dependencias de desarrollo (`cross-spawn`, `minimatch` y otras): `npm audit` pasa de 9 avisos (1 crítico) a 0.
- Pruebas del entrenador: esperan a que la página esté interactiva antes de leer la pregunta (antes de hidratarse se ve el ejemplo fijo sin JavaScript) y comparan las soluciones de forma exacta. Así se evitan fallos intermitentes que no tenían que ver con la herramienta.

Entrenador de subnetting, ampliación:

- Ejercicios de **VLSM**: una red y de 3 a 5 peticiones de hosts que hay que asignar de mayor a menor. Se responde una tabla (red, prefijo, primer y último host por subred) y la explicación ordena las peticiones y justifica cada bloque. Cada petición necesita un tamaño de bloque distinto, así que la respuesta es única.
- Ejercicios de **máscara wildcard**: de una red a su wildcard para una ACL, y de una wildcard al prefijo, con la resta octeto a octeto y la vista en binario.
- **Enlaces directos** `?tipo=…&nivel=…&modo=examen`, para enlazar cada vídeo con su práctica. La barra de direcciones se actualiza al cambiar de tipo, de nivel o de modo.
- **Modo examen**: 10 preguntas sin corrección hasta el final, con cronómetro y barra de progreso; después, nota, tiempo, revisión pregunta a pregunta (tu respuesta, la solución y la explicación) e imagen de 1200×630 para compartir o descargar.
- Corregido: el catálogo prometía «sumarización», que el entrenador no tiene.
- Accesibilidad: las tablas que se desplazan en el móvil se pueden mover con el teclado y tienen un nombre propio, y la fila de las preguntas de sí o no tiene etiqueta. Ninguna columna del entrenador crece más que la pantalla (320 px).
- Pruebas: 127 unitarias (incluida la verificación independiente de wildcard y VLSM) y 126 E2E. La suite del entrenador cubre los seis tipos, los enlaces, el examen completo con su nota, el menú de compartir y la imagen descargada. Fuera del repositorio: 216.000 ejercicios contrastados con Python (0 discrepancias), unas 990.000 frases revisadas, axe sin incidencias en todas las pantallas a 1280 y 320 px, y una prueba de mutación en la que los tests detectan 88 de 90 errores (los otros 2 no cambian ninguna respuesta).

Entrenador de subnetting (Syscall Tools, beta):

- Nueva página `/tools/subnetting` con ejercicios infinitos de cuatro tipos (datos de una subred, máscara y prefijo, dimensionar por hosts o por subredes, y «¿misma subred?») en tres niveles. Cada respuesta se corrige campo a campo (correcta, incorrecta, formato no válido o sin responder) y se explica paso a paso con el método del tamaño de bloque y una vista en binario.
- Estadísticas de la sesión en memoria (racha, mejor racha, aciertos por tipo y el tipo que más cuesta), sin almacenamiento ni envío de datos.
- Sin JavaScript muestra un ejemplo resuelto. En el catálogo pasa a «Beta», con enlace, y entra en el sitemap.
- Respuestas tolerantes: se aceptan comas en lugar de puntos (los teclados numéricos en español del móvil a menudo solo ofrecen la coma), espacios alrededor de los puntos, ceros a la izquierda en los octetos y separadores de miles en el número de hosts.
- Explicaciones revisadas: los prefijos que acaban en un octeto (/8, /16, /24) se explican sin «256 − 0»; se indica que los octetos de detrás valen 0 en la red y 255 en el broadcast; se justifica el mínimo de bits («con uno menos no llega»); la pregunta de dividir una red pide subredes «lo más grandes posible», para que tenga una sola respuesta, y ninguna frase dice «1 bits» o «1 hosts». El nivel difícil ya no genera direcciones 127.x (loopback).
- La región que anuncia el resultado («¡Correcto!», «Casi») está siempre en la página, para que los lectores de pantalla la anuncien.
- Pruebas: 13 unitarias (cálculo IPv4, generación, corrección tolerante, explicación y textos en los dos diccionarios) y 27 E2E. La suite `subnetting.public.spec.ts` resuelve 220 ejercicios de todos los tipos y niveles calculando las respuestas con aritmética propia, independiente del código del sitio, y prueba errores, doble clic, teclado, cambio de nivel, la vista en binario y móvil a 320 px.
- Nueva suite `tests/unit/subnetting-fuzz.test.ts`, que contrasta el entrenador con aritmética escrita aparte (sin reutilizar el código del sitio). Comprueba 9.600 ejercicios con sus soluciones y cada número de sus explicaciones; que ninguna respuesta «casi correcta» se dé por buena (desplazada en uno, bloque vecino, prefijo de al lado…); que se acepten todas las formas razonables de escribir la buena, y 40.000 entradas aleatorias frente a una referencia independiente. En una prueba de mutación (57 errores introducidos a propósito en el código), los tests detectan 56; el restante no cambia ninguna respuesta.
- Revisión fuera del repositorio: 180.000 ejercicios generados, con sus soluciones y cada paso de la explicación, contrastados con la biblioteca `ipaddress` de Python (0 discrepancias), y casi 500.000 frases renderizadas revisadas en busca de marcadores sin rellenar o concordancias erróneas, y auditoría de accesibilidad con axe (0 incidencias).

Syscall Tools:

- Nueva sección `/tools` (solo en español) con el catálogo de herramientas gratuitas: diez herramientas, todas como «Próximamente», con filtros por tipo y tema. Las próximas se dibujan con borde discontinuo y sin enlace.
- Nuevo contenido `src/content/tools` y esquema `toolSchema`: estado editorial, disponibilidad (`disponible`, `beta`, `proximamente`), tipo, tema, público y `url` obligatoria solo cuando la herramienta se puede usar.
- «Tools» en la navegación y el pie, imagen Open Graph y entrada en el sitemap.
- Portada: sección propia de Syscall Tools (después de Clases y antes de «Vídeos y recursos»), con cuatro herramientas destacadas y el enlace al catálogo. Las disponibles salen primero.
- Pruebas: unitarias del esquema y del orden del catálogo, y una E2E de la sección.

Seguridad editorial, validación y accesibilidad (fase técnica 1). No cambia ningún veredicto histórico ni estado editorial.

- Fuentes: nuevo campo `editorialNote`, separado de `note`. Los cargadores públicos eliminan las notas editoriales de los datos de forma recursiva, sin mutar el original. Las tres notas internas de la historia piloto pasan a `editorialNote`, sin cambios de texto.
- Las comprobaciones de propiedad usan `Object.hasOwn`, de modo que un criterio con ID `constructor` ya no se confunde con una propiedad heredada (validación, evaluador, tabla, `format` y ruta OG). Los errores de IDs duplicados indican qué ID se repite.
- Explorador sin JavaScript: el aviso aparece antes de la introducción y de la lista de criterios.
- Validación: se rechazan las claves de `meets` que no son criterios, y los IDs de criterios o máquinas duplicados. Se comprueban las referencias a fuentes en las lecciones de los cursos.
- Explorador: sin JavaScript ya no muestra casillas que no funcionan. Muestra los criterios, el resultado con todos los criterios exigidos, un aviso y la tabla completa.
- Payload del cliente: `ChapterNav` y `MainNav` reciben solo los datos que usan.
- Pruebas: 25 unitarias y 8 E2E nuevas (de 25 a 50 unitarias y de 39 a 47 E2E), incluidas las de vista previa en móvil y sin JavaScript.

Auditoría de Lighthouse (local) y README:

- Primera auditoría de Lighthouse sobre la compilación de producción en local, con doce páginas en móvil y dos en escritorio (`docs/tecnica/2026-10-28-auditoria-lighthouse.md`). Accesibilidad, buenas prácticas y SEO quedan en 100 en todas. El rendimiento en móvil queda pendiente de medir en producción.
- Explorador de definiciones: las tarjetas que no cumplen ya no se atenúan con opacidad, que dejaba el texto en 2,63:1. Ahora se distinguen por el fondo y el color del título, con todos los textos por encima de 5:1.
- Bloque `floatBits`: por debajo de 30rem, los 16 bits pasan a dos filas de 8, para que cada botón mida al menos 24 px (WCAG 2.5.8). Los nombres de los campos pasan a ser una leyenda y cada bit lleva el color de su campo en el borde inferior.
- README: nueva sección con el estado del contenido y lista de pendientes al día. Se quitan la verificación de la historia piloto y la traducción inglesa, que ya están hechas.

Feed de Nexora:

- Feed Atom por idioma en `/feed.xml` y `/en/feed.xml`, con las historias publicadas de la más reciente a la más antigua (título, descripción, categoría y enlace). Nunca incluye borradores ni notas editoriales, tampoco en la vista previa.
- Todas las páginas lo anuncian en el `<head>` para que los navegadores y los lectores de feeds lo detecten, y el pie de página lo enlaza.
- `updatedAt` pasa a ser obligatorio en las historias publicadas, porque fecha cada entrada. Las diez ya lo tenían.
- Pruebas: unitarias del XML (orden, escape, rutas por idioma) y del enrutado, y una E2E que comprueba los dos feeds, la redirección de `/es/feed.xml` y los enlaces de descubrimiento.

Historias relacionadas:

- Cada historia termina con «Sigue leyendo» («Keep reading» en inglés): tres historias del mismo idioma, en tarjetas compactas (`StoryCard` con `compact`) que caben en la columna de lectura y a 320 px.
- Nuevo campo opcional `related` en las historias: hasta tres `id` elegidos a mano. Se completan con la misma categoría y después con el resto del catálogo a partir de la historia, porque ocho de las diez categorías tienen una sola historia. Las diez historias tienen ya su selección.
- Validación: se rechazan las historias relacionadas que no existen, las repetidas y la propia historia. Pruebas unitarias del orden y la visibilidad, y una E2E que comprueba los enlaces en español e inglés.

Revisión técnica de los bloques interactivos:

- Corregido un desbordamiento horizontal en móvil: el resumen del índice de capítulos no se encogía con títulos largos y ensanchaba la página 38 px a 320 px (`/nexora/llamadas-al-sistema`). La columna de la historia usa ahora `minmax(0, 1fr)` también en móvil.
- Nueva prueba E2E que recorre todas las historias del sitemap a 412 y 320 px y falla si alguna desborda.
- Piezas compartidas para los bloques interactivos (`Interactive.tsx` y `Interactive.module.css`): `useHydrated`, `NoScriptNotice`, `Intro`, `Choices` y las clases `button` y `scroll`. Sustituyen el código y los estilos repetidos en los siete bloques y en `FilteredList` (unas 50 reglas CSS menos). Todas las tablas desplazables contienen ya sus etiquetas ocultas. Único cambio visible: los ejemplos del bloque de bits usan la letra monoespaciada y marcan el ejemplo activo, como los demás bloques.
- `ARCHITECTURE.md` y `CONTENT_GUIDE.md` describen el patrón de mejora progresiva y las piezas compartidas; se corrige la lista de componentes cliente.

Contenido:

- `cuanto-pesa-un-mensaje`: se corrigen el título y las páginas del artículo de Stix (1991), que se citaba con el nombre de la sección («Profile»), y se comprueba en el escaneo original la paginación de las citas de Shannon.
- Publicadas el 2026-10-27, en español e inglés, `coma-flotante`, `cuanto-pesa-un-mensaje` y `llamadas-al-sistema`, tras su auditoría. Ahora están publicadas las diez historias registradas. Las pruebas reflejan que ya no hay historias sin publicar.
- Auditoría de las tres historias sin publicar (`docs/editorial/2026-10-27-auditoria-historias-sin-publicar.md`), con los datos bibliográficos comprobados en Crossref. En `coma-flotante` se confirma el premio Turing de Kahan con dos fuentes nuevas. En `cuanto-pesa-un-mensaje` se completan Nyquist, Hartley, Huffman y Moffat, se cita la nota original de la UCSC y el aviso sobre el español da por fin una cifra (Guerrero, 2012). En `llamadas-al-sistema` se lee completo el artículo de CTSS de 1962, lo que corrige la comparación del simulador con CTSS y precisa el aviso sobre la 7090. No cambia ningún estado editorial.
- Nueva historia `llamadas-al-sistema` (categoría `sistemas-operativos`, que no tenía ninguna), en `draft` en español e inglés (`/nexora/llamadas-al-sistema` y `/en/nexora/system-calls`). Explica qué es una llamada al sistema y los modos usuario y núcleo, y su origen en el tiempo compartido: CTSS (1961–1963), los anillos de Multics y las llamadas de Unix (1974). Termina con su coste actual (vDSO y PTI). Las fuentes se verificaron en línea: la versión de 1974 del artículo de Ritchie y Thompson, extractos del artículo de CTSS de 1962, Schroeder y Saltzer (1972), multicians.org y las páginas de manual y la documentación de Linux.
- Nuevo bloque `scheduler`: tres programas comparten una CPU por turnos; el lector elige la duración del turno, avanza tick a tick y lee qué decide el núcleo, con el tiempo total frente al de ejecutarlos uno detrás de otro. El simulador está en `features/nexora/story/scheduling.ts`. Tiene pruebas unitarias y E2E (con y sin JavaScript, en móvil y en inglés). La prueba en móvil detectó que las etiquetas ocultas de la tabla ensanchaban la página; el contenedor desplazable ahora las contiene.
- Nueva historia `cuanto-pesa-un-mensaje` (categoría `ciencia`), en `draft` en español e inglés (`/nexora/cuanto-pesa-un-mensaje` y `/en/nexora/how-much-does-a-message-weigh`). Trata el bit y la entropía de Shannon (1948), la redundancia del inglés (1948 y 1951), el trabajo de clase de Huffman (1951), que se marca como anécdota contada en 1991, los límites de la compresión y DEFLATE. Las fuentes se verificaron en línea con los textos de Shannon, la introducción de Huffman (1952), el perfil de Stix reproducido por Pivkina, Moffat (2019) y la RFC 1951.
- Nuevo bloque `huffman`: el lector escribe un mensaje o elige un ejemplo, y ve el código de cada símbolo, el mensaje codificado y su tamaño a 8 bits por carácter, con código fijo, con Huffman y en el límite de Shannon. El codificador está en `lib/math/huffman.ts` y reproduce el código del ejemplo de Shannon (0, 10, 110, 111). Tiene pruebas unitarias (prefijos, descodificación, cotas de entropía y validación) y E2E (con y sin JavaScript, en móvil y en inglés).
- Nueva historia `coma-flotante` (categoría `programacion`), en `review` en español e inglés (`/nexora/coma-flotante` y `/en/nexora/floating-point`). Explica por qué 0,1 + 0,2 no da 0,3, el estándar IEEE 754 y dos fallos reales: el Patriot de Dhahran (1991), con su matiz de coma fija, y el Ariane 5 (1996), que fue un desbordamiento y no un redondeo.
- Nuevo bloque `floatBits`: los 16 bits de un número en media precisión, con el valor guardado exacto, el error de redondeo y la suma 0,1 + 0,2. La aritmética exacta (con BigInt) está en `lib/math/half.ts`, y una prueba la compara con `Math.f16round`. Tiene pruebas unitarias y E2E (con y sin JavaScript, en móvil y en inglés).
- Publicadas el 2026-10-27, en español e inglés, `por-que-binario`, `clave-publica`, `problemas-indecidibles` y `puede-pensar-una-maquina`, tras verificarlas con fuentes en línea (`docs/editorial/2026-10-27-auditoria-pendientes.md`). En `clave-publica` se corrigen TLS 1.3, que no «exige» Diffie–Hellman, y la fecha de Merkle, y las fechas del GCHQ se apoyan en sus informes originales. En `puede-pensar-una-maquina` se cita la versión de PNAS (2026) del estudio de Jones y Bergen, con el resultado sin instrucciones de personalidad. Las pruebas reflejan que ya no hay historias sin publicar.
- Nuevas historias `quien-invento-internet` (categoría `redes`) y `ada-lovelace-primera-programadora` (categoría `historia-informatica`).
- Publicadas las tres historias de Nexora tras la auditoría del 2026-10-26 (`docs/editorial/`). En la historia piloto se aplican las reformulaciones R1–R7. Hay correcciones factuales sobre la RFC 675 y la licencia de la Web de 1993, fuentes nuevas consultadas y la URL del CERN actualizada.
- Pruebas: las que asumían que la historia piloto era un borrador usan ahora el curso de ejemplo o una historia de prueba. Hay pruebas nuevas de visibilidad pública de las historias publicadas.
- Nueva historia `clave-publica` (categoría `ciberseguridad`), en borrador en español e inglés (`/nexora/clave-publica` y `/en/nexora/public-key-cryptography`). Sus fuentes están pendientes de verificar.
- Nuevo bloque `keyExchange`: intercambio de claves Diffie–Hellman en el que el lector cambia los números secretos y comprueba que las dos partes obtienen la misma clave. La aritmética está en `lib/math/modular.ts`. Tiene pruebas unitarias y E2E.
- Nueva historia `por-que-binario` (categoría `hardware`), en borrador en español e inglés (`/nexora/por-que-binario` y `/en/nexora/why-binary`). Sus fuentes están pendientes de verificar.
- Nuevo bloque `bits`: el lector enciende y apaga bits y ve el número resultante y la suma de sus posiciones. Sigue el mismo patrón de mejora progresiva que el explorador de definiciones. Tiene pruebas unitarias y E2E (con y sin JavaScript, en móvil y en inglés).
- Versión inglesa publicada de las tres historias (`/en/nexora/first-computer`, `/en/nexora/who-invented-the-internet` y `/en/nexora/ada-lovelace-first-programmer`). Es una traducción fiel de la versión española auditada, con las mismas fuentes y los mismos pendientes.
- Fuentes: `title`, `author`, `publisher` y `note` admiten un objeto por idioma, y la validación exige un valor para cada idioma traducido. `SourcesList` y las referencias numeradas (`SourceRefs`) reciben `locale`. Cada página de historia está entera en su idioma, fuentes incluidas, y hay una prueba E2E que lo comprueba.
- Explorador: los textos de la interfaz hablan de «candidatos» en lugar de «máquinas», para que sirvan en historias que no comparan ordenadores.
- Nueva historia `problemas-indecidibles` (categoría `ciencia`), en borrador en español e inglés (`/nexora/problemas-imposibles` y `/en/nexora/unsolvable-problems`). Trata el Entscheidungsproblem, las máquinas de Turing y el problema de la parada. Pasa a `review` tras verificarla con fuentes en línea (`docs/editorial/2026-10-27-auditoria-problemas-indecidibles.md`). Se corrigen la equivalencia con el cálculo lambda (un apéndice de agosto de 1936), el origen del argumento y del nombre del problema de la parada (Kleene, 1952; Davis, 1958) y el estado de BB(6). Hay cinco fuentes nuevas.
- Nueva historia `puede-pensar-una-maquina` (categoría `ia`), en `review` en español e inglés (`/nexora/puede-pensar-una-maquina` y `/en/nexora/can-machines-think`). Recorre el juego de la imitación, Dartmouth, ELIZA, el informe Lighthill, la habitación china y el estudio de Jones y Bergen (2025), e incluye un explorador de definiciones con cuatro candidatos. Tiene pruebas E2E.
- Nuevo bloque `turingMachine`: el lector ejecuta una máquina de Turing paso a paso o de forma continua, cambia la entrada y ve si se detiene o llega al límite de pasos. El simulador está en `features/nexora/story/turing.ts`. Sigue el mismo patrón de mejora progresiva que los demás bloques. Tiene pruebas unitarias y E2E (con y sin JavaScript, en móvil y en inglés).

## 0.1.0 — 2026-10-16

Primera base funcional (fases 0–7 iniciales).

- Proyecto Next.js 16 (App Router, TypeScript estricto, ESLint, CSS Modules y tokens de diseño).
- i18n: español sin prefijo e inglés con prefijo y segmentos traducidos, mediante `proxy.ts`. Selector de idioma que conserva la página equivalente.
- Cabecera, navegación móvil accesible, pie de página, 404 y página de error localizadas.
- Página principal: hero, Nexora, Clases, vídeos y recursos, ecosistema.
- Nexora: catálogo filtrable, plantilla narrativa (capítulos, índice, progreso, cronología, explorador interactivo, fuentes).
- Historia piloto `primer-computador` en borrador.
- Clases: catálogo, página de curso y de lección con navegación anterior/siguiente; curso de ejemplo en borrador.
- Vídeos y Recursos con estados vacíos honestos; recursos filtrables.
- Modelo de contenido validado con Zod y estados editoriales; modo de vista previa.
- SEO: metadatos por página, canónicas, `hreflang`, Open Graph generado, sitemap y `robots.txt`.
- Cabeceras de seguridad (CSP, HSTS…). Sin cookies ni seguimiento.
- Pruebas: 25 unitarias (Vitest) y 39 E2E (Playwright: escritorio, móvil y vista previa).

Vídeos y redes sociales:

- Catálogo de vídeos con los quince *shorts* del canal de YouTube (`@syscall.sc4`), en español. Los títulos son los del canal, sin emojis ni hashtags. Los de la primera computadora y la WWW se muestran en las historias «primer-computador» y «quien-invento-internet».
- El pie de página enlaza a YouTube, Instagram y TikTok.
- El botón del vídeo complementario en las historias muestra el nombre de la plataforma («YouTube») en lugar de su identificador interno («youtube»).

Inglés solo con Nexora:

- Clases, Vídeos y Recursos existen solo en español. En inglés devuelven 404 y desaparecen de la navegación, el pie, la página 404, el sitemap, los `hreflang` y las imágenes OG. La tabla está en `sectionLocales` (`src/config/routes.ts`).
- La portada inglesa ya no muestra el botón de Clases ni los bloques de Clases, «Videos and resources» y «One ecosystem».
- El selector de idioma lleva a la portada inglesa cuando la sección no existe en inglés.
- Textos en inglés reescritos para hablar solo de Nexora: descripción del sitio, portada (incluido el terminal decorativo) y «About».

Recursos: documentos originales:

- Recursos pasa a reunir los documentos originales de las historias de Nexora, con una guía de lectura en español: Lovelace (1843), von Neumann (1945), Shannon (1948), Baran (1964), RFC 675 (1974), Ritchie y Thompson (1974), Ellis (1970), Diffie y Hellman (1976), Goldberg (1991) y la cronología del Computer History Museum. Los diez están en `review` (`docs/editorial/2026-10-28-auditoria-documentos-originales.md`).
- Se retiran MDN, la documentación de Python y la portada del RFC Editor.
- Nuevo tipo de recurso `original` y campo `relatedStoryId`. Cada historia muestra sus documentos al final, en el bloque «Lee el original».
- La compilación falla si un vídeo o un recurso enlaza una historia que no existe.
- Los diez recursos se aprueban y pasan a `published`: Recursos deja de estar vacío y cada historia muestra sus documentos originales.

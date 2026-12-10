# Arquitectura

## Stack

| Pieza | Elección | Motivo |
| --- | --- | --- |
| Framework | Next.js 16.4 (App Router, Turbopack) | Rutas públicas, SSG, metadatos y OG integrados. |
| Lenguaje | TypeScript estricto | |
| UI | React 19 | |
| Estilos | CSS Modules + tokens CSS (`src/styles/tokens.css`) | Sin runtime, sin mezclar estrategias. |
| Validación | Zod 4 | Esquemas de contenido con errores legibles. Única dependencia de producción añadida. |
| Animación | CSS (incluidas *scroll-driven animations*) + `IntersectionObserver` | Sin biblioteca: ningún caso actual la justifica. |
| Pruebas | Vitest (unitarias), Playwright (E2E) | |

> Next.js 16 introduce cambios incompatibles (`proxy.ts` en lugar de `middleware.ts`, `params` asíncronos, `next/root-params`…). Consultar `node_modules/next/dist/docs/` antes de cambiar código del framework (ver `AGENTS.md`).

## Rutas

| URL pública (es) | URL pública (en) | Archivo |
| --- | --- | --- |
| `/` | `/en` | `app/[locale]/page.tsx` |
| `/nexora` | `/en/nexora` | `app/[locale]/nexora/page.tsx` |
| `/nexora/{slug}` | `/en/nexora/{slug-en}` | `app/[locale]/nexora/[slug]/page.tsx` |
| `/clases` | `/en/classes` | `app/[locale]/clases/page.tsx` |
| `/clases/{curso}` | `/en/classes/{curso}` | `app/[locale]/clases/[curso]/page.tsx` |
| `/clases/{curso}/{leccion}` | `/en/classes/…` | `app/[locale]/clases/[curso]/[leccion]/page.tsx` |
| `/videos` | `/en/videos` | `app/[locale]/videos/page.tsx` |
| `/recursos` | `/en/resources` | `app/[locale]/recursos/page.tsx` |
| `/tools` | — (solo español) | `app/[locale]/tools/page.tsx`: catálogo de Syscall Tools |
| `/tools/subnetting` | — (solo español) | `app/[locale]/tools/subnetting/page.tsx`: entrenador de subnetting |
| `/tools/navaja-suiza` | — (solo español) | `app/[locale]/tools/navaja-suiza/page.tsx`: navaja suiza de red (subredes, MAC, puertos y conversores) |
| `/tools/calculadora-subredes`, `/tools/calculadora-ipv6`, `/tools/fabricante-mac`, `/tools/puertos`, `/tools/conversor-binario` | — (solo español) | Cada herramienta de la navaja en su propia página (`features/tools/red/ToolPage.tsx`; lista en `config/toolPages.ts`) |
| `/tools/puertos/{número}` | — (solo español) | Una página por puerto de `ports.ts` (`features/tools/red/PortPage.tsx`). Los números secundarios de un rango redirigen al principal |
| `/tools/tabla-cidr`, `/tools/mi-ip` | — (solo español) | Tabla CIDR imprimible y «¿Cuál es mi IP?» (esta lee `/api/mi-ip`) |
| `/tools/calculadora-vlsm`, `/tools/resumen-rutas` | — (solo español) | Calculadora VLSM y resumen de rutas (`features/tools/red/PlannerTools.tsx`), con la misma plantilla que las páginas propias |
| `/tools/chuletas`, `/tools/chuletas/{chuleta}` | — (solo español) | Chuletas de comandos imprimibles (`features/tools/red/cheatsheets.ts`) |
| `/tools/preguntas`, `/tools/preguntas/{tema}` | — (solo español) | Banco de preguntas (`features/tools/preguntas`): práctica y simulacro, y una página estática por tema |
| `/embed/{herramienta}` | — | Herramienta para insertar en otras webs. Tiene su propio layout raíz (`app/embed/layout.tsx`), el proxy no la toca y es la única ruta que se puede mostrar en un iframe ajeno |
| `/oui/{xxx}.json` | | Fabricantes de MAC por prefijo. Se generan al compilar (`scripts/build-oui.mjs`) en `public/oui/`, que no está en el repositorio |
| `/sobre-syscall` | `/en/about` | `app/[locale]/sobre-syscall/page.tsx` |
| cualquier otra | | `app/[locale]/[...rest]/page.tsx` → 404 localizada |
| `/og/{locale}/{key}` | | Imágenes Open Graph (PNG estático) |
| `/sitemap.xml`, `/robots.txt` | | `app/sitemap.ts`, `app/robots.ts` |
| `/feed.xml` | `/en/feed.xml` | `app/[locale]/feed.xml/route.ts`: feed Atom de Nexora. Tiene extensión, así que el `matcher` de `proxy.ts` lo incluye de forma explícita |

`src/proxy.ts` traduce la URL pública a la ruta interna (`/en/classes` → `/en/clases`) usando `config/routes.ts`. Ver [I18N.md](I18N.md).

### Añadir una sección

1. Añadir la entrada en `routeSegments` (`src/config/routes.ts`) con su segmento por idioma.
2. Crear la carpeta `src/app/[locale]/<segmento-es>/page.tsx`.
3. Añadir la clave a `mainNavigation` (`src/config/navigation.ts`) y la etiqueta `nav.<clave>` en cada diccionario (TypeScript obliga a hacerlo).

## Capas

```text
config/      → constantes puras (idiomas, rutas, navegación, sitio). Sin dependencias de React.
content/     → datos editoriales. Cada archivo llama a defineContent(schema, data).
lib/content/ → esquemas, validación, visibilidad editorial y consultas (getStories, getLesson…).
lib/i18n/    → diccionarios, formato, selector de idioma.
lib/metadata → construcción de Metadata (canónica, hreflang, OG).
components/  → UI global. No importa contenido de ninguna sección.
features/    → UI específica de una sección (home, nexora, clases…).
app/         → páginas: leen params, consultan lib/ y componen features/.
```

## Renderizado

- Todas las páginas se **generan estáticamente** (`generateStaticParams`) a partir del contenido visible.
- **Cache Components está desactivado** (`cacheComponents: false`). Con él, `generateStaticParams` no admite listas vacías, y los catálogos pueden estar vacíos legítimamente: hoy lo están Vídeos, Clases y Recursos, que no tienen nada publicado. Para un sitio de contenido basado en archivos no aporta ventajas. Reevaluarlo cuando Next.js lo haga obligatorio.
- Un slug desconocido llama a `notFound()` y muestra la 404 localizada (`app/[locale]/not-found.tsx`, que lee el idioma con `next/root-params`).
- Los únicos componentes cliente son: navegación (`MainNav`, `LanguageSwitcher`), `FilteredList`, `ChapterNav`, los siete bloques interactivos de las historias (`DefinitionExplorer`, `BitExplorer`, `KeyExchange`, `TuringMachine`, `FloatBits`, `Huffman` y `Scheduler`), el entrenador de subnetting (`SubnettingTrainer`), las cuatro herramientas de la navaja suiza (`NetworkToolkit.tsx`) y la página de error.
- **A los componentes cliente se les pasan solo las propiedades que necesitan.** Todo lo que reciben se serializa en el payload que se entrega al navegador. Por ejemplo, `ChapterNav` recibe `{ id, title }` y no los capítulos completos, y `MainNav` recibe tres etiquetas y no el bloque `common` entero del diccionario.

### generateStaticParams en rutas dinámicas

Si `generateStaticParams` devuelve una lista vacía para un idioma, Next pasa solo `{ locale }` y descarta la ruta entera de la compilación: las páginas no se generan como estáticas y, con `dynamicParams = false`, dan 404. Por eso las rutas de puertos, chuletas y cursos devuelven la misma lista para todos los idiomas, y los idiomas sin la sección terminan en `notFound()`. Además, los parámetros de un segmento solo llegan a sus hijos si están en un `layout`: las lecciones listan curso y lección juntos.

## Contenido y visibilidad

- Los estados editoriales son `draft | review | published | archived`. Solo `published` es público.
- `isPreviewEnabled()`: está activa en `next dev`, o en cualquier entorno con `SYSCALL_CONTENT_PREVIEW=true`. En vista previa se muestra el contenido no publicado con un aviso, y todo el sitio queda en `noindex`.
- El sitemap y el feed Atom usan siempre `preview = false`. El feed solo lleva el título, la descripción y la categoría de cada historia, nunca el texto ni las notas editoriales. Todas las páginas lo anuncian con `<link rel="alternate" type="application/atom+xml">` (`buildMetadata`), y el pie de página lo enlaza.
- **Notas editoriales:** con `preview = false`, `getStories` y `getCourses` devuelven copias profundas sin ninguna propiedad `editorialNote`, a cualquier profundidad (`lib/content/editorial.ts`). La copia recorre solo arrays y objetos planos, que son los únicos que produce Zod, y no muta el original. Las páginas públicas no reciben esas notas, así que no pueden mostrarlas aunque un componente lo intente. Además, `SourcesList` solo las pinta si la página lo pide de forma explícita (`isPreviewEnabled()`).
- Ver [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Animaciones y accesibilidad

- Revelado al hacer scroll: clase `.reveal` con `animation-timeline: view()`, solo CSS. Si el navegador no lo soporta o el usuario prefiere movimiento reducido, el contenido se muestra sin animar. Nunca se oculta contenido que dependa de JavaScript.
- La barra de progreso de lectura y el cambio de la cabecera al hacer scroll usan `animation-timeline: scroll()`.
- El capítulo activo se detecta con `IntersectionObserver` (sin *listeners* de scroll). Los capítulos son anclas normales.
- **Mejora progresiva en los bloques interactivos.** Todos siguen el mismo patrón que `FilteredList`. `useHydrated()` (`components/hooks/useHydrated.ts`, basado en `useSyncExternalStore`) vale `false` en el servidor y en el primer render del cliente, así que el HTML del servidor y la hidratación siempre coinciden. Antes de hidratar, o sin JavaScript, cada bloque muestra un estado estático completo (el primer ejemplo con su resultado) y un aviso `<noscript>`. Los controles aparecen tras la hidratación. Los dos estados usan la misma función pura (`evaluateMachine`, `huffmanCode`, `schedule`…), así que el resultado tiene una única fuente.
- **Piezas compartidas** (`features/nexora/story/Interactive.tsx` y `Interactive.module.css`): `NoScriptNotice`, `Intro`, `Choices` (fila de botones-píldora para cargar ejemplos o ajustes, con `aria-pressed`) y las clases `interactive.button` e `interactive.scroll`. Un bloque nuevo debe usarlas en lugar de copiar estilos.
- **Tablas anchas en móvil.** Van dentro de `interactive.scroll`, que desplaza la tabla en su propia región y lleva `position: relative`: sin ella, las etiquetas `.visually-hidden` (posicionadas en absoluto) se escapan del recorte y ensanchan la página. La columna de la historia usa `minmax(0, 1fr)` también en móvil. Una prueba E2E recorre todas las historias del sitemap a 412 y 320 px y falla si alguna desborda.
- El explorador de definiciones usa checkboxes nativos y siempre incluye una tabla estática equivalente. Sus casillas aparecen sin cambio de maquetación apreciable: CLS medido de 0,0005 en escritorio y 0,0012 en móvil.
- `prefers-reduced-motion` anula duraciones y animaciones globalmente (`globals.css` y `tokens.css`).

## Seguridad y privacidad

- Cabeceras en `next.config.ts`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` y HSTS (solo en producción).
- **Limitación de la CSP:** `script-src` incluye `'unsafe-inline'` porque Next.js inyecta scripts en línea. Una CSP con *nonces* obligaría a renderizar todo dinámicamente. Se aceptará ese coste cuando haya contenido de terceros o formularios.
- No hay HTML de contenido inyectado (`dangerouslySetInnerHTML` no se usa). El contenido es TypeScript validado, no MDX, así que el texto editorial no puede ejecutar código.
- Sin cookies, scripts de terceros ni formularios. Las fuentes se sirven desde el propio dominio (`next/font`).
- **Contador de uso anónimo** (`app/api/stats/route.ts`, `lib/stats/events.ts`). Syscall Tools envía a `/api/stats`, en el propio dominio, eventos de una lista cerrada (ejercicio respondido, examen empezado o terminado, con tipo, nivel y resultado o nota, y el primer uso de cada herramienta de red en una visita) validados con Zod en modo estricto. Cada evento solo incrementa contadores en un hash mensual y otro total de Upstash Redis. No se lee ni se guarda la IP, ni hay cookies ni identificadores. Si el navegador envía Global Privacy Control o Do Not Track, no se manda nada. Solo se aceptan peticiones con `Origin` del propio sitio y de 512 bytes como máximo. **Límite:** sin identificar a nadie no se puede limitar por persona, así que alguien con un script podría inflar las cifras; son orientativas.
- Las imágenes OG se generan para un conjunto cerrado de claves; nunca a partir de texto recibido en la petición.
- La página de error no muestra detalles internos.

## Fuera del alcance actual

No hay cuentas de usuario, pagos, comentarios, CMS, panel de administración, analítica de visitas, buscador ni reproductor incrustado de vídeo. La única base de datos es el Redis del contador anónimo de Syscall Tools. La arquitectura deja espacio para añadirlos:

- Un CMS sustituiría `src/content/*`, manteniendo los esquemas de `lib/content/schema.ts`.
- Las cuentas irían en un segmento propio fuera de los catálogos estáticos.
- El buscador puede indexar los mismos datos que `getAlternateTable`.

## Problemas conocidos

- La animación de revelado no se ejecuta en navegadores sin *scroll-driven animations* (por ejemplo, Firefox sin flag). El contenido se muestra igualmente, sin animar.
- El menú móvil necesita JavaScript. Sin JS, el pie de página ofrece toda la navegación.
- `npm audit` informa de 5 vulnerabilidades altas en dependencias de desarrollo de `eslint-config-next` (`braces`/`micromatch`). No afectan al código servido. La corrección propuesta degrada `eslint-config-next` a la versión 14, así que se deja pendiente de una actualización upstream.
- No se ha ejecutado Lighthouse. No hay puntuaciones medidas.

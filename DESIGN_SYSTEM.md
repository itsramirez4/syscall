# Sistema de diseño

Todos los valores viven en [`src/styles/tokens.css`](src/styles/tokens.css). Los componentes **no** usan colores ni medidas sueltos.

## Identidad

- Syscall: oscuro, cian eléctrico, contraste alto, guiños 8-bit y de terminal usados con intención.
- **Nexora**: el mismo lenguaje, más cinematográfico. Usa líneas de escaneo, horizonte luminoso, titulares grandes y la firma «Nexora · Un proyecto de Syscall».
- **Clases**: el mismo lenguaje, más sobrio. Usa superficies tranquilas, numeración y estructura, con menos efectos.

> **Logotipo provisional.** El repositorio no contenía el logotipo ni la mascota oficiales. `Wordmark.tsx` es un logotipo de solo texto (`> SYSCALL▮`) en la fuente pixel. Cuando existan los recursos oficiales, colocarlos en `public/brand/` y sustituir el componente. El favicon (`public/favicon.svg`) es igualmente provisional.

## Color

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-bg` | `#080B12` | Fondo principal |
| `--color-bg-alt` | `#0D1320` | Fondo secundario, bloques destacados |
| `--color-surface` | `#111A28` | Tarjetas, campos |
| `--color-border` | `#243247` | Bordes |
| `--color-accent` | `#00D9FF` | Acciones, estados activos, detalles |
| `--color-accent-soft` | `#67E8F9` | Enlaces, hover |
| `--color-text` | `#F4F7FB` | Texto principal |
| `--color-text-muted` | `#9AA9BC` | Texto secundario |
| `--color-warning` | `#FFC857` | Borradores, cuestiones debatidas |

Reglas:

- El cian se reserva para acciones y detalles. No se aplica brillo a todo.
- **El color nunca es el único indicador de estado.** El elemento activo de la navegación lleva además una barra y negrita. Los filtros pulsados llevan además un ✓ y `aria-pressed`. Los veredictos del explorador combinan icono (●◐○) y texto.

## Tipografía

| Token | Fuente | Uso |
| --- | --- | --- |
| `--font-sans` | Inter | Texto |
| `--font-display` | Space Grotesk | Titulares |
| `--font-mono` | JetBrains Mono | Etiquetas, metadatos, código |
| `--font-pixel` | Silkscreen | Marca, fechas, índices (con moderación) |

Escala fluida con `clamp()`: de `--text-xs` a `--text-4xl`. Las fuentes las aloja `next/font` en el propio dominio.

## Espaciado y layout

- Escala `--space-1` (4 px) … `--space-10` (128 px); `--section-gap` fluido entre secciones.
- Contenedores: `--container-max` (72 rem), `--container-wide` (84 rem), `--container-prose` (42 rem, lectura).
- `--gutter` fluido (16–32 px). Diseño *mobile first*; puntos de corte habituales: 40, 48, 60, 64 y 72 rem.

## Componentes globales (`src/components`)

| Componente | Notas |
| --- | --- |
| `layout/SiteHeader`, `SiteFooter`, `PageHero`, `StatusPage` | Estructura común. |
| `navigation/MainNav` | Menú móvil accesible (`aria-expanded`, cierre con Escape y al navegar). |
| `navigation/LanguageSwitcher` | Mantiene la página equivalente. Ver I18N.md. |
| `ui/ButtonLink` | Variantes `primary`, `secondary`, `ghost`; prop `external` añade aviso para lectores de pantalla. |
| `ui/Badge`, `Container`, `SectionHeader`, `Breadcrumbs`, `EmptyState` | |
| `content/ContentBlocks` | Bloques compartidos por historias y lecciones. |
| `content/SourcesList`, `PreviewBanner`, `FilteredList` | |

Los componentes de sección viven en `src/features/<sección>` y no se duplican con los globales.

## Estados

- **Vacío:** `EmptyState`, con un mensaje honesto y, si existe, una alternativa real.
- **Error:** `app/[locale]/error.tsx`, con botón de reintento y vuelta al inicio.
- **404:** `app/[locale]/not-found.tsx`, que enlaza a todas las secciones.
- **Borrador** (solo en vista previa): `PreviewBanner` y `Badge tone="warning"`.
- **Foco:** `--focus-ring` (doble anillo, visible sobre cualquier fondo); enlace «Saltar al contenido».

## Movimiento

- Duraciones: `--duration-fast`, `--duration-base` y `--duration-slow`; curvas: `--ease-out` y `--ease-in-out`.
- Se animan solo `transform` y `opacity` (y `stroke-dashoffset` en el hero).
- `.reveal`: entrada al hacer scroll, solo CSS. Ver ARCHITECTURE.md.
- Con `prefers-reduced-motion: reduce`, todas las duraciones pasan a 0 y se desactivan las animaciones.

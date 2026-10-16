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
   - `sources[]`: fuentes con `id`, `kind`, `title` y, opcionalmente, `author`, `publisher`, `year`, `url`, `note` y `editorialNote`. Ver «Notas de las fuentes».
   - `translations.<locale>`: `status`, `slug` (kebab-case ASCII, estable), `title`, `description` (máx. 220 caracteres, se usa en metadatos), `subtitle?`, `updatedAt?` (AAAA-MM-DD), `editorialNote?` (solo visible en vista previa) y `chapters[]`.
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

Para crear un bloque narrativo nuevo:

1. Añadir su esquema a `storyBlockSchema`.
2. Crear el componente en `src/features/nexora/story/`.
3. Añadir su `case` en `StoryBlocks.tsx`.

## Notas de las fuentes

| Campo | Para quién | Dónde aparece |
| --- | --- | --- |
| `note` | El lector | Se publica en la lista de fuentes. Redáctala como texto público. |
| `editorialNote` | El equipo editorial | **Nunca en la web pública.** Fuera de la vista previa, los cargadores (`getStories`, `getCourses`) eliminan el campo de los datos con `withoutEditorialNotes` (`src/lib/content/editorial.ts`), así que no llega ni al HTML ni al payload enviado al navegador. En vista previa aparece etiquetado como «Nota editorial (solo vista previa)». |

Lo mismo vale para el `editorialNote` de cada traducción de una historia o un curso, y para cualquier `editorialNote` que el esquema admita en el futuro en una estructura anidada: la eliminación es recursiva. No hay que poner en `note` nada interno, como pendientes, dudas o tareas: una prueba lo comprueba.

Las referencias `sourceIds` de los avisos, la cronología y las lecciones de los cursos deben apuntar a fuentes declaradas en la misma historia o curso.

## Rigor (obligatorio)

- No inventar citas, fechas, testimonios, fotografías ni referencias.
- Las referencias `sourceIds` deben apuntar a fuentes declaradas; el esquema lo comprueba.
- Usar `callout` para distinguir hechos documentados, interpretaciones, cuestiones debatidas e incertidumbres.
- Toda imagen debe indicar su procedencia y licencia.
- Antes de pasar a `review`, comprobar cada afirmación contra las fuentes citadas, anotando la página o URL concreta.

### Estado de la historia piloto (`primer-computador`)

Está en **`draft`**. Usa hechos ampliamente documentados redactados con prudencia, pero **no se ha contrastado página a página** con las fuentes citadas. Las fuentes son obras reales; las que llevan `editorialNote` están pendientes de consulta. La auditoría del 2026-10-16 está en `docs/editorial/`. Requiere revisión humana antes de publicarse.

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
- Los cuatro recursos actuales (documentación oficial) están en `review` a la espera de aprobación editorial.

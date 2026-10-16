# Changelog

## Sin publicar

Seguridad editorial, validación y accesibilidad (fase técnica 1). No cambia ningún veredicto histórico ni estado editorial.

- Fuentes: nuevo campo `editorialNote`, separado de `note`. Los cargadores públicos eliminan las notas editoriales de los datos de forma recursiva, sin mutar el original. Las tres notas internas de la historia piloto pasan a `editorialNote`, sin cambios de texto.
- Las comprobaciones de propiedad usan `Object.hasOwn`, de modo que un criterio con ID `constructor` ya no se confunde con una propiedad heredada (validación, evaluador, tabla, `format` y ruta OG). Los errores de IDs duplicados indican qué ID se repite.
- Explorador sin JavaScript: el aviso aparece antes de la introducción y de la lista de criterios.
- Validación: se rechazan las claves de `meets` que no son criterios, y los IDs de criterios o máquinas duplicados. Se comprueban las referencias a fuentes en las lecciones de los cursos.
- Explorador: sin JavaScript ya no muestra casillas que no funcionan. Muestra los criterios, el resultado con todos los criterios exigidos, un aviso y la tabla completa.
- Payload del cliente: `ChapterNav` y `MainNav` reciben solo los datos que usan.
- Pruebas: 25 unitarias y 8 E2E nuevas (de 25 a 50 unitarias y de 39 a 47 E2E), incluidas las de vista previa en móvil y sin JavaScript.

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

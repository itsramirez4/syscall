# Syscall

Plataforma web oficial de **Syscall**: divulgación informática, documentales interactivos (**Nexora**), formación (**Clases**), vídeos y recursos, bajo una única identidad y un único dominio.

> Dominio definitivo pendiente de elección (`syscall.es` / `syscall.com`). La URL base se configura con `NEXT_PUBLIC_SITE_URL`.

## Requisitos

- Node.js ≥ 20.9 (desarrollado con Node 24)
- npm (el lockfile es `package-lock.json`)

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # opcional: ajusta NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

En `next dev` el **modo vista previa** está activo por defecto: verás los borradores con un aviso. Para ver el sitio tal como será en producción: `SYSCALL_CONTENT_PREVIEW=false npm run dev`.

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (Turbopack). |
| `npm run build` / `npm start` | Compilación y servidor de producción. |
| `npm run lint` | ESLint (config de Next.js + TypeScript). |
| `npm run typecheck` | Genera tipos de rutas y ejecuta `tsc --noEmit`. |
| `npm test` | Pruebas unitarias (Vitest): rutas, i18n, validación y visibilidad de contenido. |
| `npm run check` | lint + typecheck + unit tests. |
| `npm run build:preview` | Compila la variante de vista previa (borradores visibles) en `.next-preview`. |
| `npm run test:e2e` | Compila ambas variantes y ejecuta Playwright (escritorio, móvil y vista previa). |
| `npm run test:e2e:only` | Ejecuta Playwright sobre compilaciones ya existentes. |

La primera vez que uses Playwright: `npx playwright install chromium`.

## Estructura

```text
src/
  app/[locale]/        Rutas públicas (raíz por idioma; ver I18N.md)
  app/og/              Imágenes Open Graph generadas en compilación
  app/sitemap.ts       Sitemap (solo contenido publicado)
  app/[locale]/feed.xml/  Feed Atom de Nexora (/feed.xml, /en/feed.xml)
  app/robots.ts
  proxy.ts             Enrutado por idioma (antes "middleware")
  config/              Idiomas, rutas, navegación, datos del sitio
  content/             Contenido versionado (historias, cursos, vídeos, recursos, diccionarios)
  lib/                 Validación y acceso al contenido, i18n, metadatos
  components/          Componentes globales (layout, navegación, ui, contenido)
  features/            Componentes por sección (home, nexora, clases, recursos…)
  styles/              Tokens de diseño, estilos globales y fuentes
tests/unit, tests/e2e
```

## Documentación

- [ARCHITECTURE.md](ARCHITECTURE.md) — rutas, módulos, renderizado, seguridad y decisiones técnicas.
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — paleta, tipografía, componentes y reglas visuales.
- [CONTENT_GUIDE.md](CONTENT_GUIDE.md) — cómo crear, validar y publicar contenido.
- [I18N.md](I18N.md) — idiomas, URLs y traducciones.
- [CHANGELOG.md](CHANGELOG.md)

## Despliegue

El sitio necesita un servidor Node (o una plataforma compatible con Next.js, como Vercel) porque usa `proxy.ts` para el enrutado por idioma; no es una exportación estática.

1. Definir `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
2. **No** definir `SYSCALL_CONTENT_PREVIEW=true` en el despliegue público.
3. `npm ci && npm run build && npm start`.

Una vista previa editorial puede desplegarse aparte con `SYSCALL_CONTENT_PREVIEW=true`: añade `noindex` a todas las páginas y `Disallow: /` en `robots.txt`. **No se ha realizado ningún despliegue todavía.**

## Pendiente antes de publicar

- Logotipo, mascota (perezoso pixel-art) y tipografías oficiales: no estaban en el repositorio. Se usa un logotipo provisional de solo texto (`src/components/brand/Wordmark.tsx`).
- Verificar la historia piloto contra sus fuentes y pasarla a `published` (ver CONTENT_GUIDE.md).
- Aprobar o retirar los recursos en estado `review`.
- Páginas legales (aviso legal, privacidad) con los datos reales del titular.
- URLs reales de redes sociales (`src/config/site.ts`), si las hay.
- Traducción inglesa del contenido (la interfaz ya está traducida).

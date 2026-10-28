# Auditoría de Lighthouse (local) — 2026-10-28

Primera medición antes del despliegue. Sirve como punto de partida para comparar cuando el sitio esté en producción.

## Método

- Compilación de producción (`npm run build`, sin vista previa) servida con `next start` en local.
- Lighthouse 13.6 con el Chromium de Playwright, perfil móvil por defecto (412 px, CPU ×4 y red lenta simuladas). Dos páginas también en escritorio.
- Doce páginas: portada, catálogo de Nexora, ocho historias (una por cada tipo de bloque interactivo, más una en inglés), Clases, Recursos y Sobre Syscall.
- Para separar el ruido de los problemas reales, la portada y una historia se midieron tres veces más.

Para repetirla: `npx lighthouse <url> --chrome-flags="--headless=new"`, con `CHROME_PATH` apuntando al Chromium de Playwright si no hay Chrome instalado.

## Resultados

| Página (móvil) | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT |
| --- | --- | --- | --- | --- | --- | --- |
| Portada | 76–88 | 100 | 100 | 100 | 0,9–1,8 s | 480–960 ms |
| Nexora (catálogo) | 84 | 100 | 100 | 100 | 0,9 s | 580 ms |
| Historias (8) | 68–85 | 96–100 → 100 | 100 | 100 | 1,3–2,1 s | 580–2.360 ms |
| Clases, Recursos, Sobre Syscall | 85–88 | 100 | 100 | 100 | 1,0–1,4 s | 450–570 ms |

En escritorio, la portada saca 92 de rendimiento y `/nexora/llamadas-al-sistema`, 98. CLS es 0 o 0,001 en todas las páginas. Cada página transfiere entre 300 y 370 KiB, de los que unos 160–180 KiB son JavaScript.

## Accesibilidad: corregido

- **Contraste en el explorador de definiciones** (`/nexora/primer-computador` y las demás historias con explorador). Las tarjetas que no cumplen se atenuaban con `opacity: 0.62`, y eso dejaba la fecha y el veredicto en 2,63:1 y la nota en 3,51:1. Ahora se distinguen por el fondo y el color del título, sin opacidad. Los textos quedan entre 5,03:1 y 7,76:1.
- **Tamaño de los botones de bit en la coma flotante** (`/nexora/coma-flotante`). Los 16 bits en una fila medían 17,6 px de ancho a 412 px, por debajo de los 24 px de WCAG 2.5.8. Por debajo de 30rem pasan a dos filas de 8. Los nombres de los campos se convierten en una leyenda y el borde inferior de cada bit lleva el color de su campo.

## Accesibilidad: no corregido a propósito

- **`label-content-name-mismatch` en los botones de bit** (bloques `bits` y `floatBits`). El botón muestra «0» o «1», y su nombre accesible es «Bit de valor 8» o «Bit de signo». Lighthouse no lo puntúa. El dígito es el estado del botón, no su etiqueta, y el estado ya lo anuncia `aria-pressed`. Meter el dígito en el nombre lo haría cambiar con cada pulsación, y con 16 botones que muestran «0», decir «pulsa 0» con control por voz sería ambiguo. Ocultar el dígito con `aria-hidden` no quita el aviso.

## Rendimiento: pendiente de medir en producción

El único indicador que falla es el **Total Blocking Time** en móvil, sobre todo en las historias (1,0–1,4 s en mediciones repetidas). Hay que tenerlo en cuenta al leerlo:

- **El ruido es grande en local.** La misma página varió entre 480 y 960 ms entre ejecuciones, y la máquina rinde poco para Lighthouse (`benchmarkIndex` ≈ 970). La medición en producción, con PageSpeed Insights, será la referencia.
- **Casi todo el script es el runtime de React y Next** (los dos chunks comunes, ~400 KB sin comprimir), que se ejecuta al hidratar. El código propio de los bloques es pequeño. Las «posibles mejoras» que sugiere Lighthouse son menores: 14 KiB de JavaScript antiguo y 26–29 KiB sin usar, ambos en código del framework.
- **En las historias, el resto del coste es maquetación** (~1 s con la CPU ×4). No viene de las animaciones de aparición: con `prefers-reduced-motion` cuesta lo mismo. Tampoco escala con el contenido: ocultando todos los capítulos apenas cambia. No se pudo atribuir a un elemento concreto con el ruido de esta máquina, así que no se ha tocado nada a ciegas.

Siguiente paso: medir en producción. Si el TBT de las historias sigue alto, sacar un perfil de rendimiento de Chrome sobre una historia para localizar la maquetación cara.

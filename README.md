# Bruno De Cruz

[Portfolio](https://bruno-de-cruz.vercel.app/) de inteligencia artificial y ciencia de datos.

La portada y los cinco proyectos son páginas HTML independientes. Vite prepara la salida en `dist/`. Las animaciones usan WebGL y Canvas 2D, con una versión de movimiento reducido según las preferencias del navegador.

## Desarrollo local

Usá Node.js 24 y ejecutá `npm ci` seguido de `npm run dev`.

## Compilación

Ejecutá `npm run build` y después `npm run preview` para revisar la versión de producción. Vercel publica desde `main`.

## Estructura

- `index.html` contiene la portada, la presentación y el contacto.
- `vuelo.html`, `anomalias.html`, `senas.html`, `pitch-dynamics.html` y `cropilot.html` contienen los proyectos.
- `public/assets/` contiene las fuentes, los estilos, las partículas, el retrato y los diagramas interactivos. Vite copia estos recursos a `dist/assets/`.

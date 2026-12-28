# Sitio de Jhon Byron Quiroz

Página personal hecha con [Astro](https://astro.build). Se genera como HTML estático: la carpeta `dist/` se puede subir a cualquier hosting.

## Uso

Requiere Node 22.23.4 o superior.

| Comando           | Qué hace                                          |
| ----------------- | ------------------------------------------------- |
| `npm install`     | Instala las dependencias (solo la primera vez)    |
| `npm run dev`     | Abre el sitio en `http://localhost:4321` y recarga al editar |
| `npm run build`   | Genera la versión final en `dist/`                |
| `npm run preview` | Muestra en local lo generado en `dist/`           |
| `npm run check`   | Revisa tipos y errores                            |

El sitio ya no se abre con doble clic en `index.html`: usa `npm run dev` o `npm run preview`.

## Dónde se cambia cada cosa

| Quiero cambiar…                              | Archivo                          |
| -------------------------------------------- | -------------------------------- |
| Nombre, lema, correo, LinkedIn, menú         | `src/data/sitio.ts`              |
| Áreas, sus colores y el ritmo inicial        | `src/data/areas.ts`              |
| Servicios                                    | `src/data/servicios.ts`          |
| Trayectoria (lista y bandas del vinilo)      | `src/data/trayectoria.ts`        |
| Texto de presentación y títulos de sección   | el componente en `src/components/` |
| Colores, tipografía y botones                | `src/styles/global.css`          |
| Dominio (URL canónica)                       | `site` en `astro.config.mjs`     |

El retrato, los sonidos y el vinilo están dibujados para cuatro áreas y cuatro etapas. Para añadir o quitar alguna también hay que tocar `Retrato.astro`, `secuenciador.ts` o `vinilo-3d.ts`.

## Estructura

```
src/
  pages/index.astro     Orden de las secciones
  layouts/Base.astro    <head>, SEO y datos estructurados
  components/           Una pieza por sección
  data/                 Contenido
  scripts/              Interacción (principal.ts es la entrada)
  styles/global.css     Variables y estilos comunes
original/               Versión anterior, sin Astro; solo como copia de seguridad
```

## Cómo se mantiene rápido

- El HTML llega completo y con el CSS dentro; la carga inicial pide un solo script pequeño.
- GSAP (retrato) y Three.js (vinilo) se descargan al acercarse a su sección. No los importes desde `principal.ts` ni desde los archivos que este importa directamente.
- El vinilo deja de dibujarse cuando sale de la pantalla.
- La fuente Archivo se sirve desde el propio sitio, recortada a caracteres latinos, pesos 500–900 y anchos 82–100 %. Fuera de esos rangos no cambia de forma; si los necesitas, usa el archivo completo de `@fontsource-variable/archivo`.

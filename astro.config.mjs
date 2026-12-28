// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Al publicar, pon aquí tu dominio: activa la URL canónica y og:url.
  // site: 'https://tudominio.com',
  build: {
    // El CSS es pequeño: va dentro del HTML y evita una petición que bloquea el primer pintado.
    inlineStylesheets: 'always',
  },
});

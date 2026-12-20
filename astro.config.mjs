import { defineConfig } from 'astro/config';

// `SITE_URL` y `BASE_PATH` solo hacen falta al publicarla: en la raíz de un dominio no se toca nada.
export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH ?? '/',
  build: { inlineStylesheets: 'always' },
});

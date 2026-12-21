# MyNothing Web

Página de descargas de las apps de [MyNothing](https://github.com/enrikku/MyNothing), hecha con Astro:
https://mynothing.vercel.app

```bash
npm install
npm run apks      # compila los siete APK firmados y los deja en public/apk
npm run dev       # verla en local
npm run build     # queda en dist, lista para cualquier alojamiento de archivos
```

`npm run apks` necesita el proyecto de las apps en `../MyNothing` (o donde diga `MYNOTHING_DIR`) con su clave de firma. Con
`npm run apks -- --copy` usa los APK que ya estén compilados, y con `npm run apks -- criba` solo se cambia esa app. Anota versión, tamaño y huella en `src/data/releases.json`.

Si `releases.json` está vacío (`{}`), la web solo presenta las apps, sin botones ni instrucciones de instalación.

Los APK van en git, porque Vercel publica lo que hay en `main`: súbelos junto con `releases.json`.

## Contenido

- La portada enseña una tarjeta por app; cada una lleva a su página (`src/pages/[app].astro`).
- Textos y capturas, en `src/data/apps.ts`. Las capturas están en `src/assets/shots`, a 1080 × 2320, sin la barra de estado.
- La puesta en marcha de Gastos (Supabase) y Surco (Spotify), en `src/components/GastosSetup.astro` y `SurcoSetup.astro`.
- `src/data/gastos.sql` crea las tablas de Gastos en Supabase. Si cambian en la app, hay que cambiarlas también aquí.

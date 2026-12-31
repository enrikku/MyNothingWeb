# MyNothing Web

Página de descargas de las apps de [MyNothing](https://github.com/enrikku/MyNothing), hecha con Astro:
https://mynothing.vercel.app

```bash
npm install
npm run apks      # compila los nueve APK firmados y los deja en apk (fuera de git)
npm run publish-apks   # los sube a GitHub Releases
npm run dev       # verla en local
npm run build     # queda en dist, lista para cualquier alojamiento de archivos
```

`npm run apks` necesita el proyecto de las apps en `../MyNothing` (o donde diga `MYNOTHING_DIR`) con su clave de firma. Con
`npm run apks -- --copy` usa los APK que ya estén compilados, y con `npm run apks -- criba` solo se cambia esa app. Anota versión, tamaño y huella en `src/data/releases.json`.

Si `releases.json` está vacío (`{}`), la web solo presenta las apps, sin botones ni instrucciones de instalación.

Los APK no van en git: están en las [Releases](https://github.com/enrikku/MyNothingWeb/releases) de este repositorio, una por versión, y
la web enlaza a ellas. Para publicar una versión nueva:

1. Sube la versión en `../MyNothing` (`AndroidApplicationConventionPlugin.kt`).
2. `npm run apks`, para compilar y anotar los APK en `releases.json`.
3. `npm run publish-apks`, que necesita [gh](https://cli.github.com) con la sesión iniciada.
4. Commit y push de `releases.json`. Siempre después del paso 3: si no, la web enlazaría a algo que aún no existe.

## Windows y Linux

Explorer, Lectio, Gastos, Vinilo, Surco y Pliego están también en [MyNothingDesktop](https://github.com/enrikku/MyNothingDesktop), con la misma numeración, y
Tareas solo está allí. Cuando
haya una Release allí, `npm run desktop` copia sus paquetes a una de aquí (`desktop-v0.1.0`…) y los anota en `src/data/desktop.json`.
Después, commit y push. Si ese archivo está vacío (`{}`), la web solo habla de Android.

## Novedades

Cada versión que se publica necesita su entrada en `src/data/news.ts`, con lo que nota quien usa la app. Si falta, `npm run build` se
para y dice cuál es. Salen en la página de cada app y en `/novedades`.

## Contenido

- La portada enseña una tarjeta por app; cada una lleva a su página (`src/pages/[app].astro`).
- Textos y capturas, en `src/data/apps.ts`. Las capturas están en `src/assets/shots`, a 1080 × 2320, sin la barra de estado.
  Las que llevan `-pc` son las de Windows y Linux, y salen de las pruebas de MyNothingDesktop. Mira que no enseñen rutas con tu usuario.
- La puesta en marcha de Gastos (Supabase) y Surco (Spotify), en `src/components/GastosSetup.astro` y `SurcoSetup.astro`.
- `src/data/gastos.sql` crea las tablas de Gastos en Supabase. Si cambian en la app, hay que cambiarlas también aquí.

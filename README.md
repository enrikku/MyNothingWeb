# MyNothing Web

Página de descargas de las apps de [MyNothing](https://github.com/enrikku/MyNothing), hecha con Astro:
https://mynothing.vercel.app

```bash
npm install
npm run apks      # compila los cinco APK firmados y los deja en public/apk
npm run dev       # verla en local
npm run build     # queda en dist, lista para cualquier alojamiento de archivos
```

`npm run apks` necesita el proyecto de las apps en `../MyNothing` (o donde diga `MYNOTHING_DIR`) con su clave de firma. Con
`npm run apks -- --copy` usa los APK que ya estén compilados. Anota versión, tamaño y huella en `src/data/releases.json`.

**Ahora mismo no se ofrece ningún APK**, por decisión propia: `releases.json` está vacío y la página solo presenta las apps. Al
ejecutar `npm run apks` vuelven los botones y las instrucciones.

Los APK van en git, porque Vercel publica lo que hay en `main`: súbelos junto con `releases.json`.

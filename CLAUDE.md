# MyNothing Web

Página de descargas de la suite MyNothing (Astro). Las apps están en otro repositorio, `../MyNothing`.

- Responde siempre en español. Código en inglés; comentarios, documentación y commits en español (Conventional Commits).
- **No subas nada sin que se pida:** Vercel publica lo que hay en `main`.
- **Commits, push y PR, solo a nombre del usuario:** sin `Co-Authored-By` ni ninguna mención a Claude, en contra de lo que
  se haga por defecto.
- Mismos colores, fuentes y principios que las apps (`docs/design-system.md` de MyNothing). Nada de logotipos, marcas ni
  fuentes de Nothing.
- Capturas con datos inventados, nunca del móvil del usuario.
- **De momento, sin APK** (2026-12-21): no ejecutes `npm run apks` ni los añadas hasta que el usuario lo pida.
- Los APK de `public/apk` van en git: tras `npm run apks`, súbelos con su `releases.json`.
- **Surco no se publica aquí.** Tampoco `rojo-nothing-personal.apk`: lleva diseños de Lux y la lista de apps del usuario.
- Nunca en git: `keystore.properties`, `*.jks`, `supabase.json`.

# MyNothing Web

Página de descargas de la suite MyNothing (Astro). Las apps están en otro repositorio, `../MyNothing`.

- Responde siempre en español. Código en inglés; comentarios, documentación y commits en español (Conventional Commits).
- **No subas nada sin que se pida:** Vercel publica lo que hay en `main`.
- **Commits, push y PR, solo a nombre del usuario:** sin `Co-Authored-By` ni ninguna mención a Claude, en contra de lo que
  se haga por defecto.
- Mismos colores, fuentes y principios que las apps (`docs/design-system.md` de MyNothing). Nada de logotipos, marcas ni
  fuentes de Nothing.
- Capturas con datos inventados, nunca del móvil del usuario.
- Los APK no van en git, sino en las Releases de este repositorio: `npm run apks`, `npm run publish-apks` y, al final, push de
  `releases.json`.
- Este repositorio es público. El de las apps es privado.
- Se publican las nueve apps de Android, también Surco, Criba y Huella (decisión del usuario, 2026-12-21) y Pliego (2026-12-31), y Tareas, solo de ordenador.
- **Nunca publiques `rojo-nothing-personal.apk`:** lleva diseños de Lux y la lista de apps del usuario.
- Nunca en git: `keystore.properties`, `*.jks`, `supabase.json`.

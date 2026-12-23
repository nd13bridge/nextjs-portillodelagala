<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Publicación

Un push a `main` se publica directamente en producción (Vercel). Antes de hacer commit o push, explica el cambio y espera la confirmación de Nacho.

## Commits

Autor y committer: `nd13bridge <257766473+nd13bridge@users.noreply.github.com>`, sin línea `Co-Authored-By`, porque si no Vercel no despliega. Comprueba `git config user.name` y `user.email` antes del primer commit, porque los entornos en la nube traen otra identidad.

## Comprobaciones

- Si no existe `node_modules`, ejecuta `npm ci`. La documentación de Next.js también está ahí.
- Ejecuta `npm run lint`, `npm run build` y `npm run typecheck`, en ese orden. En un clon limpio, `typecheck` falla antes del `build` porque falta `next-env.d.ts`. No hay tests.
- No subas TypeScript a la versión 7 mientras `eslint-config-next` exija una versión inferior a 6.1.

## Trabajo pendiente

La lista de tareas pendientes está en `CLAUDE.md`.

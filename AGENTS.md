# Producto

App web pensada principalmente para imprimir de forma remota en una impresora que está en otra ciudad. También permite guardar documentos y editarlos desde una biblioteca, incluyendo la edición de documentos de Word y su envío a imprimir.

# Reglas de código

## Filosofía
- Código mínimo y fácil de leer. Prefiere la solución más simple que funcione.
- No agregues sobreingeniería: nada de type guards manuales, parseo defensivo
  de respuestas ni wrappers que se usen una sola vez.
- El backend es propio y está tipado: confía en los tipos, no revalides las respuestas.

## Server Actions
- Un server action por endpoint, de ~10 líneas.
- Usa siempre los helpers compartidos de `@/server/lib/`
  (`apiClient`, `getAuthHeader`, `actionSuccess`, `actionFailure`).
  No los redefinas dentro de un archivo de actions.
- Valida con Zod solo la entrada del usuario.
- `revalidatePath` solo en mutaciones.
- Los tipos de las respuestas van en `@/server/types`, en un archivo aparte.
- Usa axios para las peticiones al backend

## Antes de escribir código
- Revisa si ya existe un helper en `server/lib/` antes de crear uno nuevo.
- Mira un archivo de actions existente y sigue el mismo patrón.

## UI
- Usa componentes de shadcn/ui desde `@/components/ui`. Si falta alguno,
  instálalo con la CLI de shadcn; no lo escribas a mano.
- La identidad visual está en `DESIGN.md`. Aplícala personalizando los
  componentes de `components/ui` (variantes), no con clases sueltas repetidas.
- Nunca pongas toda una página en un solo archivo. `page.tsx` debe ser corto:
  compone secciones y componentes. Si un archivo pasa de ~150 líneas, sepáralo.
- Componentes específicos de una ruta van en esa ruta (`_components/`);
  los reutilizables van en `components/`.
- Server Components por defecto; `"use client"` solo donde haya interactividad.

## Supabase
- El proyecto usa Supabase (proyecto `xsswutpfrnpjnscufvvf`). El MCP remoto
  `supabase` está configurado en el `opencode.json` global.
- Si el MCP aparece como `needs authentication`, pide al usuario autenticarse
  desde `/mcps` → `supabase` → Sign in. No ejecutes `opencode mcp auth` por shell.
- Antes de hacer cambios de esquema, inspecciona primero las tablas existentes.
- Nunca expongas `service_role` ni claves secretas en el cliente; en Next.js
  todo lo `NEXT_PUBLIC_` llega al navegador.
- Habilita RLS en toda tabla de esquemas expuestos y verifica los cambios con
  una consulta de prueba.

## Skills y herramientas
- Para crear o modificar interfaz, usa siempre la skill `impeccable`.
- Para crear server actions, sigue la skill sigue el patron  de `server/action-ejemplo/action`
- Para cualquier tarea relacionada con Supabase (Database, Auth, Edge Functions,
  Realtime, Storage, RLS, migraciones, CLI, MCP, debugging), usa la skill
  `supabase`.
- Antes de crear o modificar tablas, columnas, índices, políticas RLS,
  migraciones, triggers, funciones o consultas SQL en Postgres, usa la skill
  `supabase-postgres-best-practices`.
- Antes de usar una API de framework que no hayas usado en este repo, consulta Context7.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

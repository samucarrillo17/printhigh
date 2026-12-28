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

## Skills y herramientas
- Para crear o modificar interfaz, usa siempre la skill `impeccable`.
- Para crear server actions, sigue la skill sigue el patron  de `server/action-ejemplo/action`
- Antes de usar una API de framework que no hayas usado en este repo, consulta Context7.
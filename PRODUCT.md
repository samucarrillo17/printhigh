# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Familia (usuario principal del MVP):** miembros de la familia del autor. Dos situaciones de uso:
  - Quien necesita imprimir un documento en una impresora que está en otra ciudad, sin estar físicamente allí ni pedirle a alguien que lo reciba.
  - Quien quiere tener sus documentos guardados, ordenados y editables en un solo lugar.
- **Más adelante:** otras personas o familias. El producto nace para la familia y podría abrirse a otros usuarios después (confirmado como intención, sin fecha).

## Product Purpose

PrintHigh es una app web en español para imprimir de forma remota en una impresora propia ubicada en otra ciudad, y para guardar, organizar y editar documentos desde una biblioteca, incluida la edición de documentos de Word y su envío a imprimir. La impresión remota es la funcionalidad estrella; se irán añadiendo más herramientas con el tiempo.

Éxito del MVP: poder imprimir desde lejos y, además, tener los documentos organizados en la biblioteca.

## Positioning

Impresión remota sobre una **impresora propia** alcanzada mediante un **agente local** instalado en la ciudad donde está la impresora. No depende de impresoras de terceros ni de que haya alguien presente en el lugar. Pensado primero para uso familiar real, con posibilidad de abrirse a más usuarios más adelante.

## Operating Context

- App web en español; el usuario no está en el lugar de la impresora.
- Flujo principal: subir o elegir un documento → enviarlo a imprimir a la impresora de otra ciudad a través del agente local.
- Flujo secundario: biblioteca de documentos para guardar, organizar, editar (incluidos documentos de Word) y enviar a imprimir desde ahí.
- Herramientas adicionales están previstas pero aún no definidas.

## Capabilities and Constraints

- **Confirmado para el MVP:** impresión remota en impresora propia vía agente local; biblioteca para guardar y organizar documentos; edición de documentos de Word; envío a imprimir desde la biblioteca.
- **Etapa:** MVP temprano, sin usuarios reales ni contenido real todavía.
- **Stack actual:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, axios; server actions con helpers propios en `server/lib/`.
- **Backend:** previsto en Supabase; todavía sin conectar. Los helpers existentes (`apiClient` con `BACKEND_URL`, `api-errors`, `auth` con JWT en cookie httpOnly) son andamiaje previo a esa decisión.
- **Abierto / no decidido:** herramientas futuras, detalles de autenticación y de conexión con Supabase, formatos de archivo adicionales.

## Brand Commitments

- Nombre de trabajo: **PrintHigh** (tomado del repositorio `printhigh`).
- Idioma de la interfaz y los mensajes: **español**.
- Sin marca visual, tipografía, paleta ni activos definidos todavía.

## Evidence on Hand

- `AGENTS.md` contiene el brief de producto y las reglas de código.
- No hay usuarios, testimonios, casos de estudio, contenido real ni activos de marca. No fabricarlos.
- La UI actual (`app/page.tsx`) es la plantilla por defecto de `create-next-app`; no es UI del producto.

## Product Principles

1. **La impresión remota es la estrella:** enviar un documento a la impresora de otra ciudad debe ser el camino más directo y evidente.
2. **Impresora propia vía agente local:** la promesa es imprimir sin depender de terceros ni de que alguien esté en el lugar.
3. **Biblioteca como segundo pilar:** guardar, organizar, editar (incluido Word) y reimprimir desde el mismo lugar.
4. **Familia primero:** decisiones pensadas para el uso familiar real, sin cerrar la puerta a abrirse a más usuarios después.
5. **MVP honesto:** solo lo confirmado se da por hecho; lo demás se marca como abierto y no se inventa.

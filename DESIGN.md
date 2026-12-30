---
name: PrintHigh
description: Impresión remota y biblioteca de documentos con aire de prueba de imprenta.
colors:
  press-white: "#F6F5F0"
  sheet: "#FBFAF6"
  ink: "#111214"
  ink-muted: "#57544D"
  stock-shade: "#E9E6DC"
  press-slate: "#D6D2C6"
  process-cyan: "#00A3D9"
  process-magenta: "#EC0B7B"
  process-yellow: "#FFD400"
  process-cyan-deep: "#007A9E"
  alarm-red: "#B42318"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "9.5px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.12em"
rounded:
  sm: "4.8px"
  md: "6.4px"
  lg: "8px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.press-white}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.press-white}"
  button-outline:
    backgroundColor: "{colors.press-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 20px"
  alert-destructive:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.alarm-red}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
---

# Design System: PrintHigh

## Overview

**Creative North Star: "Prueba de imprenta"**

PrintHigh se presenta como una hoja de prueba salida del taller: papel blanco de pliego, tinta negra y las marcas que un impresor usa para registrar y recortar. El mundo entra por el papel, la tinta y los rótulos de taller; nunca por disfrazar controles conocidos ni por fingir relieve físico. El formulario sigue siendo un formulario: un titular, una promesa corta, un botón negro y un enlace.

La interfaz es sobria y de una sola pulsación. El cian profundo es el único acento interactivo y aparece en subrayados y foco; la barra CMYK completa, con el cian de proceso, existe solo como firma de registro al pie. Las marcas de corte y la cruz de registro enmarcan el módulo sin convertirlo en un objeto falso.

**Key Characteristics:**
- Papel blanco de pliego (`#F6F5F0`) como campo único, sin modo oscuro.
- Tinta (`#111214`) para texto y acción primaria; cian profundo (`#007A9E`) como único acento interactivo.
- Geist para leer y pulsar; Geist Mono solo en rótulos de hoja y registro.
- Sin sombras, sin degradados, sin ilustraciones; el plano es el material.
- Movimiento mínimo: transiciones de color de 150 ms y un spinner mientras conecta.

## Colors

Paleta de tintas de imprenta sobre papel cálido neutro, sin grises azulados.

### Primary
- **Tinta** (`#111214`): texto principal, botón primario, marcas de corte, barra K.
- **Cian de proceso** (`#00A3D9`): barra C de la firma de registro al pie; fuera de ella no se usa.
- **Cian profundo** (`#007A9E`): único acento interactivo; subrayado del enlace de cambio de ruta y anillo de foco (`--ring`), con contraste 4.5:1 sobre papel.

### Neutral
- **Blanco de pliego** (`#F6F5F0`): fondo de toda la aplicación.
- **Hoja** (`#FBFAF6`): superficies elevadas por tono (alertas, tarjetas).
- **Tinta apagada** (`#57544D`): texto secundario y rótulos; contraste ~7:1 sobre el pliego.
- **Sombra de stock** (`#E9E6DC`): relleno secundario y hover suave.
- **Pizarra de prensa** (`#D6D2C6`): bordes e inputs.

### Tertiary
- **Magenta de proceso** (`#EC0B7B`) y **amarillo de proceso** (`#FFD400`): solo en la barra de registro del pie.
- **Rojo de alarma** (`#B42318`): estados de error destructivos.

### Named Rules
**The Process Ink Rule.** El cian profundo solo marca lo que se puede pulsar o enfocar; el cian de proceso, el magenta y el amarillo solo viven en la barra de registro.

**The No Dark Mode Rule.** Este sistema es papel: no hay variante oscura.

## Typography

**Display / Body Fonts:** Geist (variable, ya cargada con `next/font/google`), para titulares, texto y botones. **Label Font:** Geist Mono, reservada a rótulos de hoja y registro de imprenta.

### Hierarchy
- **Display** (600, 40 px, 1.05, -0.035em): titular del módulo de acceso en escritorio.
- **Headline** (600, 34 px, 1.05, -0.035em): mismo titular en móvil y en la página de inicio.
- **Title** (600, 26–28 px, 1, -0.035em): wordmark `PrintHigh®`.
- **Body** (400, 15 px, 1.625, máx. 36ch): promesa bajo el titular y texto de apoyo.
- **Label** (Geist Mono 400, 9.5 px en cabecera y 9 px en pie, mayúsculas, 0.12–0.14em): rótulo de hoja (`Hoja 01 / Acceso`) y línea de registro del pie.

## Layout

Lienzo de una sola columna a pantalla completa (`min-h-svh`): cabecera con wordmark a la izquierda y rótulo de hoja a la derecha, módulo centrado de 420 px máx. y pie con barra CMYK y registro. Márgenes laterales de 20 px en móvil y 40 px desde 640 px. El módulo respira con 28 px / 40 px de relleno en móvil y 36 px / 48 px en escritorio. En móvil el pie apila la barra sobre la línea de registro; la cabecera oculta «/ Biblioteca» por debajo de 640 px.

**Dashboard «Dos bandejas».** Contenedor de 1152 px máx. (`max-w-6xl`) con la misma cabecera y pie de imprenta. Bajo el titular «Imprimir», dos columnas que son el flujo: **Entrada** a la izquierda (hoja `#FBFAF6` con marcas de corte en las cuatro esquinas y cruz de registro en el borde derecho) y **Salida** a la derecha (registro de trabajos con filetes de 1 px, sin tarjeta contenedora). Proporción 1.05 / 0.95 con 48–64 px de calle; por debajo de 1024 px se apilan con Entrada primero. En la cabecera del dashboard conviven el estado de la impresora, el correo truncado y «Cerrar sesión» en contorno.

## Elevation & Depth

Sin sombras ni capas flotantes. La jerarquía se resuelve por tinta, espacio y bordes de 1 px; las tarjetas se separan solo por un cambio de tono (`#FBFAF6`) y borde (`#D6D2C6`). Las marcas de corte (20 px, borde 1 px en tinta) y la cruz de registro (16 px, tinta al 50 %) son geometría plana, no profundidad.

## Shapes

Esquinas suaves y contenidas: botones y alertas a 6.4 px (`--radius-md`), nada de píldoras. Las marcas de corte y la cruz de registro son rectángulos y segmentos rectos de 1 px; la barra de registro son cuatro bloques de 28 × 8 px. Sin clips, sin máscaras, sin texturas.

## Components

**Botones.** Único botón de acción por pantalla, ancho completo, 48 px de alto, esquinas de 6.4 px, 15 px de texto. Variante primaria en tinta con texto de pliego; variante contorno para acciones secundarias (cerrar sesión). Hover oscurece o aclara el relleno, foco con anillo de 2 px en cian profundo y offset de 2 px sobre el pliego, activo se hunde 1 px, deshabilitado al 60 %.

**Botón de Google.** El botón primario con la marca de Google en un disco blanco de 20 px a la izquierda; al pulsar muestra spinner y cambia el texto a «Conectando con Google…» (o «Creando tu cuenta…»), quedando deshabilitado. El spinner es decorativo y el texto pendiente se anuncia con `aria-live="polite"`.

**Alerta de error.** Bajo el botón, fondo `bg-destructive/5` (rojo de alarma al 5 %), borde `border-destructive/25`, icono de alerta, título seminegrita de 13.5 px y descripción de 13 px en rojo de alarma. Nombra el problema y la recuperación: volver a pulsar el botón.

**Módulo de acceso.** Sección de 420 px con marcas de corte en las cuatro esquinas, cruz de registro en el borde derecho, titular, promesa, botón de Google y enlace a la otra ruta con subrayado de 2 px en cian profundo.

**Barra de registro y pie.** Cuatro bloques CMYK seguidos y la línea mono `Registro · C 100 / M 100 / Y 100 / K 100`. En el dashboard el pie añade la nota de prototipo: los datos son de ejemplo, la impresión es simulada y el archivo no sale del navegador.

**Zona de carga.** Rectángulo de 300 px de alto mínimo con borde discontinuo, icono de subida en un cuadro de 48 px, titular, apoyo, botón negro «Elegir archivo» y nota de formatos y tamaño (PDF, DOCX, JPG o PNG, hasta 25 MB). Al arrastrar, el borde pasa a tinta y el relleno a sombra de stock. El foco por teclado dibuja un anillo de 2 px en cian profundo alrededor de la zona completa. Los errores de tipo o tamaño se muestran encima en una alerta destructiva.

**Hoja de orden.** Al aceptar un archivo, la zona de carga se sustituye por la orden: tile de extensión (PDF, DOCX, JPG, PNG) en Geist Mono, nombre truncado con `title`, tamaño legible, resumen de especificaciones entre filetes y botón primario «Enviar a imprimir» con icono de impresora. El enlace «Cambiar archivo» usa el subrayado de 2 px en cian profundo. «Ajustes» es un pliegue cerrado por defecto que abre un `FieldGroup` de dos columnas: copias y páginas como `Input`, color como `ToggleGroup` de dos opciones (la activa en tinta) y papel como `Select`. Valores por defecto: A4, blanco y negro, 1 copia, todas las páginas. Mientras envía, el botón queda deshabilitado con spinner y «Enviando…»; si falla la red, aparece la alerta destructiva y el botón pasa a «Reintentar envío».

**Registro de salida.** Lista con filetes `divide-y` y borde superior e inferior. Cada fila lleva tile de extensión, nombre truncado, meta en Geist de 13 px con tipo, tamaño y especificaciones, insignia «Impreso» en contorno y hora relativa. El trabajo recién impreso se distingue por tono (`bg-card`). En móvil la insignia y la hora bajan a una segunda línea bajo el nombre. Sin trabajos, muestra un estado vacío con borde discontinuo.

**Insignia.** `Badge` en contorno, 24 px de alto, esquinas de 4.8 px, 12 px de texto; identifica el estado «Impreso» sin usar color.

## Do's and Don'ts

### Do:
- **Do** usar `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring` y `destructive` desde los tokens de `app/globals.css`.
- **Do** aplicar la identidad personalizando variantes en `components/ui` (`button.tsx`, `alert.tsx`) en lugar de repetir clases sueltas.
- **Do** mantener el cian profundo (`#007A9E`) en subrayados y foco, y el cian de proceso (`#00A3D9`) solo en la barra de registro.
- **Do** mantener los textos de interfaz en español y los controles nombrando su acción.

### Don't:
- **Don't** añadir modo oscuro, sombras, degradados, ilustraciones ni animaciones de entrada.
- **Don't** usar Geist Mono para texto corrido, solo para rótulos de hoja y registro.
- **Don't** introducir otro acento de color ni usar magenta o amarillo fuera de la barra de registro.
- **Don't** poner etiquetas pequeñas sobre los titulares (eyebrows) ni numerar secciones que no sean las hojas de acceso/alta.

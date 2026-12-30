"use server"

import { createClient } from "@/lib/supabase/server"
import { actionFailure, actionSuccess } from "@/server/lib/api-errors"
import type { Pedido } from "@/server/types/pedidos"

const MAX_FILE_BYTES = 25 * 1024 * 1024
const HEARTBEAT_TIMEOUT_MS = 60_000

export async function subirPedido(formData: FormData) {
  const file = formData.get("archivo")
  if (!(file instanceof File) || file.size === 0) {
    return actionFailure("Elige un PDF antes de imprimir.", "Elige un PDF antes de imprimir.")
  }
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return actionFailure("Solo se pueden imprimir archivos PDF.", "Solo se pueden imprimir archivos PDF.")
  }
  if (file.size > MAX_FILE_BYTES) {
    return actionFailure("El PDF pesa más de 25 MB. Prueba con una versión más ligera.", "El PDF es demasiado grande.")
  }

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getClaims()
  if (!auth?.claims) {
    return actionFailure("Tu sesión expiró. Vuelve a iniciar sesión.", "Sesión expirada.")
  }

  const path = `${crypto.randomUUID()}.pdf`
  const { error: uploadError } = await supabase.storage
    .from("pdfs")
    .upload(path, file, { contentType: "application/pdf", upsert: false })

  if (uploadError) {
    console.error("[subirPedido] upload:", uploadError)
    return actionFailure(
      authMessage(uploadError.message, "No pudimos subir el PDF. Inténtalo de nuevo."),
      "No se pudo subir el PDF."
    )
  }

  const { data, error: insertError } = await supabase
    .from("pedidos")
    .insert({ nombre: file.name, archivo: path, estado: "pendiente" })
    .select("id, nombre, estado, detalle, creado")
    .single()

  if (insertError) {
    await supabase.storage.from("pdfs").remove([path])
    console.error("[subirPedido] insert:", insertError)
    return actionFailure(
      authMessage(insertError.message, "El PDF se subió, pero no se pudo crear el pedido. Inténtalo de nuevo."),
      "No se pudo crear el pedido."
    )
  }

  return actionSuccess(data as Pedido)
}

export async function listarPanel() {
  const supabase = await createClient()
  const [pedidosRes, latidoRes] = await Promise.all([
    supabase
      .from("pedidos")
      .select("id, nombre, estado, detalle, creado")
      .order("creado", { ascending: false })
      .limit(8),
    supabase.from("latido").select("visto").eq("id", 1).maybeSingle(),
  ])

  if (pedidosRes.error) {
    return actionFailure(
      authMessage(pedidosRes.error.message, "No pudimos cargar los pedidos. Inténtalo de nuevo."),
      "No se pudieron cargar los pedidos."
    )
  }
  if (latidoRes.error) {
    return actionFailure(
      authMessage(latidoRes.error.message, "No pudimos consultar el estado del PC. Inténtalo de nuevo."),
      "No se pudo consultar el estado del PC."
    )
  }

  const visto = latidoRes.data?.visto
  const conectado = Boolean(visto) && Date.now() - new Date(visto!).getTime() < HEARTBEAT_TIMEOUT_MS

  return actionSuccess({ pedidos: pedidosRes.data as Pedido[], conectado })
}

function authMessage(message: string, fallback: string) {
  if (/row-level security|permission denied|not authorized/i.test(message)) {
    return "Tu cuenta no tiene permiso para usar la impresora."
  }
  if (/fetch failed|network|timeout/i.test(message)) {
    return "No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo."
  }
  return fallback
}

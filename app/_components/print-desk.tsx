"use client"

import { useState } from "react"
import type { Pedido } from "@/server/types/pedidos"
import { InputTray } from "./input-tray"
import { OutputTray } from "./output-tray"

export function PrintDesk({
  pedidos,
  loaded,
  error,
  onRefresh,
}: {
  pedidos: Pedido[]
  loaded: boolean
  error: string | null
  onRefresh: () => void
}) {
  const [announcement, setAnnouncement] = useState("")

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        <InputTray
          onPrinted={(pedido) => {
            onRefresh()
            setAnnouncement(`${pedido.nombre} se envió a imprimir.`)
          }}
        />
        <OutputTray pedidos={pedidos} loaded={loaded} error={error} />
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  )
}

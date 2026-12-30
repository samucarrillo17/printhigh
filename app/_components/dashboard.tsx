"use client"

import { useCallback, useEffect, useState } from "react"
import { listarPanel } from "@/app/actions/print"
import type { PanelData } from "@/server/types/pedidos"
import { DashboardFooter } from "./dashboard-footer"
import { DashboardHeader } from "./dashboard-header"
import { PrintDesk } from "./print-desk"

export function Dashboard({ email }: { email: string }) {
  const [panel, setPanel] = useState<PanelData>({
    pedidos: [],
    conectado: false,
  })
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  const refresh = useCallback(() => setVersion((value) => value + 1), [])

  useEffect(() => {
    let active = true

    async function load() {
      const result = await listarPanel()
      if (!active) return
      if (result.ok) {
        setPanel(result.data)
        setError(null)
      } else {
        setError(result.message)
      }
      setLoaded(true)
    }

    void load()
    const id = setInterval(() => void load(), 5000)
    return () => {
      active = false
      clearInterval(id)
    }
  }, [version])

  return (
    <div className="flex min-h-svh flex-col bg-background px-5 py-5 text-foreground sm:px-10 sm:py-8">
      <DashboardHeader email={email} conectado={panel.conectado} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 py-10 sm:py-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[40px]">
            Imprimir
          </h1>
          <p className="max-w-[48ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Sube un PDF y envíalo a la impresora de otra ciudad.
          </p>
        </div>
        <PrintDesk
          pedidos={panel.pedidos}
          loaded={loaded}
          error={error}
          onRefresh={refresh}
        />
      </main>

      <DashboardFooter />
    </div>
  )
}

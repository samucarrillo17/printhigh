import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardFooter } from "./_components/dashboard-footer"
import { DashboardHeader } from "./_components/dashboard-header"
import { PrintDesk } from "./_components/print-desk"

export const metadata: Metadata = {
  title: "Imprimir",
}

export const instant = false

export default async function HomePage() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const email = data?.claims?.email
  if (!email) redirect("/iniciar-sesion")

  return (
    <div className="flex min-h-svh flex-col bg-background px-5 py-5 text-foreground sm:px-10 sm:py-8">
      <DashboardHeader email={email} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 py-10 sm:py-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[40px]">
            Imprimir
          </h1>
          <p className="max-w-[48ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Sube un archivo y envíalo a la impresora de otra ciudad.
          </p>
        </div>
        <PrintDesk />
      </main>

      <DashboardFooter />
    </div>
  )
}

import type { Metadata } from "next"
import { cacheLife } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Dashboard } from "./_components/dashboard"

export const metadata: Metadata = {
  title: "Imprimir",
}

export const instant = false

async function getEmail() {
  "use cache: private"
  cacheLife({ stale: Infinity })

  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  return data?.claims?.email
}

export default async function HomePage() {
  const email = await getEmail()
  if (!email) redirect("/iniciar-sesion")

  return <Dashboard email={email} />
}

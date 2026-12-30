import type { Metadata } from "next"
import { AuthScreen } from "@/components/auth/auth-screen"

export const metadata: Metadata = {
  title: "Entrar",
}

export const instant = false

export default async function LoginPage({
  searchParams,
}: PageProps<"/iniciar-sesion">) {
  const { error } = await searchParams
  return <AuthScreen mode="login" failed={error === "auth"} />
}

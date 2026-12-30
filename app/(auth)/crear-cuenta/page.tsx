import type { Metadata } from "next"
import { AuthScreen } from "@/components/auth/auth-screen"

export const metadata: Metadata = {
  title: "Crear cuenta",
}

export const instant = false

export default async function RegisterPage({
  searchParams,
}: PageProps<"/crear-cuenta">) {
  const { error } = await searchParams
  return <AuthScreen mode="register" failed={error === "auth"} />
}

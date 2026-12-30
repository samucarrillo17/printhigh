import Link from "next/link"
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"

type AuthMode = "login" | "register"

const copy = {
  login: {
    sheet: "Hoja 01 / Acceso",
    title: "Entrar",
    subtitle:
      "Usa tu cuenta de Google para imprimir en la impresora que está en otra ciudad.",
    button: "Continuar con Google",
    pending: "Conectando con Google…",
    question: "¿Primera vez aquí?",
    link: "Crear cuenta",
    href: "/crear-cuenta",
  },
  register: {
    sheet: "Hoja 02 / Alta",
    title: "Crea tu cuenta",
    subtitle:
      "Con tu cuenta de Google guardas documentos e imprimes en tu impresora de otra ciudad.",
    button: "Crear cuenta con Google",
    pending: "Creando tu cuenta…",
    question: "¿Ya tienes cuenta?",
    link: "Entrar",
    href: "/iniciar-sesion",
  },
} satisfies Record<AuthMode, Record<string, string>>

const cropMarks = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "left-0 bottom-0 border-l border-b",
  "right-0 bottom-0 border-r border-b",
]

export function AuthScreen({
  mode,
  failed = false,
}: {
  mode: AuthMode
  failed?: boolean
}) {
  const text = copy[mode]

  return (
    <div className="flex min-h-svh flex-col bg-background px-5 py-5 text-foreground sm:px-10 sm:py-8">
      <header className="flex items-start justify-between gap-6">
        <span className="text-[26px] font-semibold leading-none tracking-[-0.035em] sm:text-[28px]">
          PrintHigh
          <sup className="ml-0.5 align-super text-[10px] font-medium tracking-normal">
            ®
          </sup>
        </span>
        <p className="text-right font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.12em] text-muted-foreground">
          {text.sheet}
          <br />
          Impresión remota<span className="hidden sm:inline"> / Biblioteca</span>
        </p>
      </header>

      <main className="grid flex-1 place-items-center py-14 sm:py-16">
        <section
          aria-labelledby="auth-title"
          className="relative w-full max-w-[420px] px-7 py-10 sm:px-9 sm:py-12"
        >
          {cropMarks.map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={`pointer-events-none absolute size-5 border-foreground ${position}`}
            />
          ))}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 translate-x-1/2"
          >
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foreground/50" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foreground/50" />
          </span>

          <h1
            id="auth-title"
            className="text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[40px]"
          >
            {text.title}
          </h1>
          <p className="mt-3 max-w-[36ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">
            {text.subtitle}
          </p>

          <GoogleSignInButton
            label={text.button}
            pendingLabel={text.pending}
            initialError={
              failed ? "Revisa tu conexión e inténtalo de nuevo." : undefined
            }
          />

          <p className="mt-5 text-[13.5px] text-muted-foreground">
            {text.question}{" "}
            <Link
              href={text.href}
              className="font-medium text-foreground underline decoration-ring decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {text.link}
            </Link>
          </p>
        </section>
      </main>

      <footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex h-2" aria-hidden="true">
          <span className="w-7 bg-process-cyan" />
          <span className="w-7 bg-process-magenta" />
          <span className="w-7 bg-process-yellow" />
          <span className="w-7 bg-foreground" />
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          Registro · C 100 / M 100 / Y 100 / K 100
        </p>
      </footer>
    </div>
  )
}

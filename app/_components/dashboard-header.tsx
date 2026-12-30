import { signOut } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export function DashboardHeader({
  email,
  conectado,
}: {
  email: string
  conectado: boolean
}) {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4">
      <span className="text-[26px] font-semibold leading-none tracking-[-0.035em] sm:text-[28px]">
        PrintHigh
        <sup className="ml-0.5 align-super text-[10px] font-medium tracking-normal">
          ®
        </sup>
      </span>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="flex items-center gap-2 text-[13px]">
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full",
              conectado ? "bg-foreground" : "bg-destructive"
            )}
          />
          <span className="font-medium">Impresora de casa</span>
          <span className="text-muted-foreground">
            · {conectado ? "Agente conectado" : "Agente desconectado"}
          </span>
        </p>
        <Separator orientation="vertical" className="hidden h-5 sm:block" />
        <span
          className="hidden max-w-44 truncate text-[13px] text-muted-foreground md:inline"
          title={email}
        >
          {email}
        </span>
        <form action={signOut}>
          <Button type="submit" variant="outline">
            Cerrar sesión
          </Button>
        </form>
      </div>
    </header>
  )
}

import { CircleAlertIcon, InboxIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import type { EstadoPedido, Pedido } from "@/server/types/pedidos"

const ESTADO_LABELS: Record<EstadoPedido, string> = {
  pendiente: "Pendiente",
  enviado: "Enviado",
  error: "Error",
}

function formatPedidoTime(value: string) {
  const date = new Date(value)
  const today = new Date()
  const sameDay = date.toDateString() === today.toDateString()
  const time = date.toLocaleTimeString("es", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  if (sameDay) return `Hoy, ${time}`
  return date.toLocaleDateString("es", { day: "numeric", month: "short" }) + `, ${time}`
}

export function OutputTray({
  pedidos,
  loaded,
  error,
}: {
  pedidos: Pedido[]
  loaded: boolean
  error: string | null
}) {
  return (
    <section
      aria-labelledby="salida-title"
      className="flex min-w-0 flex-col gap-4"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="salida-title"
          className="text-xl font-semibold tracking-[-0.025em]"
        >
          Salida
        </h2>
        <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
          Últimos {pedidos.length} {pedidos.length === 1 ? "pedido" : "pedidos"}
        </p>
      </div>

      {error ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>No pudimos actualizar los pedidos</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {!loaded ? (
        <p className="border-y border-border py-8 text-center text-[13.5px] text-muted-foreground">
          Cargando pedidos…
        </p>
      ) : pedidos.length === 0 ? (
        <Empty className="border border-dashed border-border py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>Aún no hay pedidos</EmptyTitle>
            <EmptyDescription>
              Aquí aparecerá lo que envíes a imprimir.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ol className="divide-y divide-border border-y border-border">
          {pedidos.map((pedido) => (
            <li
              key={pedido.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4"
            >
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-md border border-border bg-background font-mono text-[9px] font-medium tracking-[0.08em] text-muted-foreground"
              >
                PDF
              </span>

              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium" title={pedido.nombre}>
                  {pedido.nombre}
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  {formatPedidoTime(pedido.creado)}
                </p>
                {pedido.estado === "error" && pedido.detalle ? (
                  <p className="mt-1 text-[13px] text-destructive">
                    {pedido.detalle}
                  </p>
                ) : null}
              </div>

              <div className="col-start-2 sm:col-start-auto">
                <Badge
                  variant={pedido.estado === "error" ? "destructive" : "outline"}
                >
                  {ESTADO_LABELS[pedido.estado]}
                </Badge>
              </div>
            </li>
          ))}
        </ol>
      )}

      <p className="text-[13px] leading-relaxed text-muted-foreground">
        Se actualiza solo cada 5 segundos.
      </p>
    </section>
  )
}

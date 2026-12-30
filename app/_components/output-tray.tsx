import { InboxIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { cn } from "@/lib/utils"
import { describeSettings, formatBytes, type PrintJob } from "./print-job"

export function OutputTray({
  jobs,
  lastPrintedId,
}: {
  jobs: PrintJob[]
  lastPrintedId: string | null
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
          {jobs.length} {jobs.length === 1 ? "trabajo" : "trabajos"}
        </p>
      </div>

      {jobs.length === 0 ? (
        <Empty className="border border-dashed border-border py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>Aún no hay trabajos</EmptyTitle>
            <EmptyDescription>
              Aquí aparecerá lo que envíes a imprimir.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ol className="divide-y divide-border border-y border-border">
          {jobs.map((job) => {
            const settings = describeSettings(job.settings)
            return (
              <li
                key={job.id}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4",
                  job.id === lastPrintedId && "bg-card"
                )}
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-md border border-border bg-background font-mono text-[9px] font-medium tracking-[0.08em] text-muted-foreground"
                >
                  {job.kind}
                </span>

                <div className="min-w-0">
                  <p
                    className="truncate text-[15px] font-medium"
                    title={job.name}
                  >
                    {job.name}
                  </p>
                  <p
                    className="mt-0.5 truncate text-[13px] text-muted-foreground"
                    title={`${job.kind} · ${formatBytes(job.size)} · ${settings}`}
                  >
                    {job.kind} · {formatBytes(job.size)} · {settings}
                  </p>
                </div>

                <div className="col-start-2 flex items-center gap-3 sm:col-start-auto sm:flex-col sm:items-end sm:gap-1.5">
                  <Badge variant="outline">Impreso</Badge>
                  <span className="text-[13px] text-muted-foreground">
                    {job.printedWhen}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      )}

      <p className="text-[13px] leading-relaxed text-muted-foreground">
        El historial se guarda solo en este navegador.
      </p>
    </section>
  )
}

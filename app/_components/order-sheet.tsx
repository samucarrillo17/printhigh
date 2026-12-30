"use client"

import type { RefObject } from "react"
import {
  ChevronDownIcon,
  CircleAlertIcon,
  PrinterIcon,
  SlidersHorizontalIcon,
} from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import {
  describeSettings,
  formatBytes,
  type PendingOrder,
  type PrintSettings,
} from "./print-job"
import { PrintSettingsForm } from "./print-settings"

type OrderSheetProps = {
  order: PendingOrder
  settings: PrintSettings
  settingsOpen: boolean
  sending: boolean
  sendError: boolean
  printButtonRef: RefObject<HTMLButtonElement | null>
  onSettingsChange: (settings: PrintSettings) => void
  onSettingsOpenChange: (open: boolean) => void
  onChangeFile: () => void
  onPrint: () => void
}

export function OrderSheet({
  order,
  settings,
  settingsOpen,
  sending,
  sendError,
  printButtonRef,
  onSettingsChange,
  onSettingsOpenChange,
  onChangeFile,
  onPrint,
}: OrderSheetProps) {
  return (
    <form
      aria-label="Orden de impresión"
      onSubmit={(event) => {
        event.preventDefault()
        onPrint()
      }}
      className="flex flex-col gap-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-[10px] font-medium tracking-[0.08em]"
          >
            {order.kind}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium" title={order.file.name}>
              {order.file.name}
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {order.kind} · {formatBytes(order.file.size)}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="link"
          className="h-auto shrink-0 px-0 py-1"
          disabled={sending}
          onClick={onChangeFile}
        >
          Cambiar archivo
        </Button>
      </div>

      <p
        aria-live="polite"
        className="border-y border-border py-3 text-[13.5px] leading-relaxed text-muted-foreground"
      >
        {describeSettings(settings)}
      </p>

      <Collapsible open={settingsOpen} onOpenChange={onSettingsOpenChange}>
        <CollapsibleTrigger
          render={
            <Button type="button" variant="ghost" disabled={sending} className="-ml-3" />
          }
        >
          <SlidersHorizontalIcon data-icon="inline-start" />
          Ajustes
          <ChevronDownIcon
            data-icon="inline-end"
            className={cn(
              "transition-transform duration-150",
              settingsOpen && "rotate-180"
            )}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4">
          <PrintSettingsForm
            settings={settings}
            onChange={onSettingsChange}
            disabled={sending}
          />
        </CollapsibleContent>
      </Collapsible>

      {sendError ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>No pudimos enviar el trabajo</AlertTitle>
          <AlertDescription>
            Revisa tu conexión e inténtalo de nuevo.
          </AlertDescription>
        </Alert>
      ) : null}

      <Button
        ref={printButtonRef}
        type="submit"
        size="lg"
        className="w-full"
        disabled={sending}
      >
        {sending ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <PrinterIcon data-icon="inline-start" />
        )}
        <span aria-live="polite">
          {sending
            ? "Enviando…"
            : sendError
              ? "Reintentar envío"
              : "Enviar a imprimir"}
        </span>
      </Button>
    </form>
  )
}

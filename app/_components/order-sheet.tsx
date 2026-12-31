"use client"

import { CircleAlertIcon, PrinterIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { PageSelection, type PdfState } from "./page-selection"
import { formatBytes } from "./print-job"

type OrderSheetProps = {
  file: File
  pdfState: PdfState
  pageCount: number
  selectedPages: number[]
  sending: boolean
  sendError: string | null
  onChangeFile: () => void
  onPrint: () => void
  onLoad: (pageCount: number) => void
  onPasswordRequired: () => void
  onReadError: () => void
  onTogglePage: (page: number) => void
  onSelectAll: () => void
  onSelectNone: () => void
}

export function OrderSheet({
  file,
  pdfState,
  pageCount,
  selectedPages,
  sending,
  sendError,
  onChangeFile,
  onPrint,
  onLoad,
  onPasswordRequired,
  onReadError,
  onTogglePage,
  onSelectAll,
  onSelectNone,
}: OrderSheetProps) {
  const printDisabled =
    sending || pdfState !== "ready" || selectedPages.length === 0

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
            PDF
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium" title={file.name}>
              {file.name}
            </p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              PDF · {formatBytes(file.size)}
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

      {pdfState === "password" ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Este PDF está protegido con contraseña</AlertTitle>
          <AlertDescription>
            No podemos leer sus páginas. Quita la contraseña y elige de nuevo el
            archivo.
          </AlertDescription>
        </Alert>
      ) : pdfState === "unreadable" ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>No pudimos leer este PDF</AlertTitle>
          <AlertDescription>
            El archivo está dañado o no es un PDF válido. Prueba con otro
            archivo.
          </AlertDescription>
        </Alert>
      ) : (
        <PageSelection
          file={file}
          pdfState={pdfState}
          pageCount={pageCount}
          selectedPages={selectedPages}
          onLoad={onLoad}
          onPasswordRequired={onPasswordRequired}
          onReadError={onReadError}
          onTogglePage={onTogglePage}
          onSelectAll={onSelectAll}
          onSelectNone={onSelectNone}
        />
      )}

      <p className="border-y border-border py-3 text-[13.5px] leading-relaxed text-muted-foreground">
        Se enviará a la impresora de casa. El pedido quedará como pendiente hasta
        que el agente lo recoja.
      </p>

      {sendError ? (
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>No pudimos enviar el trabajo</AlertTitle>
          <AlertDescription>{sendError}</AlertDescription>
        </Alert>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={printDisabled}
      >
        {sending ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <PrinterIcon data-icon="inline-start" />
        )}
        <span aria-live="polite">
          {sending ? "Subiendo…" : sendError ? "Reintentar" : "Imprimir"}
        </span>
      </Button>
    </form>
  )
}

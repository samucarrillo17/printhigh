"use client"

import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"

const PagePicker = dynamic(
  () => import("./page-picker").then((module) => module.PagePicker),
  { ssr: false }
)

export type PdfState = "loading" | "ready" | "password" | "unreadable"

type PageSelectionProps = {
  file: File
  pdfState: PdfState
  pageCount: number
  selectedPages: number[]
  onLoad: (pageCount: number) => void
  onPasswordRequired: () => void
  onReadError: () => void
  onTogglePage: (page: number) => void
  onSelectAll: () => void
  onSelectNone: () => void
}

export function PageSelection({
  file,
  pdfState,
  pageCount,
  selectedPages,
  onLoad,
  onPasswordRequired,
  onReadError,
  onTogglePage,
  onSelectAll,
  onSelectNone,
}: PageSelectionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p aria-live="polite" className="text-[13.5px] font-medium tabular-nums">
          {pageCount === 0
            ? "Leyendo páginas…"
            : `${selectedPages.length} de ${pageCount} ${
                pageCount === 1 ? "página" : "páginas"
              }`}
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={pageCount === 0 || selectedPages.length === pageCount}
            onClick={onSelectAll}
          >
            Todas
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={pageCount === 0 || selectedPages.length === 0}
            onClick={onSelectNone}
          >
            Ninguna
          </Button>
        </div>
      </div>

      <PagePicker
        file={file}
        pageCount={pageCount}
        selectedPages={selectedPages}
        onLoad={onLoad}
        onPasswordRequired={onPasswordRequired}
        onReadError={onReadError}
        onTogglePage={onTogglePage}
      />

      {pdfState === "ready" && selectedPages.length === 0 ? (
        <p className="text-[13px] text-muted-foreground">
          Marca al menos una página para imprimir.
        </p>
      ) : null}
    </div>
  )
}

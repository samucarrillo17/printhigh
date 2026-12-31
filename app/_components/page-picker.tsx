"use client"

import { CheckIcon } from "lucide-react"
import { Document, Page, pdfjs } from "react-pdf"
import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString()

type PagePickerProps = {
  file: File
  pageCount: number
  selectedPages: number[]
  onLoad: (pageCount: number) => void
  onPasswordRequired: () => void
  onReadError: () => void
  onTogglePage: (page: number) => void
}

export function PagePicker({
  file,
  pageCount,
  selectedPages,
  onLoad,
  onPasswordRequired,
  onReadError,
  onTogglePage,
}: PagePickerProps) {
  return (
    <Document
      file={file}
      suspense={false}
      onLoadSuccess={({ numPages }) => onLoad(numPages)}
      onPassword={() => onPasswordRequired()}
      onLoadError={(error) => {
        if (
          error.name === "PasswordException" ||
          /password/i.test(error.message)
        ) {
          onPasswordRequired()
        } else {
          onReadError()
        }
      }}
      loading={
        <p className="flex items-center justify-center gap-2 border-y border-border py-8 text-[13.5px] text-muted-foreground">
          <Spinner />
          Leyendo páginas…
        </p>
      }
      error={null}
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
        {Array.from({ length: pageCount }, (_, index) => {
          const pageNumber = index + 1
          const selected = selectedPages.includes(pageNumber)

          return (
            <label
              key={pageNumber}
              className="group block cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onTogglePage(pageNumber)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "relative block rounded-md border p-1.5 transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card",
                  selected
                    ? "border-foreground bg-card"
                    : "border-border bg-card hover:border-foreground/40"
                )}
              >
                <span
                  className={cn(
                    "block aspect-[3/4.35] overflow-hidden rounded-[3px] border border-border bg-background [&_.react-pdf__Page]:min-w-0! [&_.react-pdf__Page]:w-full! [&_canvas]:h-auto! [&_canvas]:w-full!",
                    !selected && "opacity-45"
                  )}
                >
                  <Page
                    pageNumber={pageNumber}
                    width={180}
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                    renderForms={false}
                    loading={
                      <span className="flex aspect-[3/4.35] items-center justify-center">
                        <Spinner className="text-muted-foreground" />
                      </span>
                    }
                    error={
                      <span className="flex aspect-[3/4.35] items-center justify-center px-2 text-center text-[12px] text-muted-foreground">
                        No se pudo mostrar
                      </span>
                    }
                  />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-2.5 top-2.5 flex size-5 items-center justify-center rounded-[3px] border transition-colors duration-150",
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/40 bg-card"
                  )}
                >
                  {selected ? (
                    <CheckIcon className="size-3.5" strokeWidth={2.5} />
                  ) : null}
                </span>
              </span>
              <span
                className={cn(
                  "mt-1.5 block text-center text-[12px] tabular-nums",
                  selected ? "text-foreground" : "text-muted-foreground"
                )}
              >
                Página {pageNumber}
              </span>
            </label>
          )
        })}
      </div>
    </Document>
  )
}

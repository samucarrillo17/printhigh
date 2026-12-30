"use client"

import type { DragEvent, RefObject } from "react"
import { CircleAlertIcon, UploadIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DropZoneProps = {
  inputRef: RefObject<HTMLInputElement | null>
  dragging: boolean
  fileError: string | null
  onFile: (file: File) => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onDragLeave: (event: DragEvent<HTMLDivElement>) => void
  onDrop: (event: DragEvent<HTMLDivElement>) => void
}

export function DropZone({
  inputRef,
  dragging,
  fileError,
  onFile,
  onDragOver,
  onDragLeave,
  onDrop,
}: DropZoneProps) {
  return (
    <div
      onDragOver={onDragOver}
      onDragEnter={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        ref={inputRef}
        id="file-upload"
        type="file"
        accept=".pdf,.docx,.jpg,.jpeg,.png"
        className="peer sr-only"
        onChange={(event) => {
          const candidate = event.target.files?.[0]
          if (candidate) onFile(candidate)
          event.target.value = ""
        }}
      />

      {fileError ? (
        <Alert variant="destructive" className="mb-4">
          <CircleAlertIcon />
          <AlertTitle>No pudimos usar ese archivo</AlertTitle>
          <AlertDescription>{fileError}</AlertDescription>
        </Alert>
      ) : null}

      <label
        htmlFor="file-upload"
        className={cn(
          "group flex min-h-[300px] cursor-pointer flex-col items-center justify-center gap-4 rounded-md border border-dashed px-5 py-10 text-center transition-colors duration-150 peer-focus-visible:border-ring peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card",
          dragging
            ? "border-foreground bg-secondary"
            : "border-border bg-background hover:border-foreground/40 hover:bg-secondary/50"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "flex size-12 items-center justify-center rounded-md border border-border bg-card transition-colors duration-150",
            dragging && "border-foreground"
          )}
        >
          <UploadIcon className="size-5" />
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-[17px] font-medium tracking-[-0.01em]">
            {dragging ? "Suelta el archivo aquí" : "Arrastra tu archivo aquí"}
          </span>
          <span className="text-[13.5px] text-muted-foreground">
            o elige uno desde tu equipo
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            buttonVariants(),
            "pointer-events-none group-hover:bg-primary/90"
          )}
        >
          Elegir archivo
        </span>
        <span className="text-[13px] text-muted-foreground">
          PDF, DOCX, JPG o PNG · Hasta 25 MB
        </span>
      </label>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import type { DragEvent } from "react"
import {
  DEFAULT_SETTINGS,
  formatJobTime,
  getFileKind,
  MAX_FILE_BYTES,
  type PendingOrder,
  type PrintJob,
  type PrintSettings,
} from "./print-job"
import { DropZone } from "./drop-zone"
import { OrderSheet } from "./order-sheet"
import { SheetFrame } from "./sheet-frame"

export function InputTray({
  onPrinted,
}: {
  onPrinted: (job: PrintJob) => void
}) {
  const [order, setOrder] = useState<PendingOrder | null>(null)
  const [settings, setSettings] = useState<PrintSettings>(DEFAULT_SETTINGS)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [fileError, setFileError] = useState<string | null>(null)
  const [sendError, setSendError] = useState(false)
  const [sending, setSending] = useState(false)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)
  const shouldFocusDrop = useRef(false)

  useEffect(() => {
    if (order) {
      printButtonRef.current?.focus()
    } else if (shouldFocusDrop.current) {
      shouldFocusDrop.current = false
      inputRef.current?.focus()
    }
  }, [order])

  function acceptFile(candidate: File) {
    setFileError(null)
    setSendError(false)

    const kind = getFileKind(candidate.name)
    if (!kind) {
      setFileError("Ese archivo no se puede imprimir. Usa PDF, DOCX, JPG o PNG.")
      return
    }
    if (candidate.size > MAX_FILE_BYTES) {
      setFileError(
        "El archivo pesa más de 25 MB. Prueba con una versión más ligera."
      )
      return
    }

    setSettings(DEFAULT_SETTINGS)
    setSettingsOpen(false)
    setOrder({ file: candidate, kind })
  }

  function clearOrder() {
    shouldFocusDrop.current = true
    setOrder(null)
    setSettings(DEFAULT_SETTINGS)
    setSettingsOpen(false)
    setSendError(false)
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    event.dataTransfer.dropEffect = "copy"
    setDragging(true)
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDragging(false)
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    const candidate = event.dataTransfer.files[0]
    if (candidate) acceptFile(candidate)
  }

  async function handlePrint() {
    if (!order || sending) return

    setSending(true)
    setSendError(false)
    const { file, kind } = order
    const jobSettings = { ...settings, pages: settings.pages.trim() }

    await new Promise((resolve) => setTimeout(resolve, 900))

    if (!navigator.onLine) {
      setSending(false)
      setSendError(true)
      return
    }

    onPrinted({
      id: crypto.randomUUID(),
      name: file.name,
      kind,
      size: file.size,
      settings: jobSettings,
      printedWhen: formatJobTime(new Date()),
    })

    shouldFocusDrop.current = true
    setSending(false)
    setOrder(null)
    setSettings(DEFAULT_SETTINGS)
    setSettingsOpen(false)
  }

  return (
    <section
      aria-labelledby="entrada-title"
      className="flex min-w-0 flex-col gap-4"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="entrada-title" className="text-xl font-semibold tracking-[-0.025em]">
          Entrada
        </h2>
        <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
          Un archivo a la vez
        </p>
      </div>

      <SheetFrame>
        {order ? (
          <OrderSheet
            order={order}
            settings={settings}
            settingsOpen={settingsOpen}
            sending={sending}
            sendError={sendError}
            printButtonRef={printButtonRef}
            onSettingsChange={setSettings}
            onSettingsOpenChange={setSettingsOpen}
            onChangeFile={clearOrder}
            onPrint={() => void handlePrint()}
          />
        ) : (
          <DropZone
            inputRef={inputRef}
            dragging={dragging}
            fileError={fileError}
            onFile={acceptFile}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          />
        )}
      </SheetFrame>
    </section>
  )
}

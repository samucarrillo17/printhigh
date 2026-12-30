"use client"

import { useEffect, useRef, useState } from "react"
import type { DragEvent } from "react"
import { subirPedido } from "@/app/actions/print"
import type { Pedido } from "@/server/types/pedidos"
import { MAX_FILE_BYTES } from "./print-job"
import { DropZone } from "./drop-zone"
import { OrderSheet } from "./order-sheet"
import { SheetFrame } from "./sheet-frame"

export function InputTray({
  onPrinted,
}: {
  onPrinted: (pedido: Pedido) => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [sendError, setSendError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)
  const shouldFocusDrop = useRef(false)

  useEffect(() => {
    if (file) {
      printButtonRef.current?.focus()
    } else if (shouldFocusDrop.current) {
      shouldFocusDrop.current = false
      inputRef.current?.focus()
    }
  }, [file])

  function acceptFile(candidate: File) {
    setFileError(null)
    setSendError(null)

    if (
      candidate.type !== "application/pdf" &&
      !candidate.name.toLowerCase().endsWith(".pdf")
    ) {
      setFileError("Ese archivo no se puede imprimir. Elige un PDF.")
      return
    }
    if (candidate.size > MAX_FILE_BYTES) {
      setFileError(
        "El PDF pesa más de 25 MB. Prueba con una versión más ligera."
      )
      return
    }

    setFile(candidate)
  }

  function clearOrder() {
    shouldFocusDrop.current = true
    setFile(null)
    setSendError(null)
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
    if (!file || sending) return

    setSending(true)
    setSendError(null)

    const formData = new FormData()
    formData.append("archivo", file)

    try {
      const result = await subirPedido(formData)
      if (!result.ok) {
        setSendError(result.message)
        return
      }

      onPrinted(result.data)
      shouldFocusDrop.current = true
      setFile(null)
    } catch {
      setSendError(
        "No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo."
      )
    } finally {
      setSending(false)
    }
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
        {file ? (
          <OrderSheet
            file={file}
            sending={sending}
            sendError={sendError}
            printButtonRef={printButtonRef}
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

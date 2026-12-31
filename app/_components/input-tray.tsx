"use client"

import { useEffect, useRef, useState } from "react"
import type { DragEvent } from "react"
import { subirPedido } from "@/app/actions/print"
import type { Pedido } from "@/server/types/pedidos"
import { MAX_FILE_BYTES } from "./print-job"
import { DropZone } from "./drop-zone"
import { OrderSheet } from "./order-sheet"
import type { PdfState } from "./page-selection"
import { SheetFrame } from "./sheet-frame"

export function InputTray({
  onPrinted,
}: {
  onPrinted: (pedido: Pedido) => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [pdfState, setPdfState] = useState<PdfState>("loading")
  const [pageCount, setPageCount] = useState(0)
  const [selectedPages, setSelectedPages] = useState<number[]>([])
  const [fileError, setFileError] = useState<string | null>(null)
  const [sendError, setSendError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const shouldFocusDrop = useRef(false)

  useEffect(() => {
    if (!file && shouldFocusDrop.current) {
      shouldFocusDrop.current = false
      inputRef.current?.focus()
    }
  }, [file])

  function resetOrder() {
    setPdfState("loading")
    setPageCount(0)
    setSelectedPages([])
    setSendError(null)
  }

  function acceptFile(candidate: File) {
    setFileError(null)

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

    resetOrder()
    setFile(candidate)
  }

  function clearOrder() {
    shouldFocusDrop.current = true
    setFile(null)
    resetOrder()
  }

  function handleDocumentLoad(totalPages: number) {
    setPageCount(totalPages)
    setSelectedPages(
      Array.from({ length: totalPages }, (_, index) => index + 1)
    )
    setPdfState("ready")
  }

  function handleTogglePage(page: number) {
    setSelectedPages((current) =>
      current.includes(page)
        ? current.filter((value) => value !== page)
        : [...current, page].sort((a, b) => a - b)
    )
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
    if (
      !file ||
      sending ||
      pdfState !== "ready" ||
      selectedPages.length === 0
    ) {
      return
    }

    setSending(true)
    setSendError(null)

    try {
      const { buildSelectedPdf, isPdfPasswordError } = await import(
        "./selected-pdf"
      )

      let uploadFile: File
      try {
        uploadFile = await buildSelectedPdf(file, selectedPages)
      } catch (error) {
        setPdfState(isPdfPasswordError(error) ? "password" : "unreadable")
        return
      }

      const formData = new FormData()
      formData.append("archivo", uploadFile)

      const result = await subirPedido(formData)
      if (!result.ok) {
        setSendError(result.message)
        return
      }

      onPrinted(result.data)
      clearOrder()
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
            pdfState={pdfState}
            pageCount={pageCount}
            selectedPages={selectedPages}
            sending={sending}
            sendError={sendError}
            onChangeFile={clearOrder}
            onPrint={() => void handlePrint()}
            onLoad={handleDocumentLoad}
            onPasswordRequired={() => setPdfState("password")}
            onReadError={() => setPdfState("unreadable")}
            onTogglePage={handleTogglePage}
            onSelectAll={() =>
              setSelectedPages(
                Array.from({ length: pageCount }, (_, index) => index + 1)
              )
            }
            onSelectNone={() => setSelectedPages([])}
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

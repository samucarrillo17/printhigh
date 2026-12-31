import { EncryptedPDFError, PDFDocument } from "pdf-lib"

export async function buildSelectedPdf(file: File, pages: number[]) {
  const source = await PDFDocument.load(await file.arrayBuffer())
  const output = await PDFDocument.create()
  const copiedPages = await output.copyPages(
    source,
    pages.map((page) => page - 1)
  )
  copiedPages.forEach((page) => output.addPage(page))
  const bytes = await output.save()

  return new File([bytes as BlobPart], file.name, {
    type: "application/pdf",
  })
}

export function isPdfPasswordError(error: unknown) {
  return (
    error instanceof EncryptedPDFError ||
    /password|encrypt/i.test(error instanceof Error ? error.message : String(error))
  )
}

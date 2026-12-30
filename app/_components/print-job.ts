export type FileKind = "PDF" | "DOCX" | "JPG" | "PNG"
export type PrintColor = "bw" | "color"
export type Paper = "A4" | "Carta" | "Oficio"

export type PrintSettings = {
  copies: number
  color: PrintColor
  paper: Paper
  pages: string
}

export type PrintJob = {
  id: string
  name: string
  kind: FileKind
  size: number
  settings: PrintSettings
  printedWhen: string
}

export type PendingOrder = {
  file: File
  kind: FileKind
}

export const MAX_FILE_BYTES = 25 * 1024 * 1024
export const STORAGE_KEY = "printhigh.jobs"
export const MAX_JOBS = 8

export const DEFAULT_SETTINGS: PrintSettings = {
  copies: 1,
  color: "bw",
  paper: "A4",
  pages: "",
}

export const PAPER_OPTIONS: Paper[] = ["A4", "Carta", "Oficio"]

const EXTENSIONS: Record<string, FileKind> = {
  pdf: "PDF",
  docx: "DOCX",
  jpg: "JPG",
  jpeg: "JPG",
  png: "PNG",
}

const COLOR_LABELS: Record<PrintColor, string> = {
  bw: "Blanco y negro",
  color: "Color",
}

export function getFileKind(name: string): FileKind | undefined {
  const extension = name.split(".").pop()?.toLowerCase() ?? ""
  return EXTENSIONS[extension]
}

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`
}

export function describeSettings(settings: PrintSettings) {
  const copies = `${settings.copies} ${settings.copies === 1 ? "copia" : "copias"}`
  const pages = settings.pages.trim()
    ? `Páginas ${settings.pages.trim()}`
    : "Todas las páginas"
  return [settings.paper, COLOR_LABELS[settings.color], copies, pages].join(" · ")
}

export function formatJobTime(date: Date) {
  const time = date.toLocaleTimeString("es", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  return `Hoy, ${time}`
}

export function createSampleJobs(): PrintJob[] {
  return [
    {
      id: "ejemplo-contrato",
      name: "Contrato de alquiler.pdf",
      kind: "PDF",
      size: 2_516_582,
      settings: DEFAULT_SETTINGS,
      printedWhen: "Hoy, 09:14",
    },
    {
      id: "ejemplo-carta",
      name: "Carta de recomendación.docx",
      kind: "DOCX",
      size: 38_912,
      settings: { copies: 1, color: "color", paper: "A4", pages: "" },
      printedWhen: "Ayer, 18:40",
    },
    {
      id: "ejemplo-receta",
      name: "Receta de torta de chocolate.jpg",
      kind: "JPG",
      size: 3_250_585,
      settings: { copies: 2, color: "color", paper: "A4", pages: "" },
      printedWhen: "Hace 3 días",
    },
    {
      id: "ejemplo-extracto",
      name: "Extracto bancario marzo.pdf",
      kind: "PDF",
      size: 184_320,
      settings: { copies: 1, color: "bw", paper: "A4", pages: "1-2" },
      printedWhen: "Hace 6 días",
    },
  ]
}

export function DashboardFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex h-2" aria-hidden="true">
          <span className="w-7 bg-process-cyan" />
          <span className="w-7 bg-process-magenta" />
          <span className="w-7 bg-process-yellow" />
          <span className="w-7 bg-foreground" />
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          Registro · C 100 / M 100 / Y 100 / K 100
        </p>
      </div>
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        Prototipo: datos de ejemplo e impresión simulada; tu archivo no sale del
        navegador.
      </p>
    </footer>
  )
}

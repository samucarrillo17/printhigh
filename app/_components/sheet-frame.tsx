import type { ReactNode } from "react"

const cropMarks = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "left-0 bottom-0 border-l border-b",
  "right-0 bottom-0 border-r border-b",
]

export function SheetFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative bg-card p-5 sm:p-8">
      {cropMarks.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute size-5 border-foreground ${position}`}
        />
      ))}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden size-4 -translate-y-1/2 translate-x-1/2 lg:block"
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foreground/50" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foreground/50" />
      </span>
      {children}
    </div>
  )
}

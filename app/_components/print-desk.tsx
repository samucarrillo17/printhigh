"use client"

import { useState } from "react"
import { InputTray } from "./input-tray"
import { OutputTray } from "./output-tray"
import { usePrintJobs } from "./use-print-jobs"

export function PrintDesk() {
  const { jobs, lastPrintedId, addJob } = usePrintJobs()
  const [announcement, setAnnouncement] = useState("")

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
        <InputTray
          onPrinted={(job) => {
            addJob(job)
            setAnnouncement(`${job.name} se envió a imprimir.`)
          }}
        />
        <OutputTray jobs={jobs} lastPrintedId={lastPrintedId} />
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  )
}

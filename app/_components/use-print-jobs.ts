"use client"

import { useState, useSyncExternalStore } from "react"
import {
  createSampleJobs,
  MAX_JOBS,
  STORAGE_KEY,
  type PrintJob,
} from "./print-job"

const sampleJobs = createSampleJobs()
const listeners = new Set<() => void>()
let cachedJobs: PrintJob[] | null = null

function readJobs(): PrintJob[] {
  if (cachedJobs) return cachedJobs
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = stored ? JSON.parse(stored) : null
    cachedJobs =
      Array.isArray(parsed) && parsed.length > 0
        ? (parsed as PrintJob[])
        : sampleJobs
  } catch {
    cachedJobs = sampleJobs
  }
  return cachedJobs
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function saveJob(job: PrintJob) {
  const next = [job, ...readJobs()].slice(0, MAX_JOBS)
  cachedJobs = next
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  listeners.forEach((listener) => listener())
}

export function usePrintJobs() {
  const jobs = useSyncExternalStore(subscribe, readJobs, () => sampleJobs)
  const [lastPrintedId, setLastPrintedId] = useState<string | null>(null)

  function addJob(job: PrintJob) {
    saveJob(job)
    setLastPrintedId(job.id)
  }

  return { jobs, lastPrintedId, addJob }
}

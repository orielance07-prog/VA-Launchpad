"use client"

import { useEffect, useState } from "react"

/**
 * Fetches whether live Claude AI is configured on the server.
 * Returns `null` while loading, then `true`/`false`. Features fall back to
 * scripted behavior when this is `false`.
 */
export function useAIStatus(): boolean | null {
  const [enabled, setEnabled] = useState<boolean | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch("/api/ai-status")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setEnabled(!!d.enabled)
      })
      .catch(() => {
        if (!cancelled) setEnabled(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return enabled
}

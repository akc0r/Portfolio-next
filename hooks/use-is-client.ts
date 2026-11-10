"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * `false` on the server and during hydration, `true` afterwards. Use it to
 * gate UI that depends on client-only state (e.g. the resolved theme).
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}

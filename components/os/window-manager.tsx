"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react"
import { APP_BY_ID, type AppId } from "./apps"

/** Chrome heights (px) — mirrored by --os-menubar-h / --os-taskbar-h in CSS. */
export const MENUBAR_H = 44
export const TASKBAR_H = 52

/** Smallest a window may be resized to. */
export const MIN_W = 320
export const MIN_H = 200

export interface Bounds {
  width: number
  height: number
}

export interface WindowState {
  id: AppId
  /** Restored geometry, relative to the desktop area (below the menu bar). */
  x: number
  y: number
  width: number
  height: number
  minimized: boolean
  maximized: boolean
  z: number
}

interface State {
  /** Open windows, in the order they were opened (drives the taskbar). */
  windows: WindowState[]
  activeId: AppId | null
  topZ: number
}

type Geometry = Pick<WindowState, "x" | "y" | "width" | "height">

type Action =
  | { type: "open"; id: AppId; bounds: Bounds }
  | { type: "close"; id: AppId }
  | { type: "closeAll" }
  | { type: "focus"; id: AppId }
  | { type: "blur" }
  | { type: "toggleMinimize"; id: AppId }
  | { type: "toggleMaximize"; id: AppId }
  | { type: "commitGeometry"; id: AppId; geometry: Geometry }

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/**
 * Pick an opening position: centered-ish, then cascaded by a fixed step per
 * already-open window so a fresh window never lands exactly on top of another.
 */
function placeWindow(id: AppId, bounds: Bounds, openCount: number): Geometry {
  const preferred = APP_BY_ID[id].size
  const width = Math.max(MIN_W, Math.min(preferred.width, bounds.width - 24))
  const height = Math.max(MIN_H, Math.min(preferred.height, bounds.height - 24))
  const step = (openCount % 6) * 26
  const maxX = Math.max(8, bounds.width - width - 8)
  const maxY = Math.max(8, bounds.height - height - 8)

  return {
    width,
    height,
    x: clamp(Math.round((bounds.width - width) / 2) - 52 + step, 8, maxX),
    y: clamp(Math.round((bounds.height - height) / 2) - 34 + step, 8, maxY),
  }
}

/** Raise one window above the rest and mark it active. */
function raise(state: State, id: AppId): State {
  const topZ = state.topZ + 1
  return {
    ...state,
    topZ,
    activeId: id,
    windows: state.windows.map((w) => (w.id === id ? { ...w, z: topZ, minimized: false } : w)),
  }
}

/** The next window that should take focus once `id` leaves the stack. */
function nextActive(windows: WindowState[], excludeId: AppId): AppId | null {
  const candidates = windows.filter((w) => w.id !== excludeId && !w.minimized)
  if (candidates.length === 0) return null
  return candidates.reduce((top, w) => (w.z > top.z ? w : top)).id
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "open": {
      if (state.windows.some((w) => w.id === action.id)) return raise(state, action.id)
      const topZ = state.topZ + 1
      const win: WindowState = {
        id: action.id,
        ...placeWindow(action.id, action.bounds, state.windows.length),
        minimized: false,
        maximized: false,
        z: topZ,
      }
      return { windows: [...state.windows, win], activeId: action.id, topZ }
    }

    case "close": {
      const windows = state.windows.filter((w) => w.id !== action.id)
      return {
        ...state,
        windows,
        activeId: state.activeId === action.id ? nextActive(state.windows, action.id) : state.activeId,
      }
    }

    case "closeAll":
      return { ...state, windows: [], activeId: null }

    case "focus": {
      const target = state.windows.find((w) => w.id === action.id)
      if (!target) return state
      if (state.activeId === action.id && !target.minimized) return state
      return raise(state, action.id)
    }

    case "blur":
      return state.activeId === null ? state : { ...state, activeId: null }

    case "toggleMinimize": {
      const target = state.windows.find((w) => w.id === action.id)
      if (!target) return state
      if (target.minimized) return raise(state, action.id)
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, minimized: true } : w)),
        activeId: nextActive(state.windows, action.id),
      }
    }

    case "toggleMaximize": {
      const raised = raise(state, action.id)
      return {
        ...raised,
        windows: raised.windows.map((w) =>
          w.id === action.id ? { ...w, maximized: !w.maximized } : w,
        ),
      }
    }

    case "commitGeometry":
      return {
        ...state,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, ...action.geometry } : w)),
      }

    default:
      return state
  }
}

interface WindowManager {
  windows: WindowState[]
  activeId: AppId | null
  /** Size of the desktop area (viewport minus menu bar and taskbar). */
  bounds: Bounds
  isOpen: (id: AppId) => boolean
  open: (id: AppId) => void
  close: (id: AppId) => void
  closeAll: () => void
  focus: (id: AppId) => void
  blur: () => void
  toggleMinimize: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
  commitGeometry: (id: AppId, geometry: Geometry) => void
}

const WindowManagerContext = createContext<WindowManager | null>(null)

const INITIAL: State = { windows: [], activeId: null, topZ: 10 }

const readBounds = (): Bounds => ({
  width: window.innerWidth,
  height: Math.max(MIN_H + 40, window.innerHeight - MENUBAR_H - TASKBAR_H),
})

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL)
  // Deterministic first render (SSR + hydration); corrected on mount.
  const [bounds, setBounds] = useState<Bounds>({ width: 1280, height: 720 })

  useEffect(() => {
    const update = () => setBounds(readBounds())
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const open = useCallback((id: AppId) => dispatch({ type: "open", id, bounds: readBounds() }), [])
  const close = useCallback((id: AppId) => dispatch({ type: "close", id }), [])
  const closeAll = useCallback(() => dispatch({ type: "closeAll" }), [])
  const focus = useCallback((id: AppId) => dispatch({ type: "focus", id }), [])
  const blur = useCallback(() => dispatch({ type: "blur" }), [])
  const toggleMinimize = useCallback((id: AppId) => dispatch({ type: "toggleMinimize", id }), [])
  const toggleMaximize = useCallback((id: AppId) => dispatch({ type: "toggleMaximize", id }), [])
  const commitGeometry = useCallback(
    (id: AppId, geometry: Geometry) => dispatch({ type: "commitGeometry", id, geometry }),
    [],
  )

  // ESC closes the focused window — the fastest way out of any app.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !state.activeId) return
      const target = event.target as HTMLElement | null
      // Let inputs handle their own escape (clearing a search field, etc.).
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return
      // An open menu owns ESC first — it should dismiss instead of the window.
      if (document.querySelector("[data-os-popover='open']")) return
      event.preventDefault()
      close(state.activeId)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [state.activeId, close])

  const value = useMemo<WindowManager>(
    () => ({
      windows: state.windows,
      activeId: state.activeId,
      bounds,
      isOpen: (id: AppId) => state.windows.some((w) => w.id === id),
      open,
      close,
      closeAll,
      focus,
      blur,
      toggleMinimize,
      toggleMaximize,
      commitGeometry,
    }),
    [
      state.windows,
      state.activeId,
      bounds,
      open,
      close,
      closeAll,
      focus,
      blur,
      toggleMinimize,
      toggleMaximize,
      commitGeometry,
    ],
  )

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>
}

export function useWindows() {
  const context = useContext(WindowManagerContext)
  if (!context) throw new Error("useWindows must be used within a WindowManagerProvider")
  return context
}

import { cn } from "@/lib/utils"

/**
 * Hand-plotted 16×16 pixel icons.
 *
 * Every glyph is a list of `[x, y, width, height]` blocks painted on a 16-unit
 * grid in three passes: `ink` draws the silhouette (currentColor), `tone` the
 * colored fill inset inside it, and `spark` the tiny highlights on top. Because
 * everything snaps to whole units with `shape-rendering: crispEdges`, the icons
 * stay razor sharp at any size — no blur, no anti-aliased half-pixels.
 */
type Rect = [x: number, y: number, w: number, h: number]

interface Glyph {
  ink: Rect[]
  tone?: Rect[]
  spark?: Rect[]
}

const GLYPHS = {
  /** Desktop / home — a chunky CRT monitor */
  monitor: {
    ink: [[0, 1, 16, 11], [6, 12, 4, 2], [3, 14, 10, 2]],
    tone: [[1, 2, 14, 9]],
    spark: [[3, 4, 10, 1], [3, 6, 6, 1], [3, 8, 8, 1], [11, 8, 2, 1]],
  },
  /** About — bust portrait */
  user: {
    ink: [[6, 0, 4, 1], [5, 1, 6, 5], [6, 6, 4, 1], [4, 8, 8, 1], [2, 9, 12, 7]],
    tone: [[6, 1, 4, 5], [3, 10, 10, 6]],
    spark: [[7, 10, 2, 3], [4, 12, 1, 4], [11, 12, 1, 4]],
  },
  /** Projects — folder with a tab */
  folder: {
    ink: [[1, 2, 6, 2], [0, 4, 16, 11]],
    tone: [[2, 3, 4, 1], [1, 5, 14, 9]],
    spark: [[1, 7, 14, 1], [3, 10, 6, 1]],
  },
  /** Experience — briefcase */
  briefcase: {
    ink: [[5, 1, 6, 3], [0, 4, 16, 11], [7, 7, 2, 3]],
    tone: [[6, 2, 4, 2], [1, 5, 14, 9]],
    spark: [[1, 8, 6, 1], [9, 8, 6, 1]],
  },
  /** Education — mortarboard */
  cap: {
    ink: [[1, 4, 14, 3], [4, 7, 8, 5], [13, 7, 1, 5], [12, 11, 2, 2]],
    tone: [[2, 5, 12, 1], [5, 8, 6, 3]],
    spark: [[6, 9, 4, 1]],
  },
  /** Skills — microchip */
  chip: {
    ink: [
      [3, 3, 10, 10],
      [5, 0, 1, 3], [8, 0, 1, 3], [11, 0, 1, 3],
      [5, 13, 1, 3], [8, 13, 1, 3], [11, 13, 1, 3],
      [0, 5, 3, 1], [0, 8, 3, 1], [0, 11, 3, 1],
      [13, 5, 3, 1], [13, 8, 3, 1], [13, 11, 3, 1],
    ],
    tone: [[4, 4, 8, 8]],
    spark: [[6, 6, 4, 4]],
  },
  /** Contact — terminal window */
  terminal: {
    ink: [[0, 1, 16, 14]],
    tone: [[1, 2, 14, 12]],
    spark: [[3, 5, 1, 1], [4, 6, 1, 1], [3, 7, 1, 1], [6, 8, 5, 1], [1, 2, 14, 1]],
  },
  /** Resume — sheet of paper */
  doc: {
    ink: [[2, 0, 12, 16]],
    tone: [[3, 1, 10, 14]],
    spark: [[5, 3, 6, 2], [5, 7, 6, 1], [5, 9, 6, 1], [5, 11, 4, 1]],
  },
  /** Generic marker used by the taskbar */
  square: {
    ink: [[1, 1, 14, 14]],
    tone: [[3, 3, 10, 10]],
  },
} satisfies Record<string, Glyph>

export type PixelIconName = keyof typeof GLYPHS

interface PixelIconProps {
  name: PixelIconName
  className?: string
  /** Fill color for the icon body — defaults to the OS accent. */
  tone?: string
  /** Highlight color — defaults to the panel color, reading as a cut-out. */
  spark?: string
}

export function PixelIcon({
  name,
  className,
  tone = "var(--os-accent)",
  spark = "var(--os-panel)",
}: PixelIconProps) {
  const glyph: Glyph = GLYPHS[name]

  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("pixelated h-4 w-4 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      {glyph.ink.map(([x, y, w, h], i) => (
        <rect key={`i${i}`} x={x} y={y} width={w} height={h} fill="currentColor" />
      ))}
      {glyph.tone?.map(([x, y, w, h], i) => (
        <rect key={`t${i}`} x={x} y={y} width={w} height={h} fill={tone} />
      ))}
      {glyph.spark?.map(([x, y, w, h], i) => (
        <rect key={`s${i}`} x={x} y={y} width={w} height={h} fill={spark} />
      ))}
    </svg>
  )
}

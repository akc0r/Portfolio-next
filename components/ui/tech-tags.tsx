import { cn } from "@/lib/utils"

interface TechTagsProps {
  items: string[]
  /** Accessible name for the list. */
  label: string
  /** Collapse anything beyond this many tags into a "+N" chip. */
  max?: number
  className?: string
}

const tagClass = "rounded-lg px-3 py-1 font-mono text-xs"

/** A wrapping list of technology chips (project stacks, experience stacks). */
export function TechTags({ items, label, max = items.length, className }: TechTagsProps) {
  const shown = items.slice(0, max)
  const hidden = items.slice(max)

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {shown.map((item) => (
        <li key={item} className={cn(tagClass, "bg-secondary/50 text-secondary-foreground")}>
          {item}
        </li>
      ))}
      {hidden.length > 0 && (
        <li
          className={cn(tagClass, "border border-border/60 text-muted-foreground")}
          title={hidden.join(", ")}
        >
          +{hidden.length}
          <span className="sr-only"> : {hidden.join(", ")}</span>
        </li>
      )}
    </ul>
  )
}

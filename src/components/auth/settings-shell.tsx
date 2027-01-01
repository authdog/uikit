"use client"

import { type ReactNode, useState } from "react"
import { cn } from "@/lib/utils"

export type SettingsSection = {
  id: string
  label: string
  icon?: ReactNode
  content: ReactNode
}

/** Pass to a screen inside the shell, so it drops its own card. */
export const EMBEDDED =
  "mx-0 max-w-none rounded-none border-0 bg-transparent shadow-none [&_h1]:text-left [&_h1+p]:text-left"

/** One card with a list of sections, and the open section next to it. */
export function SettingsShell({
  title,
  sections,
  activeId,
  defaultId,
  className,
  onNavigate,
}: {
  title: string
  sections: SettingsSection[]
  /** Set it to control the open section, for example from the URL. */
  activeId?: string
  defaultId?: string
  className?: string
  onNavigate?: (id: string) => void
}) {
  const [picked, setPicked] = useState(defaultId)
  const current = activeId ?? picked
  const active = sections.find((item) => item.id === current) ?? sections[0]

  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-4xl overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm md:grid-cols-[13rem_minmax(0,1fr)]",
        className,
      )}
    >
      <nav
        aria-label={title}
        className="min-w-0 border-b p-3 md:border-r md:border-b-0 md:p-4"
      >
        <p className="px-2 pb-2 text-sm font-semibold">{title}</p>
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {sections.map((item) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-current={item.id === active?.id ? "page" : undefined}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-2 whitespace-nowrap rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&_svg]:size-4",
                  item.id === active?.id &&
                    "bg-accent font-medium text-accent-foreground",
                )}
                onClick={() => {
                  setPicked(item.id)
                  onNavigate?.(item.id)
                }}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div key={active?.id} className="min-w-0">
        {active?.content}
      </div>
    </div>
  )
}

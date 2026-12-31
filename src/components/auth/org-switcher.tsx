"use client"

import { Check, ChevronsUpDown, Plus } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type Organization = {
  id: string
  name: string
}

const DEFAULT_ORGANIZATIONS: Organization[] = [
  { id: "northwind", name: "Northwind" },
  { id: "juniper", name: "Juniper Labs" },
  { id: "harbor", name: "Harbor Freight Co" },
]

export type OrgSwitcherProps = {
  organizations?: Organization[]
  activeId?: string
  createLabel?: string
  className?: string
  onSelect?: (id: string) => void | Promise<void>
  onCreate?: () => void | Promise<void>
}

export function OrgSwitcher({
  organizations = DEFAULT_ORGANIZATIONS,
  activeId,
  createLabel = "Create organization",
  className,
  onSelect,
  onCreate,
}: OrgSwitcherProps) {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(activeId ?? organizations[0]?.id)
  const root = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const current = activeId ?? picked
  const active = organizations.find((item) => item.id === current)

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={root} className={cn("relative inline-flex", className)}>
      <Button
        type="button"
        variant="outline"
        className="h-10 w-56 justify-between gap-2 px-2"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-primary text-xs font-medium text-primary-foreground">
            {(active?.name ?? "?").slice(0, 1).toUpperCase()}
          </span>
          <span className="truncate text-sm">{active?.name ?? "Select"}</span>
        </span>
        <ChevronsUpDown className="text-muted-foreground" />
      </Button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute top-12 left-0 z-10 w-56 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
        >
          {organizations.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitemradio"
              aria-checked={item.id === current}
              className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent"
              onClick={() => {
                setOpen(false)
                setPicked(item.id)
                void onSelect?.(item.id)
              }}
            >
              <span className="truncate">{item.name}</span>
              {item.id === current ? <Check className="size-4" /> : null}
            </button>
          ))}
          <div className="my-1 border-t" />
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => {
              setOpen(false)
              void onCreate?.()
            }}
          >
            <Plus className="size-4" />
            {createLabel}
          </button>
        </div>
      ) : null}
    </div>
  )
}

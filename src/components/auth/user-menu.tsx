"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type UserMenuProps = {
  name?: string
  email?: string
  className?: string
  onSignOut?: () => void | Promise<void>
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase()
}

export function UserMenu({
  name = "Alex Chen",
  email = "alex@northwind.dev",
  className,
  onSignOut,
}: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const menuId = useId()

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
        className="h-10 gap-2 px-2"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
          {initials(name)}
        </span>
        <span className="max-w-32 truncate text-sm">{name}</span>
      </Button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute top-12 right-0 z-10 w-56 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
        >
          <div className="px-2 py-1.5">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            className="w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent"
            onClick={() => {
              setOpen(false)
              void onSignOut?.()
            }}
          >
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  )
}

"use client"

import { Check, ChevronsUpDown, Plus, Settings } from "lucide-react"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/auth/avatar"
import { cn } from "@/lib/utils"

export type Organization = {
  id: string
  name: string
  imageUrl?: string
  /** A second line, such as the role of the user. */
  detail?: string
}

const DEFAULT_ORGANIZATIONS: Organization[] = [
  { id: "northwind", name: "Northwind" },
  { id: "juniper", name: "Juniper Labs" },
  { id: "harbor", name: "Harbor Freight Co" },
]

export type OrgSwitcherProps = {
  organizations?: Organization[]
  activeId?: string
  /** Listed first. Selecting it calls `onSelect` with its id. */
  personalAccount?: Organization
  /** Organizations the user is invited to, each with a Join button. */
  invitations?: Organization[]
  manageLabel?: string
  createLabel?: string
  className?: string
  onSelect?: (id: string) => void | Promise<void>
  onCreate?: () => void | Promise<void>
  /** Shows "Manage organization" when set. */
  onManage?: (id: string) => void | Promise<void>
  onAcceptInvitation?: (id: string) => void | Promise<void>
}

export function OrgSwitcher({
  organizations = DEFAULT_ORGANIZATIONS,
  activeId,
  personalAccount,
  invitations = [],
  manageLabel = "Manage organization",
  createLabel = "Create organization",
  className,
  onSelect,
  onCreate,
  onManage,
  onAcceptInvitation,
}: OrgSwitcherProps) {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(activeId ?? organizations[0]?.id)
  const root = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const current = activeId ?? picked
  const choices = personalAccount
    ? [personalAccount, ...organizations]
    : organizations
  const active = choices.find((item) => item.id === current)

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
          <Avatar
            name={active?.name ?? "?"}
            imageUrl={active?.imageUrl}
            letters={1}
            className="size-6 rounded-md"
          />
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
          {choices.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitemradio"
              aria-checked={item.id === current}
              className="cursor-pointer flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent"
              onClick={() => {
                setOpen(false)
                setPicked(item.id)
                void onSelect?.(item.id)
              }}
            >
              <OrganizationName item={item} />
              {item.id === current ? (
                <Check className="size-4 shrink-0" />
              ) : null}
            </button>
          ))}
          {invitations.map((item) => (
            <div
              key={item.id}
              role="none"
              className="flex items-center justify-between gap-2 px-2 py-1.5 text-sm"
            >
              <OrganizationName item={item} />
              <button
                type="button"
                role="menuitem"
                aria-label={`Join ${item.name}`}
                className="shrink-0 cursor-pointer rounded-md border px-2 py-0.5 text-xs font-medium hover:bg-accent"
                onClick={() => void onAcceptInvitation?.(item.id)}
              >
                Join
              </button>
            </div>
          ))}
          <div className="my-1 border-t" />
          {onManage && active && active.id !== personalAccount?.id ? (
            <button
              type="button"
              role="menuitem"
              className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={() => {
                setOpen(false)
                void onManage(active.id)
              }}
            >
              <Settings className="size-4" />
              {manageLabel}
            </button>
          ) : null}
          <button
            type="button"
            role="menuitem"
            className="cursor-pointer flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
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

function OrganizationName({ item }: { item: Organization }) {
  return (
    <span className="min-w-0">
      <span className="block truncate">{item.name}</span>
      {item.detail ? (
        <span className="block truncate text-xs text-muted-foreground">
          {item.detail}
        </span>
      ) : null}
    </span>
  )
}

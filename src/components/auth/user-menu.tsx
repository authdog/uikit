"use client"

import { type ReactNode, useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/auth/avatar"
import { cn } from "@/lib/utils"

export type UserMenuItem = {
  id: string
  label: string
  icon?: ReactNode
  onSelect: () => void | Promise<void>
}

export type UserMenuAccount = {
  id: string
  name: string
  email: string
  imageUrl?: string
}

export type UserMenuProps = {
  name?: string
  email?: string
  imageUrl?: string
  /** `false` shows the avatar alone. */
  showName?: boolean
  /** Your own entries, above "Sign out". */
  items?: UserMenuItem[]
  /** Other accounts signed in on this device. */
  accounts?: UserMenuAccount[]
  manageLabel?: string
  addAccountLabel?: string
  signOutLabel?: string
  signOutAllLabel?: string
  className?: string
  /** Each of the next four entries shows only when its callback is set. */
  onManageAccount?: () => void | Promise<void>
  onSwitchAccount?: (id: string) => void | Promise<void>
  onAddAccount?: () => void | Promise<void>
  onSignOutAll?: () => void | Promise<void>
  onSignOut?: () => void | Promise<void>
}

const ITEM =
  "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent [&_svg]:size-4 [&_svg]:shrink-0"

export function UserMenu({
  name = "Alex Chen",
  email = "alex@northwind.dev",
  imageUrl,
  showName = true,
  items = [],
  accounts = [],
  manageLabel = "Manage account",
  addAccountLabel = "Add account",
  signOutLabel = "Sign out",
  signOutAllLabel = "Sign out of all accounts",
  className,
  onManageAccount,
  onSwitchAccount,
  onAddAccount,
  onSignOutAll,
  onSignOut,
}: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const switchable = onSwitchAccount ? accounts : []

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

  function entry(label: ReactNode, run?: () => void | Promise<void>) {
    return (
      <button
        type="button"
        role="menuitem"
        className={ITEM}
        onClick={() => {
          setOpen(false)
          void run?.()
        }}
      >
        {label}
      </button>
    )
  }

  return (
    <div ref={root} className={cn("relative inline-flex", className)}>
      <Button
        type="button"
        variant={showName ? "outline" : "ghost"}
        className={showName ? "h-10 gap-2 px-2" : "size-10 rounded-full p-0"}
        aria-label={showName ? undefined : `Account menu for ${name}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <Avatar
          name={name}
          imageUrl={imageUrl}
          className={showName ? undefined : "size-8"}
        />
        {showName ? (
          <span className="max-w-32 truncate text-sm">{name}</span>
        ) : null}
      </Button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute top-12 right-0 z-10 w-64 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
        >
          <div className="px-2 py-1.5">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </div>
          {onManageAccount ? entry(manageLabel, onManageAccount) : null}
          {items.map((item) => (
            <div key={item.id} role="none">
              {entry(
                <>
                  {item.icon}
                  {item.label}
                </>,
                item.onSelect,
              )}
            </div>
          ))}
          {entry(signOutLabel, onSignOut)}
          {switchable.length > 0 || onAddAccount || onSignOutAll ? (
            <div role="separator" className="my-1 border-t" />
          ) : null}
          {switchable.map((account) => (
            <div key={account.id} role="none">
              {entry(
                <>
                  <Avatar name={account.name} imageUrl={account.imageUrl} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{account.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {account.email}
                    </span>
                  </span>
                </>,
                () => onSwitchAccount?.(account.id),
              )}
            </div>
          ))}
          {onAddAccount ? entry(addAccountLabel, onAddAccount) : null}
          {onSignOutAll ? entry(signOutAllLabel, onSignOutAll) : null}
        </div>
      ) : null}
    </div>
  )
}

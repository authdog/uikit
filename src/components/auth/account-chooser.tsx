"use client"

import { Plus } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ChooserAccount = {
  id: string
  name: string
  email: string
  signedOut?: boolean
}

const DEFAULT_ACCOUNTS: ChooserAccount[] = [
  { id: "work", name: "Alex Chen", email: "alex@northwind.dev" },
  {
    id: "personal",
    name: "Alex Chen",
    email: "alex@example.com",
    signedOut: true,
  },
]

export type AccountChooserProps = {
  title?: string
  description?: string
  logo?: ReactNode
  accounts?: ChooserAccount[]
  addLabel?: string
  className?: string
  onSelect?: (id: string) => void | Promise<void>
  onAdd?: () => void | Promise<void>
}

export function AccountChooser({
  title = "Choose an account",
  description = "Pick the account to continue with.",
  logo,
  accounts = DEFAULT_ACCOUNTS,
  addLabel = "Use another account",
  className,
  onSelect,
  onAdd,
}: AccountChooserProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      <ul className="grid gap-2">
        {accounts.map((account) => (
          <li key={account.id} className="min-w-0">
            <button
              type="button"
              className="cursor-pointer flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => void onSelect?.(account.id)}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium">
                {account.name.slice(0, 1).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {account.name}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {account.email}
                </span>
              </span>
              {account.signedOut ? (
                <span className="shrink-0 text-xs text-muted-foreground">
                  Signed out
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => void onAdd?.()}
      >
        <Plus />
        {addLabel}
      </Button>
    </AuthFrame>
  )
}

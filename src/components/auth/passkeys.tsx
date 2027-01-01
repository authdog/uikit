"use client"

import { Fingerprint } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type Passkey = {
  id: string
  name: string
  detail: string
}

const DEFAULT_PASSKEYS: Passkey[] = [
  { id: "mac", name: "MacBook Pro", detail: "Added March 3 · Used today" },
  { id: "key", name: "Security key", detail: "Added January 12 · Never used" },
]

export type PasskeysProps = {
  title?: string
  description?: string
  passkeys?: Passkey[]
  addLabel?: string
  className?: string
  /** Start the WebAuthn registration here. */
  onAdd?: () => void | Promise<void>
  onRemove?: (id: string) => void | Promise<void>
}

export function Passkeys({
  title = "Passkeys",
  description = "Sign in with your fingerprint, face, or a security key.",
  passkeys = DEFAULT_PASSKEYS,
  addLabel = "Add a passkey",
  className,
  onAdd,
  onRemove,
}: PasskeysProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const visible = passkeys.filter((passkey) => !removed.includes(passkey.id))

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="grid gap-2">
        {visible.map((passkey) => (
          <li
            key={passkey.id}
            className="flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5"
          >
            <Fingerprint className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {passkey.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {passkey.detail}
              </span>
            </span>
            {onRemove ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Remove ${passkey.name}`}
                onClick={async () => {
                  await onRemove(passkey.id)
                  setRemoved((ids) => [...ids, passkey.id])
                }}
              >
                Remove
              </Button>
            ) : null}
          </li>
        ))}
        {visible.length === 0 ? (
          <li className="py-4 text-center text-sm text-muted-foreground">
            No passkeys yet.
          </li>
        ) : null}
      </ul>
      <Button type="button" className="w-full" onClick={() => void onAdd?.()}>
        {addLabel}
      </Button>
    </AuthFrame>
  )
}

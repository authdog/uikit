"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type DeleteAccountProps = {
  title?: string
  description?: string
  /** What the user types to confirm, usually their email. */
  confirmation?: string
  /** What is lost, one line each. */
  consequences?: string[]
  submitLabel?: string
  className?: string
  onDelete?: () => void | Promise<void>
  onCancel?: () => void | Promise<void>
}

export function DeleteAccount({
  title = "Delete your account",
  description = "This cannot be undone.",
  confirmation = "alex@northwind.dev",
  consequences = [
    "Your profile and sign-in methods are deleted.",
    "You are signed out on every device.",
    "You leave every organization you belong to.",
  ],
  submitLabel = "Delete account",
  className,
  onDelete,
  onCancel,
}: DeleteAccountProps) {
  const [typed, setTyped] = useState("")
  const [pending, setPending] = useState(false)
  const id = useId()
  const matches = typed.trim() === confirmation

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {consequences.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <form
        className="grid gap-4"
        onSubmit={async (event) => {
          event.preventDefault()
          if (!matches) return
          setPending(true)
          try {
            await onDelete?.()
          } finally {
            setPending(false)
          }
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>Type {confirmation} to confirm</Label>
          <Input
            id={id}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
          />
        </div>
        <Button
          type="submit"
          className="w-full"
          disabled={!matches || pending}
        >
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => void onCancel()}
          >
            Keep my account
          </Button>
        ) : null}
      </form>
    </AuthFrame>
  )
}

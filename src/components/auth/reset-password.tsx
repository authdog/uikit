"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthError, AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ResetPasswordProps = {
  title?: string
  description?: string
  submitLabel?: string
  /** Shown above the form, for example when the link has expired. */
  error?: string
  className?: string
  onSubmit?: (password: string) => void | Promise<void>
}

export function ResetPassword({
  title = "Choose a new password",
  description = "Use at least 8 characters.",
  submitLabel = "Update password",
  error,
  className,
  onSubmit,
}: ResetPasswordProps) {
  const [pending, setPending] = useState(false)

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      {error ? <AuthError>{error}</AuthError> : null}
      <form
        className="grid gap-4"
        // Either field can fix a mismatch, so both clear the message.
        onChange={(event) =>
          event.currentTarget
            .querySelector<HTMLInputElement>("#confirm-password")
            ?.setCustomValidity("")
        }
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const password = String(data.get("password") ?? "")
          const confirm = String(data.get("confirm") ?? "")
          if (password !== confirm) {
            event.currentTarget
              .querySelector<HTMLInputElement>("#confirm-password")
              ?.setCustomValidity("Passwords do not match")
            event.currentTarget.reportValidity()
            return
          }
          setPending(true)
          try {
            await onSubmit?.(password)
          } finally {
            setPending(false)
          }
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor="new-password">New password</Label>
          <Input
            id="new-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input
            id="confirm-password"
            name="confirm"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={pending}>
          {submitLabel}
        </Button>
      </form>
    </AuthFrame>
  )
}

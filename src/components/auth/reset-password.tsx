"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ResetPasswordProps = {
  title?: string
  description?: string
  submitLabel?: string
  className?: string
  onSubmit?: (password: string) => void | Promise<void>
}

export function ResetPassword({
  title = "Choose a new password",
  description = "Use at least 8 characters.",
  submitLabel = "Update password",
  className,
  onSubmit,
}: ResetPasswordProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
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
          void onSubmit?.(password)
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
            onChange={(event) => event.currentTarget.setCustomValidity("")}
          />
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
    </AuthFrame>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AuthError,
  AuthFooter,
  AuthFrame,
  AuthHeading,
} from "@/components/auth/auth-frame"

export type ForgotPasswordProps = {
  title?: string
  description?: string
  submitLabel?: string
  signInHref?: string
  /** Shown above the form, for example when the request fails. */
  error?: string
  className?: string
  /** The sent state shows once this resolves. */
  onSubmit?: (email: string) => void | Promise<void>
}

export function ForgotPassword({
  title = "Reset your password",
  description = "We will email you a link to choose a new one.",
  submitLabel = "Send reset link",
  signInHref,
  error,
  className,
  onSubmit,
}: ForgotPasswordProps) {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const sent = sentTo !== null && !error

  return (
    <AuthFrame className={className}>
      <AuthHeading
        title={sent ? "Check your inbox" : title}
        description={
          sent ? `A reset link is on its way to ${sentTo}.` : description
        }
      />
      {error ? <AuthError>{error}</AuthError> : null}
      {sent ? null : (
        <form
          className="grid gap-4"
          onSubmit={async (event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const email = String(data.get("email") ?? "")
            setSentTo(null)
            setPending(true)
            try {
              await onSubmit?.(email)
              setSentTo(email)
            } finally {
              setPending(false)
            }
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="reset-email">Email</Label>
            <Input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={pending}>
            {submitLabel}
          </Button>
        </form>
      )}
      {signInHref ? (
        <AuthFooter>
          <a
            href={signInHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Back to sign in
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

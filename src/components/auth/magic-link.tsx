"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthError, AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type MagicLinkProps = {
  title?: string
  description?: string
  sentTitle?: string
  submitLabel?: string
  /** Shown above the form, for example when the request fails. */
  error?: string
  className?: string
  /** The sent state shows once this resolves. */
  onSubmit?: (email: string) => void | Promise<void>
}

export function MagicLink({
  title = "Email me a sign-in link",
  description = "We will send a one-time link. It expires in 10 minutes.",
  sentTitle = "Check your inbox",
  submitLabel = "Send link",
  error,
  className,
  onSubmit,
}: MagicLinkProps) {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  if (sentTo && !error) {
    return (
      <AuthFrame className={className}>
        <AuthHeading
          title={sentTitle}
          description={`We sent a sign-in link to ${sentTo}.`}
        />
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => setSentTo(null)}
        >
          Use a different email
        </Button>
      </AuthFrame>
    )
  }

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      {error ? <AuthError>{error}</AuthError> : null}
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
          <Label htmlFor="magic-email">Email</Label>
          <Input
            id="magic-email"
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
    </AuthFrame>
  )
}

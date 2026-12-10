"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFooter, AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ForgotPasswordProps = {
  title?: string
  description?: string
  submitLabel?: string
  signInHref?: string
  className?: string
  onSubmit?: (email: string) => void | Promise<void>
}

export function ForgotPassword({
  title = "Reset your password",
  description = "We will email you a link to choose a new one.",
  submitLabel = "Send reset link",
  signInHref,
  className,
  onSubmit,
}: ForgotPasswordProps) {
  const [sentTo, setSentTo] = useState<string | null>(null)

  return (
    <AuthFrame className={className}>
      <AuthHeading
        title={sentTo ? "Check your inbox" : title}
        description={
          sentTo ? `A reset link is on its way to ${sentTo}.` : description
        }
      />
      {sentTo ? null : (
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const email = String(data.get("email") ?? "")
            setSentTo(email)
            void onSubmit?.(email)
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
          <Button type="submit" className="w-full">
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

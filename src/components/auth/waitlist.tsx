"use client"

import { type ReactNode, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AuthError,
  AuthFooter,
  AuthFrame,
  AuthHeading,
} from "@/components/auth/auth-frame"

export type WaitlistProps = {
  title?: string
  description?: string
  logo?: ReactNode
  joinedTitle?: string
  joinedDescription?: string
  submitLabel?: string
  /** Shown above the form. While it is set, the joined state stays hidden. */
  error?: string
  signInHref?: string
  className?: string
  /** The joined state shows once this resolves. */
  onSubmit?: (email: string) => void | Promise<void>
}

export function Waitlist({
  title = "Join the waitlist",
  description = "Leave your email and we will tell you when your spot is ready.",
  logo,
  joinedTitle = "You are on the list",
  joinedDescription = "We will email you when your spot is ready.",
  submitLabel = "Join the waitlist",
  error,
  signInHref,
  className,
  onSubmit,
}: WaitlistProps) {
  const [pending, setPending] = useState(false)
  const [joined, setJoined] = useState(false)
  const id = useId()

  if (joined && !error) {
    return (
      <AuthFrame className={className}>
        <div role="status">
          <AuthHeading
            title={joinedTitle}
            description={joinedDescription}
            logo={logo}
          />
        </div>
      </AuthFrame>
    )
  }

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      {error ? <AuthError>{error}</AuthError> : null}
      <form
        className="grid gap-4"
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setJoined(false)
          setPending(true)
          try {
            await onSubmit?.(String(data.get("email") ?? ""))
            setJoined(true)
          } finally {
            setPending(false)
          }
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>Email</Label>
          <Input
            id={id}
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
      {signInHref ? (
        <AuthFooter>
          Already have access?{" "}
          <a
            href={signInHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

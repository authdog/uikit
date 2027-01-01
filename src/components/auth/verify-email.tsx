"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type VerifyEmailProps = {
  title?: string
  email?: string
  resendLabel?: string
  resentMessage?: string
  className?: string
  onResend?: () => void | Promise<void>
  onChangeEmail?: () => void | Promise<void>
}

export function VerifyEmail({
  title = "Verify your email",
  email = "alex@northwind.dev",
  resendLabel = "Resend email",
  resentMessage = "We sent another link.",
  className,
  onResend,
  onChangeEmail,
}: VerifyEmailProps) {
  const [pending, setPending] = useState(false)
  const [resent, setResent] = useState(false)

  return (
    <AuthFrame className={className}>
      <AuthHeading
        title={title}
        description={`Open the link we sent to ${email} to finish setting up your account.`}
      />
      <div className="grid gap-2">
        <Button
          type="button"
          className="w-full"
          disabled={pending}
          onClick={async () => {
            setPending(true)
            setResent(false)
            try {
              await onResend?.()
              setResent(true)
            } finally {
              setPending(false)
            }
          }}
        >
          {resendLabel}
        </Button>
        {onChangeEmail ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => void onChangeEmail()}
          >
            Use a different email
          </Button>
        ) : null}
      </div>
      <p
        role="status"
        className="text-center text-sm text-muted-foreground empty:hidden"
      >
        {resent ? resentMessage : null}
      </p>
    </AuthFrame>
  )
}

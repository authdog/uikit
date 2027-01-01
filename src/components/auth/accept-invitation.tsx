"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type AcceptInvitationProps = {
  organizationName?: string
  logo?: ReactNode
  inviterName?: string
  role?: string
  /** The address the invite was sent to. */
  email?: string
  /** Set when another account is signed in. Accepting is blocked. */
  signedInAs?: string
  acceptLabel?: string
  declineLabel?: string
  className?: string
  onAccept?: () => void | Promise<void>
  onDecline?: () => void | Promise<void>
  onSwitchAccount?: () => void | Promise<void>
}

export function AcceptInvitation({
  organizationName = "Northwind",
  logo,
  inviterName = "Priya Nair",
  role = "Member",
  email = "alex@northwind.dev",
  signedInAs,
  acceptLabel = "Accept invitation",
  declineLabel = "Decline",
  className,
  onAccept,
  onDecline,
  onSwitchAccount,
}: AcceptInvitationProps) {
  const mismatch =
    signedInAs !== undefined &&
    signedInAs.toLowerCase() !== email.toLowerCase()

  return (
    <AuthFrame className={className}>
      <AuthHeading
        title={`Join ${organizationName}`}
        description={`${inviterName} invited you.`}
        logo={logo}
      />
      <dl className="divide-y rounded-lg border text-sm">
        <div className="flex justify-between gap-3 px-3 py-2.5">
          <dt className="text-muted-foreground">Invited</dt>
          <dd className="min-w-0 truncate font-medium">{email}</dd>
        </div>
        <div className="flex justify-between gap-3 px-3 py-2.5">
          <dt className="text-muted-foreground">Role</dt>
          <dd className="font-medium">{role}</dd>
        </div>
      </dl>
      {mismatch ? (
        <div className="grid gap-4">
          <p role="alert" className="text-sm">
            You are signed in as {signedInAs}. Switch to {email} to accept.
          </p>
          <Button
            type="button"
            className="w-full"
            onClick={() => void onSwitchAccount?.()}
          >
            Switch account
          </Button>
        </div>
      ) : (
        <div className="grid gap-2">
          <Button
            type="button"
            className="w-full"
            onClick={() => void onAccept?.()}
          >
            {acceptLabel}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => void onDecline?.()}
          >
            {declineLabel}
          </Button>
        </div>
      )}
    </AuthFrame>
  )
}

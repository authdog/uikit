"use client"

import { Check } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ConsentScope = {
  id: string
  name: string
  detail?: string
}

const DEFAULT_SCOPES: ConsentScope[] = [
  { id: "profile", name: "See your name and photo" },
  { id: "email", name: "See your email address" },
  {
    id: "offline_access",
    name: "Stay connected",
    detail: "Keeps access when you are not using the app.",
  },
]

export type OAuthConsentProps = {
  appName?: string
  logo?: ReactNode
  /** The account that grants access. */
  email?: string
  /** Where the browser goes next, so the user can check it. */
  redirectHost?: string
  scopes?: ConsentScope[]
  allowLabel?: string
  denyLabel?: string
  className?: string
  onAllow?: (scopeIds: string[]) => void | Promise<void>
  onDeny?: () => void | Promise<void>
}

export function OAuthConsent({
  appName = "Juniper Reports",
  logo,
  email = "alex@northwind.dev",
  redirectHost,
  scopes = DEFAULT_SCOPES,
  allowLabel = "Allow",
  denyLabel = "Cancel",
  className,
  onAllow,
  onDeny,
}: OAuthConsentProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading
        title={`${appName} wants access`}
        description={`Signed in as ${email}`}
        logo={logo}
      />
      <div className="grid gap-3">
        <p className="text-sm">This will let {appName}:</p>
        <ul className="divide-y rounded-lg border">
          {scopes.map((scope) => (
            <li key={scope.id} className="flex gap-3 px-3 py-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0">
                <span className="block text-sm">{scope.name}</span>
                {scope.detail ? (
                  <span className="block text-xs text-muted-foreground">
                    {scope.detail}
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button type="button" variant="outline" onClick={() => void onDeny?.()}>
          {denyLabel}
        </Button>
        <Button
          type="button"
          onClick={() => void onAllow?.(scopes.map((scope) => scope.id))}
        >
          {allowLabel}
        </Button>
      </div>
      {redirectHost ? (
        <p className="text-center text-xs text-muted-foreground">
          You will be sent to{" "}
          <span className="font-medium text-foreground">{redirectHost}</span>.
        </p>
      ) : null}
    </AuthFrame>
  )
}

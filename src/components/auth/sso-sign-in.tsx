"use client"

import { type ReactNode, useId } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AuthFooter,
  AuthFrame,
  AuthHeading,
} from "@/components/auth/auth-frame"

export type SsoSignInProps = {
  title?: string
  description?: string
  logo?: ReactNode
  fieldLabel?: string
  placeholder?: string
  submitLabel?: string
  /** Shown under the field, for example when no connection matches. */
  error?: string
  backHref?: string
  backLabel?: string
  className?: string
  /** Receives a work email or a company domain. */
  onSubmit?: (identifier: string) => void | Promise<void>
}

export function SsoSignIn({
  title = "Single sign-on",
  description = "Continue with your company's identity provider.",
  logo,
  fieldLabel = "Work email or company domain",
  placeholder = "you@company.com",
  submitLabel = "Continue with SSO",
  error,
  backHref,
  backLabel = "Sign in another way",
  className,
  onSubmit,
}: SsoSignInProps) {
  const id = useId()

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void onSubmit?.(String(data.get("identifier") ?? "").trim())
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>{fieldLabel}</Label>
          <Input
            id={id}
            name="identifier"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={placeholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            required
          />
          {error ? (
            <p id={`${id}-error`} role="alert" className="text-sm">
              {error}
            </p>
          ) : null}
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
      {backHref ? (
        <AuthFooter>
          <a
            href={backHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {backLabel}
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

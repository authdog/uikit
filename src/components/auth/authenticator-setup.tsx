"use client"

import { type ReactNode, useId } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"
import { CopyField } from "@/components/auth/copy-field"

export type AuthenticatorSetupProps = {
  title?: string
  description?: string
  /** The QR code of the otpauth:// URI, as an <img> or <svg>. */
  qrCode: ReactNode
  /** The same secret as text, for people who cannot scan. */
  secret: string
  submitLabel?: string
  /** Shown under the field, for example when the code is wrong. */
  error?: string
  className?: string
  onSubmit?: (code: string) => void | Promise<void>
  onCancel?: () => void | Promise<void>
}

export function AuthenticatorSetup({
  title = "Set up an authenticator app",
  description = "Scan the code, then enter the 6 digits the app shows.",
  qrCode,
  secret,
  submitLabel = "Turn on",
  error,
  className,
  onSubmit,
  onCancel,
}: AuthenticatorSetupProps) {
  const id = useId()

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      {/* White in dark mode too: scanners need the contrast. */}
      <div className="mx-auto grid size-48 place-items-center rounded-lg border bg-white p-3 text-black [&_img]:size-full [&_svg]:size-full">
        {qrCode}
      </div>
      <CopyField label="Setup key" value={secret} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void onSubmit?.(String(data.get("code") ?? ""))
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>6-digit code</Label>
          <Input
            id={id}
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            title="6 digits"
            className="font-mono"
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
        {onCancel ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => void onCancel()}
          >
            Cancel
          </Button>
        ) : null}
      </form>
    </AuthFrame>
  )
}

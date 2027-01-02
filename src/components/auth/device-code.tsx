"use client"

import { type ReactNode, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

const CODE_LENGTH = 8

export type DeviceCodeProps = {
  title?: string
  description?: string
  logo?: ReactNode
  codeLabel?: string
  submitLabel?: string
  /** Fills the field, for links that carry the code. */
  defaultCode?: string
  /** Shown under the field, for example when the code has expired. */
  error?: string
  className?: string
  onSubmit?: (code: string) => void | Promise<void>
}

/** Upper case, letters and digits only, with a dash after the fourth. */
function format(raw: string) {
  const clean = raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, CODE_LENGTH)
  return clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean
}

export function DeviceCode({
  title = "Connect a device",
  description = "Enter the code shown in your terminal or on your TV.",
  logo,
  codeLabel = "Device code",
  submitLabel = "Continue",
  defaultCode = "",
  error,
  className,
  onSubmit,
}: DeviceCodeProps) {
  const [code, setCode] = useState(() => format(defaultCode))
  const id = useId()
  const complete = code.length === CODE_LENGTH + 1

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (complete) void onSubmit?.(code)
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>{codeLabel}</Label>
          <Input
            id={id}
            value={code}
            placeholder="XXXX-XXXX"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className="h-12 text-center font-mono text-lg tracking-[0.2em]"
            onChange={(event) => setCode(format(event.target.value))}
          />
          {error ? (
            <p id={`${id}-error`} role="alert" className="text-sm">
              {error}
            </p>
          ) : null}
        </div>
        <Button type="submit" className="w-full" disabled={!complete}>
          {submitLabel}
        </Button>
      </form>
      <p className="text-center text-sm text-balance text-muted-foreground">
        Only continue if you started this sign-in yourself.
      </p>
    </AuthFrame>
  )
}

"use client"

import { type ReactNode, useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthError, AuthFrame, AuthHeading } from "@/components/auth/auth-frame"
import { cn } from "@/lib/utils"

export type OtpProps = {
  title?: string
  description?: string
  length?: number
  /** Join the boxes on each side of the separator into one segmented field. */
  grouped?: boolean
  /** Submits once the last digit is in. */
  autoSubmit?: boolean
  /** Shown above the boxes, for example after a wrong code. */
  error?: string
  submitLabel?: string
  resendLabel?: string
  /** Seconds before the code can be sent again. */
  resendAfter?: number
  otherMethodLabel?: string
  /** The line at the bottom. Pass `null` to leave it out. */
  hint?: ReactNode
  className?: string
  onSubmit?: (code: string) => void | Promise<void>
  /** Shows the resend button when set. Use it for email and text codes. */
  onResend?: () => void | Promise<void>
  /** Shows the "Use another method" button when set. */
  onOtherMethod?: () => void | Promise<void>
}

export function Otp({
  title = "Check your authenticator app",
  description = "Enter the 6-digit code to continue.",
  length = 6,
  grouped = false,
  autoSubmit = false,
  error,
  submitLabel = "Verify",
  resendLabel = "Resend code",
  resendAfter = 30,
  otherMethodLabel = "Use another method",
  hint = "Open the authenticator app registered to this account.",
  className,
  onSubmit,
  onResend,
  onOtherMethod,
}: OtpProps) {
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length }, () => ""),
  )
  const [pending, setPending] = useState(false)
  const [wait, setWait] = useState(resendAfter)
  const inputs = useRef<Array<HTMLInputElement | null>>([])
  const errorId = useId()
  const canResend = Boolean(onResend)

  useEffect(() => {
    if (!canResend || wait <= 0) return
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [canResend, wait])

  async function submit(value: string) {
    if (pending || value.length !== length) return
    setPending(true)
    try {
      await onSubmit?.(value)
    } finally {
      setPending(false)
    }
  }

  function commit(next: string[], focusAt: number) {
    setDigits(next)
    inputs.current[focusAt]?.focus()
    inputs.current[focusAt]?.select()
  }

  function write(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "")
    if (!clean) {
      const next = [...digits]
      next[index] = ""
      commit(next, index)
      return
    }
    const next = [...digits]
    const room = length - index
    const slice = clean.slice(0, room)
    for (let offset = 0; offset < slice.length; offset += 1) {
      next[index + offset] = slice[offset] ?? ""
    }
    const focusAt = Math.min(index + slice.length, length - 1)
    commit(next, focusAt)
    if (autoSubmit) void submit(next.join(""))
  }

  const code = digits.join("")

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      {error ? <AuthError id={errorId}>{error}</AuthError> : null}
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          void submit(code)
        }}
      >
        <fieldset className="flex min-w-0 items-center justify-center gap-2 border-0 p-0">
          <legend className="sr-only">One-time passcode</legend>
          {[0, 1].map((group) => {
            const mid = Math.ceil(length / 2)
            const start = group === 0 ? 0 : mid
            const count = (group === 0 ? mid : length) - start
            if (count <= 0) return null
            return (
              <span key={group} className="contents">
                {group === 1 ? (
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none text-muted-foreground"
                  >
                    -
                  </span>
                ) : null}
                <span className={cn("flex min-w-0", !grouped && "gap-1.5")}>
                  {Array.from({ length: count }, (_, offset) => {
                    const index = start + offset
                    return (
                      <input
                        key={index}
                        ref={(node) => {
                          inputs.current[index] = node
                        }}
                        value={digits[index] ?? ""}
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        aria-label={`Digit ${index + 1} of ${length}`}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? errorId : undefined}
                        maxLength={length}
                        className={cn(
                          "h-11 w-full min-w-0 max-w-11 border bg-transparent text-center font-mono text-lg",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          grouped
                            ? "relative -ml-px first:ml-0 first:rounded-l-md last:rounded-r-md focus-visible:z-10"
                            : "rounded-md",
                          error && "border-foreground/50",
                        )}
                        onChange={(event) => write(index, event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Backspace" && !digits[index] && index > 0) {
                            event.preventDefault()
                            const next = [...digits]
                            next[index - 1] = ""
                            commit(next, index - 1)
                          }
                          if (event.key === "ArrowLeft" && index > 0) {
                            inputs.current[index - 1]?.focus()
                          }
                          if (event.key === "ArrowRight" && index < length - 1) {
                            inputs.current[index + 1]?.focus()
                          }
                        }}
                        onPaste={(event) => {
                          const text = event.clipboardData.getData("text")
                          if (!/\d/.test(text)) return
                          event.preventDefault()
                          write(index, text)
                        }}
                      />
                    )
                  })}
                </span>
              </span>
            )
          })}
        </fieldset>
        <Button type="submit" className="w-full" disabled={pending || code.length !== length}>
          {submitLabel}
        </Button>
      </form>
      {onResend || onOtherMethod ? (
        <div className="grid gap-2">
          {onResend ? (
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              disabled={wait > 0}
              onClick={() => {
                setWait(resendAfter)
                void onResend()
              }}
            >
              {wait > 0 ? `${resendLabel} (${wait})` : resendLabel}
            </Button>
          ) : null}
          {onOtherMethod ? (
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => void onOtherMethod()}
            >
              {otherMethodLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
      {hint ? (
        <p className="text-center text-sm text-muted-foreground">{hint}</p>
      ) : null}
    </AuthFrame>
  )
}

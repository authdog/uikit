"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"
import { cn } from "@/lib/utils"

export type OtpProps = {
  title?: string
  description?: string
  length?: number
  submitLabel?: string
  className?: string
  onSubmit?: (code: string) => void | Promise<void>
}

export function Otp({
  title = "Check your authenticator app",
  description = "Enter the 6-digit code to continue.",
  length = 6,
  submitLabel = "Verify",
  className,
  onSubmit,
}: OtpProps) {
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length }, () => ""),
  )
  const inputs = useRef<Array<HTMLInputElement | null>>([])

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
  }

  const code = digits.join("")

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (code.length === length) void onSubmit?.(code)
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
                <span className="flex min-w-0 gap-1.5">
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
                        maxLength={length}
                        className={cn(
                          "h-11 w-full min-w-0 max-w-11 rounded-md border bg-transparent text-center font-mono text-lg",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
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
        <Button type="submit" className="w-full" disabled={code.length !== length}>
          {submitLabel}
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Open the authenticator app registered to this account.
      </p>
    </AuthFrame>
  )
}

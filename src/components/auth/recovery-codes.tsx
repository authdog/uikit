"use client"

import { Check, Copy, Download } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type RecoveryCodesProps = {
  title?: string
  description?: string
  codes: string[]
  fileName?: string
  confirmLabel?: string
  doneLabel?: string
  className?: string
  onDone?: () => void | Promise<void>
  /** Replaces the codes. Pass the new ones back in `codes`. */
  onRegenerate?: () => void | Promise<void>
}

export function RecoveryCodes({
  title = "Save your recovery codes",
  description = "Each code signs you in once if you lose your other methods.",
  codes,
  fileName = "recovery-codes.txt",
  confirmLabel = "I saved these codes somewhere safe",
  doneLabel = "Done",
  className,
  onDone,
  onRegenerate,
}: RecoveryCodesProps) {
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)
  const text = codes.join("\n")

  function download() {
    const url = URL.createObjectURL(
      new Blob([`${text}\n`], { type: "text/plain" }),
    )
    const link = document.createElement("a")
    link.href = url
    link.download = fileName
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border bg-muted p-4 text-center font-mono text-sm">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={async () => {
            await navigator.clipboard.writeText(text)
            setCopied(true)
          }}
        >
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button type="button" variant="outline" onClick={download}>
          <Download />
          Download
        </Button>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 shrink-0 accent-primary"
          checked={saved}
          onChange={(event) => setSaved(event.target.checked)}
        />
        {confirmLabel}
      </label>
      <div className="grid gap-2">
        <Button
          type="button"
          className="w-full"
          disabled={!saved}
          onClick={() => void onDone?.()}
        >
          {doneLabel}
        </Button>
        {onRegenerate ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={async () => {
              await onRegenerate()
              setCopied(false)
              setSaved(false)
            }}
          >
            Generate new codes
          </Button>
        ) : null}
      </div>
    </AuthFrame>
  )
}

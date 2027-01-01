"use client"

import { KeyRound } from "lucide-react"
import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyField } from "@/components/auth/copy-field"
import {
  PanelEmpty,
  PanelFrame,
  PanelHeader,
  PanelRow,
  PanelSelect,
} from "@/components/auth/panel-frame"

export type ApiKey = {
  id: string
  name: string
  /** Enough to recognize the key, never the whole key. */
  hint: string
  detail: string
}

const DEFAULT_KEYS: ApiKey[] = [
  { id: "1", name: "Production", hint: "…x4f2", detail: "Used 3 minutes ago" },
  { id: "2", name: "CI", hint: "…9ab1", detail: "Never used" },
]

const DEFAULT_EXPIRIES = [
  { label: "30 days", days: 30 },
  { label: "90 days", days: 90 },
  { label: "1 year", days: 365 },
  { label: "Never", days: null },
]

export type ApiKeysProps = {
  title?: string
  description?: string
  keys?: ApiKey[]
  expiries?: Array<{ label: string; days: number | null }>
  submitLabel?: string
  className?: string
  /** Return the new key. It is shown once and kept only in memory. */
  onCreate?: (values: {
    name: string
    expiresInDays: number | null
  }) => string | Promise<string>
  onRevoke?: (id: string) => void | Promise<void>
}

export function ApiKeys({
  title = "API keys",
  description = "For servers and scripts that call the API.",
  keys = DEFAULT_KEYS,
  expiries = DEFAULT_EXPIRIES,
  submitLabel = "Create key",
  className,
  onCreate,
  onRevoke,
}: ApiKeysProps) {
  const [created, setCreated] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [removed, setRemoved] = useState<string[]>([])
  const id = useId()
  const visible = keys.filter((key) => !removed.includes(key.id))

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      {onCreate ? (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={async (event) => {
            event.preventDefault()
            const form = event.currentTarget
            const data = new FormData(form)
            setPending(true)
            try {
              const secret = await onCreate({
                name: String(data.get("name") ?? "").trim(),
                expiresInDays:
                  expiries[Number(data.get("expiry"))]?.days ?? null,
              })
              setCreated(secret)
              form.reset()
            } finally {
              setPending(false)
            }
          }}
        >
          <div className="grid min-w-52 flex-1 gap-2">
            <Label htmlFor={`${id}-name`}>Key name</Label>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="off"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-expiry`}>Expires</Label>
            <PanelSelect id={`${id}-expiry`} name="expiry">
              {expiries.map((expiry, index) => (
                <option key={expiry.label} value={index}>
                  {expiry.label}
                </option>
              ))}
            </PanelSelect>
          </div>
          <Button type="submit" disabled={pending}>
            {submitLabel}
          </Button>
        </form>
      ) : null}
      {created ? (
        <div className="grid gap-3 rounded-lg border bg-muted p-4">
          <CopyField key={created} label="New API key" value={created} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-sm text-muted-foreground">
              Copy the key now. You will not see it again.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCreated(null)}
            >
              Done
            </Button>
          </div>
        </div>
      ) : null}
      <ul className="grid gap-2">
        {visible.map((key) => (
          <PanelRow
            key={key.id}
            icon={<KeyRound />}
            title={key.name}
            detail={
              <>
                <span className="font-mono">{key.hint}</span> · {key.detail}
              </>
            }
          >
            {onRevoke ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Revoke ${key.name}`}
                onClick={async () => {
                  await onRevoke(key.id)
                  setRemoved((ids) => [...ids, key.id])
                }}
              >
                Revoke
              </Button>
            ) : null}
          </PanelRow>
        ))}
        {visible.length === 0 ? <PanelEmpty>No API keys yet.</PanelEmpty> : null}
      </ul>
    </PanelFrame>
  )
}

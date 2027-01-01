"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyField } from "@/components/auth/copy-field"
import {
  PanelBadge,
  PanelEmpty,
  PanelFrame,
  PanelHeader,
} from "@/components/auth/panel-frame"

export type Domain = {
  id: string
  name: string
  verified: boolean
  /** The DNS TXT record that proves ownership. Shown until verified. */
  record?: { name: string; value: string }
}

const DEFAULT_DOMAINS: Domain[] = [
  { id: "1", name: "northwind.dev", verified: true },
  {
    id: "2",
    name: "northwind.example",
    verified: false,
    record: {
      name: "_verify.northwind.example",
      value: "verification=example-value",
    },
  },
]

export type DomainsProps = {
  title?: string
  description?: string
  domains?: Domain[]
  submitLabel?: string
  className?: string
  onAdd?: (domain: string) => void | Promise<void>
  onVerify?: (id: string) => void | Promise<void>
  onRemove?: (id: string) => void | Promise<void>
}

export function Domains({
  title = "Domains",
  description = "Prove you own a domain to route its users to your sign-in.",
  domains = DEFAULT_DOMAINS,
  submitLabel = "Add domain",
  className,
  onAdd,
  onVerify,
  onRemove,
}: DomainsProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const id = useId()
  const visible = domains.filter((domain) => !removed.includes(domain.id))

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const data = new FormData(form)
          await onAdd?.(String(data.get("domain") ?? "").trim().toLowerCase())
          form.reset()
        }}
      >
        <div className="grid min-w-52 flex-1 gap-2">
          <Label htmlFor={id}>Domain</Label>
          <Input
            id={id}
            name="domain"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="company.com"
            pattern="\s*([A-Za-z0-9\-]+\.)+[A-Za-z0-9\-]{2,}\s*"
            title="A domain such as company.com"
            required
          />
        </div>
        <Button type="submit">{submitLabel}</Button>
      </form>
      <ul className="grid gap-2">
        {visible.map((domain) => (
          <li key={domain.id} className="grid min-w-0 gap-4 rounded-lg border p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="min-w-40 flex-1 break-words text-sm font-medium">
                {domain.name}
              </span>
              <PanelBadge>{domain.verified ? "Verified" : "Pending"}</PanelBadge>
              {!domain.verified && onVerify ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={`Verify ${domain.name}`}
                  onClick={() => void onVerify(domain.id)}
                >
                  Verify
                </Button>
              ) : null}
              {onRemove ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove ${domain.name}`}
                  onClick={async () => {
                    await onRemove(domain.id)
                    setRemoved((ids) => [...ids, domain.id])
                  }}
                >
                  Remove
                </Button>
              ) : null}
            </div>
            {!domain.verified && domain.record ? (
              <div className="grid gap-4 border-t pt-3">
                <p className="text-sm text-muted-foreground">
                  Add this TXT record to your DNS, then verify.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <CopyField label="Record name" value={domain.record.name} />
                  <CopyField label="Record value" value={domain.record.value} />
                </div>
              </div>
            ) : null}
          </li>
        ))}
        {visible.length === 0 ? <PanelEmpty>No domains yet.</PanelEmpty> : null}
      </ul>
    </PanelFrame>
  )
}

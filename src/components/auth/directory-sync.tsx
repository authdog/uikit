"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CopyField } from "@/components/auth/copy-field"
import {
  PanelBadge,
  PanelEmpty,
  PanelFrame,
  PanelHeader,
  PanelRow,
  PanelSection,
} from "@/components/auth/panel-frame"

export type DirectorySyncEvent = {
  id: string
  title: string
  detail: string
  failed?: boolean
}

const DEFAULT_EVENTS: DirectorySyncEvent[] = [
  { id: "1", title: "Priya Nair added", detail: "5 minutes ago" },
  { id: "2", title: "Engineering updated", detail: "1 hour ago · 24 members" },
  {
    id: "3",
    title: "Sam Ortiz not added",
    detail: "Yesterday · The email is missing",
    failed: true,
  },
]

export type DirectorySyncProps = {
  title?: string
  description?: string
  /** The SCIM base URL the admin gives to their directory. */
  endpoint: string
  /** Whether a token exists. Creating another one replaces it. */
  hasToken?: boolean
  status?: string
  events?: DirectorySyncEvent[]
  className?: string
  /** Return the new token. It is shown once and kept only in memory. */
  onCreateToken?: () => string | Promise<string>
}

export function DirectorySync({
  title = "Directory sync",
  description = "Add and remove people from your company directory with SCIM.",
  endpoint,
  hasToken = false,
  status,
  events = DEFAULT_EVENTS,
  className,
  onCreateToken,
}: DirectorySyncProps) {
  const [token, setToken] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const replaces = hasToken || token !== null

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description}>
        {status ? <PanelBadge>{status}</PanelBadge> : null}
      </PanelHeader>
      <div className="grid gap-4">
        <CopyField label="SCIM base URL" value={endpoint} />
        {token ? (
          <div className="grid gap-2">
            {/* Keyed, so a new token does not still say it was copied. */}
            <CopyField key={token} label="Bearer token" value={token} />
            <p role="status" className="text-sm text-muted-foreground">
              Copy the token now. You will not see it again.
            </p>
          </div>
        ) : null}
        {onCreateToken ? (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant={replaces ? "outline" : "default"}
              disabled={pending}
              onClick={async () => {
                setPending(true)
                try {
                  setToken(await onCreateToken())
                } finally {
                  setPending(false)
                }
              }}
            >
              {replaces ? "Replace token" : "Create token"}
            </Button>
            {replaces ? (
              <p className="text-sm text-muted-foreground">
                The current token stops working.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      <PanelSection title="Recent activity">
        <ul className="grid gap-2">
          {events.map((event) => (
            <PanelRow key={event.id} title={event.title} detail={event.detail}>
              {event.failed ? <PanelBadge>Failed</PanelBadge> : null}
            </PanelRow>
          ))}
          {events.length === 0 ? (
            <PanelEmpty>Nothing has synced yet.</PanelEmpty>
          ) : null}
        </ul>
      </PanelSection>
    </PanelFrame>
  )
}

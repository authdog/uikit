"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ConnectedApp = {
  id: string
  name: string
  /** What the app can do, in words. */
  access: string
  detail?: string
}

const DEFAULT_APPS: ConnectedApp[] = [
  {
    id: "reports",
    name: "Juniper Reports",
    access: "Profile, email",
    detail: "Used 2 hours ago",
  },
  {
    id: "calendar",
    name: "Harbor Calendar",
    access: "Profile, offline access",
    detail: "Used last month",
  },
]

export type ConnectedAppsProps = {
  title?: string
  description?: string
  apps?: ConnectedApp[]
  className?: string
  onRevoke?: (id: string) => void | Promise<void>
}

export function ConnectedApps({
  title = "Connected apps",
  description = "Apps you allowed to use this account.",
  apps = DEFAULT_APPS,
  className,
  onRevoke,
}: ConnectedAppsProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const visible = apps.filter((app) => !removed.includes(app.id))

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="grid gap-2">
        {visible.map((app) => (
          <li
            key={app.id}
            className="flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-xs font-medium">
              {app.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {app.name}
              </span>
              <span className="block text-xs text-muted-foreground">
                {app.access}
              </span>
              {app.detail ? (
                <span className="block text-xs text-muted-foreground">
                  {app.detail}
                </span>
              ) : null}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={`Disconnect ${app.name}`}
              onClick={async () => {
                await onRevoke?.(app.id)
                setRemoved((ids) => [...ids, app.id])
              }}
            >
              Disconnect
            </Button>
          </li>
        ))}
        {visible.length === 0 ? (
          <li className="py-4 text-center text-sm text-muted-foreground">
            No connected apps.
          </li>
        ) : null}
      </ul>
    </AuthFrame>
  )
}

"use client"

import { Monitor, Smartphone } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type SessionDevice = {
  id: string
  name: string
  detail: string
  current?: boolean
  mobile?: boolean
}

const DEFAULT_SESSIONS: SessionDevice[] = [
  {
    id: "mac",
    name: "MacBook Pro",
    detail: "Chrome · This device",
    current: true,
  },
  {
    id: "iphone",
    name: "iPhone",
    detail: "Safari · 2 hours ago",
    mobile: true,
  },
  {
    id: "windows",
    name: "Windows PC",
    detail: "Edge · Yesterday",
  },
]

export type SessionsProps = {
  title?: string
  description?: string
  sessions?: SessionDevice[]
  className?: string
  onRevoke?: (id: string) => void | Promise<void>
}

export function Sessions({
  title = "Sessions",
  description = "Devices that are signed in to this account.",
  sessions = DEFAULT_SESSIONS,
  className,
  onRevoke,
}: SessionsProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const visible = sessions.filter((session) => !removed.includes(session.id))

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="grid gap-2">
        {visible.map((session) => {
          const Icon = session.mobile ? Smartphone : Monitor
          return (
            <li
              key={session.id}
              className="flex items-center gap-3 rounded-lg border px-3 py-2.5"
            >
              <Icon className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {session.name}
                  {session.current ? (
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      Current
                    </span>
                  ) : null}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {session.detail}
                </span>
              </span>
              {session.current ? null : (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setRemoved((ids) => [...ids, session.id])
                    void onRevoke?.(session.id)
                  }}
                >
                  Sign out
                </Button>
              )}
            </li>
          )
        })}
      </ul>
    </AuthFrame>
  )
}

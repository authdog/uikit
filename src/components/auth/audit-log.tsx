"use client"

import { Download, Search } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  PanelFrame,
  PanelHeader,
  PanelSelect,
} from "@/components/auth/panel-frame"

export type AuditEvent = {
  id: string
  /** Already formatted for the reader's locale and time zone. */
  time: string
  actor: string
  action: string
  target?: string
  ip?: string
}

const DEFAULT_EVENTS: AuditEvent[] = [
  {
    id: "1",
    time: "Today, 14:02",
    actor: "alex@northwind.dev",
    action: "member.invited",
    target: "sam@northwind.dev",
    ip: "192.0.2.10",
  },
  {
    id: "2",
    time: "Today, 11:47",
    actor: "priya@northwind.dev",
    action: "role.updated",
    target: "Auditor",
    ip: "192.0.2.44",
  },
  {
    id: "3",
    time: "Yesterday, 18:20",
    actor: "alex@northwind.dev",
    action: "key.revoked",
    target: "Staging",
    ip: "192.0.2.10",
  },
]

export type AuditLogProps = {
  title?: string
  description?: string
  events?: AuditEvent[]
  searchPlaceholder?: string
  className?: string
  /** Shows an export button when set. */
  onExport?: () => void | Promise<void>
  /** Shows a button for older events when set. */
  onLoadMore?: () => void | Promise<void>
}

export function AuditLog({
  title = "Audit log",
  description = "Who changed what, and when.",
  events = DEFAULT_EVENTS,
  searchPlaceholder = "Search loaded events",
  className,
  onExport,
  onLoadMore,
}: AuditLogProps) {
  const [query, setQuery] = useState("")
  const [action, setAction] = useState("")
  const needle = query.trim().toLowerCase()
  const actions = [...new Set(events.map((event) => event.action))].sort()
  const visible = events.filter(
    (event) =>
      (!action || event.action === action) &&
      `${event.actor} ${event.action} ${event.target ?? ""} ${event.ip ?? ""}`
        .toLowerCase()
        .includes(needle),
  )

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description}>
        {onExport ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void onExport()}
          >
            <Download />
            Export
          </Button>
        ) : null}
      </PanelHeader>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-52 flex-1">
          <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
          <Input
            type="search"
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <PanelSelect
          aria-label="Action"
          value={action}
          onChange={(event) => setAction(event.target.value)}
        >
          <option value="">All actions</option>
          {actions.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </PanelSelect>
      </div>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b text-xs text-muted-foreground">
            <tr>
              {["Time", "Actor", "Action", "Target", "IP address"].map(
                (heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-3 py-2.5 font-medium"
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y">
            {visible.map((event) => (
              <tr key={event.id}>
                <td className="px-3 py-2.5 text-muted-foreground">
                  {event.time}
                </td>
                <td className="px-3 py-2.5">{event.actor}</td>
                <td className="px-3 py-2.5 font-mono text-xs">
                  {event.action}
                </td>
                <td className="px-3 py-2.5">{event.target ?? "-"}</td>
                <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                  {event.ip ?? "-"}
                </td>
              </tr>
            ))}
            {visible.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-6 text-center text-muted-foreground"
                >
                  No events match.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      {onLoadMore ? (
        <Button
          type="button"
          variant="outline"
          className="self-center"
          onClick={() => void onLoadMore()}
        >
          Load older events
        </Button>
      ) : null}
    </PanelFrame>
  )
}

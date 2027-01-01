"use client"

import { Webhook as WebhookIcon } from "lucide-react"
import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  PanelBadge,
  PanelEmpty,
  PanelFrame,
  PanelHeader,
  PanelRow,
} from "@/components/auth/panel-frame"

export type WebhookEndpoint = {
  id: string
  url: string
  events: string[]
  /** Short delivery state, for example "Active" or "Failing". */
  status: string
}

const DEFAULT_ENDPOINTS: WebhookEndpoint[] = [
  {
    id: "1",
    url: "https://api.northwind.dev/hooks/users",
    events: ["user.created", "user.deleted"],
    status: "Active",
  },
  {
    id: "2",
    url: "https://staging.northwind.dev/hooks",
    events: ["session.created"],
    status: "Failing",
  },
]

export type WebhooksProps = {
  title?: string
  description?: string
  endpoints?: WebhookEndpoint[]
  /** Event names the user can subscribe to. */
  events?: string[]
  submitLabel?: string
  className?: string
  onCreate?: (values: { url: string; events: string[] }) => void | Promise<void>
  onTest?: (id: string) => void | Promise<void>
  onDelete?: (id: string) => void | Promise<void>
}

export function Webhooks({
  title = "Webhooks",
  description = "Get a request on your server when something changes.",
  endpoints = DEFAULT_ENDPOINTS,
  events = ["user.created", "user.updated", "user.deleted", "session.created"],
  submitLabel = "Add endpoint",
  className,
  onCreate,
  onTest,
  onDelete,
}: WebhooksProps) {
  const [picked, setPicked] = useState<string[]>([])
  const [removed, setRemoved] = useState<string[]>([])
  const id = useId()
  const visible = endpoints.filter((item) => !removed.includes(item.id))

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      <form
        className="grid gap-4"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const data = new FormData(form)
          await onCreate?.({
            url: String(data.get("url") ?? ""),
            events: picked,
          })
          form.reset()
          setPicked([])
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={id}>Endpoint URL</Label>
          <Input
            id={id}
            name="url"
            type="url"
            pattern="https://.*"
            title="An https:// URL"
            placeholder="https://"
            required
          />
        </div>
        <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
          <legend className="mb-2 text-sm font-medium">Events</legend>
          {events.map((name) => (
            <label key={name} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={picked.includes(name)}
                onChange={(event) =>
                  setPicked(
                    event.target.checked
                      ? [...picked, name]
                      : picked.filter((item) => item !== name),
                  )
                }
              />
              <span className="font-mono text-xs">{name}</span>
            </label>
          ))}
        </fieldset>
        <Button
          type="submit"
          className="justify-self-start"
          disabled={picked.length === 0}
        >
          {submitLabel}
        </Button>
      </form>
      <ul className="grid gap-2">
        {visible.map((item) => (
          <PanelRow
            key={item.id}
            icon={<WebhookIcon />}
            title={<span className="break-all">{item.url}</span>}
            detail={item.events.join(", ")}
          >
            <PanelBadge>{item.status}</PanelBadge>
            {onTest ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Send a test to ${item.url}`}
                onClick={() => void onTest(item.id)}
              >
                Test
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Delete ${item.url}`}
                onClick={async () => {
                  await onDelete(item.id)
                  setRemoved((ids) => [...ids, item.id])
                }}
              >
                Delete
              </Button>
            ) : null}
          </PanelRow>
        ))}
        {visible.length === 0 ? (
          <PanelEmpty>No endpoints yet.</PanelEmpty>
        ) : null}
      </ul>
    </PanelFrame>
  )
}

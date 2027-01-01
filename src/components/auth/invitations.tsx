"use client"

import { Mail } from "lucide-react"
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
  PanelSelect,
} from "@/components/auth/panel-frame"

export type Invitation = {
  id: string
  email: string
  role: string
  detail: string
}

const DEFAULT_INVITATIONS: Invitation[] = [
  {
    id: "1",
    email: "sam@northwind.dev",
    role: "Member",
    detail: "Sent today · Expires in 7 days",
  },
  {
    id: "2",
    email: "lena@northwind.dev",
    role: "Admin",
    detail: "Sent 5 days ago · Expires in 2 days",
  },
]

export type InvitationsProps = {
  title?: string
  description?: string
  invitations?: Invitation[]
  roles?: string[]
  defaultRole?: string
  submitLabel?: string
  className?: string
  onInvite?: (values: { email: string; role: string }) => void | Promise<void>
  onResend?: (id: string) => void | Promise<void>
  onCancel?: (id: string) => void | Promise<void>
}

export function Invitations({
  title = "Invitations",
  description = "People who have not joined yet.",
  invitations = DEFAULT_INVITATIONS,
  roles = ["Admin", "Member", "Viewer"],
  defaultRole = "Member",
  submitLabel = "Send invite",
  className,
  onInvite,
  onResend,
  onCancel,
}: InvitationsProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const id = useId()
  const visible = invitations.filter((item) => !removed.includes(item.id))

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const data = new FormData(form)
          await onInvite?.({
            email: String(data.get("email") ?? ""),
            role: String(data.get("role") ?? ""),
          })
          form.reset()
        }}
      >
        <div className="grid min-w-52 flex-1 gap-2">
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="off"
            placeholder="name@company.com"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-role`}>Role</Label>
          <PanelSelect
            id={`${id}-role`}
            name="role"
            defaultValue={defaultRole}
          >
            {roles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </PanelSelect>
        </div>
        <Button type="submit">{submitLabel}</Button>
      </form>
      <ul className="grid gap-2">
        {visible.map((item) => (
          <PanelRow
            key={item.id}
            icon={<Mail />}
            title={item.email}
            detail={item.detail}
          >
            <PanelBadge>{item.role}</PanelBadge>
            {onResend ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Resend the invite to ${item.email}`}
                onClick={() => void onResend(item.id)}
              >
                Resend
              </Button>
            ) : null}
            {onCancel ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Cancel the invite to ${item.email}`}
                onClick={async () => {
                  await onCancel(item.id)
                  setRemoved((ids) => [...ids, item.id])
                }}
              >
                Cancel
              </Button>
            ) : null}
          </PanelRow>
        ))}
        {visible.length === 0 ? (
          <PanelEmpty>No pending invitations.</PanelEmpty>
        ) : null}
      </ul>
    </PanelFrame>
  )
}

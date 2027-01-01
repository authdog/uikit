"use client"

import { Users } from "lucide-react"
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

export type Group = {
  id: string
  name: string
  members: number
  /** The role everyone in the group gets. */
  role?: string
  /** Comes from the company directory, so it cannot be deleted here. */
  synced?: boolean
}

const DEFAULT_GROUPS: Group[] = [
  { id: "eng", name: "Engineering", members: 24, role: "Member", synced: true },
  { id: "security", name: "Security", members: 4, role: "Admin" },
  { id: "contractors", name: "Contractors", members: 1, role: "Viewer" },
]

export type GroupsProps = {
  title?: string
  description?: string
  groups?: Group[]
  submitLabel?: string
  className?: string
  onCreate?: (name: string) => void | Promise<void>
  onManage?: (id: string) => void | Promise<void>
  onDelete?: (id: string) => void | Promise<void>
}

export function Groups({
  title = "Groups",
  description = "Give a role to several people at once.",
  groups = DEFAULT_GROUPS,
  submitLabel = "Create group",
  className,
  onCreate,
  onManage,
  onDelete,
}: GroupsProps) {
  const [removed, setRemoved] = useState<string[]>([])
  const id = useId()
  const visible = groups.filter((group) => !removed.includes(group.id))

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const data = new FormData(form)
          await onCreate?.(String(data.get("name") ?? "").trim())
          form.reset()
        }}
      >
        <div className="grid min-w-52 flex-1 gap-2">
          <Label htmlFor={id}>Group name</Label>
          <Input id={id} name="name" autoComplete="off" required />
        </div>
        <Button type="submit">{submitLabel}</Button>
      </form>
      <ul className="grid gap-2">
        {visible.map((group) => (
          <PanelRow
            key={group.id}
            icon={<Users />}
            title={group.name}
            detail={`${group.members} ${group.members === 1 ? "member" : "members"}`}
          >
            {group.synced ? <PanelBadge>Synced</PanelBadge> : null}
            {group.role ? <PanelBadge>{group.role}</PanelBadge> : null}
            {onManage ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Manage ${group.name}`}
                onClick={() => void onManage(group.id)}
              >
                Manage
              </Button>
            ) : null}
            {onDelete && !group.synced ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Delete ${group.name}`}
                onClick={async () => {
                  await onDelete(group.id)
                  setRemoved((ids) => [...ids, group.id])
                }}
              >
                Delete
              </Button>
            ) : null}
          </PanelRow>
        ))}
        {visible.length === 0 ? <PanelEmpty>No groups yet.</PanelEmpty> : null}
      </ul>
    </PanelFrame>
  )
}

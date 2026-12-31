"use client"

import { Search } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AuthFrame } from "@/components/auth/auth-frame"

export type Member = {
  id: string
  name: string
  email: string
  role: string
}

const DEFAULT_MEMBERS: Member[] = [
  { id: "1", name: "Alex Chen", email: "alex@northwind.dev", role: "Admin" },
  { id: "2", name: "Priya Nair", email: "priya@northwind.dev", role: "Member" },
  { id: "3", name: "Tomás Ruiz", email: "tomas@northwind.dev", role: "Member" },
  { id: "4", name: "Mina Okafor", email: "mina@northwind.dev", role: "Viewer" },
]

export type MembersProps = {
  title?: string
  description?: string
  inviteLabel?: string
  searchPlaceholder?: string
  members?: Member[]
  className?: string
  onInvite?: () => void | Promise<void>
  onRemove?: (id: string) => void | Promise<void>
}

export function Members({
  title = "Members",
  description = "People in this organization.",
  inviteLabel = "Invite",
  searchPlaceholder = "Search members",
  members = DEFAULT_MEMBERS,
  className,
  onInvite,
  onRemove,
}: MembersProps) {
  const [query, setQuery] = useState("")
  const [removed, setRemoved] = useState<string[]>([])
  const needle = query.trim().toLowerCase()
  const visible = members.filter(
    (member) =>
      !removed.includes(member.id) &&
      `${member.name} ${member.email}`.toLowerCase().includes(needle),
  )

  return (
    <AuthFrame className={className}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button type="button" size="sm" onClick={() => void onInvite?.()}>
          {inviteLabel}
        </Button>
      </div>
      <div className="relative">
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
      <ul className="grid gap-2">
        {visible.map((member) => (
          <li
            key={member.id}
            // min-w-0: a grid row is as wide as its longest line otherwise.
            className="flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium">
              {member.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {member.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {member.email}
              </span>
            </span>
            <span className="shrink-0 rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
              {member.role}
            </span>
            {onRemove ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setRemoved((ids) => [...ids, member.id])
                  void onRemove(member.id)
                }}
              >
                Remove
              </Button>
            ) : null}
          </li>
        ))}
        {visible.length === 0 ? (
          <li className="py-4 text-center text-sm text-muted-foreground">
            No one matches.
          </li>
        ) : null}
      </ul>
    </AuthFrame>
  )
}

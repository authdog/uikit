"use client"

import { ChevronRight, Plus } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"
import { Avatar } from "@/components/auth/avatar"
import type { Organization } from "@/components/auth/org-switcher"

const DEFAULT_ORGANIZATIONS: Organization[] = [
  { id: "northwind", name: "Northwind", detail: "Admin" },
  { id: "juniper", name: "Juniper Labs", detail: "Member" },
]

export type OrganizationListProps = {
  title?: string
  description?: string
  logo?: ReactNode
  organizations?: Organization[]
  /** Listed first. Leave it out when people must pick an organization. */
  personalAccount?: Organization
  /** Organizations the user is invited to, each with a Join button. */
  invitations?: Organization[]
  createLabel?: string
  className?: string
  onSelect?: (id: string) => void | Promise<void>
  onAcceptInvitation?: (id: string) => void | Promise<void>
  /** Shows the create button when set. */
  onCreate?: () => void | Promise<void>
}

export function OrganizationList({
  title = "Choose an organization",
  description = "Pick where you want to work.",
  logo,
  organizations = DEFAULT_ORGANIZATIONS,
  personalAccount,
  invitations = [],
  createLabel = "Create organization",
  className,
  onSelect,
  onAcceptInvitation,
  onCreate,
}: OrganizationListProps) {
  const choices = personalAccount
    ? [personalAccount, ...organizations]
    : organizations

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      <ul className="grid gap-2">
        {choices.map((item) => (
          <li key={item.id} className="min-w-0">
            <button
              type="button"
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-left hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => void onSelect?.(item.id)}
            >
              <OrganizationLabel
                item={item}
                round={item.id === personalAccount?.id}
              />
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </button>
          </li>
        ))}
        {invitations.map((item) => (
          <li
            key={item.id}
            className="flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5"
          >
            <OrganizationLabel item={item} />
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={`Join ${item.name}`}
              onClick={() => void onAcceptInvitation?.(item.id)}
            >
              Join
            </Button>
          </li>
        ))}
        {choices.length + invitations.length === 0 ? (
          <li className="py-4 text-center text-sm text-muted-foreground">
            No organizations yet.
          </li>
        ) : null}
      </ul>
      {onCreate ? (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => void onCreate()}
        >
          <Plus />
          {createLabel}
        </Button>
      ) : null}
    </AuthFrame>
  )
}

function OrganizationLabel({
  item,
  round = false,
}: {
  item: Organization
  round?: boolean
}) {
  return (
    <>
      <Avatar
        name={item.name}
        imageUrl={item.imageUrl}
        letters={1}
        className={round ? "size-8" : "size-8 rounded-md"}
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{item.name}</span>
        {item.detail ? (
          <span className="block truncate text-xs text-muted-foreground">
            {item.detail}
          </span>
        ) : null}
      </span>
    </>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PanelFrame, PanelHeader } from "@/components/auth/panel-frame"

export type Role = {
  id: string
  name: string
  /** Permission ids. */
  permissions: string[]
  /** A built-in role that cannot change. */
  locked?: boolean
}

export type Permission = {
  id: string
  name: string
  detail?: string
}

const DEFAULT_PERMISSIONS: Permission[] = [
  { id: "members:read", name: "View members" },
  { id: "members:write", name: "Manage members", detail: "Invite and remove" },
  { id: "keys:write", name: "Manage API keys" },
  { id: "audit:read", name: "View the audit log" },
]

const DEFAULT_ROLES: Role[] = [
  {
    id: "admin",
    name: "Admin",
    permissions: ["members:read", "members:write", "keys:write", "audit:read"],
    locked: true,
  },
  { id: "member", name: "Member", permissions: ["members:read"] },
  { id: "auditor", name: "Auditor", permissions: ["members:read", "audit:read"] },
]

export type RolesProps = {
  title?: string
  description?: string
  roles?: Role[]
  permissions?: Permission[]
  createLabel?: string
  submitLabel?: string
  className?: string
  /** Receives only the roles that changed, with their full permission list. */
  onSubmit?: (roles: Role[]) => void | Promise<void>
  onCreate?: () => void | Promise<void>
}

export function Roles({
  title = "Roles and permissions",
  description = "What each role can do in this organization.",
  roles = DEFAULT_ROLES,
  permissions = DEFAULT_PERMISSIONS,
  createLabel = "Create role",
  submitLabel = "Save changes",
  className,
  onSubmit,
  onCreate,
}: RolesProps) {
  // Edited permission lists by role id. Empty when nothing is unsaved.
  const [edits, setEdits] = useState<Record<string, string[]>>({})
  const [pending, setPending] = useState(false)

  function granted(role: Role) {
    return edits[role.id] ?? role.permissions
  }

  const changed = roles.filter((role) => {
    const next = granted(role)
    return (
      next.length !== role.permissions.length ||
      next.some((id) => !role.permissions.includes(id))
    )
  })

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description}>
        {onCreate ? (
          <Button type="button" size="sm" onClick={() => void onCreate()}>
            {createLabel}
          </Button>
        ) : null}
      </PanelHeader>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th scope="col" className="px-3 py-2.5 text-left font-medium">
                Permission
              </th>
              {roles.map((role) => (
                <th
                  key={role.id}
                  scope="col"
                  className="px-3 py-2.5 text-center font-medium"
                >
                  {role.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <th scope="row" className="px-3 py-2.5 text-left font-normal">
                  {permission.name}
                  {permission.detail ? (
                    <span className="block text-xs text-muted-foreground">
                      {permission.detail}
                    </span>
                  ) : null}
                </th>
                {roles.map((role) => (
                  <td key={role.id} className="px-3 py-2.5 text-center">
                    <input
                      type="checkbox"
                      className="size-4 accent-primary disabled:opacity-50"
                      aria-label={`${role.name}: ${permission.name}`}
                      checked={granted(role).includes(permission.id)}
                      disabled={role.locked || pending}
                      onChange={(event) => {
                        const rest = granted(role).filter(
                          (id) => id !== permission.id,
                        )
                        setEdits({
                          ...edits,
                          [role.id]: event.target.checked
                            ? [...rest, permission.id]
                            : rest,
                        })
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          disabled={changed.length === 0 || pending}
          onClick={async () => {
            setPending(true)
            try {
              await onSubmit?.(
                changed.map((role) => ({
                  ...role,
                  permissions: granted(role),
                })),
              )
            } finally {
              setPending(false)
            }
          }}
        >
          {submitLabel}
        </Button>
        {changed.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            disabled={pending}
            onClick={() => setEdits({})}
          >
            Discard
          </Button>
        ) : null}
      </div>
    </PanelFrame>
  )
}

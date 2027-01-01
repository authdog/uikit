"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  PanelFrame,
  PanelHeader,
  PanelSection,
} from "@/components/auth/panel-frame"

export type OrganizationSettingsValues = {
  name: string
  description: string
  requireMfa: boolean
  requireSso: boolean
}

const DEFAULT_ORGANIZATION: OrganizationSettingsValues = {
  name: "Northwind",
  description: "Outdoor gear and trail maps",
  requireMfa: true,
  requireSso: false,
}

export type OrganizationSettingsProps = {
  title?: string
  description?: string
  organization?: OrganizationSettingsValues
  submitLabel?: string
  className?: string
  onSubmit?: (values: OrganizationSettingsValues) => void | Promise<void>
  /** Shows the delete section when set. */
  onDelete?: () => void | Promise<void>
}

export function OrganizationSettings({
  title = "Organization settings",
  description = "Applies to everyone in this organization.",
  organization = DEFAULT_ORGANIZATION,
  submitLabel = "Save changes",
  className,
  onSubmit,
  onDelete,
}: OrganizationSettingsProps) {
  const [typed, setTyped] = useState("")
  const id = useId()

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void onSubmit?.({
            name: String(data.get("name") ?? ""),
            description: String(data.get("description") ?? ""),
            requireMfa: data.has("requireMfa"),
            requireSso: data.has("requireSso"),
          })
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor={`${id}-name`}>Name</Label>
            <Input
              id={`${id}-name`}
              name="name"
              defaultValue={organization.name}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-description`}>Description</Label>
            <Input
              id={`${id}-description`}
              name="description"
              defaultValue={organization.description}
            />
          </div>
        </div>
        <fieldset className="grid gap-3">
          <legend className="mb-3 text-sm font-semibold">Sign-in rules</legend>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="requireMfa"
              className="mt-0.5 size-4 shrink-0 accent-primary"
              defaultChecked={organization.requireMfa}
            />
            <span>
              Require multi-factor sign-in
              <span className="block text-xs text-muted-foreground">
                Members without a second factor set one up at their next
                sign-in.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="requireSso"
              className="mt-0.5 size-4 shrink-0 accent-primary"
              defaultChecked={organization.requireSso}
            />
            <span>
              Require single sign-on
              <span className="block text-xs text-muted-foreground">
                Passwords and social sign-in stop working for members.
              </span>
            </span>
          </label>
        </fieldset>
        <Button type="submit" className="justify-self-start">
          {submitLabel}
        </Button>
      </form>
      {onDelete ? (
        <PanelSection
          title="Delete organization"
          description="Members lose access at once. This cannot be undone."
        >
          <form
            className="flex flex-wrap items-end gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              if (typed === organization.name) void onDelete()
            }}
          >
            <div className="grid min-w-52 flex-1 gap-2">
              <Label htmlFor={`${id}-confirm`}>
                Type {organization.name} to confirm
              </Label>
              <Input
                id={`${id}-confirm`}
                autoComplete="off"
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={typed !== organization.name}
            >
              Delete
            </Button>
          </form>
        </PanelSection>
      ) : null}
    </PanelFrame>
  )
}

"use client"

import { type ReactNode, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

function slugify(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export type CreateOrganizationProps = {
  title?: string
  description?: string
  logo?: ReactNode
  /** Shown before the slug, for example `app.example.com/`. */
  slugPrefix?: string
  submitLabel?: string
  /** Shown under the slug, for example when it is taken. */
  error?: string
  className?: string
  onSubmit?: (values: { name: string; slug: string }) => void | Promise<void>
}

export function CreateOrganization({
  title = "Create an organization",
  description = "A shared space for your team.",
  logo,
  slugPrefix,
  submitLabel = "Create organization",
  error,
  className,
  onSubmit,
}: CreateOrganizationProps) {
  const [name, setName] = useState("")
  // Follows the name until the user edits it.
  const [slug, setSlug] = useState<string | null>(null)
  const id = useId()
  const value = slug ?? slugify(name)

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          void onSubmit?.({ name: name.trim(), slug: value })
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input
            id={`${id}-name`}
            autoComplete="organization"
            placeholder="Northwind"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-slug`}>URL name</Label>
          <div className="flex items-center gap-2">
            {slugPrefix ? (
              <span className="shrink-0 text-sm text-muted-foreground">
                {slugPrefix}
              </span>
            ) : null}
            <Input
              id={`${id}-slug`}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="min-w-0 flex-1"
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              title="Lowercase letters, numbers, and single hyphens"
              value={value}
              onChange={(event) => setSlug(event.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              required
            />
          </div>
          {error ? (
            <p id={`${id}-error`} role="alert" className="text-sm">
              {error}
            </p>
          ) : null}
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
    </AuthFrame>
  )
}

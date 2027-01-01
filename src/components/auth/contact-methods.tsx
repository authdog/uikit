"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ContactKind = "email" | "phone"

export type ContactMethod = {
  id: string
  value: string
  primary?: boolean
  verified?: boolean
}

const DEFAULT_EMAILS: ContactMethod[] = [
  { id: "work", value: "alex@northwind.dev", primary: true, verified: true },
  { id: "personal", value: "alex@example.com", verified: false },
]

const DEFAULT_PHONES: ContactMethod[] = [
  { id: "mobile", value: "+1 555 0100", primary: true, verified: true },
]

export type ContactMethodsProps = {
  title?: string
  description?: string
  emails?: ContactMethod[]
  /** Pass `false` when the account has no phone numbers. */
  phones?: ContactMethod[] | false
  className?: string
  onAdd?: (kind: ContactKind, value: string) => void | Promise<void>
  onVerify?: (kind: ContactKind, id: string) => void | Promise<void>
  onMakePrimary?: (kind: ContactKind, id: string) => void | Promise<void>
  onRemove?: (kind: ContactKind, id: string) => void | Promise<void>
}

export function ContactMethods({
  title = "Emails and phone numbers",
  description = "Where we reach you, and what you can sign in with.",
  emails = DEFAULT_EMAILS,
  phones = DEFAULT_PHONES,
  className,
  ...actions
}: ContactMethodsProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ContactSection
        kind="email"
        title="Email addresses"
        addLabel="Add email"
        items={emails}
        {...actions}
      />
      {phones ? (
        <ContactSection
          kind="phone"
          title="Phone numbers"
          addLabel="Add phone number"
          items={phones}
          {...actions}
        />
      ) : null}
    </AuthFrame>
  )
}

function ContactSection({
  kind,
  title,
  addLabel,
  items,
  onAdd,
  onVerify,
  onMakePrimary,
  onRemove,
}: {
  kind: ContactKind
  title: string
  addLabel: string
  items: ContactMethod[]
} & Pick<
  ContactMethodsProps,
  "onAdd" | "onVerify" | "onMakePrimary" | "onRemove"
>) {
  const [pending, setPending] = useState(false)
  const id = useId()

  return (
    <section className="grid gap-3">
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border px-3 py-2.5"
          >
            <span className="min-w-40 flex-1">
              <span className="block truncate text-sm font-medium">
                {item.value}
              </span>
              <span className="block text-xs text-muted-foreground">
                {[
                  item.primary ? "Primary" : null,
                  item.verified ? "Verified" : "Not verified",
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </span>
            {onVerify && !item.verified ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Verify ${item.value}`}
                onClick={() => void onVerify(kind, item.id)}
              >
                Verify
              </Button>
            ) : null}
            {onMakePrimary && item.verified && !item.primary ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Make ${item.value} primary`}
                onClick={() => void onMakePrimary(kind, item.id)}
              >
                Make primary
              </Button>
            ) : null}
            {onRemove && !item.primary ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Remove ${item.value}`}
                onClick={() => void onRemove(kind, item.id)}
              >
                Remove
              </Button>
            ) : null}
          </li>
        ))}
        {items.length === 0 ? (
          <li className="py-2 text-sm text-muted-foreground">None yet.</li>
        ) : null}
      </ul>
      {onAdd ? (
        <form
          className="flex items-end gap-2"
          onSubmit={async (event) => {
            event.preventDefault()
            const form = event.currentTarget
            const value = String(new FormData(form).get("value") ?? "").trim()
            setPending(true)
            try {
              await onAdd(kind, value)
              form.reset()
            } finally {
              setPending(false)
            }
          }}
        >
          <div className="grid min-w-0 flex-1 gap-2">
            <Label htmlFor={id}>{addLabel}</Label>
            <Input
              id={id}
              name="value"
              type={kind === "email" ? "email" : "tel"}
              autoComplete={kind === "email" ? "email" : "tel"}
              required
            />
          </div>
          <Button type="submit" variant="outline" disabled={pending}>
            Add
          </Button>
        </form>
      ) : null}
    </section>
  )
}

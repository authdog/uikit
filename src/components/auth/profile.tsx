"use client"

import { useId } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type ProfileUser = {
  name: string
  username?: string
  email: string
  imageUrl?: string
}

const DEFAULT_USER: ProfileUser = {
  name: "Alex Chen",
  username: "alex",
  email: "alex@northwind.dev",
}

export type ProfileProps = {
  title?: string
  description?: string
  user?: ProfileUser
  submitLabel?: string
  className?: string
  onSubmit?: (values: {
    name: string
    username: string
  }) => void | Promise<void>
  onChangePhoto?: (file: File) => void | Promise<void>
  onChangeEmail?: () => void | Promise<void>
}

export function Profile({
  title = "Profile",
  description = "How you appear to other people.",
  user = DEFAULT_USER,
  submitLabel = "Save changes",
  className,
  onSubmit,
  onChangePhoto,
  onChangeEmail,
}: ProfileProps) {
  const id = useId()

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-lg font-medium">
          {user.imageUrl ? (
            <img src={user.imageUrl} alt="" className="size-full object-cover" />
          ) : (
            user.name.slice(0, 1).toUpperCase()
          )}
        </span>
        {onChangePhoto ? (
          <label className="cursor-pointer rounded-md border border-input px-3 py-2 text-sm font-medium focus-within:ring-2 focus-within:ring-ring hover:bg-accent">
            Change photo
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                // Cleared so the same file can be picked again.
                event.target.value = ""
                if (file) void onChangePhoto(file)
              }}
            />
          </label>
        ) : null}
      </div>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void onSubmit?.({
            name: String(data.get("name") ?? ""),
            username: String(data.get("username") ?? ""),
          })
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            defaultValue={user.name}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-username`}>Username</Label>
          <Input
            id={`${id}-username`}
            name="username"
            autoComplete="username"
            defaultValue={user.username}
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${id}-email`}>Email</Label>
            {onChangeEmail ? (
              <button
                type="button"
                className="cursor-pointer text-sm text-muted-foreground underline-offset-4 hover:underline"
                onClick={() => void onChangeEmail()}
              >
                Change
              </button>
            ) : null}
          </div>
          <Input
            id={`${id}-email`}
            type="email"
            value={user.email}
            readOnly
            className="text-muted-foreground"
          />
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
    </AuthFrame>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AuthDivider,
  AuthFooter,
  AuthFrame,
  AuthHeading,
} from "@/components/auth/auth-frame"
import {
  type AuthProvider,
  ProviderIcon,
} from "@/components/auth/provider-icon"

const DEFAULT_PROVIDERS: AuthProvider[] = [
  { id: "google", name: "Google" },
  { id: "github", name: "GitHub" },
]

export type SignUpProps = {
  title?: string
  description?: string
  providers?: AuthProvider[]
  submitLabel?: string
  signInHref?: string
  className?: string
  onSubmit?: (values: {
    name: string
    email: string
    password: string
  }) => void | Promise<void>
  onProvider?: (providerId: string) => void | Promise<void>
}

export function SignUp({
  title = "Create your account",
  description = "Start with your email. You can add a passkey later.",
  providers = DEFAULT_PROVIDERS,
  submitLabel = "Create account",
  signInHref,
  className,
  onSubmit,
  onProvider,
}: SignUpProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      {providers.length > 0 ? (
        <div className="grid gap-2">
          {providers.map((provider) => (
            <Button
              key={provider.id}
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => onProvider?.(provider.id)}
            >
              <ProviderIcon id={provider.id} />
              Continue with {provider.name}
            </Button>
          ))}
        </div>
      ) : null}
      {providers.length > 0 ? <AuthDivider /> : null}
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void onSubmit?.({
            name: String(data.get("name") ?? ""),
            email: String(data.get("email") ?? ""),
            password: String(data.get("password") ?? ""),
          })
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="signup-email">Email</Label>
          <Input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="signup-password">Password</Label>
          <Input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
      {signInHref ? (
        <AuthFooter>
          Already have an account?{" "}
          <a
            href={signInHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

"use client"

import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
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

export type { AuthProvider }

const DEFAULT_PROVIDERS: AuthProvider[] = [
  { id: "google", name: "Google" },
  { id: "github", name: "GitHub" },
  { id: "microsoft", name: "Microsoft" },
]

export type SignInProps = {
  title?: string
  description?: string
  providers?: AuthProvider[]
  submitLabel?: string
  forgotPasswordHref?: string
  signUpHref?: string
  className?: string
  onSubmit?: (values: {
    email: string
    password: string
  }) => void | Promise<void>
  onProvider?: (providerId: string) => void | Promise<void>
}

export function SignIn({
  title = "Sign in",
  description = "Use your work email to continue.",
  providers = DEFAULT_PROVIDERS,
  submitLabel = "Continue",
  forgotPasswordHref = "#",
  signUpHref,
  className,
  onSubmit,
  onProvider,
}: SignInProps) {
  const [showPassword, setShowPassword] = useState(false)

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
            email: String(data.get("email") ?? ""),
            password: String(data.get("password") ?? ""),
          })
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            {forgotPasswordHref ? (
              <a
                href={forgotPasswordHref}
                className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              >
                Forgot password?
              </a>
            ) : null}
          </div>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              className="pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0 right-0"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </Button>
          </div>
        </div>
        <Button type="submit" className="w-full">
          {submitLabel}
        </Button>
      </form>
      {signUpHref ? (
        <AuthFooter>
          New here?{" "}
          <a
            href={signUpHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Create an account
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

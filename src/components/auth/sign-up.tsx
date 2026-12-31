"use client"

import { type ReactNode, useId } from "react"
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

/** Every fixed string on the screen. Pass the ones you translate. */
export type SignUpLabels = {
  name: string
  email: string
  password: string
  divider: string
  /** `{provider}` is replaced with the provider name. */
  continueWith: string
  signInPrompt: string
  signInLink: string
}

const DEFAULT_LABELS: SignUpLabels = {
  name: "Name",
  email: "Email",
  password: "Password",
  divider: "or",
  continueWith: "Continue with {provider}",
  signInPrompt: "Already have an account?",
  signInLink: "Sign in",
}

export type SignUpProps = {
  title?: string
  description?: string
  logo?: ReactNode
  providers?: AuthProvider[]
  providersPosition?: "top" | "bottom"
  submitLabel?: string
  signInHref?: string
  labels?: Partial<SignUpLabels>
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
  logo,
  providers = DEFAULT_PROVIDERS,
  providersPosition = "bottom",
  submitLabel = "Create account",
  signInHref,
  labels,
  className,
  onSubmit,
  onProvider,
}: SignUpProps) {
  // Unique per instance, so two forms on one page keep their own labels.
  const id = useId()
  const text = { ...DEFAULT_LABELS, ...labels }

  const providerRow =
    providers.length > 0 ? (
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
            {text.continueWith.replace("{provider}", provider.name)}
          </Button>
        ))}
      </div>
    ) : null
  const divider =
    providers.length > 0 ? <AuthDivider>{text.divider}</AuthDivider> : null

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      {providersPosition === "top" ? providerRow : null}
      {providersPosition === "top" ? divider : null}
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
          <Label htmlFor={`${id}-name`}>{text.name}</Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-email`}>{text.email}</Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-password`}>{text.password}</Label>
          <Input
            id={`${id}-password`}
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
      {providersPosition === "bottom" ? divider : null}
      {providersPosition === "bottom" ? providerRow : null}
      {signInHref ? (
        <AuthFooter>
          {text.signInPrompt}{" "}
          <a
            href={signInHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {text.signInLink}
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

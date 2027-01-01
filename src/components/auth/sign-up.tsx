"use client"

import { LoaderCircle } from "lucide-react"
import { type ReactNode, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AuthDivider,
  AuthError,
  AuthFooter,
  AuthFrame,
  AuthHeading,
} from "@/components/auth/auth-frame"
import { ProviderButton } from "@/components/auth/provider-button"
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
  username: string
  email: string
  phone: string
  password: string
  divider: string
  /** `{provider}` is replaced with the provider name. */
  continueWith: string
  signInPrompt: string
  signInLink: string
}

const DEFAULT_LABELS: SignUpLabels = {
  name: "Name",
  username: "Username",
  email: "Email",
  phone: "Phone number",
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
  withName?: boolean
  withUsername?: boolean
  withPhone?: boolean
  withPassword?: boolean
  /** Adds a required checkbox with this text, for example links to your terms. */
  terms?: ReactNode
  /** Shown above the form, for example when the email is taken. */
  error?: string
  submitLabel?: string
  signInHref?: string
  labels?: Partial<SignUpLabels>
  className?: string
  /**
   * A field that is not on the screen is an empty string. The buttons are
   * disabled until a returned promise settles.
   */
  onSubmit?: (values: {
    name: string
    username: string
    email: string
    phone: string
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
  withName = true,
  withUsername = false,
  withPhone = false,
  withPassword = true,
  terms,
  error,
  submitLabel = "Create account",
  signInHref,
  labels,
  className,
  onSubmit,
  onProvider,
}: SignUpProps) {
  // The button that is working: "form" or a provider id.
  const [pending, setPending] = useState<string | null>(null)
  // Unique per instance, so two forms on one page keep their own labels.
  const id = useId()
  const text = { ...DEFAULT_LABELS, ...labels }

  async function run(key: string, action: () => void | Promise<void>) {
    setPending(key)
    try {
      await action()
    } finally {
      setPending(null)
    }
  }

  const providerRow =
    providers.length > 0 ? (
      <div className="grid gap-2">
        {providers.map((provider) => (
          <ProviderButton
            key={provider.id}
            icon={<ProviderIcon id={provider.id} />}
            pending={pending === provider.id}
            disabled={pending !== null}
            onClick={() =>
              void run(provider.id, () => onProvider?.(provider.id))
            }
          >
            {text.continueWith.replace("{provider}", provider.name)}
          </ProviderButton>
        ))}
      </div>
    ) : null
  const divider =
    providers.length > 0 ? <AuthDivider>{text.divider}</AuthDivider> : null

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      {error ? <AuthError>{error}</AuthError> : null}
      {providersPosition === "top" ? providerRow : null}
      {providersPosition === "top" ? divider : null}
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          void run("form", () =>
            onSubmit?.({
              name: String(data.get("name") ?? ""),
              username: String(data.get("username") ?? ""),
              email: String(data.get("email") ?? ""),
              phone: String(data.get("phone") ?? ""),
              password: String(data.get("password") ?? ""),
            }),
          )
        }}
      >
        {withName ? (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-name`}>{text.name}</Label>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              required
            />
          </div>
        ) : null}
        {withUsername ? (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-username`}>{text.username}</Label>
            <Input
              id={`${id}-username`}
              name="username"
              autoCapitalize="none"
              autoComplete="username"
              required
            />
          </div>
        ) : null}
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
        {withPhone ? (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-phone`}>{text.phone}</Label>
            <Input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
            />
          </div>
        ) : null}
        {withPassword ? (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-password`}>{text.password}</Label>
            <Input
              id={`${id}-password`}
              name="password"
              type="password"
              minLength={8}
              autoComplete="new-password"
              required
            />
          </div>
        ) : null}
        {terms ? (
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input
              type="checkbox"
              name="terms"
              className="mt-0.5 size-4 shrink-0 accent-primary"
              required
            />
            <span>{terms}</span>
          </label>
        ) : null}
        <Button
          type="submit"
          className="w-full"
          disabled={pending !== null}
          aria-busy={pending === "form" || undefined}
        >
          {pending === "form" ? (
            <LoaderCircle className="animate-spin" />
          ) : null}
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

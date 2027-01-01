"use client"

import { Eye, EyeOff, Fingerprint, LoaderCircle } from "lucide-react"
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

export type { AuthProvider }

const DEFAULT_PROVIDERS: AuthProvider[] = [
  { id: "google", name: "Google" },
  { id: "github", name: "GitHub" },
  { id: "microsoft", name: "Microsoft" },
]

export type SignInIdentifier = "email" | "username" | "phone"

/** Every fixed string on the screen. Pass the ones you translate. */
export type SignInLabels = {
  email: string
  emailPlaceholder: string
  username: string
  emailOrUsername: string
  phone: string
  usePhone: string
  /** Leaves the phone field. `{field}` is the label of the other field. */
  useOther: string
  passkey: string
  lastUsed: string
  password: string
  forgotPassword: string
  divider: string
  /** `{provider}` is replaced with the provider name. */
  continueWith: string
  signUpPrompt: string
  signUpLink: string
  showPassword: string
  hidePassword: string
}

const DEFAULT_LABELS: SignInLabels = {
  email: "Email",
  emailPlaceholder: "you@company.com",
  username: "Username",
  emailOrUsername: "Email or username",
  phone: "Phone number",
  usePhone: "Use phone",
  useOther: "Use {field}",
  passkey: "Sign in with a passkey",
  lastUsed: "Last used",
  password: "Password",
  forgotPassword: "Forgot password?",
  divider: "or",
  continueWith: "Continue with {provider}",
  signUpPrompt: "New here?",
  signUpLink: "Create an account",
  showPassword: "Show password",
  hidePassword: "Hide password",
}

export type SignInProps = {
  title?: string
  description?: string
  logo?: ReactNode
  providers?: AuthProvider[]
  providersPosition?: "top" | "bottom"
  /** What people can sign in with. Phone gets its own field, behind a link. */
  identifiers?: SignInIdentifier[]
  withPassword?: boolean
  /** Shown above the form, for example after a wrong password. */
  error?: string
  /** A provider id or `"passkey"`. That button gets a "Last used" badge. */
  lastUsed?: string
  submitLabel?: string
  forgotPasswordHref?: string
  signUpHref?: string
  labels?: Partial<SignInLabels>
  className?: string
  /** The buttons are disabled until a returned promise settles. */
  onSubmit?: (values: {
    /** Empty when the user typed a username or a phone number. */
    email: string
    password: string
    identifier: string
    identifierType: SignInIdentifier
  }) => void | Promise<void>
  onProvider?: (providerId: string) => void | Promise<void>
  /** Shows the passkey button when set. Start the WebAuthn request here. */
  onPasskey?: () => void | Promise<void>
}

export function SignIn({
  title = "Sign in",
  description = "Use your work email to continue.",
  logo,
  providers = DEFAULT_PROVIDERS,
  providersPosition = "bottom",
  identifiers = ["email"],
  withPassword = true,
  error,
  lastUsed,
  submitLabel = "Continue",
  forgotPasswordHref = "#",
  signUpHref,
  labels,
  className,
  onSubmit,
  onProvider,
  onPasskey,
}: SignInProps) {
  const hasEmail = identifiers.includes("email")
  const hasUsername = identifiers.includes("username")
  const hasPhone = identifiers.includes("phone")
  const phoneOnly = hasPhone && !hasEmail && !hasUsername
  const [phonePicked, setPhonePicked] = useState(false)
  // The button that is working: "form", "passkey", or a provider id.
  const [pending, setPending] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  // Unique per instance, so two forms on one page keep their own labels.
  const id = useId()
  const text = { ...DEFAULT_LABELS, ...labels }
  const phone = phoneOnly || (hasPhone && phonePicked)
  const emailOnly = !phone && !hasUsername
  const otherLabel = !hasUsername
    ? text.email
    : hasEmail
      ? text.emailOrUsername
      : text.username

  async function run(key: string, action: () => void | Promise<void>) {
    setPending(key)
    try {
      await action()
    } finally {
      setPending(null)
    }
  }

  const providerRow =
    providers.length > 0 || onPasskey ? (
      <div className="grid gap-2">
        {providers.map((provider) => (
          <ProviderButton
            key={provider.id}
            icon={<ProviderIcon id={provider.id} />}
            badge={lastUsed === provider.id ? text.lastUsed : undefined}
            pending={pending === provider.id}
            disabled={pending !== null}
            onClick={() =>
              void run(provider.id, () => onProvider?.(provider.id))
            }
          >
            {text.continueWith.replace("{provider}", provider.name)}
          </ProviderButton>
        ))}
        {onPasskey ? (
          <ProviderButton
            icon={<Fingerprint />}
            badge={lastUsed === "passkey" ? text.lastUsed : undefined}
            pending={pending === "passkey"}
            disabled={pending !== null}
            onClick={() => void run("passkey", onPasskey)}
          >
            {text.passkey}
          </ProviderButton>
        ) : null}
      </div>
    ) : null
  const divider = providerRow ? (
    <AuthDivider>{text.divider}</AuthDivider>
  ) : null

  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} logo={logo} />
      {error ? <AuthError id={`${id}-error`}>{error}</AuthError> : null}
      {providersPosition === "top" ? providerRow : null}
      {providersPosition === "top" ? divider : null}
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const identifier = String(data.get("identifier") ?? "")
          const identifierType = phone
            ? "phone"
            : emailOnly || (hasEmail && identifier.includes("@"))
              ? "email"
              : "username"
          void run("form", () =>
            onSubmit?.({
              email: identifierType === "email" ? identifier : "",
              password: String(data.get("password") ?? ""),
              identifier,
              identifierType,
            }),
          )
        }}
      >
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${id}-identifier`}>
              {phone ? text.phone : otherLabel}
            </Label>
            {hasPhone && !phoneOnly ? (
              <button
                type="button"
                className="cursor-pointer text-sm text-muted-foreground underline-offset-4 hover:underline"
                onClick={() => setPhonePicked((value) => !value)}
              >
                {phone
                  ? text.useOther.replace("{field}", otherLabel.toLowerCase())
                  : text.usePhone}
              </button>
            ) : null}
          </div>
          <Input
            // A new field per kind, so a typed email is not kept as a phone.
            key={phone ? "phone" : "other"}
            id={`${id}-identifier`}
            name="identifier"
            type={phone ? "tel" : emailOnly ? "email" : "text"}
            autoComplete={phone ? "tel" : emailOnly ? "email" : "username"}
            autoCapitalize="none"
            spellCheck={false}
            placeholder={emailOnly ? text.emailPlaceholder : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            required
          />
        </div>
        {withPassword ? (
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`${id}-password`}>{text.password}</Label>
              {forgotPasswordHref ? (
                <a
                  href={forgotPasswordHref}
                  className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                >
                  {text.forgotPassword}
                </a>
              ) : null}
            </div>
            <div className="relative">
              <Input
                id={`${id}-password`}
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
                aria-label={
                  showPassword ? text.hidePassword : text.showPassword
                }
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>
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
      {signUpHref ? (
        <AuthFooter>
          {text.signUpPrompt}{" "}
          <a
            href={signUpHref}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {text.signUpLink}
          </a>
        </AuthFooter>
      ) : null}
    </AuthFrame>
  )
}

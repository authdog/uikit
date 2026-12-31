"use client"

import { Eye, EyeOff } from "lucide-react"
import { type ReactNode, useId, useState } from "react"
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

/** Every fixed string on the screen. Pass the ones you translate. */
export type SignInLabels = {
  email: string
  emailPlaceholder: string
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
  withPassword?: boolean
  submitLabel?: string
  forgotPasswordHref?: string
  signUpHref?: string
  labels?: Partial<SignInLabels>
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
  logo,
  providers = DEFAULT_PROVIDERS,
  providersPosition = "bottom",
  withPassword = true,
  submitLabel = "Continue",
  forgotPasswordHref = "#",
  signUpHref,
  labels,
  className,
  onSubmit,
  onProvider,
}: SignInProps) {
  const [showPassword, setShowPassword] = useState(false)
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
            email: String(data.get("email") ?? ""),
            password: String(data.get("password") ?? ""),
          })
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor={`${id}-email`}>{text.email}</Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={text.emailPlaceholder}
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
        <Button type="submit" className="w-full">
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

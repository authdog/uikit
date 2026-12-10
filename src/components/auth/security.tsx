import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"

export type SecurityMethod = {
  id: string
  name: string
  detail: string
}

const DEFAULT_METHODS: SecurityMethod[] = [
  { id: "passkeys", name: "Passkeys", detail: "2 registered" },
  { id: "totp", name: "Authenticator app", detail: "On" },
  { id: "email", name: "Email codes", detail: "Fallback" },
  { id: "password", name: "Password", detail: "Set" },
  { id: "recovery", name: "Recovery codes", detail: "Not generated yet" },
]

export type SecurityProps = {
  title?: string
  description?: string
  methods?: SecurityMethod[]
  className?: string
}

export function Security({
  title = "Sign-in methods",
  description = "Ways this account can get back in.",
  methods = DEFAULT_METHODS,
  className,
}: SecurityProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="divide-y rounded-lg border">
        {methods.map((method) => (
          <li
            key={method.id}
            className="flex items-center justify-between gap-3 px-3 py-2.5"
          >
            <span className="text-sm font-medium">{method.name}</span>
            <span className="text-xs text-muted-foreground">{method.detail}</span>
          </li>
        ))}
      </ul>
    </AuthFrame>
  )
}

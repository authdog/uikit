"use client"

import { Button } from "@/components/ui/button"
import { AuthFrame, AuthHeading } from "@/components/auth/auth-frame"
import { ProviderIcon } from "@/components/auth/provider-icon"

export type ConnectedAccount = {
  /** Provider id, such as `google`. */
  id: string
  name: string
  /** The address on that provider. Leave it out when not connected. */
  account?: string
}

const DEFAULT_ACCOUNTS: ConnectedAccount[] = [
  { id: "google", name: "Google", account: "alex@northwind.dev" },
  { id: "github", name: "GitHub", account: "alexchen" },
  { id: "microsoft", name: "Microsoft" },
]

export type ConnectedAccountsProps = {
  title?: string
  description?: string
  connectLabel?: string
  disconnectLabel?: string
  accounts?: ConnectedAccount[]
  className?: string
  onConnect?: (id: string) => void | Promise<void>
  onDisconnect?: (id: string) => void | Promise<void>
}

export function ConnectedAccounts({
  title = "Connected accounts",
  description = "Accounts you can use to sign in.",
  connectLabel = "Connect",
  disconnectLabel = "Disconnect",
  accounts = DEFAULT_ACCOUNTS,
  className,
  onConnect,
  onDisconnect,
}: ConnectedAccountsProps) {
  return (
    <AuthFrame className={className}>
      <AuthHeading title={title} description={description} />
      <ul className="grid gap-2">
        {accounts.map((item) => (
          <li
            key={item.id}
            className="flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5"
          >
            <ProviderIcon id={item.id} className="size-4 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {item.name}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {item.account ?? "Not connected"}
              </span>
            </span>
            <Button
              type="button"
              variant={item.account ? "ghost" : "outline"}
              size="sm"
              aria-label={`${item.account ? disconnectLabel : connectLabel} ${item.name}`}
              onClick={() =>
                void (item.account ? onDisconnect : onConnect)?.(item.id)
              }
            >
              {item.account ? disconnectLabel : connectLabel}
            </Button>
          </li>
        ))}
      </ul>
    </AuthFrame>
  )
}

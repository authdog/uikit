import { LoaderCircle } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"

/** A full-width sign-in option, with a spinner and a "last used" badge. */
export function ProviderButton({
  icon,
  children,
  badge,
  pending = false,
  disabled = false,
  onClick,
}: {
  icon?: ReactNode
  children: ReactNode
  badge?: string
  pending?: boolean
  disabled?: boolean
  onClick?: () => void
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      disabled={disabled}
      aria-busy={pending || undefined}
      onClick={onClick}
    >
      {pending ? <LoaderCircle className="animate-spin" /> : icon}
      <span className="truncate">{children}</span>
      {badge ? (
        <span className="shrink-0 rounded-md border px-1.5 py-0.5 text-xs font-normal text-muted-foreground">
          {badge}
        </span>
      ) : null}
    </Button>
  )
}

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
      className="relative w-full"
      disabled={disabled}
      aria-busy={pending || undefined}
      onClick={onClick}
    >
      {pending ? <LoaderCircle className="animate-spin" /> : icon}
      <span className="truncate">{children}</span>
      {badge ? (
        <span className="absolute top-0 right-2.5 z-10 -translate-y-1/2 rounded-full border border-input bg-background px-2.5 py-0.5 text-[11px] leading-tight font-medium text-muted-foreground shadow-sm">
          {badge}
        </span>
      ) : null}
    </Button>
  )
}

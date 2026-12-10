import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function AuthFrame({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[400px] rounded-xl border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">{children}</div>
    </div>
  )
}

export function AuthHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="space-y-1.5 text-center">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      {description ? (
        <p className="text-sm text-balance text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function AuthDivider({ children = "or" }: { children?: ReactNode }) {
  return (
    <div className="relative text-center text-xs uppercase tracking-wide text-muted-foreground">
      <div className="absolute inset-0 flex items-center" aria-hidden>
        <span className="w-full border-t" />
      </div>
      <span className="relative bg-card px-2">{children}</span>
    </div>
  )
}

export function AuthFooter({ children }: { children: ReactNode }) {
  return (
    <p className="text-center text-sm text-muted-foreground">{children}</p>
  )
}

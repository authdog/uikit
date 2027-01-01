import { ChevronDown } from "lucide-react"
import type { ReactNode, SelectHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/** The wide counterpart of AuthFrame, for settings and admin screens. */
export function PanelFrame({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-3xl rounded-xl border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">{children}</div>
    </div>
  )
}

export function PanelHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  /** Buttons on the right. */
  children?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children ? <div className="flex gap-2">{children}</div> : null}
    </div>
  )
}

export function PanelSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="grid min-w-0 gap-4 border-t pt-6">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

export function PanelRow({
  icon,
  title,
  detail,
  children,
}: {
  icon?: ReactNode
  title: ReactNode
  detail?: ReactNode
  /** Badges and buttons on the right. */
  children?: ReactNode
}) {
  return (
    <li className="flex min-w-0 flex-wrap items-center gap-3 rounded-lg border px-3 py-2.5">
      {icon ? (
        <span className="shrink-0 text-muted-foreground [&_svg]:size-4">
          {icon}
        </span>
      ) : null}
      <span className="min-w-40 flex-1">
        <span className="block break-words text-sm font-medium">{title}</span>
        {detail ? (
          <span className="block break-words text-xs text-muted-foreground">
            {detail}
          </span>
        ) : null}
      </span>
      {children ? (
        <span className="flex flex-wrap items-center gap-2">{children}</span>
      ) : null}
    </li>
  )
}

export function PanelBadge({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
      {children}
    </span>
  )
}

export function PanelEmpty({ children }: { children: ReactNode }) {
  return (
    <li className="list-none py-4 text-center text-sm text-muted-foreground">
      {children}
    </li>
  )
}

export function PanelSelect({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative inline-flex">
      <select
        className={cn(
          "peer h-10 w-full cursor-pointer appearance-none rounded-md border border-input bg-background pl-3 pr-9 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground peer-disabled:opacity-50"
      />
    </span>
  )
}

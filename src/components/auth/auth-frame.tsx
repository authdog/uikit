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
  logo,
}: {
  title: string
  description?: string
  /** Your mark, above the title. Any node: an <img>, an <svg>, a letter. */
  logo?: ReactNode
}) {
  return (
    <div className="space-y-1.5 text-center">
      {logo ? (
        <div className="mx-auto mb-4 grid size-12 place-items-center overflow-hidden rounded-xl bg-primary text-primary-foreground [&_img]:size-full [&_img]:object-cover [&_svg]:size-6">
          {logo}
        </div>
      ) : null}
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

/** A problem with the whole form, such as a wrong password. */
export function AuthError({
  id,
  children,
}: {
  id?: string
  children: ReactNode
}) {
  return (
    <p
      id={id}
      role="alert"
      className="rounded-lg border border-foreground/30 bg-muted px-3 py-2 text-sm"
    >
      {children}
    </p>
  )
}

import type { InputHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/**
 * Local stand-in so this repo typechecks and the Storybook looks like a fresh
 * shadcn project. `shadcn add` installs the real one in yours.
 */
export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    />
  )
}

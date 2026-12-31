import type { LabelHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/**
 * Local stand-in so this repo typechecks and the Storybook looks like a fresh
 * shadcn project. `shadcn add` installs the real one in yours.
 */
export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  )
}

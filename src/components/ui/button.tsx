import type { ButtonHTMLAttributes } from "react"

/** Local stand-in so this repo typechecks. `shadcn add` installs the real one. */
export function Button({
  className,
  variant: _variant,
  size: _size,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "icon"
}) {
  return <button className={className} {...props} />
}

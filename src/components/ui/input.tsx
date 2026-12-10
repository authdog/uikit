import type { InputHTMLAttributes } from "react"

/** Local stand-in so this repo typechecks. `shadcn add` installs the real one. */
export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={className} {...props} />
}

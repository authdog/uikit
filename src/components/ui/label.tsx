import type { LabelHTMLAttributes } from "react"

/** Local stand-in so this repo typechecks. `shadcn add` installs the real one. */
export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={className} {...props} />
}

import { cn } from "@/lib/utils"

/** A photo, or the initials of the name when there is none. */
export function Avatar({
  name,
  imageUrl,
  letters = 2,
  className,
}: {
  name: string
  imageUrl?: string
  letters?: 1 | 2
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-xs font-medium text-primary-foreground",
        className,
      )}
    >
      {imageUrl ? (
        <img src={imageUrl} alt="" className="size-full object-cover" />
      ) : (
        name
          .split(" ")
          .slice(0, letters)
          .map((part) => part[0] ?? "")
          .join("")
          .toUpperCase()
      )}
    </span>
  )
}

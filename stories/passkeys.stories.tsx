import { fn } from "storybook/test"
import { Passkeys } from "@/components/auth/passkeys"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Multi-factor/Passkeys",
  component: Passkeys,
  args: { onAdd: fn(), onRemove: fn() },
})

/** Passkeys on the account, with add and remove. */
export const Default = meta.story()

/** Nothing registered yet. */
export const Empty = meta.story({
  args: { passkeys: [] },
})

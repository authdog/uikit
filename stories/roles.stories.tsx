import { fn } from "storybook/test"
import { Roles } from "@/components/auth/roles"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Access/Roles",
  component: Roles,
  args: { onSubmit: fn(), onCreate: fn() },
})

/** A grid of roles and permissions, saved together. */
export const Default = meta.story()

import { fn } from "storybook/test"
import { OrganizationSettings } from "@/components/auth/organization-settings"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Organization settings",
  component: OrganizationSettings,
  args: { onSubmit: fn() },
})

/** Name, description, sign-in rules, and deletion. */
export const Default = meta.story()

/** Pass `onDelete` to show the delete section. */
export const WithDelete = meta.story({
  args: { onDelete: fn() },
})

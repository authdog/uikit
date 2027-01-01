import { fn } from "storybook/test"
import { Members } from "@/components/auth/members"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Members",
  component: Members,
  args: { onInvite: fn() },
})

/** People in an organization, with search, roles, and invite. */
export const Default = meta.story()

/** Pass `onRemove` and each row gets a Remove button. */
export const WithRemove = meta.story({
  args: { onRemove: fn() },
})

/** Pass `onChangeRole` and each role becomes a select. */
export const WithRoles = meta.story({
  args: { onChangeRole: fn() },
})

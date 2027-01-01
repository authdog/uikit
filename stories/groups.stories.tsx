import { fn } from "storybook/test"
import { Groups } from "@/components/auth/groups"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Access/Groups",
  component: Groups,
  args: { onCreate: fn(), onManage: fn(), onDelete: fn() },
})

/** Groups with a role, including ones synced from a directory. */
export const Default = meta.story()

/** No groups yet. */
export const Empty = meta.story({
  args: { groups: [] },
})

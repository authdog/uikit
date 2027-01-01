import { fn } from "storybook/test"
import { Profile } from "@/components/auth/profile"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Profile",
  component: Profile,
  args: { onSubmit: fn(), onChangePhoto: fn(), onChangeEmail: fn() },
})

/** Name, username, photo, and email. */
export const Default = meta.story()

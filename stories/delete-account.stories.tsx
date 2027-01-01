import { fn } from "storybook/test"
import { DeleteAccount } from "@/components/auth/delete-account"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Delete account",
  component: DeleteAccount,
  args: { onDelete: fn(), onCancel: fn() },
})

/** Says what is lost, and asks the user to type their email. */
export const Default = meta.story()

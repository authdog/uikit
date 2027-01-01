import { fn } from "storybook/test"
import { ResetPassword } from "@/components/auth/reset-password"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Recovery/Reset password",
  component: ResetPassword,
  args: { onSubmit: fn() },
})

/** A new password and a confirm field that has to match. */
export const Default = meta.story()

export const WithError = meta.story({
  args: { error: "This link has expired. Ask for a new one." },
})

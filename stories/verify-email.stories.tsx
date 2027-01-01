import { fn } from "storybook/test"
import { VerifyEmail } from "@/components/auth/verify-email"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Verify email",
  component: VerifyEmail,
  args: { onResend: fn(), onChangeEmail: fn() },
})

/** Tells a new user to open the verification link, and resends it. */
export const Default = meta.story()

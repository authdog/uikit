import { fn } from "storybook/test"
import { ForgotPassword } from "@/components/auth/forgot-password"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Recovery/Forgot password",
  component: ForgotPassword,
  args: { onSubmit: fn() },
})

/** Asks for an email and confirms the reset link. */
export const Default = meta.story()

export const WithSignInLink = meta.story({
  args: { signInHref: "#" },
})

export const WithError = meta.story({
  args: { error: "We could not send the link. Try again." },
})

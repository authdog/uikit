import { fn } from "storybook/test"
import { Otp } from "@/components/auth/otp"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Passcode",
  component: Otp,
  args: { onSubmit: fn() },
})

/** One box per digit. Paste a whole code into any box. */
export const Default = meta.story()

export const FourDigits = meta.story({
  args: {
    length: 4,
    title: "Check your email",
    description: "Enter the 4-digit code we sent you.",
  },
})

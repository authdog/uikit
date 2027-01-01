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

/** Boxes on each side of the separator are joined. */
export const Grouped = meta.story({
  args: { grouped: true },
})

/** A code sent by email: resend, another method, and submit on the last digit. */
export const EmailCode = meta.story({
  args: {
    title: "Check your email",
    description: "Enter the code we sent to alex@northwind.dev.",
    autoSubmit: true,
    hint: null,
    resendAfter: 5,
    onResend: fn(),
    onOtherMethod: fn(),
  },
})

export const WithError = meta.story({
  args: { error: "That code is wrong or has expired." },
})

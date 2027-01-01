import { fn } from "storybook/test"
import { Waitlist } from "@/components/auth/waitlist"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Waitlist",
  component: Waitlist,
  args: { onSubmit: fn() },
})

/** Submit an email to see the joined state. */
export const Default = meta.story()

export const WithError = meta.story({
  args: { error: "That email is already on the list.", signInHref: "#" },
})

import { fn } from "storybook/test"
import { MagicLink } from "@/components/auth/magic-link"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Magic link",
  component: MagicLink,
  args: { onSubmit: fn() },
})

/** Asks for an email, then shows where the link was sent. Submit to see it. */
export const Default = meta.story()

export const WithError = meta.story({
  args: { error: "We could not send the link. Try again." },
})

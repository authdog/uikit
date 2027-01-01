import { fn } from "storybook/test"
import { SsoSignIn } from "@/components/auth/sso-sign-in"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Single sign-on",
  component: SsoSignIn,
  args: { onSubmit: fn() },
  argTypes: { logo: { control: false } },
})

/** Work email or company domain, then on to the identity provider. */
export const Default = meta.story()

/** No connection matches what the user typed. */
export const NoConnection = meta.story({
  args: { error: "No SSO connection for this domain.", backHref: "#" },
})

import { fn } from "storybook/test"
import { OAuthConsent } from "@/components/auth/oauth-consent"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/App consent",
  component: OAuthConsent,
  args: { onAllow: fn(), onDeny: fn() },
  argTypes: { logo: { control: false } },
})

/** Shows what an app asks for, and allows or denies it. */
export const Default = meta.story()

/** The host the user goes to next, and the app's mark. */
export const WithRedirect = meta.story({
  args: { redirectHost: "reports.example.com", logo: <span className="text-xl font-semibold leading-none">J</span> },
})

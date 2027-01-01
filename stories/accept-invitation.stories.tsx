import { fn } from "storybook/test"
import { AcceptInvitation } from "@/components/auth/accept-invitation"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Accept invitation",
  component: AcceptInvitation,
  args: { onAccept: fn(), onDecline: fn(), onSwitchAccount: fn() },
  argTypes: { logo: { control: false } },
})

/** What an invited person sees before they join. */
export const Default = meta.story()

/** Another account is signed in, so accepting is blocked. */
export const WrongAccount = meta.story({
  args: { signedInAs: "alex@example.com" },
})
